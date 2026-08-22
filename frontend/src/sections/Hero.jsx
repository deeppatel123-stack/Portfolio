import { motion, useReducedMotion } from 'framer-motion'
import { SiDjango, SiNodedotjs, SiReact } from 'react-icons/si'
import { ArrowUpRight, FileText, Send } from 'lucide-react'
import { SITE } from '../data/site'

const FRAGMENTS = [
  { text: 'DJANGO', x: '2%', y: '18%', size: 'text-3xl', accent: true, delay: 0 },
  { text: 'SPRING BOOT', x: '84%', y: '24%', size: 'text-2xl', accent: false, delay: 1.2 },
  { text: 'NODE.JS', x: '80%', y: '72%', size: 'text-2xl', accent: false, delay: 2.1 },
  { text: 'MONGODB', x: '4%', y: '76%', size: 'text-xl', accent: false, delay: 3 }
]

const CODE_LINES = [
  {
    n: '01',
    tokens: [
      { t: 'const', c: 'text-mint' },
      { t: ' build ', c: 'text-ink' },
      { t: '= ', c: 'text-ink-faint' },
      { t: '()', c: 'text-ink-faint' },
      { t: ' =>', c: 'text-ink-faint' },
      { t: ' {', c: 'text-ink-faint' }
    ]
  },
  {
    n: '02',
    tokens: [
      { t: '  return ', c: 'text-mint' },
      { t: '"practical software"', c: 'text-violet' },
      { t: ';', c: 'text-ink-faint' }
    ]
  },
  { n: '03', tokens: [{ t: '};', c: 'text-ink-faint' }] }
]

const PANEL_TECH = [
  { icon: SiReact, label: 'React', color: '#61DAFB' },
  { icon: SiNodedotjs, label: 'Node.js', color: '#5FA04E' },
  { icon: SiDjango, label: 'Django', color: '#44B78B' }
]

function CodeWorkspace() {
  const reduceMotion = useReducedMotion()

  const softFade = (delay) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 6 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.45, delay, ease: 'easeOut' }
  })

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group/ws mx-auto w-full max-w-[420px]"
      role="img"
      aria-label="Developer workspace showing a small JavaScript snippet"
    >
      <div className="rounded-2xl bg-gradient-to-b from-mint/25 via-surface-line2 to-surface-line2 p-px shadow-lift transition-all duration-300 group-hover/ws:-translate-y-1 group-hover/ws:from-mint/40 group-hover/ws:shadow-[0_20px_50px_-18px_rgba(16,18,22,0.5)] dark:group-hover/ws:shadow-[0_20px_50px_-18px_rgba(0,0,0,0.65)]">
        <div className="relative overflow-hidden rounded-[15px] bg-gradient-to-b from-[#16181D] to-[#101216]">
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-mint/30 to-transparent"
          />

          <div className="flex items-center gap-1.5 border-b border-surface-line/80 px-4 py-3">
            <span className="h-2 w-2 rounded-full bg-surface-line2" />
            <span className="h-2 w-2 rounded-full bg-surface-line2" />
            <span className="h-2 w-2 rounded-full bg-mint-dim" />
            <span className="ml-3 font-mono text-[9px] text-ink-faint">deep.dev</span>
            <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.25em] text-ink-faint">
              workspace
            </span>
          </div>

          <div className="relative px-4 py-5 sm:px-5">
            <span
              aria-hidden
              className="absolute bottom-5 left-0 top-5 w-px bg-gradient-to-b from-mint/50 via-violet/30 to-transparent"
            />
            <div className="overflow-x-auto font-mono text-[12.5px] leading-[1.9] sm:text-[13px]">
              {CODE_LINES.map((line, li) => (
                <motion.p key={line.n} {...softFade(0.35 + li * 0.14)} className="flex whitespace-pre">
                  <span className="w-7 shrink-0 select-none pr-3 text-right text-[10px] leading-[2.35] text-ink-faint/70">
                    {line.n}
                  </span>
                  <span>
                    {line.tokens.map((token, ti) => (
                      <span key={ti} className={token.c}>
                        {token.t}
                      </span>
                    ))}
                  </span>
                </motion.p>
              ))}
              <motion.p {...softFade(0.85)} className="flex whitespace-pre">
                <span className="w-7 shrink-0 select-none pr-3 text-right text-[10px] leading-[2.35] text-ink-faint/70">
                  04
                </span>
                <span aria-hidden className="inline-block h-[14px] w-[7px] translate-y-[6px] animate-blink bg-mint" />
              </motion.p>
            </div>
          </div>

          <div className="border-t border-surface-line/80 px-5 py-3.5">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {PANEL_TECH.map((tech, i) => (
                <motion.span
                  key={tech.label}
                  {...softFade(0.75 + i * 0.1)}
                  className="group/tl flex cursor-default items-center gap-1.5 transition-transform duration-200 hover:scale-105"
                >
                  <tech.icon
                    size={13}
                    style={{ color: tech.color }}
                    className="transition-all duration-200 group-hover/tl:scale-110 group-hover/tl:brightness-125"
                  />
                  <span className="font-mono text-[11px] font-medium text-ink-muted transition-colors duration-200 group-hover/tl:text-ink">
                    {tech.label}
                  </span>
                </motion.span>
              ))}
            </div>
          </div>

          <div className="border-t border-surface-line/80 px-5 py-3">
            <motion.p
              {...softFade(1.05)}
              className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-50" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
              </span>
              Building · Learning · Shipping
            </motion.p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const reduceMotion = useReducedMotion()

  const fade = (delay) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }
  })

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden py-14 sm:py-16"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-52 left-1/3 h-[30rem] w-[40rem] -translate-x-1/2 rounded-full bg-mint/[0.09] blur-3xl dark:bg-mint/[0.06]"
      />

      {FRAGMENTS.map((f) => (
        <motion.span
          key={f.text}
          aria-hidden
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: f.delay }}
          className="pointer-events-none absolute hidden select-none font-mono font-bold tracking-[0.3em] lg:block"
          style={{ left: f.x, top: f.y }}
        >
          <motion.span
            className={`inline-block blur-[2px] ${f.size} ${
              f.accent
                ? 'text-mint-dim/[0.08] dark:text-mint/[0.08]'
                : 'text-carbon/[0.04] dark:text-ink/[0.05]'
            }`}
            animate={
              reduceMotion
                ? undefined
                : { y: [0, -10, 0], transition: { duration: 9, repeat: Infinity, ease: 'easeInOut' } }
            }
          >
            {f.text}
          </motion.span>
        </motion.span>
      ))}

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.55fr_1fr] lg:gap-14">
        <div>
          <motion.p {...fade(0)} className="kicker">
            <span className="text-mint-dim dark:text-mint">01</span> · SOFTWARE ENGINEER
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            className="mt-6 font-display text-[clamp(2.6rem,6.5vw,4.5rem)] font-bold leading-[0.98] tracking-tight text-carbon dark:text-ink"
          >
            Deep Patel
          </motion.h1>

          <motion.p
            {...fade(0.14)}
            className="mt-5 font-display text-2xl font-semibold leading-snug tracking-tight text-carbon sm:text-3xl dark:text-ink"
          >
            Full Stack Developer building{' '}
            <span className="text-gradient">practical software.</span>
          </motion.p>

          <motion.p
            {...fade(0.2)}
            className="mt-3 font-mono text-sm tracking-wide text-ink-faint"
          >
            <span className="text-mint-dim dark:text-mint">MERN</span> ·{' '}
            <span className="text-mint-dim dark:text-mint">Django</span> ·{' '}
            <span className="text-mint-dim dark:text-mint">Spring Boot</span> · Machine Learning
          </motion.p>

          <motion.div {...fade(0.25)} className="mt-6">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-mint-dim/30 bg-mint-soft px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-carbon dark:border-mint/25 dark:bg-mint/[0.07] dark:text-ink">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
              </span>
              <span className="text-mint-dim dark:text-mint">Open&nbsp;to</span>
              software internships &amp; full-time roles
            </p>
          </motion.div>

          <motion.p
            {...fade(0.31)}
            className="mt-6 max-w-2xl leading-relaxed text-carbon-muted dark:text-ink-muted"
          >
            Computer Science Engineering student focused on building full-stack applications,
            REST APIs, database-driven systems and intelligent software solutions.
          </motion.p>

          <motion.div {...fade(0.4)} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              View Projects
              <ArrowUpRight size={16} />
            </a>
            <a href={SITE.resume} target="_blank" rel="noreferrer" className="btn-outline">
              <FileText size={16} />
              View Resume
            </a>
            <a href="#contact" className="btn-ghost">
              <Send size={16} />
              Contact Me
            </a>
          </motion.div>

          <motion.div
            {...fade(0.5)}
            className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-paper-line pt-6 font-mono text-xs text-ink-faint dark:border-surface-line"
          >
            <span>Ahmedabad, Gujarat</span>
            <span aria-hidden className="text-mint-dim dark:text-mint">
              ·
            </span>
            <span>B.E. CSE — 5th Semester</span>
            <span aria-hidden className="text-mint-dim dark:text-mint">
              ·
            </span>
            <span>9.44 Diploma CGPA</span>
          </motion.div>
        </div>

        <CodeWorkspace />
      </div>
    </section>
  )
}