import { motion, useReducedMotion } from 'framer-motion'
import {
  SiDjango,
  SiMongodb,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiSpringboot
} from 'react-icons/si'
import {
  ArrowUpRight,
  Award,
  Brain,
  Database,
  FileText,
  GraduationCap,
  Layers,
  MapPin,
  Network,
  Send
} from 'lucide-react'
import { SITE } from '../data/site'
import { useTheme } from '../hooks/useTheme'

const FRAGMENTS = [
  { text: 'REACT', x: '4%', y: '16%', size: 'text-2xl', accent: false, delay: 0 },
  { text: 'DJANGO', x: '86%', y: '20%', size: 'text-xl', accent: true, delay: 1.2 },
  { text: 'NODE.JS', x: '78%', y: '74%', size: 'text-xl', accent: false, delay: 2.1 },
  { text: 'MONGODB', x: '6%', y: '80%', size: 'text-lg', accent: false, delay: 3 },
  { text: 'SPRING BOOT', x: '90%', y: '48%', size: 'text-lg', accent: false, delay: 1.8 },
  { text: 'ML', x: '14%', y: '40%', size: 'text-xl', accent: true, delay: 2.6 }
]

const STACK_CHIPS = [
  { icon: SiReact, label: 'React', color: '#61DAFB' },
  { icon: SiNodedotjs, label: 'Node.js', color: '#5FA04E' },
  { icon: SiDjango, label: 'Django', color: '#092E20', darkColor: '#44B78B' },
  { icon: SiSpringboot, label: 'Spring Boot', color: '#6DB33F' },
  { icon: Brain, label: 'Machine Learning', color: '#9CA6FF' }
]

const FOCUS_ITEMS = [
  { icon: Layers, text: 'Full-stack applications' },
  { icon: Network, text: 'REST APIs' },
  { icon: Database, text: 'Database-driven systems' },
  { icon: Brain, text: 'Machine Learning integrations' }
]

const PROFILE_ROWS = [
  { icon: GraduationCap, label: 'EDUCATION', value: 'B.E. CSE — 5th Semester' },
  { icon: MapPin, label: 'LOCATION', value: 'Ahmedabad, Gujarat' },
  { icon: Award, label: 'ACADEMIC HIGHLIGHT', value: '9.44 Diploma CGPA' }
]

function DeveloperCard() {
  const reduceMotion = useReducedMotion()
  const { theme } = useTheme()
  const djangoColor = theme === 'dark' ? '#44B78B' : '#092E20'

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="card relative overflow-hidden p-6 sm:p-8"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-mint/10 blur-3xl dark:bg-mint/[0.08]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-mint/50 to-violet/50"
      />

      <div className="relative">
        <div className="flex items-baseline justify-between gap-4">
          <p className="corner-label">DEVELOPER PROFILE</p>
          <span className="font-mono text-[10px] text-ink-faint">2026</span>
        </div>

        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-mint-dim/30 bg-mint-soft px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-carbon dark:border-mint/25 dark:bg-mint/[0.07] dark:text-ink">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
          </span>
          <span className="text-mint-dim dark:text-mint">Open&nbsp;to</span>
          internships &amp; full-time roles
        </div>

        <div className="mt-7 border-t border-paper-line pt-6 dark:border-surface-line">
          <p className="corner-label">BUILDING WITH</p>
          <div className="mt-3.5 flex flex-wrap gap-2">
            {STACK_CHIPS.map((chip) => (
              <span
                key={chip.label}
                className="inline-flex items-center gap-1.5 rounded-md border border-paper-line bg-paper-panel px-2.5 py-1.5 font-mono text-[11px] font-semibold text-carbon dark:border-surface-line dark:bg-surface-panel2 dark:text-ink"
              >
                <chip.icon size={13} style={{ color: chip.darkColor ? djangoColor : chip.color }} />
                {chip.label}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 border-t border-paper-line pt-6 dark:border-surface-line">
          <p className="corner-label">CURRENT FOCUS</p>
          <ul className="mt-3.5 space-y-2.5">
            {FOCUS_ITEMS.map((item) => (
              <li key={item.text} className="flex items-center gap-2.5 text-sm text-carbon-muted dark:text-ink-muted">
                <item.icon size={14} className="shrink-0 text-mint-dim dark:text-mint" />
                {item.text}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-paper-line pt-6 dark:border-surface-line">
          <p className="corner-label">PROFILE</p>
          <ul className="mt-3.5 space-y-3.5">
            {PROFILE_ROWS.map((row) => (
              <li key={row.label} className="flex items-center gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-paper-line bg-paper-panel text-ink-faint dark:border-surface-line dark:bg-surface-panel2 dark:text-ink-faint">
                  <row.icon size={13} />
                </span>
                <span>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-ink-faint">
                    {row.label}
                  </span>
                  <span className="block text-sm font-medium text-carbon dark:text-ink">
                    {row.value}
                  </span>
                </span>
              </li>
            ))}
          </ul>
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
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-violet/[0.08] blur-3xl dark:bg-violet/[0.05]"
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
            className={`inline-block ${f.size} ${
              f.accent
                ? 'text-mint-dim/10 dark:text-mint/10'
                : 'text-carbon/[0.05] dark:text-ink/[0.06]'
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

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <motion.p {...fade(0)} className="kicker">
            <span className="text-mint-dim dark:text-mint">01</span> · SOFTWARE ENGINEER
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            className="mt-6 font-display text-5xl font-bold leading-[0.98] tracking-tight text-carbon sm:text-6xl xl:text-7xl dark:text-ink"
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

        <DeveloperCard />
      </div>
    </section>
  )
}