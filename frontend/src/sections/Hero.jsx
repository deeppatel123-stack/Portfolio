import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, FileText, Send } from 'lucide-react'
import { SITE } from '../data/site'

const FRAGMENTS = [
  { text: 'REACT', x: '4%', y: '14%', size: 'text-2xl', accent: false, delay: 0 },
  { text: 'DJANGO', x: '84%', y: '20%', size: 'text-xl', accent: true, delay: 1.2 },
  { text: 'NODE.JS', x: '76%', y: '70%', size: 'text-xl', accent: false, delay: 2.1 },
  { text: 'MONGODB', x: '6%', y: '76%', size: 'text-lg', accent: false, delay: 3 },
  { text: 'SPRING BOOT', x: '88%', y: '48%', size: 'text-lg', accent: false, delay: 1.8 },
  { text: 'ML', x: '14%', y: '46%', size: 'text-xl', accent: true, delay: 2.6 }
]

export default function Hero() {
  const reduceMotion = useReducedMotion()

  const fade = (delay) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }
  })

  return (
    <section id="home" className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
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

      <div className="container-x relative">
        <div className="max-w-3xl">
          <motion.p {...fade(0)} className="kicker">
            <span className="text-mint-dim dark:text-mint">01</span> · SOFTWARE ENGINEER
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            className="mt-7 font-display text-6xl font-bold leading-[0.98] tracking-tight text-carbon sm:text-7xl lg:text-8xl dark:text-ink"
          >
            Deep Patel
          </motion.h1>

          <motion.p
            {...fade(0.16)}
            className="mt-6 font-display text-2xl font-semibold leading-snug tracking-tight text-carbon sm:text-3xl dark:text-ink"
          >
            Full Stack Developer building{' '}
            <span className="text-gradient">practical software.</span>
          </motion.p>

          <motion.p
            {...fade(0.22)}
            className="mt-3 font-mono text-sm tracking-wide text-ink-faint"
          >
            <span className="text-mint-dim dark:text-mint">MERN</span> ·{' '}
            <span className="text-mint-dim dark:text-mint">Django</span> ·{' '}
            <span className="text-mint-dim dark:text-mint">Spring Boot</span> · Machine Learning
          </motion.p>

          <motion.div {...fade(0.27)} className="mt-7">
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
            {...fade(0.33)}
            className="mt-7 max-w-2xl leading-relaxed text-carbon-muted dark:text-ink-muted"
          >
            Computer Science Engineering student focused on building full-stack applications,
            REST APIs, database-driven systems and intelligent software solutions.
          </motion.p>

          <motion.div {...fade(0.42)} className="mt-9 flex flex-wrap items-center gap-3">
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
            {...fade(0.52)}
            className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-paper-line pt-6 font-mono text-xs text-ink-faint dark:border-surface-line"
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
      </div>
    </section>
  )
}
