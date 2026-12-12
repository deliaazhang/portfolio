import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { noise, scatter } from './prototypes/correlation'

/**
 * Clean, rebuilt slices of each project's UI that loop like a short film:
 * a few real components on the project's tint, with a slow "camera" that
 * pushes in on the moment that matters and pulls back out.
 */

const W = 640
const H = 440
const ease = [0.65, 0, 0.35, 1] as const
const soft = [0.2, 0.7, 0.2, 1] as const

/* ───────────────────────── shared bits ───────────────────────── */

/** steps through `durs` (ms) on a loop while `on` */
function useSteps(durs: number[], on: boolean, rest: number) {
  const [s, setS] = useState(rest)
  useEffect(() => {
    if (!on) {
      setS(rest)
      return
    }
    let i = 0
    setS(0)
    let t = 0
    const next = () => {
      t = window.setTimeout(() => {
        i = (i + 1) % durs.length
        setS(i)
        next()
      }, durs[i])
    }
    next()
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on])
  return s
}

/** a fixed 640×440 stage, scaled to fit its box so everything stays proportional */
function Stage({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [k, setK] = useState(0)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const fit = () => setK(Math.min(el.clientWidth / W, el.clientHeight / H))
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={box} className="absolute inset-0 overflow-hidden">
      <div
        className="absolute left-1/2 top-1/2 font-sans text-ink"
        style={{ width: W, height: H, transform: `translate(-50%,-50%) scale(${k || 0.001})` }}
      >
        {children}
      </div>
    </div>
  )
}

/** slow push-in / pull-out */
function Camera({ zoom, children }: { zoom: { s: number; x: number; y: number }; children: ReactNode }) {
  return (
    <motion.div
      className="absolute inset-0"
      animate={{ scale: zoom.s, x: zoom.x, y: zoom.y }}
      transition={{ duration: 1.1, ease }}
    >
      {children}
    </motion.div>
  )
}
const WIDE = { s: 1, x: 0, y: 0 }

function Panel({ style, className = '', children }: { style?: CSSProperties; className?: string; children?: ReactNode }) {
  return (
    <div
      className={`absolute rounded-[16px] bg-white shadow-[0_0_0_1px_rgba(30,30,40,.05),0_24px_48px_-28px_rgba(30,30,50,.45)] ${className}`}
      style={style}
    >
      {children}
    </div>
  )
}

function Phone({ style, children, dark = false }: { style?: CSSProperties; children?: ReactNode; dark?: boolean }) {
  return (
    <div
      className="absolute overflow-hidden rounded-[30px] border-[5px] border-[#1d1d22] shadow-[0_30px_60px_-30px_rgba(20,20,40,.6)]"
      style={{ background: dark ? '#111' : '#fff', ...style }}
    >
      <div className="absolute left-1/2 top-[6px] z-10 h-[14px] w-[56px] -translate-x-1/2 rounded-full bg-[#1d1d22]" />
      {children}
    </div>
  )
}

const Mono = ({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) => (
  <p className={`font-mono text-[10px] uppercase tracking-[0.16em] ${className}`} style={style}>
    {children}
  </p>
)

/** text that types itself while `on` */
function Typed({ text, on, speed = 55, caret = true }: { text: string; on: boolean; speed?: number; caret?: boolean }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!on) {
      setN(0)
      return
    }
    let i = 0
    const t = window.setInterval(() => {
      i++
      setN(i)
      if (i >= text.length) window.clearInterval(t)
    }, speed)
    return () => window.clearInterval(t)
  }, [on, text, speed])
  return (
    <span>
      {text.slice(0, n)}
      {caret && on && <span className="ml-[1px] inline-block h-[1.05em] w-[1.5px] translate-y-[2px] animate-pulse bg-current align-baseline" />}
    </span>
  )
}

/** mouse pointer that glides between spots and taps */
function Pointer({ x, y, tap, show = true }: { x: number; y: number; tap: boolean; show?: boolean }) {
  return (
    <motion.div
      className="pointer-events-none absolute left-0 top-0 z-40"
      initial={false}
      animate={{ x, y, opacity: show ? 1 : 0 }}
      transition={{ duration: 0.9, ease }}
    >
      <AnimatePresence>
        {tap && (
          <motion.span
            key="tap"
            className="absolute -left-[14px] -top-[14px] h-7 w-7 rounded-full bg-black/15"
            initial={{ scale: 0.2, opacity: 0.9 }}
            animate={{ scale: 1.6, opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        )}
      </AnimatePresence>
      <motion.svg
        width="17"
        height="21"
        viewBox="0 0 16 20"
        className="-translate-x-[2px] -translate-y-[2px] drop-shadow-[0_2px_3px_rgba(0,0,0,.3)]"
        animate={{ scale: tap ? 0.86 : 1 }}
        transition={{ duration: 0.15 }}
        aria-hidden
      >
        <path d="M1 1 L1 16 L5 12 L8 19 L11 17.5 L8 11 L14 11 Z" fill="#fff" stroke="#111" strokeWidth="1.2" strokeLinejoin="round" />
      </motion.svg>
    </motion.div>
  )
}

const Check = ({ size = 12, color = 'currentColor' }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden>
    <path d="M2.5 6.3 5 8.6 9.6 3.6" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const pop = { initial: { opacity: 0, y: 8, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: -6 }, transition: { duration: 0.45, ease: soft } }

/* ───────────────────────── Relay ───────────────────────── */
function Relay({ s }: { s: number }) {
  // 0 rest · 1 type · 2 make link · 3 link flies · 4 phone opens · 5 tap confirm · 6 done
  const O = '#e0681a'
  const zoom = s === 5 || s === 6 ? { s: 1.2, x: -110, y: 0 } : WIDE
  const ptr = s <= 1 ? [250, 330] : s === 2 ? [178, 236] : s <= 4 ? [300, 300] : [500, 318]
  return (
    <Camera zoom={zoom}>
      <Panel style={{ left: 46, top: 74, width: 300, height: 260 }} className="p-5">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-full text-[11px] font-semibold text-white" style={{ background: O }}>R</span>
          <span className="text-[14px] font-semibold">Relay</span>
        </div>
        <Mono className="mt-5 text-ink-faint">what does mom need?</Mono>
        <div className="mt-2 rounded-[10px] border border-black/10 bg-[#faf8f5] px-3 py-2.5 text-[14px]">
          {s === 0 ? <span className="text-ink-faint">Describe the fix…</span> : <Typed text="make her text bigger" on={s >= 1} caret={s === 1} />}
        </div>
        <motion.div
          className="mt-4 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium text-white"
          style={{ background: O }}
          animate={{ scale: s === 2 ? [1, 0.94, 1] : 1, opacity: s >= 1 ? 1 : 0.45 }}
          transition={{ duration: 0.4, delay: s === 2 ? 0.5 : 0 }}
        >
          Make link →
        </motion.div>
        <AnimatePresence>
          {s >= 3 && (
            <motion.div {...pop} className="mt-4 flex items-center justify-between rounded-[10px] bg-[#fdf0e6] px-3 py-2 font-mono text-[11px]" style={{ color: O }}>
              relay.to/mom-7f2 <span className="text-ink-faint">sent ✓</span>
            </motion.div>
          )}
        </AnimatePresence>
      </Panel>

      {/* the link travelling to mom */}
      <AnimatePresence>
        {s === 3 && (
          <motion.div
            className="absolute z-20 rounded-full px-3 py-1.5 font-mono text-[11px] text-white shadow-lg"
            style={{ background: O, left: 70, top: 290 }}
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={{ x: [0, 200, 380], y: [0, -150, -120], opacity: [0, 1, 0] }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
          >
            🔗 link
          </motion.div>
        )}
      </AnimatePresence>

      <Phone style={{ left: 410, top: 40, width: 186, height: 360 }}>
        <div className="flex h-full flex-col bg-[#f6f3ee] px-3 pb-3 pt-8">
          <Mono className="text-center text-ink-faint">relay</Mono>
          <AnimatePresence mode="wait">
            {s >= 4 && s < 6 && (
              <motion.div key="steps" {...pop} className="mt-3 flex flex-1 flex-col">
                <p className="text-[15px] font-semibold leading-snug">妈妈，帮你放大字体</p>
                <p className="mt-0.5 text-[10px] text-ink-faint">make text bigger</p>
                <div className="mt-3 space-y-1.5">
                  {['设置 Settings', '显示 Display', '字体大小 Text size'].map((t, i) => (
                    <motion.div
                      key={t}
                      className="flex items-center gap-2 rounded-[8px] bg-white px-2 py-1.5 text-[11px]"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.12 }}
                    >
                      <span className="grid h-4 w-4 place-items-center rounded-full bg-[#fdf0e6] text-[9px]" style={{ color: O }}>{i + 1}</span>
                      {t}
                    </motion.div>
                  ))}
                </div>
                <motion.div
                  className="mt-auto rounded-full py-2.5 text-center text-[13px] font-semibold text-white"
                  animate={{ background: s === 5 ? '#3f8f5e' : O, scale: s === 5 ? [1, 0.95, 1] : 1 }}
                  transition={{ duration: 0.35, delay: s === 5 ? 0.9 : 0 }}
                >
                  确认修改
                </motion.div>
              </motion.div>
            )}
            {s === 6 && (
              <motion.div key="done" {...pop} className="flex flex-1 flex-col items-center justify-center">
                <motion.span
                  className="grid h-16 w-16 place-items-center rounded-full bg-[#3f8f5e] text-white"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 14 }}
                >
                  <Check size={30} />
                </motion.span>
                <p className="mt-3 text-[18px] font-semibold">完成了</p>
                <p className="text-[11px] text-ink-faint">all done · undo</p>
              </motion.div>
            )}
            {s < 4 && (
              <motion.div key="wait" {...pop} className="flex flex-1 items-center justify-center">
                <div className="h-2 w-16 rounded-full bg-black/5" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Phone>
      <Pointer x={ptr[0]} y={ptr[1]} tap={s === 2 || s === 5} />
    </Camera>
  )
}

/* ───────────────────────── WeHappy ───────────────────────── */
const SPOTS_WH = [
  { x: 120, y: 120, zh: '外滩', en: 'The Bund' },
  { x: 230, y: 230, zh: '豫园', en: 'Yu Garden' },
  { x: 120, y: 300, zh: '武康路', en: 'Wukang Rd' },
]
function WeHappy({ s }: { s: number }) {
  // 0 rest · 1 pin1 · 2 pin2 · 3 pin3 · 4 complete (zoom) · 5 hold
  const R = '#e8344e'
  const got = Math.min(3, s)
  const zoom = s >= 4 ? { s: 1.3, x: -120, y: 0 } : WIDE
  const spot = SPOTS_WH[Math.max(0, Math.min(2, s - 1))]
  return (
    <Camera zoom={zoom}>
      <Panel style={{ left: 40, top: 40, width: 330, height: 360 }} className="overflow-hidden">
        <div className="absolute inset-0 bg-[#fff6f4]">
          <svg viewBox="0 0 330 360" className="absolute inset-0">
            <path d="M0 200 C 80 170, 140 260, 330 210" stroke="#cfe3f2" strokeWidth="26" fill="none" />
            <path d="M60 0 L 90 360 M 0 90 L 330 140 M 200 0 L 260 360" stroke="#f2e4e0" strokeWidth="6" fill="none" />
            <motion.path
              d={`M${SPOTS_WH[0].x} ${SPOTS_WH[0].y} Q 220 120 ${SPOTS_WH[1].x} ${SPOTS_WH[1].y} T ${SPOTS_WH[2].x} ${SPOTS_WH[2].y}`}
              stroke={R}
              strokeWidth="2.5"
              strokeDasharray="5 6"
              fill="none"
              initial={false}
              animate={{ pathLength: got <= 1 ? 0 : got === 2 ? 0.5 : 1 }}
              transition={{ duration: 0.8, ease }}
            />
          </svg>
        </div>
        <div className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[12px] font-semibold shadow-sm">上海 Shanghai</div>
        {SPOTS_WH.map((p, i) => (
          <div key={p.zh} className="absolute" style={{ left: p.x, top: p.y }}>
            <motion.div
              className="-translate-x-1/2 -translate-y-full"
              animate={{ y: got > i ? [0, -8, 0] : 0 }}
              transition={{ duration: 0.4 }}
            >
              <div
                className="grid h-8 w-8 place-items-center rounded-full rounded-br-none border-2 border-white text-[11px] font-bold text-white shadow-md"
                style={{ background: got > i ? R : '#c9b9b6', transform: 'rotate(45deg)' }}
              >
                <span style={{ transform: 'rotate(-45deg)' }}>{got > i ? '✓' : i + 1}</span>
              </div>
            </motion.div>
            <p className="mt-1 -translate-x-1/2 whitespace-nowrap text-[11px] font-medium">{p.zh}</p>
          </div>
        ))}
      </Panel>

      <Panel style={{ left: 390, top: 90, width: 214, height: 262 }} className="p-4">
        <Mono className="text-ink-faint">打卡 passport</Mono>
        <p className="mt-1 text-[15px] font-semibold">{got}/3 spots</p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-black/5">
          <motion.div className="h-full rounded-full" style={{ background: R }} animate={{ width: `${(got / 3) * 100}%` }} transition={{ duration: 0.6, ease }} />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {SPOTS_WH.map((p, i) => (
            <div key={p.zh} className="grid aspect-square place-items-center rounded-full border-2 border-dashed border-black/10">
              <AnimatePresence>
                {got > i && (
                  <motion.div
                    className="grid h-full w-full place-items-center rounded-full border-2 text-[12px] font-bold"
                    style={{ borderColor: R, color: R, background: '#fff0f2' }}
                    initial={{ scale: 2.2, rotate: -25, opacity: 0 }}
                    animate={{ scale: 1, rotate: -8, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                  >
                    打卡
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        <AnimatePresence>
          {s >= 4 && (
            <motion.div {...pop} className="mt-4 rounded-[10px] px-3 py-2 text-center text-[12px] font-semibold text-white" style={{ background: R }}>
              城市达人 · city explorer ✦
            </motion.div>
          )}
        </AnimatePresence>
      </Panel>
      <Pointer x={s >= 1 && s <= 3 ? 40 + spot.x : 300} y={s >= 1 && s <= 3 ? 40 + spot.y - 14 : 380} tap={s >= 1 && s <= 3} show={s <= 3} />
    </Camera>
  )
}

/* ───────────────────────── Seeing Correlation ───────────────────────── */
const ROUNDS = [
  { a: 0.35, b: 0.7, pick: 1 },
  { a: 0.62, b: 0.48, pick: 0 },
  { a: 0.55, b: 0.66, pick: 1 },
]
function Plot({ rho, base, picked, label, show }: { rho: number; base: readonly (readonly [number, number])[]; picked: boolean; label: string; show: boolean }) {
  const pts = useMemo(() => scatter(base, rho), [base, rho])
  const B = '#2a78d6'
  return (
    <motion.div
      className="relative rounded-[14px] bg-white p-3 shadow-[0_0_0_1px_rgba(30,30,40,.05),0_24px_48px_-28px_rgba(30,40,80,.45)]"
      animate={{ boxShadow: picked ? `0 0 0 3px ${B}, 0 24px 48px -28px rgba(30,40,80,.45)` : '0 0 0 1px rgba(30,30,40,.05), 0 24px 48px -28px rgba(30,40,80,.45)' }}
      transition={{ duration: 0.3 }}
    >
      <svg viewBox="0 0 220 180" className="block w-full">
        <line x1="14" y1="166" x2="214" y2="166" stroke="#d5d9e0" />
        <line x1="14" y1="6" x2="14" y2="166" stroke="#d5d9e0" />
        {pts.map(([x, y], k) => (
          <motion.circle
            key={k}
            r="3"
            fill={B}
            fillOpacity="0.72"
            initial={false}
            animate={{ cx: 20 + x * 188, cy: 160 - y * 148 }}
            transition={{ type: 'spring', stiffness: 70, damping: 15 }}
          />
        ))}
      </svg>
      <AnimatePresence>
        {show && (
          <motion.span {...pop} className="absolute right-3 top-3 rounded-full bg-[#e8f0fb] px-2 py-0.5 font-mono text-[10px]" style={{ color: B }}>
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
function Correlation({ s }: { s: number }) {
  // round r = floor(s/3); phase = s%3 → 0 look · 1 pick · 2 reveal
  const round = Math.floor(s / 3) % ROUNDS.length
  const ph = s % 3
  const R = ROUNDS[round]
  const baseA = useMemo(() => noise(70, 3), [])
  const baseB = useMemo(() => noise(70, 11), [])
  const level = 3 + round + (ph === 2 ? 1 : 0)
  const zoom = ph === 2 ? { s: 1.12, x: R.pick ? -40 : 40, y: -6 } : WIDE
  return (
    <Camera zoom={zoom}>
      <div className="absolute left-0 right-0 top-[34px] text-center">
        <Mono className="text-ink-faint">trial {12 + round * 7} · level {level}</Mono>
        <p className="mt-1 text-[20px] font-semibold tracking-[-0.01em]">Which looks more correlated?</p>
      </div>
      <div className="absolute left-[56px] right-[56px] top-[110px] grid grid-cols-2 gap-6">
        <Plot rho={R.a} base={baseA} picked={ph >= 1 && R.pick === 0} label={`r = ${R.a.toFixed(2)}`} show={ph === 2} />
        <Plot rho={R.b} base={baseB} picked={ph >= 1 && R.pick === 1} label={`r = ${R.b.toFixed(2)}`} show={ph === 2} />
      </div>
      <div className="absolute bottom-[34px] left-1/2 flex -translate-x-1/2 items-center gap-3">
        <div className="h-1.5 w-40 overflow-hidden rounded-full bg-white/70">
          <motion.div className="h-full rounded-full bg-[#2a78d6]" animate={{ width: `${(level / 8) * 100}%` }} transition={{ duration: 0.6, ease }} />
        </div>
        <AnimatePresence mode="wait">
          {ph === 2 && (
            <motion.span key={round} {...pop} className="flex items-center gap-1 text-[12px] font-medium text-[#2a78d6]">
              <Check /> correct · getting harder
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <Pointer x={ph === 0 ? 320 : R.pick ? 470 : 170} y={ph === 0 ? 400 : 250} tap={ph === 1} />
    </Camera>
  )
}

/* ───────────────────────── Arc'Trail ───────────────────────── */
function ArcTrail({ s }: { s: number }) {
  // 0 rest · 1 bring · 2 need · 3 matches · 4 zoom score · 5 connect · 6 hold
  const T = '#4f6d7a'
  const zoom = s === 4 || s === 5 ? { s: 1.3, x: -130, y: 30 } : WIDE
  const chip = (on: boolean, t: string) => (
    <motion.span
      className="rounded-full border px-2.5 py-1 text-[11px]"
      animate={{ background: on ? T : '#fff', color: on ? '#fff' : '#2b2a27', borderColor: on ? T : 'rgba(0,0,0,.12)' }}
      transition={{ duration: 0.3 }}
    >
      {t}
    </motion.span>
  )
  return (
    <Camera zoom={zoom}>
      <Panel style={{ left: 40, top: 60, width: 250, height: 320 }} className="p-5">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-full bg-gradient-to-br from-[#cfdcdf] to-[#8aa3ab]" />
          <div>
            <p className="text-[14px] font-semibold">You</p>
            <p className="text-[11px] text-ink-faint">Ambassador · Squamish</p>
          </div>
        </div>
        <Mono className="mt-5 text-ink-faint">i bring</Mono>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {chip(s >= 1, 'Photography')}
          {chip(false, 'Gear testing')}
          {chip(s >= 1, 'Trail running')}
        </div>
        <Mono className="mt-5 text-ink-faint">i need</Mono>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {chip(s >= 2, 'Film crew')}
          {chip(false, 'Workshop space')}
          {chip(false, 'Grant help')}
        </div>
        <motion.div
          className="mt-6 rounded-full py-2 text-center text-[12px] font-medium text-white"
          style={{ background: '#1f2a2e' }}
          animate={{ scale: s === 3 ? [1, 0.95, 1] : 1 }}
          transition={{ duration: 0.3 }}
        >
          Find collaborators
        </motion.div>
      </Panel>

      <div className="absolute" style={{ left: 316, top: 60, width: 290 }}>
        <AnimatePresence>
          {s >= 3 &&
            [
              { n: 'Maya R.', r: 'Filmmaker · Vancouver', m: 92 },
              { n: 'Coast Crew', r: 'Production studio', m: 78 },
              { n: 'Jordan K.', r: 'Climbing coach', m: 64 },
            ].map((c, i) => (
              <motion.div
                key={c.n}
                className="mb-3 rounded-[16px] bg-white p-4 shadow-[0_0_0_1px_rgba(30,30,40,.05),0_24px_48px_-28px_rgba(30,30,50,.45)]"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: i === 0 || s < 4 || s > 5 ? 1 : 0.45, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: s === 3 ? i * 0.12 : 0, ease: soft }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[14px] font-semibold">{c.n}</p>
                    <p className="text-[11px] text-ink-faint">{c.r}</p>
                  </div>
                  <span className="font-mono text-[13px] font-medium" style={{ color: T }}>{c.m}%</span>
                </div>
                <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-black/5">
                  <motion.div className="h-full rounded-full" style={{ background: T }} initial={{ width: 0 }} animate={{ width: `${c.m}%` }} transition={{ duration: 0.9, delay: 0.3 + i * 0.12, ease }} />
                </div>
                {i === 0 && (
                  <motion.div
                    className="mt-3 flex items-center justify-center gap-1.5 rounded-full py-1.5 text-[12px] font-medium"
                    animate={{ background: s >= 5 ? '#3f8f5e' : '#eef2f3', color: s >= 5 ? '#fff' : T }}
                    transition={{ duration: 0.3, delay: s === 5 ? 0.6 : 0 }}
                  >
                    {s >= 5 ? <><Check /> Connected</> : 'Connect'}
                  </motion.div>
                )}
              </motion.div>
            ))}
        </AnimatePresence>
      </div>
      <Pointer
        x={s <= 1 ? 110 : s === 2 ? 100 : s === 3 ? 165 : 460}
        y={s <= 1 ? 190 : s === 2 ? 260 : s === 3 ? 325 : 192}
        tap={s === 1 || s === 2 || s === 3 || s === 5}
      />
    </Camera>
  )
}

/* ───────────────────────── roominate ───────────────────────── */
function Roominate({ s }: { s: number }) {
  // 0 rest · 1 tap · 2 sent · 3 lands · 4 zoom + reply · 5 hold
  const G = '#3f8f5e'
  const zoom = s >= 4 ? { s: 1.3, x: -140, y: 0 } : WIDE
  const tiles = [
    ['🍽', 'dishes pls'],
    ['🔇', 'quiet hours'],
    ['🗑', 'trash day'],
    ['🧻', 'out of TP'],
  ]
  return (
    <Camera zoom={zoom}>
      <Phone style={{ left: 74, top: 36, width: 196, height: 372 }}>
        <div className="flex h-full flex-col bg-[#f7f8ef] px-3 pb-3 pt-9">
          <p className="text-[15px] font-semibold">Send an alert</p>
          <p className="text-[10px] text-ink-faint">they won’t know it’s you</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {tiles.map(([e, t], i) => (
              <motion.div
                key={t}
                className="flex aspect-square flex-col items-center justify-center gap-1 rounded-[14px] bg-white text-[11px] font-medium shadow-sm"
                animate={{
                  scale: i === 0 && s === 1 ? [1, 0.9, 1.04, 1] : 1,
                  background: i === 0 && s >= 1 && s <= 3 ? '#e4f2df' : '#ffffff',
                }}
                transition={{ duration: 0.45, delay: i === 0 && s === 1 ? 0.6 : 0 }}
              >
                <span className="text-[24px]">{e}</span>
                {t}
              </motion.div>
            ))}
          </div>
          <AnimatePresence>
            {s >= 2 && s <= 3 && (
              <motion.div {...pop} className="mt-auto flex items-center justify-center gap-1 rounded-full py-2 text-[11px] font-medium text-white" style={{ background: G }}>
                <Check /> sent anonymously
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Phone>

      <Phone style={{ left: 370, top: 36, width: 196, height: 372 }}>
        <div className="relative h-full bg-gradient-to-b from-[#c9e6b4] to-[#9fd9c9]">
          <p className="pt-12 text-center text-[40px] font-light text-white">9:41</p>
          <p className="text-center text-[11px] text-white/85">Thursday</p>
          <AnimatePresence>
            {s >= 3 && (
              <motion.div
                className="absolute left-2.5 right-2.5 top-[120px] rounded-[16px] bg-white/90 p-3 shadow-lg backdrop-blur"
                initial={{ y: -90, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              >
                <div className="flex items-center gap-1.5">
                  <span className="grid h-4 w-4 place-items-center rounded-[5px] text-[8px] text-white" style={{ background: G }}>r</span>
                  <Mono className="text-[8px] text-ink-faint">roominate · now</Mono>
                </div>
                <p className="mt-1.5 text-[12px] font-semibold">Someone at home 🍽</p>
                <p className="text-[11px] text-ink-soft">could you do the dishes tonight?</p>
                <AnimatePresence>
                  {s >= 4 && (
                    <motion.div {...pop} className="mt-2 flex gap-1.5">
                      <span className="rounded-full px-2.5 py-1 text-[11px] font-medium text-white" style={{ background: G }}>👍 on it</span>
                      <span className="rounded-full bg-black/5 px-2.5 py-1 text-[11px]">later</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Phone>
      <Pointer x={s <= 1 ? 128 : s >= 4 ? 412 : 300} y={s <= 1 ? 150 : s >= 4 ? 236 : 420} tap={s === 1 || s === 4} show={s !== 2 && s !== 3} />
    </Camera>
  )
}

/* ───────────────────────── skintellect ───────────────────────── */
function Skintellect({ s }: { s: number }) {
  // 0 rest · 1 pick · 2 pick 2 · 3 scan · 4 routine · 5 zoom budget · 6 hold
  const S = '#5f7f56'
  const zoom = s === 5 ? { s: 1.28, x: -120, y: -40 } : WIDE
  const opts = ['Acne', 'Dryness', 'Redness', 'Dark spots']
  const on = (i: number) => (i === 1 && s >= 1) || (i === 2 && s >= 2)
  return (
    <Camera zoom={zoom}>
      <Panel style={{ left: 40, top: 60, width: 260, height: 320 }} className="p-5">
        <Mono className="text-ink-faint">step 1 of 3</Mono>
        <p className="mt-1 text-[17px] font-semibold leading-snug">What’s bugging your skin?</p>
        <div className="mt-4 space-y-2">
          {opts.map((o, i) => (
            <motion.div
              key={o}
              className="flex items-center justify-between rounded-[10px] border px-3 py-2 text-[13px]"
              animate={{ borderColor: on(i) ? S : 'rgba(0,0,0,.1)', background: on(i) ? '#eef3ea' : '#fff' }}
              transition={{ duration: 0.3 }}
            >
              {o}
              <motion.span
                className="grid h-4 w-4 place-items-center rounded-full text-white"
                animate={{ background: on(i) ? S : 'rgba(0,0,0,.08)' }}
              >
                {on(i) && <Check size={10} />}
              </motion.span>
            </motion.div>
          ))}
        </div>
      </Panel>

      <Panel style={{ left: 324, top: 60, width: 276, height: 320 }} className="overflow-hidden p-5">
        <AnimatePresence mode="wait">
          {s <= 3 ? (
            <motion.div key="scan" {...pop} className="flex h-full flex-col items-center justify-center">
              <div className="relative h-36 w-28 overflow-hidden rounded-[50%] border-2 border-dashed" style={{ borderColor: s === 3 ? S : 'rgba(0,0,0,.12)' }}>
                <div className="absolute inset-3 rounded-[50%] bg-gradient-to-b from-[#f2e2d6] to-[#e6cdbb]" />
                {s === 3 && (
                  <motion.div
                    className="absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-[#5f7f56]/40 to-transparent"
                    initial={{ top: '-20%' }}
                    animate={{ top: ['-20%', '100%', '-20%'] }}
                    transition={{ duration: 1.4, ease: 'easeInOut' }}
                  />
                )}
              </div>
              <Mono className="mt-4 text-ink-faint">{s === 3 ? 'scanning…' : 'scan your face'}</Mono>
            </motion.div>
          ) : (
            <motion.div key="routine" {...pop}>
              <Mono className="text-ink-faint">your am routine</Mono>
              <div className="mt-3 space-y-2">
                {[
                  ['Gentle cleanser', 14],
                  ['Niacinamide serum', 22],
                  ['Moisturizer', 16],
                  ['SPF 50', 18],
                ].map(([n, p], i) => (
                  <motion.div
                    key={n}
                    className="flex items-center justify-between rounded-[10px] bg-[#f4f6f0] px-3 py-2 text-[12px]"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.14, ease: soft }}
                  >
                    <span className="flex items-center gap-2">
                      <span className="grid h-4 w-4 place-items-center rounded-full text-white" style={{ background: S }}>
                        <Check size={10} />
                      </span>
                      {n}
                    </span>
                    <span className="font-mono text-ink-faint">${p}</span>
                  </motion.div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between text-[12px]">
                <span className="text-ink-soft">budget</span>
                <span className="font-mono font-medium" style={{ color: S }}>$70 / $80</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-black/5">
                <motion.div className="h-full rounded-full" style={{ background: S }} initial={{ width: 0 }} animate={{ width: '87%' }} transition={{ duration: 1, delay: 0.5, ease }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Panel>
      <Pointer x={s === 0 ? 170 : s === 1 ? 250 : s === 2 ? 250 : 400} y={s === 0 ? 400 : s === 1 ? 190 : s === 2 ? 232 : 420} tap={s === 1 || s === 2} show={s <= 2} />
    </Camera>
  )
}

/* ───────────────────────── Herschel Wander ───────────────────────── */
const COLS = [
  { n: 'Navy', c: '#25407a', d: '#1a2f5c' },
  { n: 'Sand', c: '#c9b28d', d: '#a8916d' },
  { n: 'Sage', c: '#8fa284', d: '#71846a' },
]
function Pack({ c, d }: { c: string; d: string }) {
  return (
    <svg viewBox="0 0 200 240" className="h-full w-full" aria-hidden>
      <motion.path d="M70 40 C70 10, 130 10, 130 40" fill="none" animate={{ stroke: d }} strokeWidth="10" strokeLinecap="round" />
      <motion.rect x="40" y="36" width="120" height="190" rx="34" animate={{ fill: c }} />
      <motion.rect x="40" y="36" width="120" height="58" rx="30" animate={{ fill: d }} />
      <rect x="40" y="80" width="120" height="6" fill="#000" opacity=".08" />
      <motion.rect x="58" y="128" width="84" height="74" rx="18" animate={{ fill: d }} />
      <rect x="70" y="140" width="60" height="3" rx="1.5" fill="#fff" opacity=".35" />
      <rect x="86" y="104" width="28" height="12" rx="3" fill="#fff" opacity=".9" />
    </svg>
  )
}
function Herschel({ s }: { s: number }) {
  // 0 rest · 1 spot A · 2 colour · 3 colour · 4 spot B (zoom) · 5 hold
  const N = '#25407a'
  const col = COLS[s === 2 ? 1 : s >= 3 ? 2 : 0]
  const zoom = s === 4 ? { s: 1.25, x: -40, y: 20 } : WIDE
  const tipA = s === 1
  const tipB = s >= 4
  return (
    <Camera zoom={zoom}>
      <Panel style={{ left: 40, top: 40, width: 560, height: 360 }} className="overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-[300px] bg-[#eef1f7]" />
        <div className="absolute left-[50px] top-[40px] h-[280px] w-[200px]">
          <Pack c={col.c} d={col.d} />
          {[
            { x: 100, y: 80, on: tipA },
            { x: 100, y: 170, on: tipB },
          ].map((h, i) => (
            <span key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: h.x, top: h.y + 20 }}>
              <span className="absolute inset-0 animate-ping rounded-full bg-white/70" />
              <span className="relative block h-4 w-4 rounded-full border-[3px] border-white bg-white/30 shadow" />
            </span>
          ))}
        </div>
        <AnimatePresence>
          {(tipA || tipB) && (
            <motion.div
              key={tipA ? 'a' : 'b'}
              {...pop}
              className="absolute w-[150px] rounded-[12px] bg-white p-3 shadow-[0_20px_40px_-20px_rgba(20,30,70,.5)]"
              style={{ left: 170, top: tipA ? 92 : 190 }}
            >
              <p className="text-[12px] font-semibold">{tipA ? 'Padded 15″ sleeve' : 'Weather-resistant'}</p>
              <p className="mt-0.5 text-[10px] leading-snug text-ink-soft">{tipA ? 'slides out at airport security' : 'made from recycled fabric'}</p>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="absolute left-[330px] top-[48px] right-6">
          <Mono style={{ color: N }}>wander collection</Mono>
          <p className="mt-2 font-serif text-[34px] italic leading-none">Wander 24L</p>
          <p className="mt-2 text-[12px] leading-relaxed text-ink-soft">One bag for the flight, the hostel and the day trip.</p>
          <Mono className="mt-6 text-ink-faint">colour · {col.n}</Mono>
          <div className="mt-2 flex gap-2.5">
            {COLS.map((c) => (
              <motion.span
                key={c.n}
                className="h-7 w-7 rounded-full"
                style={{ background: c.c }}
                animate={{ boxShadow: c.n === col.n ? `0 0 0 2px #fff, 0 0 0 4px ${N}` : '0 0 0 0 rgba(0,0,0,0)' }}
              />
            ))}
          </div>
          <div className="mt-6 rounded-full py-2.5 text-center text-[13px] font-medium text-white" style={{ background: N }}>
            Add to bag · $110
          </div>
        </div>
      </Panel>
      <Pointer
        x={s === 0 ? 300 : s === 1 ? 190 : s === 2 ? 424 : s === 3 ? 458 : 190}
        y={s === 0 ? 420 : s === 1 ? 182 : s >= 2 && s <= 3 ? 296 : 272}
        tap={s >= 1 && s <= 4}
      />
    </Camera>
  )
}

/* ───────────────────────── This Website ───────────────────────── */
function PixelWord({ text, sweep }: { text: string; sweep: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current
    if (!c) return
    const draw = () => {
      const x = c.getContext('2d')!
      x.clearRect(0, 0, c.width, c.height)
      x.font = 'italic 400 15px "ITC Garamond Cond", "EB Garamond", serif'
      x.fillStyle = '#2b2a27'
      x.textBaseline = 'alphabetic'
      x.fillText(text, 1, 15)
    }
    draw()
    document.fonts?.ready.then(draw)
  }, [text])
  return (
    <span className="relative inline-block font-serif italic" style={{ fontSize: 60, lineHeight: 1 }}>
      <span className="opacity-0">{text}</span>
      <canvas ref={ref} width={110} height={20} className="absolute left-0 top-[2px] h-[80px] w-[440px]" style={{ imageRendering: 'pixelated' }} />
      <motion.span
        className="absolute inset-0 bg-[#fbfaf6]"
        initial={false}
        animate={sweep ? { maskPosition: ['-30% 50%', '130% 50%'] } : { maskPosition: '-30% 50%' }}
        transition={{ duration: 1.6, ease: 'easeInOut' }}
        style={{ maskImage: 'radial-gradient(circle, #000 0 40%, transparent 70%)', maskSize: '34% 220%', maskRepeat: 'no-repeat' }}
      />
      <motion.span
        className="absolute inset-0"
        initial={false}
        animate={sweep ? { maskPosition: ['-30% 50%', '130% 50%'] } : { maskPosition: '-30% 50%' }}
        transition={{ duration: 1.6, ease: 'easeInOut' }}
        style={{ maskImage: 'radial-gradient(circle, #000 0 40%, transparent 70%)', maskSize: '34% 220%', maskRepeat: 'no-repeat' }}
      >
        {text}
      </motion.span>
    </span>
  )
}
function Website({ s }: { s: number }) {
  // 0 rest · 1 sweep · 2 to camera · 3 flash · 4 grid · 5 hold
  const zoom = s === 1 ? { s: 1.18, x: 70, y: 10 } : WIDE
  return (
    <Camera zoom={zoom}>
      <Panel style={{ left: 40, top: 34, width: 560, height: 372 }} className="overflow-hidden">
        <div className="flex items-center gap-1.5 border-b border-black/5 bg-white px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
          <span className="ml-3 rounded-full bg-black/[.04] px-3 py-0.5 font-mono text-[9px] text-ink-faint">deliaazhang.github.io/portfolio</span>
        </div>
        <div className="relative h-full bg-[#fbfaf6] [background-image:linear-gradient(rgba(70,62,40,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(70,62,40,.06)_1px,transparent_1px)] [background-size:22px_22px]">
          <AnimatePresence mode="wait">
            {s <= 3 ? (
              <motion.div key="hero" {...pop} className="absolute inset-0 px-8 pt-10">
                <p className="font-mono text-[11px] text-ink-soft">hi, i’m delia!</p>
                <p className="mt-3 text-[52px] font-medium leading-[0.95] tracking-[-0.045em]">I notice the</p>
                <PixelWord text="little things." sweep={s === 1} />
                <motion.div
                  className="absolute right-8 top-16 h-[118px] w-[170px] rounded-[18px] bg-gradient-to-b from-[#e7ecf4] to-[#cfd8e6] p-3 shadow-[0_18px_30px_-18px_rgba(30,40,70,.5)]"
                  animate={{ scale: s === 2 ? [1, 0.96, 1] : 1 }}
                  transition={{ duration: 0.35, delay: s === 2 ? 0.8 : 0 }}
                >
                  <div className="h-full w-[68%] overflow-hidden rounded-[8px] bg-[#1d2230] p-[3px]"><div className="h-full w-full rounded-[5px] bg-[radial-gradient(circle_at_40%_70%,#f4c9a8_0_18%,transparent_19%),linear-gradient(160deg,#9fb8d8,#e8c4b0_60%,#7a5a48)]" /></div>
                  <span className="absolute right-4 top-6 h-6 w-6 rounded-full border-2 border-white/80 bg-[#c7d0de]" />
                  <span className="absolute right-4 top-14 h-6 w-6 rounded-full border-2 border-white/80 bg-[#c7d0de]" />
                </motion.div>
              </motion.div>
            ) : (
              <motion.div key="grid" {...pop} className="absolute inset-0 grid grid-cols-3 gap-3 p-6">
                {['#f6d2b8', '#f8c3cb', '#d3def0', '#cfdcdf', '#c9e6b4', '#d7e0cc'].map((c, i) => (
                  <motion.div
                    key={c}
                    className="rounded-[12px]"
                    style={{ background: c }}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07, ease: soft }}
                  >
                    <div className="m-2.5 h-[60%] rounded-[8px] bg-white/70" />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {s === 3 && (
              <motion.div className="absolute inset-0 bg-white" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0] }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} />
            )}
          </AnimatePresence>
        </div>
      </Panel>
      <Pointer x={s <= 1 ? (s === 1 ? 380 : 120) : 520} y={s <= 1 ? 250 : 170} tap={s === 2} show={s <= 2} />
    </Camera>
  )
}

/* ───────────────────────── registry ───────────────────────── */
const SCENES: Record<string, { C: (p: { s: number }) => ReactNode; durs: number[]; rest: number }> = {
  relay: { C: Relay, durs: [700, 1600, 1000, 1000, 1700, 1500, 1900], rest: 4 },
  wehappy: { C: WeHappy, durs: [800, 1100, 1100, 1300, 2000, 600], rest: 3 },
  correlation: { C: Correlation, durs: [1100, 800, 1500, 1100, 800, 1500, 1100, 800, 1500], rest: 2 },
  arctrail: { C: ArcTrail, durs: [700, 900, 900, 1500, 1500, 1500, 900], rest: 3 },
  roominate: { C: Roominate, durs: [800, 1100, 900, 1200, 2000, 700], rest: 4 },
  skintellect: { C: Skintellect, durs: [700, 900, 900, 1600, 1600, 1700, 800], rest: 4 },
  'herschel-wander': { C: Herschel, durs: [700, 1600, 1100, 1100, 1800, 600], rest: 1 },
  'this-website': { C: Website, durs: [900, 2000, 1300, 500, 1900, 700], rest: 0 },
}

export const hasMotionScene = (slug: string) => slug in SCENES

/** plays while it's on screen; reduced motion shows the key frame */
export function MotionScene({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reduce = useReducedMotion()
  const scene = SCENES[slug]
  const s = useSteps(scene?.durs ?? [1000], !!scene && inView && !reduce, scene?.rest ?? 0)
  if (!scene) return null
  const { C } = scene
  return (
    <div ref={ref} className="absolute inset-0">
      <Stage>
        <C s={s} />
      </Stage>
    </div>
  )
}
