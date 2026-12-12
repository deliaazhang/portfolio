import { useEffect, useRef } from 'react'

/**
 * Draws text into a tiny canvas and scales it up with hard edges, so it looks pixelated.
 * Hovering sharpens it back into the real text; moving away pixelates it again.
 * The real text stays in the page so layout, font and screen readers are unchanged.
 */
export function PixelText({ text, className = '', pixel = 0.036 }: { text: string; className?: string; pixel?: number }) {
  const wrapRef = useRef<HTMLSpanElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const baseRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const span = textRef.current
    const canvas = canvasRef.current
    if (!wrap || !span || !canvas) return
    let raf = 0
    let anim = 0
    let prog = 0 // 0 = pixelated, 1 = sharp

    const draw = () => {
      const cs = getComputedStyle(span)
      const size = parseFloat(cs.fontSize)
      const full = Math.max(2, Math.round(size * pixel))
      const px = Math.max(1, Math.round(full + (1 - full) * prog)) // shrinks to 1 as it sharpens
      const pad = size * 0.3 // room for italic overhang and descenders
      const w = span.offsetWidth + pad * 2
      const h = span.offsetHeight + pad * 2
      const cw = Math.ceil(w / px)
      const ch = Math.ceil(h / px)
      canvas.width = cw
      canvas.height = ch
      canvas.style.width = `${cw * px}px`
      canvas.style.height = `${ch * px}px`
      canvas.style.left = `${-pad}px`
      canvas.style.top = `${-pad}px`

      const ctx = canvas.getContext('2d')
      if (!ctx) return
      const s = 1 / px
      ctx.clearRect(0, 0, cw, ch)
      ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${size * s}px ${cs.fontFamily}`
      ctx.fillStyle = cs.color
      const ls = parseFloat(cs.letterSpacing)
      if ('letterSpacing' in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${(isNaN(ls) ? 0 : ls) * s}px`
      ctx.textBaseline = 'alphabetic'
      // baseline of the real text, so the pixel copy sits exactly where it would
      const base = baseRef.current ? baseRef.current.offsetTop : span.offsetHeight * 0.8
      ctx.fillText(text, pad * s, (pad + base) * s)

      // once fully sharp, hand over to the real text
      const sharp = prog >= 1
      span.style.opacity = sharp ? '1' : '0'
      canvas.style.opacity = sharp ? '0' : '1'
    }
    const schedule = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(draw)
    }
    const animateTo = (target: 0 | 1) => {
      cancelAnimationFrame(anim)
      const from = prog
      const t0 = performance.now()
      const dur = 380 * Math.abs(target - from)
      const step = (now: number) => {
        const k = dur ? Math.min(1, (now - t0) / dur) : 1
        const e = 1 - Math.pow(1 - k, 3)
        prog = from + (target - from) * e
        draw()
        if (k < 1) anim = requestAnimationFrame(step)
      }
      anim = requestAnimationFrame(step)
    }
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const enter = () => {
      if (reduce) {
        prog = 1
        draw()
      } else animateTo(1)
    }
    const leave = () => {
      if (reduce) {
        prog = 0
        draw()
      } else animateTo(0)
    }

    schedule()
    document.fonts?.ready.then(schedule)
    const ro = new ResizeObserver(schedule)
    ro.observe(span)
    wrap.addEventListener('pointerenter', enter)
    wrap.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      cancelAnimationFrame(anim)
      ro.disconnect()
      wrap.removeEventListener('pointerenter', enter)
      wrap.removeEventListener('pointerleave', leave)
    }
  }, [text, pixel])

  return (
    <span ref={wrapRef} className={`relative inline-block ${className}`}>
      <span ref={textRef} style={{ opacity: 0 }}>
        {text}
        <span ref={baseRef} className="inline-block h-0 w-0 align-baseline" />
      </span>
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute [image-rendering:pixelated]" />
    </span>
  )
}
