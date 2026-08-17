import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Send } from 'lucide-react'
import { SITE } from '../data/site'

const IDENTITY_TAGS = ['MERN', 'DJANGO', 'SPRING BOOT', 'ML']

export default function Hero() {
  const reduceMotion = useReducedMotion()

  const fade = (delay) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }
  })

  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-36 sm:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-48 left-1/4 h-[28rem] w-[38rem] -translate-x-1/2 rounded-full bg-mint/10 blur-3xl dark:bg-mint/[0.07]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-1/2 h-80 w-80 rounded-full bg-violet/10 blur-3xl dark:bg-violet/[0.07]"
      />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.12fr_1fr] lg:gap-14">
        <div>
          <motion.p {...fade(0)} className="kicker">
            <span className="text-mint-dim dark:text-mint">01</span> · SOFTWARE ENGINEER
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight text-carbon sm:text-6xl lg:text-[4.4rem] dark:text-ink"
          >
            Deep Patel
          </motion.h1>

          <motion.p
            {...fade(0.16)}
            className="mt-6 font-display text-xl font-semibold leading-snug tracking-tight text-carbon sm:text-2xl dark:text-ink"
          >
            Building practical software from frontend interfaces to backend systems.
          </motion.p>

          <motion.p
            {...fade(0.22)}
            className="mt-3 font-mono text-sm tracking-wide text-ink-faint"
          >
            Full Stack Developer focused on{' '}
            <span className="text-mint-dim dark:text-mint">MERN</span> ·{' '}
            <span className="text-mint-dim dark:text-mint">Django</span> ·{' '}
            <span className="text-mint-dim dark:text-mint">Spring Boot</span> · Machine Learning
          </motion.p>

          <motion.p
            {...fade(0.28)}
            className="mt-6 max-w-xl leading-relaxed text-carbon-muted dark:text-ink-muted"
          >
            Computer Science Engineering student with hands-on experience building full-stack
            applications, REST APIs, database-driven systems and machine-learning integrations.
          </motion.p>

          <motion.div {...fade(0.36)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              View Projects
              <ArrowUpRight size={16} />
            </a>
            <a href={SITE.resume} target="_blank" rel="noreferrer" className="btn-outline">
              <ArrowDown size={16} />
              View Resume
            </a>
            <a href="#contact" className="btn-ghost">
              <Send size={16} />
              Contact Me
            </a>
          </motion.div>

          <motion.p
            {...fade(0.44)}
            className="mt-10 inline-flex items-center gap-2.5 font-mono text-xs text-carbon-muted dark:text-ink-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
            </span>
            Open to internships &amp; full-time roles
          </motion.p>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div
            aria-hidden
            className="absolute -inset-8 rounded-full bg-gradient-to-br from-mint/15 via-transparent to-violet/15 blur-2xl transition-transform duration-[8s] motion-reduce:transition-none"
          />

          <div className="card relative overflow-hidden p-7 sm:p-9">
            <div
              aria-hidden
              className="absolute inset-0 bg-dots bg-dots-light bg-[length:16px_16px] dark:bg-dots"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br from-mint/20 to-violet/20 blur-2xl"
            />
            <div
              aria-hidden
              className="absolute right-5 top-5 h-24 w-24 rounded-full border border-mint-dim/20 dark:border-mint/15"
            />
            <div
              aria-hidden
              className="absolute right-9 top-9 h-14 w-14 rounded-full border border-violet/20"
            />

            <div className="relative">
              <div className="flex items-center justify-between">
                <p className="corner-label">
                  <span className="text-mint-dim dark:text-mint">IDENTITY</span> CARD
                </p>
                <p className="font-mono text-[10px] text-ink-faint">PORTFOLIO · 2026</p>
              </div>

              <p className="mt-9 font-display text-4xl font-bold tracking-tight text-carbon sm:text-[2.6rem] dark:text-ink">
                DEEP
                <br />
                <span className="text-gradient">PATEL</span>
              </p>

              <p className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-ink-faint">
                Full Stack Developer
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {IDENTITY_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-paper-line px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-carbon-muted transition-colors hover:border-mint-dim hover:text-mint-dim dark:border-surface-line dark:text-ink-muted dark:hover:border-mint dark:hover:text-mint"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 space-y-3 border-t border-paper-line pt-6 dark:border-surface-line">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="corner-label">LOCATION</span>
                  <span className="font-mono text-xs text-carbon-muted dark:text-ink-muted">
                    Ahmedabad, India
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="corner-label">EDUCATION</span>
                  <span className="font-mono text-xs text-carbon-muted dark:text-ink-muted">
                    B.E. CSE · 5th Sem
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="corner-label">STATUS</span>
                  <span className="font-mono text-xs font-semibold text-mint-dim dark:text-mint">
                    ● Available
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
