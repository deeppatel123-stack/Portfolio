import { motion, useReducedMotion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { EXPERIENCE } from '../data/experience'

export default function Experience() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="experience" className="section-pad">
      <div className="container-x">
        <div className="relative mb-12">
          <span aria-hidden className="watermark">04</span>
          <p className="section-kicker">04 · experience</p>
          <h2 className="section-title">
            Where I've <span className="text-gradient">worked</span>
          </h2>
        </div>

        <div className="relative ml-3 border-l border-void-line pl-8">
          {EXPERIENCE.map((job, i) => (
            <motion.article
              key={job.role + job.org}
              initial={reduceMotion ? false : { opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative mb-10 last:mb-0"
            >
              <span className="absolute -left-[41px] top-1 rounded-full bg-signal-soft p-2 text-signal-dim ring-4 ring-paper dark:text-signal dark:ring-void">
                <Briefcase size={14} />
              </span>

              <div className="card p-6 sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-carbon dark:text-ink">
                    {job.role}
                  </h3>
                  <span className="font-mono text-xs text-ink-faint">{job.period}</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-signal-dim dark:text-signal">
                  {job.org}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-dim dark:bg-signal" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}