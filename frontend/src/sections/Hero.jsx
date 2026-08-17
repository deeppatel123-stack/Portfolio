import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Send } from 'lucide-react'
import { SITE } from '../data/site'

const NODES = [
  {
    lane: 'React',
    stack: ['React'],
    flow: ['Node.js / Express', 'MongoDB']
  },
  {
    lane: 'Django',
    stack: ['Django'],
    flow: ['Machine Learning']
  },
  {
    lane: 'Spring Boot',
    stack: ['Spring Boot'],
    flow: ['REST APIs']
  }
]

function SnapshotNode({ label, index, delay, dim }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`rounded-lg border px-3 py-2.5 text-center ${
        dim
          ? 'border-surface-line2 bg-paper-panel/60 dark:border-surface-line dark:bg-surface-panel/60'
          : 'border-mint/40 bg-mint-soft dark:border-mint/30'
      }`}
    >
      <p className="font-mono text-xs font-semibold text-carbon dark:text-ink">{label}</p>
      <p className="mt-0.5 font-mono text-[9px] uppercase tracking-widest text-ink-faint">
        {index}
      </p>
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
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[44rem] -translate-x-1/2 rounded-full bg-mint/10 blur-3xl dark:bg-mint/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/3 h-80 w-80 rounded-full bg-violet/10 blur-3xl dark:bg-violet/10"
      />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.p
            {...fade(0)}
            className="inline-flex items-center gap-2.5 rounded-full border border-paper-line bg-paper-panel px-4 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-carbon-muted dark:border-surface-line dark:bg-surface-panel dark:text-ink-muted"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
            </span>
            Open to software development internships &amp; full-time roles
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            className="mt-7 font-display text-5xl font-bold leading-[1.04] tracking-tight text-carbon sm:text-6xl lg:text-7xl dark:text-ink"
          >
            Deep Patel
          </motion.h1>

          <motion.p
            {...fade(0.16)}
            className="mt-5 max-w-xl font-display text-xl font-semibold leading-snug tracking-tight text-carbon sm:text-2xl dark:text-ink"
          >
            Full Stack Developer building practical software with{' '}
            <span className="text-gradient">MERN, Django and Spring Boot</span>.
          </motion.p>

          <motion.p
            {...fade(0.24)}
            className="mt-5 max-w-xl text-base leading-relaxed text-carbon-muted dark:text-ink-muted"
          >
            Computer Science Engineering student focused on building scalable web applications,
            REST APIs, database-driven systems and intelligent software solutions.
          </motion.p>

          <motion.div {...fade(0.32)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              View My Work
              <ArrowUpRight size={16} />
            </a>
            <a href={`${SITE.resume}?print=1`} target="_blank" rel="noreferrer" className="btn-outline">
              <ArrowDown size={16} />
              Download Resume
            </a>
            <a href="#contact" className="btn-ghost">
              <Send size={16} />
              Let's Connect
            </a>
          </motion.div>

          <motion.p
            {...fade(0.4)}
            className="mt-10 font-mono text-xs tracking-wide text-ink-faint"
          >
            <span className="text-mint-dim dark:text-mint">$</span> currently building · learning ·
            shipping
          </motion.p>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="card relative overflow-hidden p-6 sm:p-8">
            <div
              aria-hidden
              className="absolute inset-0 bg-dots bg-dots-light bg-[length:16px_16px] dark:bg-dots"
            />
            <div className="relative">
              <div className="mb-7 flex items-center justify-between">
                <p className="corner-label">
                  <span className="text-mint-dim dark:text-mint">ENGINEERING</span> SNAPSHOT
                </p>
                <p className="font-mono text-[10px] text-ink-faint">SYSTEM MAP</p>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                <div className="flex flex-col gap-2">
                  <SnapshotNode label="React" index="frontend" delay={0.45} />
                  <span className="py-0.5 text-center text-xs text-mint-dim dark:text-mint">↓</span>
                  <SnapshotNode label="Node.js / Express" index="backend" delay={0.55} dim />
                  <span className="py-0.5 text-center text-xs text-mint-dim dark:text-mint">↓</span>
                  <SnapshotNode label="MongoDB" index="data" delay={0.65} dim />
                </div>
                <div className="flex flex-col gap-2">
                  <SnapshotNode label="Django" index="backend" delay={0.5} />
                  <span className="py-0.5 text-center text-xs text-mint-dim dark:text-mint">↓</span>
                  <SnapshotNode label="ML / AI" index="intelligence" delay={0.6} dim />
                </div>
                <div className="flex flex-col gap-2">
                  <SnapshotNode label="Spring Boot" index="backend" delay={0.55} />
                  <span className="py-0.5 text-center text-xs text-mint-dim dark:text-mint">↓</span>
                  <SnapshotNode label="REST APIs" index="integration" delay={0.65} dim />
                </div>
              </div>

              <div className="mt-8 flex items-center justify-center gap-2 border-t border-paper-line pt-6 dark:border-surface-line">
                {['BUILD', 'API', 'DATA', 'AI', 'SHIP'].map((word, i) => (
                  <span key={word} className="flex items-center gap-2">
                    <span
                      className={`font-mono text-[10px] font-bold tracking-[0.2em] ${
                        i === 4
                          ? 'text-mint-dim dark:text-mint'
                          : 'text-carbon-muted dark:text-ink-muted'
                      }`}
                    >
                      {word}
                    </span>
                    {i < 4 && <span className="text-xs text-ink-faint">→</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
