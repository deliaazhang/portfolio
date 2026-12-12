import { useEffect, useRef } from 'react'

/**
 * Draws text into a tiny canvas and scales it up with hard edges, so it looks pixelated.
 * The real text stays in the page (invisible) so layout, font and screen readers are unchanged.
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

    const draw = () => {
      const cs = getComputedStyle(span)
      const size = parseFloat(cs.fontSize)
      const px = Math.max(2, Math.round(size * pixel)) // size of one "pixel" on screen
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
      // baseline of the real (invisible) text, so the pixel copy sits exactly where it would
      const base = baseRef.current ? baseRef.current.offsetTop : span.offsetHeight * 0.8
      const y = (pad + base) * s
      ctx.fillText(text, pad * s, y)
    }
    const schedule = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(draw)
    }

    schedule()
    document.fonts?.ready.then(schedule)
    const ro = new ResizeObserver(schedule)
    ro.observe(span)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [text, pixel])

  return (
    <span ref={wrapRef} className={`relative inline-block ${className}`}>
      <span ref={textRef} className="invisible">
        {text}
        <span ref={baseRef} className="inline-block h-0 w-0 align-baseline" />
      </span>
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute [image-rendering:pixelated]" />
      <span className="sr-only">{text}</span>
    </span>
  )
}
