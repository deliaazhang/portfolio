import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const INK = '#13263F'
const ORANGE = '#F47A20'
const SKY = '#7CC8F2'

type Lang = 'zh' | 'en'
const TASKS = [
  {
    id: 'fb',
    chip: 'Facebook friends-only',
    ask: 'Make her Facebook posts friends-only',
    code: 'k8f2q',
    title: { en: 'Make future Facebook posts friends-only', zh: '以后的 Facebook 帖子只给好友看' },
    steps: {
      en: ['Open Settings & privacy → Privacy', 'Set “Who can see your future posts?” to Friends', 'Leave older posts as they are'],
      zh: ['打开 设置和隐私 → 隐私', '把“谁可以看到你以后的帖子”改成“好友”', '以前的帖子保持不变'],
    },
    done: { en: 'Only friends can see your future posts now.', zh: '你以后的帖子现在只有好友能看到。' },
  },
  {
    id: 'text',
    chip: 'Bigger text',
    ask: 'Make the text bigger on her phone',
    code: 'b4t9x',
    title: { en: 'Make the text on your phone bigger', zh: '把手机上的字调大' },
    steps: {
      en: ['Open Settings → Display', 'Set text size to Large', 'Keep everything else the same'],
      zh: ['打开 设置 → 显示', '把字体大小调成“大”', '其他设置保持不变'],
    },
    done: { en: 'The text on your phone is bigger now.', zh: '手机上的字已经变大了。' },
  },
  {
    id: 'spam',
    chip: 'Block a spam number',
    ask: 'Block the number that keeps calling her',
    code: 'p2m7d',
    title: { en: 'Block a spam caller', zh: '屏蔽骚扰电话' },
    steps: {
      en: ['Open Phone → Recents', 'Tap the number → Block', 'Report it as spam'],
      zh: ['打开 电话 → 最近通话', '点这个号码 → 屏蔽', '举报为骚扰电话'],
    },
    done: { en: 'That number can’t call you anymore.', zh: '这个号码不能再打给你了。' },
  },
]

type Stage = 'write' | 'made' | 'sent' | 'open' | 'doing' | 'done'

export function RelayLink() {
  const [task, setTask] = useState(TASKS[0])
  const [stage, setStage] = useState<Stage>('write')
  const [lang, setLang] = useState<Lang>('zh')
  const [ticks, setTicks] = useState(0)
  const timers = useRef<number[]>([])
  const clear = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }
  useEffect(() => clear, [])

  const pick = (t: (typeof TASKS)[number]) => {
    clear()
    setTask(t)
    setStage('write')
  }
  const approve = () => {
    setStage('doing')
    setTicks(0)
    ;[1, 2, 3].forEach((k) => timers.current.push(window.setTimeout(() => setTicks(k), 450 * k)))
    timers.current.push(window.setTimeout(() => setStage('done'), 1700))
  }
  const reset = () => {
    clear()
    setStage('write')
  }

  const made = stage !== 'write'
  const zh = lang === 'zh'

  return (
    <div className="relative overflow-hidden rounded-[22px] bg-[#F7F5F0] px-4 py-7 font-sans text-[#13263F] shadow-[0_30px_60px_-36px_rgba(19,38,63,.5)] ring-1 ring-[#13263F]/10 sm:px-8">
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1.15fr)_auto]">
        {/* sender: the web app */}
        <div className="overflow-hidden rounded-[16px] bg-[#FFFDF9] shadow-[0_18px_40px_-24px_rgba(19,38,63,.35)]">
          <div className="flex items-center justify-between border-b border-[#E8E3DA] px-4 py-3">
            <span className="flex items-center gap-2 text-[1rem] font-black italic tracking-[-0.03em]">
              <Mark w={34} /> relay
            </span>
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#7A8799]">new link · for mom</span>
          </div>
          <div className="p-4 sm:p-5">
            <p className="text-[1.35rem] font-semibold tracking-[-0.02em]">What does Mom need?</p>
            <div className="mt-3 min-h-[3.2rem] rounded-[12px] border-[1.5px] border-[#13263F] px-3.5 py-3 text-[0.95rem]">
              <motion.span key={task.id} initial={{ clipPath: 'inset(0 100% 0 0)' }} animate={{ clipPath: 'inset(0 0% 0 0)' }} transition={{ duration: 0.8, ease: 'linear' }} className="inline-block">
                {task.ask}
              </motion.span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {TASKS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => pick(t)}
                  aria-pressed={task.id === t.id}
                  className={`rounded-full border px-3 py-1.5 text-[0.75rem] transition ${task.id === t.id ? 'border-[#13263F] bg-[#13263F] text-[#F7F5F0]' : 'border-[#DCD6CC] text-[#4E5D72] hover:border-[#13263F]'}`}
                >
                  {t.chip}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {!made ? (
                <motion.div key="btn" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-5 flex items-center gap-3">
                  <button type="button" onClick={() => setStage('made')} className="rounded-full px-5 py-2.5 text-[0.85rem] font-semibold transition hover:brightness-105" style={{ background: ORANGE, color: INK }}>
                    Make link →
                  </button>
                  <span className="text-[0.75rem] text-[#7A8799]">Mom reads in 中文</span>
                </motion.div>
              ) : (
                <motion.div key="out" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-5">
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#7A8799]">{task.steps.en.length} steps · about 20 seconds</p>
                  <ol className="mt-2">
                    {task.steps.en.map((s, j) => (
                      <motion.li key={s} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + j * 0.12 }} className="flex gap-3 border-t border-[#EEE8DF] py-2 text-[0.85rem]">
                        <span className="font-mono text-[0.72rem]" style={{ color: ORANGE }}>0{j + 1}</span>
                        {s}
                      </motion.li>
                    ))}
                  </ol>
                  <div className="mt-3 flex items-center gap-2 rounded-full border border-[#DCD6CC] py-1.5 pl-4 pr-1.5">
                    <span className="flex-1 truncate font-mono text-[0.8rem] text-[#155A86]">relay.to/{task.code}</span>
                    <button
                      type="button"
                      onClick={() => stage === 'made' && setStage('sent')}
                      disabled={stage !== 'made'}
                      className="rounded-full bg-[#13263F] px-4 py-2 text-[0.75rem] text-[#F7F5F0] transition disabled:opacity-40"
                    >
                      {stage === 'made' ? 'Send to Mom' : 'Sent ✓'}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* receiver: mom's phone */}
        <div className="mx-auto flex flex-col items-center gap-3">
          <div className="w-[min(250px,70vw)] rounded-[38px] bg-[#13263F] p-[8px] shadow-[0_24px_44px_-20px_rgba(19,38,63,.55)]">
            <div className="relative aspect-[9/18.5] overflow-hidden rounded-[30px] bg-[#F7F5F0]">
              <span className="absolute left-1/2 top-2 z-20 h-[18px] w-[34%] -translate-x-1/2 rounded-full bg-[#13263F]" />
              <AnimatePresence mode="wait">
                {(stage === 'write' || stage === 'made') && (
                  <Screen k="wait">
                    <p className="mt-16 text-center font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#7A8799]">whatsapp · 女儿</p>
                    <p className="mt-24 text-center text-[0.75rem] text-[#7A8799]">{made ? 'tap “Send to Mom”' : 'make a link first'}</p>
                  </Screen>
                )}
                {stage === 'sent' && (
                  <Screen k="chat">
                    <p className="mt-11 text-center font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[#4E5D72]">whatsapp · 女儿</p>
                    <motion.div initial={{ opacity: 0, y: 14, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 24 }} className="mx-3 mt-4 rounded-[14px] bg-[#FDE7D4] p-2.5 text-[0.7rem] leading-snug">
                      Mom, tap this. It shows you every step first.
                      <button type="button" onClick={() => setStage('open')} className="mt-2 flex w-full items-center gap-2 rounded-[10px] bg-white p-2 text-left transition hover:shadow-md">
                        <Mark w={30} />
                        <span className="min-w-0">
                          <b className="block truncate text-[0.66rem] font-semibold">{task.title.zh}</b>
                          <span className="text-[0.62rem] text-[#155A86]">relay.to/{task.code}</span>
                        </span>
                      </button>
                    </motion.div>
                    <p className="mt-3 text-center text-[0.62rem] text-[#7A8799]">tap the link ↑</p>
                  </Screen>
                )}
                {stage === 'open' && (
                  <Screen k="open">
                    <div className="flex items-center justify-between px-3.5 pt-9">
                      <Mark w={32} />
                      <button type="button" onClick={() => setLang(zh ? 'en' : 'zh')} className="font-mono text-[0.6rem]" aria-label="Switch language">
                        <b className={zh ? '' : 'font-normal text-[#7A8799]'}>中文</b> · <b className={zh ? 'font-normal text-[#7A8799]' : ''}>EN</b>
                      </button>
                    </div>
                    <p className="mt-3 px-3.5 text-[0.6rem] text-[#7A8799]">{zh ? '女儿发来的帮助' : 'Help from your daughter'}</p>
                    <p className="px-3.5 text-[0.95rem] font-semibold leading-tight">{task.title[lang]}</p>
                    <div className="mt-2.5 space-y-1.5 px-3">
                      {task.steps[lang].map((s, j) => (
                        <div key={s} className="rounded-[10px] bg-white p-2 text-[0.64rem] leading-snug">
                          <span className="mr-1.5 font-semibold" style={{ color: ORANGE }}>{j + 1}</span>
                          {s}
                        </div>
                      ))}
                    </div>
                    <div className="absolute inset-x-3 bottom-4">
                      <p className="mb-1.5 text-center text-[0.55rem] text-[#7A8799]">{zh ? '只会改这一个设置，随时可以撤销。' : 'Only this one setting changes. Undo anytime.'}</p>
                      <button type="button" onClick={approve} className="w-full rounded-[12px] py-2.5 text-[0.8rem] font-semibold" style={{ background: ORANGE }}>
                        {zh ? '确认修改' : 'Approve'}
                      </button>
                    </div>
                  </Screen>
                )}
                {stage === 'doing' && (
                  <Screen k="doing">
                    <div className="flex h-full flex-col justify-center gap-3 px-5">
                      <p className="mb-2 text-center text-[0.95rem] font-semibold">{zh ? '正在修改…' : 'Working on it…'}</p>
                      {(zh ? ['打开设置', '修改中', '检查完成'] : ['Opening settings', 'Changing it', 'Checking it saved']).map((s, j) => (
                        <div key={s} className="flex items-center gap-2.5 text-[0.7rem]">
                          <motion.span animate={{ scale: ticks > j ? 1 : 0.4, opacity: ticks > j ? 1 : 0.25 }} className="grid h-5 w-5 place-items-center rounded-full text-[0.6rem]" style={{ background: SKY }}>
                            ✓
                          </motion.span>
                          {s}
                        </div>
                      ))}
                    </div>
                  </Screen>
                )}
                {stage === 'done' && (
                  <Screen k="done">
                    <div className="flex h-full flex-col items-center justify-center gap-2.5 px-4 text-center">
                      <motion.span initial={{ scale: 0.3 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 320, damping: 14 }} className="grid h-16 w-16 place-items-center rounded-full" style={{ background: ORANGE }}>
                        <svg width="30" height="30" viewBox="0 0 48 48"><path d="M12 25l8 8 16-18" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </motion.span>
                      <p className="text-[1.4rem] font-black italic">{zh ? '完成了！' : 'Done!'}</p>
                      <p className="text-[0.7rem] leading-snug text-[#4E5D72]">{task.done[lang]}</p>
                      <button type="button" onClick={reset} className="mt-1 rounded-full border border-[#DCD6CC] px-3 py-1 text-[0.62rem]">
                        {zh ? '撤销 · 再试一次' : 'Undo · try again'}
                      </button>
                    </div>
                  </Screen>
                )}
              </AnimatePresence>
            </div>
          </div>
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[#4E5D72]">mom’s phone</p>
        </div>
      </div>
    </div>
  )
}

function Screen({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <motion.div key={k} className="absolute inset-0" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
      {children}
    </motion.div>
  )
}

function Mark({ w }: { w: number }) {
  return (
    <svg width={w} height={(w * 90) / 240} viewBox="0 0 240 90" aria-hidden className="shrink-0">
      <rect x="0" y="22" width="34" height="9" rx="4.5" fill={ORANGE} />
      <rect x="10" y="39" width="28" height="9" rx="4.5" fill={ORANGE} />
      <rect x="18" y="56" width="20" height="9" rx="4.5" fill={ORANGE} />
      <rect x="48" y="12" width="104" height="40" rx="20" fill={ORANGE} />
      <rect x="104" y="40" width="104" height="40" rx="20" fill={SKY} />
    </svg>
  )
}
