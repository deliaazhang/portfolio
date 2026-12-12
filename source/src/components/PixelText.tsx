import { useEffect, useRef } from 'react'

/**
 * Pixelated text that clears like sand: wherever the cursor (or a finger) passes,
 * the pixels sharpen grain by grain, then slowly settle back into pixels.
 * The real text stays in the page so layout, font and screen readers are unchanged.
 */
export function PixelText({ text, className = '', pixel = 0.024 }: { text: string; className?: string; pixel?: number }) {
  const wrapRef = useRef<HTMLSpanElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const baseRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const span = textRef.current
    const out = canvasRef.current
    if (!wrap || !span || !out) return
    const octx = out.getContext('2d')
    if (!octx) return

    // layers, rebuilt on resize
    const sharp = document.createElement('canvas') // crisp text, full res
    const pix = document.createElement('canvas') // tiny text, one canvas px per grain
    const mask = document.createElement('canvas') // which grains are cleared
    const tmp = document.createElement('canvas')
    let dpr = 1
    let cell = 4 // css px per grain
    let pad = 0
    let cols = 0
    let rows = 0
    let clear = new Float32Array(0) // 0 = pixelated, 1 = sharp
    let grain = new Float32Array(0) // random threshold per grain, so it clears unevenly like sand
    let raf = 0
    let last = 0
    let pointer: { x: number; y: number } | null = null
    let radius = 40

    const build = () => {
      const cs = getComputedStyle(span)
      const size = parseFloat(cs.fontSize)
      dpr = Math.min(2, window.devicePixelRatio || 1)
      cell = Math.max(2, Math.round(size * pixel))
      pad = size * 0.3
      radius = size * 0.75
      const w = span.offsetWidth + pad * 2
      const h = span.offsetHeight + pad * 2
      cols = Math.ceil(w / cell)
      rows = Math.ceil(h / cell)
      const W = cols * cell
      const H = rows * cell

      out.width = Math.round(W * dpr)
      out.height = Math.round(H * dpr)
      out.style.width = `${W}px`
      out.style.height = `${H}px`
      out.style.left = `${-pad}px`
      out.style.top = `${-pad}px`
      for (const c of [sharp, tmp]) {
        c.width = out.width
        c.height = out.height
      }
      pix.width = cols
      pix.height = rows
      mask.width = cols
      mask.height = rows
      if (clear.length !== cols * rows) {
        clear = new Float32Array(cols * rows)
        grain = new Float32Array(cols * rows).map(() => 0.08 + Math.random() * 0.84)
      }

      const base = baseRef.current ? baseRef.current.offsetTop : span.offsetHeight * 0.8
      const ls = parseFloat(cs.letterSpacing)
      const paint = (c: HTMLCanvasElement, scale: number) => {
        const x = c.getContext('2d')!
        x.setTransform(1, 0, 0, 1, 0, 0)
        x.clearRect(0, 0, c.width, c.height)
        x.font = `${cs.fontStyle} ${cs.fontWeight} ${size * scale}px ${cs.fontFamily}`
        x.fillStyle = cs.color
        x.textBaseline = 'alphabetic'
        if ('letterSpacing' in x) (x as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${(isNaN(ls) ? 0 : ls) * scale}px`
        x.fillText(text, pad * scale, (pad + base) * scale)
      }
      paint(sharp, dpr)
      paint(pix, 1 / cell)
      render()
    }

    const render = () => {
      // mask: a grain is clear when its clear value beats its own random threshold
      const m = mask.getContext('2d')!
      const img = m.createImageData(cols, rows)
      let any = false
      for (let i = 0; i < clear.length; i++) {
        if (clear[i] > grain[i]) {
          img.data[i * 4 + 3] = 255
          any = true
        }
      }
      m.putImageData(img, 0, 0)

      octx.setTransform(1, 0, 0, 1, 0, 0)
      octx.imageSmoothingEnabled = false
      octx.globalCompositeOperation = 'source-over'
      octx.clearRect(0, 0, out.width, out.height)
      octx.drawImage(pix, 0, 0, out.width, out.height)
      if (!any) return
      // cut the cleared grains out of the pixel layer…
      octx.globalCompositeOperation = 'destination-out'
      octx.drawImage(mask, 0, 0, out.width, out.height)
      // …and fill them with the crisp text
      const t = tmp.getContext('2d')!
      t.globalCompositeOperation = 'source-over'
      t.clearRect(0, 0, tmp.width, tmp.height)
      t.drawImage(sharp, 0, 0)
      t.globalCompositeOperation = 'destination-in'
      t.imageSmoothingEnabled = false
      t.drawImage(mask, 0, 0, tmp.width, tmp.height)
      octx.globalCompositeOperation = 'source-over'
      octx.drawImage(tmp, 0, 0)
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      let active = false
      // brush: clear grains near the pointer
      if (pointer) {
        const r = radius
        const c0 = Math.max(0, Math.floor((pointer.x - r) / cell))
        const c1 = Math.min(cols - 1, Math.ceil((pointer.x + r) / cell))
        const r0 = Math.max(0, Math.floor((pointer.y - r) / cell))
        const r1 = Math.min(rows - 1, Math.ceil((pointer.y + r) / cell))
        for (let y = r0; y <= r1; y++) {
          for (let x = c0; x <= c1; x++) {
            const d = Math.hypot((x + 0.5) * cell - pointer.x, (y + 0.5) * cell - pointer.y) / r
            if (d < 1) {
              const i = y * cols + x
              clear[i] = Math.min(1, clear[i] + (1 - d) * dt * 20)
            }
          }
        }
        active = true
      }
      // settle back slowly, like sand filling in
      for (let i = 0; i < clear.length; i++) {
        if (clear[i] > 0) {
          clear[i] = Math.max(0, clear[i] - dt * 0.55)
          active = true
        }
      }
      render()
      raf = active ? requestAnimationFrame(tick) : 0
    }
    const wake = () => {
      if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }

    const move = (e: PointerEvent) => {
      const r = out.getBoundingClientRect()
      const sx = out.offsetWidth / r.width || 1 // undo any parent scaling
      pointer = { x: (e.clientX - r.left) * sx, y: (e.clientY - r.top) * sx }
      wake()
    }
    const leave = () => {
      pointer = null
    }

    let buildRaf = 0
    const schedule = () => {
      cancelAnimationFrame(buildRaf)
      buildRaf = requestAnimationFrame(build)
    }
    schedule()
    document.fonts?.ready.then(schedule)
    const ro = new ResizeObserver(schedule)
    ro.observe(span)
    wrap.addEventListener('pointermove', move)
    wrap.addEventListener('pointerdown', move)
    wrap.addEventListener('pointerleave', leave)
    wrap.addEventListener('pointercancel', leave)
    return () => {
      cancelAnimationFrame(raf)
      cancelAnimationFrame(buildRaf)
      ro.disconnect()
      wrap.removeEventListener('pointermove', move)
      wrap.removeEventListener('pointerdown', move)
      wrap.removeEventListener('pointerleave', leave)
      wrap.removeEventListener('pointercancel', leave)
    }
  }, [text, pixel])

  return (
    <span ref={wrapRef} className={`relative inline-block ${className}`}>
      <span ref={textRef} style={{ opacity: 0 }}>
        {text}
        <span ref={baseRef} className="inline-block h-0 w-0 align-baseline" />
      </span>
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute" />
    </span>
  )
}
