import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { noise, scatter } from './prototypes/correlation'

/**
 * Each project's real screens, layered on its tint and played like a short film:
 * a cursor taps through the flow while a slow "camera" pushes in on the moment
 * that matters and pulls back out.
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

const Mono = ({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) => (
  <p className={`font-mono text-[10px] uppercase tracking-[0.16em] ${className}`} style={style}>
    {children}
  </p>
)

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
  const zoom = ph === 2 ? { s: 1.05, x: 0, y: -4 } : WIDE
  return (
    <Camera zoom={zoom}>
      <div className="absolute left-0 right-0 top-[72px] text-center">
        <Mono className="text-ink-faint">trial {12 + round * 7} · level {level}</Mono>
        <p className="mt-1 text-[20px] font-semibold tracking-[-0.01em]">Which looks more correlated?</p>
      </div>
      <div className="absolute left-[80px] right-[80px] top-[150px] grid grid-cols-2 gap-6">
        <Plot rho={R.a} base={baseA} picked={ph >= 1 && R.pick === 0} label={`r = ${R.a.toFixed(2)}`} show={ph === 2} />
        <Plot rho={R.b} base={baseB} picked={ph >= 1 && R.pick === 1} label={`r = ${R.b.toFixed(2)}`} show={ph === 2} />
      </div>
      <div className="absolute bottom-[26px] left-1/2 flex -translate-x-1/2 items-center gap-3">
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
      <Pointer x={ph === 0 ? 330 : R.pick ? 460 : 180} y={ph === 0 ? 372 : 268} tap={ph === 1} />
    </Camera>
  )
}

/* ───────────────────────── real-screen helpers ───────────────────────── */

/** maps a point on the stage so the camera centres on it */
const zoomTo = (px: number, py: number, s: number, tx = 320, ty = 220) => ({
  s,
  x: tx - (320 + (px - 320) * s),
  y: ty - (220 + (py - 220) * s),
})

/** stacked screens that crossfade to index `i`; optional slow scroll on the live one */
function Shots({ srcs, i, scroll = 0, pos = 'top' }: { srcs: string[]; i: number; scroll?: number; pos?: string }) {
  return (
    <>
      {srcs.map((src, k) => (
        <motion.img
          key={src + k}
          src={src}
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: pos }}
          initial={false}
          animate={{ opacity: k === i ? 1 : 0, scale: k === i ? 1 : 1.015, y: k === i && scroll ? `-${scroll}%` : '0%' }}
          transition={{ opacity: { duration: 0.5 }, scale: { duration: 0.6 }, y: { duration: 2.2, ease } }}
        />
      ))}
    </>
  )
}

const BAR = 20
/** a minimal browser window; its screen is `w × h` below a 20px bar */
function Browser({ x, y, w, h, url, children, z = 1 }: { x: number; y: number; w: number; h: number; url: string; children: ReactNode; z?: number }) {
  return (
    <div
      className="absolute overflow-hidden rounded-[10px] bg-white shadow-[0_0_0_1px_rgba(30,30,40,.06),0_28px_56px_-30px_rgba(30,30,50,.55)]"
      style={{ left: x, top: y, width: w, height: h + BAR, zIndex: z }}
    >
      <div className="flex items-center gap-1 border-b border-black/5 px-2.5" style={{ height: BAR }}>
        <span className="h-[6px] w-[6px] rounded-full bg-[#ff5f57]" />
        <span className="h-[6px] w-[6px] rounded-full bg-[#febc2e]" />
        <span className="h-[6px] w-[6px] rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate rounded-full bg-black/[.04] px-2 py-[1px] font-mono text-[7.5px] text-ink-faint">{url}</span>
      </div>
      <div className="relative overflow-hidden" style={{ height: h }}>
        {children}
      </div>
    </div>
  )
}

/** every phone is the same size, so screens from different projects sit in identical frames */
const PW = 176
const PH = 384
const PY = (H - PH) / 2

/** a phone with a thin bezel around a bare screen */
/** whether the scene is playing (hovered); phones show their launch screen when it isn't */
const Live = createContext(false)

function Device({ x, y = PY, children, z = 2, splash }: { x: number; y?: number; children: ReactNode; z?: number; splash?: ReactNode }) {
  const live = useContext(Live)
  return (
    <div
      className="absolute rounded-[30px] bg-[#1d1d22] p-[5px] shadow-[0_30px_60px_-30px_rgba(20,20,40,.6)]"
      style={{ left: x, top: y, width: PW, height: PH, zIndex: z }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[25px] bg-white">
        {children}
        {splash && (
          <motion.div
            className="absolute inset-0 z-20"
            initial={false}
            animate={{ opacity: live ? 0 : 1, scale: live ? 1.04 : 1 }}
            transition={{ duration: live ? 0.45 : 0.3, delay: live ? 0.25 : 0, ease: soft }}
          >
            {splash}
          </motion.div>
        )}
      </div>
    </div>
  )
}

/** launch screens */
const splashImg = (src: string) => <img src={src} alt="" draggable={false} className="h-full w-full object-cover object-top" />
const SPLASH = {
  relay: (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#f7f4ee]">
      <img src="logos/relay.webp" alt="" className="w-[96px]" />
    </div>
  ),
  wehappy: splashImg('screens/wh-1.webp'),
  roominate: splashImg('screens/room-1.webp'),
  skintellect: splashImg('screens/skin-1.webp'),
}

/* ───────────────────────── Relay (real screens) ───────────────────────── */
function RelayReal({ s }: { s: number }) {
  // 0 ask · 1 make link → steps · 2 send · 3 mom opens · 4 confirm · 5 changing · 6 done
  const B = { x: 22, y: (H - 296) / 2, w: 400, h: 276 }
  const P = { x: 442, y: PY, w: PW, h: PH }
  const compose = s === 0 ? 0 : s === 1 ? 1 : 2
  const phone = s <= 3 ? 0 : s - 3
  const zoom = s >= 3 ? zoomTo(P.x + PW / 2, H / 2, 1.08, 400) : WIDE
  const ptr: [number, number] =
    s === 0 ? [B.x + B.w * 0.12, B.y + BAR + B.h * 0.66] :
    s === 1 ? [B.x + B.w * 0.6, B.y + BAR + B.h * 0.5] :
    s === 2 ? [B.x + B.w * 0.5, B.y + BAR + B.h * 0.61] :
    s === 3 ? [P.x + P.w * 0.5, P.y + P.h * 0.26] :
    s === 4 ? [P.x + P.w * 0.5, P.y + P.h * 0.9] : [P.x + P.w * 0.62, P.y + P.h * 0.72]
  return (
    <Camera zoom={zoom}>
      <Browser {...B} url="relay.to/new">
        <Shots srcs={['relay/compose-0.webp', 'relay/compose-1.webp', 'relay/compose-2.webp']} i={compose} />
      </Browser>
      <Device x={P.x} z={10} splash={SPLASH.relay}>
        <Shots srcs={['relay/screen-0.webp', 'relay/screen-1.webp', 'relay/screen-2.webp', 'relay/screen-3.webp']} i={phone} />
      </Device>
      <Pointer x={ptr[0]} y={ptr[1]} tap={s === 0 || s === 2 || s === 3 || s === 4} show={s <= 4} />
    </Camera>
  )
}

/* ───────────────────────── WeHappy (real screens) ───────────────────────── */
function WeClubReal({ s }: { s: number }) {
  // 0 discover clubs · 1 tap your city · 2 browse by type · 3 zoom on a club card · 4 tap + → create preview
  const live = useContext(Live)
  const P = { x: 104, y: PY, w: PW, h: PH }
  // centred until the first callout appears, then slides left to make room
  const dx = !live || s === 0 ? (W - PW) / 2 - P.x : 0
  const screen = ['weclub/discover-clubs.webp', 'weclub/city-dropdown.webp', 'weclub/discover-clubs.webp', 'weclub/discover-clubs.webp', 'weclub/create-preview.webp']
  const at = (rx: number, ry: number): [number, number] => [P.x + 5 + (PW - 10) * rx, P.y + 5 + (PH - 10) * ry]
  const ptr = [at(0.27, 0.13), at(0.27, 0.13), at(0.67, 0.13), at(0.3, 0.42), at(0.5, 0.94)][s]
  const notes = [
    { n: 1, t: 'Your city, first', d: 'Is it near me?', on: s >= 1 },
    { n: 2, t: 'Browse by type', d: 'Is it for me?', on: s >= 2 },
    { n: 3, t: 'Verified local clubs', d: 'Is it legit?', on: s >= 3 },
    { n: 4, t: 'Shows a club is alive', d: 'Is it worth joining?', on: s >= 3 },
    { n: 5, t: 'Preview before you create', d: 'What am I making?', on: s >= 4 },
  ]
  return (
    <Camera zoom={WIDE}>
      <motion.div className="absolute inset-0" initial={false} animate={{ x: dx }} transition={{ duration: 0.8, ease: soft }}>
        <Device x={P.x} splash={SPLASH.wehappy}>
          <Shots srcs={screen} i={s} />
        </Device>
      </motion.div>
      <div className="absolute" style={{ left: 330, top: (H - 5 * 58) / 2, width: 250 }}>
        {notes.map((n) => (
          <motion.div
            key={n.n}
            className="mb-[14px] flex items-start gap-[10px] rounded-[14px] bg-white px-[12px] py-[9px] shadow-[0_0_0_1px_rgba(30,30,40,.05),0_10px_24px_-14px_rgba(30,30,50,.45)]"
            initial={false}
            animate={{ opacity: live && n.on ? 1 : 0, x: live && n.on ? 0 : 16 }}
            transition={{ duration: 0.5, ease: soft }}
          >
            <span className="mt-[1px] grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-[#e8344e] text-[10px] font-semibold text-white">{n.n}</span>
            <span className="leading-tight">
              <span className="block text-[12.5px] font-semibold text-[#2b2a27]">{n.t}</span>
              <span className="block text-[11px] text-[#5f5c55]">{n.d}</span>
            </span>
          </motion.div>
        ))}
      </div>
      <Pointer x={ptr[0]} y={ptr[1]} tap={s === 1 || s === 2 || s === 4} show={live && s > 0} />
    </Camera>
  )
}

/* ───────────────────────── Arc'Trail (real screens) ───────────────────────── */
function ArcTrailReal({ s }: { s: number }) {
  // 0 home · 1 collaborations · 2 create account (zoom) · 3 collaborators · 4 how it works card
  const B = { x: 70, y: (H - 340) / 2 + 6, w: 500, h: 320 }
  const shots = ['screens/arc-1.webp', 'screens/arc-2.webp', 'screens/arc-4.webp', 'screens/arc-3.webp', 'screens/arc-3.webp']
  const zoom = s === 2 ? zoomTo(B.x + B.w * 0.72, B.y + BAR + B.h * 0.45, 1.35) : s === 3 ? zoomTo(B.x + B.w * 0.5, B.y + BAR + B.h * 0.45, 1.12) : WIDE
  const ptr: [number, number] =
    s === 0 ? [B.x + B.w * 0.24, B.y + BAR + B.h * 0.09] :
    s === 1 ? [B.x + B.w * 0.5, B.y + BAR + B.h * 0.7] :
    s === 2 ? [B.x + B.w * 0.75, B.y + BAR + B.h * 0.42] : [B.x + B.w * 0.55, B.y + BAR + B.h * 0.4]
  return (
    <Camera zoom={zoom}>
      <Browser {...B} url="arctrail.ca/collaborations">
        <Shots srcs={shots} i={s} />
      </Browser>
      <AnimatePresence>
        {s === 4 && (
          <motion.div
            className="absolute z-10 overflow-hidden rounded-[12px] shadow-[0_30px_60px_-28px_rgba(20,40,50,.6)]"
            style={{ left: 330, top: 210, width: 280, height: 187 }}
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.6, ease: soft }}
          >
            <img src="screens/arc-6.webp" alt="" className="h-full w-full object-cover" />
          </motion.div>
        )}
      </AnimatePresence>
      <Pointer x={ptr[0]} y={ptr[1]} tap={s <= 2} show={s <= 3} />
    </Camera>
  )
}

/* ───────────────────────── roominate (real screens) ───────────────────────── */
function RoominateReal({ s }: { s: number }) {
  // 0 dashboard · 1 alerts · 2 tap clean dishes · 3 lands on roommate · 4 zoom · 5 expenses
  const live = useContext(Live)
  const A = { x: 120, y: PY, w: PW, h: PH }
  const Bp = { x: 344, y: PY, w: PW, h: PH }
  const a = s === 0 ? 0 : 1
  const b = s >= 5 ? 1 : 0
  const zoom = s === 4 ? zoomTo(Bp.x + PW / 2, H / 2, 1.1) : WIDE
  const ptr: [number, number] =
    s === 0 ? [A.x + A.w * 0.55, A.y + A.h * 0.88] :
    s <= 2 ? [A.x + A.w * 0.26, A.y + A.h * 0.5] : [Bp.x + Bp.w * 0.3, Bp.y + 172]
  return (
    <Camera zoom={zoom}>
      {/* still: one phone + a few cards from the app; hover: the cards clear and the roommate’s phone slides out */}
      {[
        { src: 'screens/room-card-rent.webp', x: 70, y: 52, w: 210, r: -4, d: 0 },
        { src: 'screens/room-card-monday.webp', x: 120, y: 214, w: 200, r: 3, d: 0.05 },
        { src: 'screens/room-card-alerts.webp', x: 58, y: 318, w: 214, r: -2, d: 0.1 },
      ].map((c) => (
        <motion.img
          key={c.src}
          src={c.src}
          alt=""
          draggable={false}
          className="absolute z-[1] rounded-[14px] shadow-[0_22px_40px_-22px_rgba(20,70,60,.55)]"
          style={{ left: c.x, top: c.y, width: c.w }}
          initial={false}
          animate={{ opacity: live ? 0 : 1, x: live ? -24 : 0, rotate: c.r }}
          transition={{ duration: 0.5, delay: live ? 0 : 0.2 + c.d, ease: soft }}
        />
      ))}
      <motion.div className="absolute inset-0 z-[3]" initial={false} animate={{ x: live ? 0 : 224 }} transition={{ duration: 0.7, ease }}>
        <Device x={A.x} splash={SPLASH.roominate}>
          <Shots srcs={['screens/room-4.webp', 'screens/room-3.webp']} i={a} />
          <AnimatePresence>
            {s >= 2 && s <= 3 && (
              <motion.div {...pop} className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#2f7d6a] px-3 py-1.5 text-[10px] font-medium text-white shadow-lg">
                ✓ sent anonymously
              </motion.div>
            )}
          </AnimatePresence>
        </Device>
      </motion.div>
      <motion.div className="absolute inset-0" initial={false} animate={{ opacity: live ? 1 : 0 }} transition={{ duration: 0.5, delay: live ? 0.25 : 0 }}>
        <Device x={Bp.x} splash={SPLASH.roominate}>
          <Shots srcs={['screens/room-5.webp', 'screens/room-6.webp']} i={b} />
          <AnimatePresence>
            {s >= 3 && s <= 4 && (
              <motion.div
                className="absolute left-2 right-2 top-[70px] rounded-[14px] bg-white/95 p-2.5 shadow-[0_16px_30px_-12px_rgba(20,60,50,.5)]"
                initial={{ y: -90, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              >
                <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-ink-faint">roominate · now</p>
                <p className="mt-1 text-[11px] font-semibold">Clean dishes 🍽</p>
                <p className="text-[9.5px] text-ink-soft">a roommate sent you an alert</p>
                {s === 4 && (
                  <motion.div {...pop} className="mt-1.5 inline-block rounded-full bg-[#2f7d6a] px-2 py-0.5 text-[9px] font-medium text-white">
                    👍 on it
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </Device>
      </motion.div>
      <Pointer x={ptr[0]} y={ptr[1]} tap={s === 0 || s === 2 || s === 4} show={live && s !== 3 && s <= 4} />
    </Camera>
  )
}

/* ───────────────────────── skintellect (real screens) ───────────────────────── */
function SkintellectReal({ s }: { s: number }) {
  // 0 sign in · 1 concerns · 2 pick · 3 scan · 4 routine (zoom) · 5 home
  const F = { x: 87, y: (H - 290) / 2, w: 250, h: 290 }
  const P = { x: 377, y: PY, w: PW, h: PH }
  const shots = ['screens/skin-1.webp', 'screens/skin-2.webp', 'screens/skin-2.webp', 'screens/skin-4.webp', 'screens/skin-5.webp', 'screens/skin-6.webp']
  const zoom = s === 4 ? zoomTo(P.x + PW / 2, H / 2, 1.1, 380) : WIDE
  const ptr: [number, number] =
    s <= 1 ? [P.x + P.w * 0.5, P.y + P.h * 0.24] : s === 2 ? [P.x + P.w * 0.5, P.y + P.h * 0.34] : [P.x + P.w * 0.5, P.y + P.h * 0.8]
  return (
    <Camera zoom={zoom}>
      <div className="absolute overflow-hidden rounded-[18px] shadow-[0_30px_60px_-30px_rgba(40,60,30,.55)]" style={{ left: F.x, top: F.y, width: F.w, height: F.h }}>
        <img src="screens/skin-face.webp" alt="" className="h-full w-full object-cover" />
        <motion.div
          className="absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-white/60 to-transparent"
          animate={s === 3 ? { top: ['-15%', '100%', '-15%'] } : { top: '-15%' }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        />
        <motion.div className="absolute inset-0 bg-[#eef0e6]" animate={{ opacity: s === 3 ? 0 : 0.35 }} transition={{ duration: 0.5 }} />
      </div>
      <Device x={P.x} splash={SPLASH.skintellect}>
        <Shots srcs={shots} i={s} scroll={s === 4 ? 8 : 0} />
      </Device>
      <Pointer x={ptr[0]} y={ptr[1]} tap={s === 1 || s === 2} show={s >= 1 && s <= 2} />
    </Camera>
  )
}

/* ───────────────────────── Herschel Wander (real screens) ───────────────────────── */
function HerschelReal({ s }: { s: number }) {
  // 0 site · 1 sketch 1 · 2 sketch 2 · 3 sketch 3 · 4 features (zoom) · 5 keychain
  const B = { x: 26, y: 88, w: 410, h: 262 }
  const K = { x: 424, y: 70, w: 190, h: 240 }
  const sketch = s <= 1 ? 0 : s === 2 ? 1 : s === 3 ? 2 : s === 4 ? 2 : 3
  const zoom = s === 4 ? zoomTo(260, 320, 1.15) : WIDE
  return (
    <Camera zoom={zoom}>
      <Browser {...B} url="herschel.com/wander">
        <Shots srcs={['screens/her-1.webp']} i={0} />
      </Browser>
      <div className="absolute z-10 overflow-hidden rounded-[12px] bg-[#0b2556] shadow-[0_30px_60px_-28px_rgba(10,20,60,.7)]" style={{ left: K.x, top: K.y, width: K.w, height: K.h }}>
        <Shots srcs={['screens/prod-1.webp', 'screens/prod-2.webp', 'screens/prod-3.webp', 'screens/prod-6.webp']} i={sketch} pos="center" />
        <p className="absolute bottom-2 left-3 font-mono text-[8px] uppercase tracking-[0.16em] text-white/70">wander · sketch {sketch + 1}</p>
      </div>
      <AnimatePresence>
        {s === 4 && (
          <motion.div
            className="absolute z-20 overflow-hidden rounded-[12px] shadow-[0_30px_60px_-28px_rgba(10,20,60,.6)]"
            style={{ left: 110, top: 220, width: 300, height: 200 }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.6, ease: soft }}
          >
            <img src="screens/her-4.webp" alt="" className="h-full w-full object-cover" />
          </motion.div>
        )}
      </AnimatePresence>
      <Pointer x={s === 0 ? 200 : K.x + K.w * 0.55} y={s === 0 ? 400 : K.y + K.h * 0.45} tap={s >= 1 && s <= 3} show={s <= 3} />
    </Camera>
  )
}

/* ───────────────────────── This Website (real screens) ───────────────────────── */
function WebsiteReal({ s }: { s: number }) {
  // 0 entrance · 1 hero · 2 sketch ↔ build wipe (zoom) · 3 projects · 4 gallery
  const B = { x: 60, y: (H - 345) / 2 + 6, w: 520, h: 325 }
  const live = s === 0 ? 0 : s <= 2 ? 1 : s === 3 ? 2 : 3
  const sketch = 'site/sketch-hero.webp'
  const wipe = s === 2
  const zoom = s === 2 ? zoomTo(B.x + B.w * 0.4, B.y + 170, 1.1) : WIDE
  return (
    <Camera zoom={zoom}>
      <Browser {...B} url="deliaazhang.github.io/portfolio">
        <Shots srcs={['site/entrance.webp', 'site/hero.webp', 'site/projects.webp', 'site/gallery.webp']} i={live} />
        <AnimatePresence>
          {wipe && (
            <motion.div
              key={sketch}
              className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-white bg-[#faf8f2]"
              initial={{ width: '0%' }}
              animate={{ width: ['0%', '62%', '38%'] }}
              exit={{ width: '0%' }}
              transition={{ duration: 1.8, ease }}
            >
              <img src={sketch} alt="" className="h-full max-w-none object-cover object-left-top" style={{ width: B.w }} />
              <span className="absolute right-2 top-2 rounded-full bg-ink px-2 py-0.5 font-mono text-[7.5px] uppercase tracking-[0.14em] text-paper">sketch</span>
            </motion.div>
          )}
        </AnimatePresence>
      </Browser>
      <Pointer x={s === 0 ? B.x + B.w * 0.5 : B.x + B.w * 0.4} y={s === 0 ? B.y + BAR + B.h * 0.5 : B.y + 260} tap={s === 0} show={s === 0} />
    </Camera>
  )
}

/* ───────────────────────── registry ───────────────────────── */
const SCENES: Record<string, { C: (p: { s: number }) => ReactNode; durs: number[]; rest: number }> = {
  relay: { C: RelayReal, durs: [1300, 1600, 1500, 1300, 1600, 1200, 1800], rest: 1 },
  wehappy: { C: WeClubReal, durs: [1100, 1500, 1500, 2000, 1900], rest: 0 },
  correlation: { C: Correlation, durs: [1100, 800, 1500, 1100, 800, 1500, 1100, 800, 1500], rest: 0 },
  arctrail: { C: ArcTrailReal, durs: [1400, 1500, 1800, 1700, 2000], rest: 0 },
  roominate: { C: RoominateReal, durs: [1300, 1100, 1200, 1300, 1800, 1500], rest: 1 },
  skintellect: { C: SkintellectReal, durs: [1100, 1000, 1100, 1800, 2200, 1400], rest: 2 },
  'herschel-wander': { C: HerschelReal, durs: [1300, 1100, 1100, 1100, 2200, 1200], rest: 1 },
  'this-website': { C: WebsiteReal, durs: [1300, 1300, 2200, 1300, 2200], rest: 1 },
}


export const hasMotionScene = (slug: string) => slug in SCENES

/** each project's own mark, pinned in the corner so the brand is always there */
const icon = 'h-[20px] w-[20px] shrink-0 rounded-[5px] object-cover'
const label = 'text-[12.5px] font-semibold leading-none tracking-[-0.01em]'
const BADGES: Record<string, ReactNode> = {
  relay: <img src="logos/relay.webp" alt="Relay" className="h-[15px] w-auto" />,
  wehappy: (
    <>
      <img src="logos/wehappy.webp" alt="" className={icon} />
      <span className={label} style={{ color: '#ff2a4d' }}>WeHappy</span>
    </>
  ),
  correlation: (
    <>
      <img src="logos/viscog.webp" alt="" className={icon} />
      <span className={label} style={{ color: '#1c4f8f' }}>Visual Cognition Lab</span>
    </>
  ),
  arctrail: (
    <>
      <img src="logos/arctrail-bird.webp" alt="" className="h-[18px] w-auto" />
      <span className="text-[12.5px] uppercase leading-none tracking-[0.08em] text-[#2b2f30]" style={{ fontFamily: '"EB Garamond", serif' }}>Arc’Trail</span>
    </>
  ),
  roominate: (
    <>
      <img src="logos/roominate.webp" alt="" className={icon} />
      <span className={label} style={{ color: '#2f7d6a' }}>roominate</span>
    </>
  ),
  skintellect: (
    <span className="text-[17px] leading-none tracking-[0.01em] text-[#5f7f56]" style={{ fontFamily: '"EB Garamond", serif', fontStyle: 'normal' }}>skintellect</span>
  ),
  'herschel-wander': (
    <span className="flex items-baseline gap-1.5 leading-none text-[#0b2556]">
      <span className="font-serif text-[16px] italic">Wander</span>
      <span className="font-mono text-[8.5px] uppercase tracking-[0.16em]">by Herschel</span>
    </span>
  ),
  'this-website': (
    <span className="font-mono text-[9.5px] uppercase leading-none tracking-[0.18em] text-ink">
      delia zhang <span className="text-ink-faint">/</span> 张蕊舒
    </span>
  ),
}

function Badge({ slug }: { slug: string }) {
  const b = BADGES[slug]
  if (!b) return null
  return (
    <div className="absolute left-[16px] top-[14px] z-50 flex h-[32px] items-center gap-[7px] rounded-full bg-white/95 px-[12px] shadow-[0_0_0_1px_rgba(30,30,40,.05),0_8px_20px_-10px_rgba(30,30,50,.4)]">
      {b}
    </div>
  )
}

/**
 * Sits on its key frame until you hover it, then plays.
 * While it's still, every phone shows its app's launch screen (the logo); hovering opens the app.
 * Touch screens have no hover, so there it plays while it's in the middle of the screen.
 */
export function MotionScene({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState(false)
  const [coarse] = useState(() => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches)
  const inView = useInView(ref, { margin: '-30% 0px -30% 0px' })
  const reduce = useReducedMotion()
  const scene = SCENES[slug]
  const playing = !!scene && !reduce && (coarse ? inView : hover)
  const s = useSteps(scene?.durs ?? [1000], playing, scene?.rest ?? 0)
  if (!scene) return null
  const { C } = scene
  return (
    <div
      ref={ref}
      className="absolute inset-0"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setHover(false)}
    >
      <Live.Provider value={playing}>
        <Stage>
          <C s={s} />
          <Badge slug={slug} />
        </Stage>
      </Live.Provider>
    </div>
  )
}
