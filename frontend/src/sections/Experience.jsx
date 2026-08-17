import { motion, useReducedMotion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { EXPERIENCE } from '../data/experience'

export default function Experience() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="experience" className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            index="04"
            label="Experience"
            title={
              <>
                Internships that shaped <span className="text-gradient">my approach.</span>
              </>
            }
          />
        </Reveal>

        <div className="relative ml-2 border-l border-paper-line pl-8 sm:ml-4 sm:pl-10 dark:border-surface-line">
          {EXPERIENCE.map((job, i) => (
            <motion.article
              key={job.role}
              initial={reduceMotion ? false : { opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative pb-12 last:pb-0"
            >
              <span className="absolute -left-[41px] top-1 grid h-9 w-9 place-items-center rounded-full bg-mint text-surface shadow-glow sm:-left-[49px]">
                <Briefcase size={15} />
              </span>

              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-xl font-bold tracking-tight text-carbon dark:text-ink">
                  {job.role}
                </h3>
                <span className="font-mono text-xs text-ink-faint">{job.period}</span>
              </div>
              <p className="mt-1 font-mono text-sm text-mint-dim dark:text-mint">
                {job.org} · {job.duration}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-carbon-muted dark:text-ink-muted">
                {job.summary}
              </p>
              <ul className="mt-3 space-y-1.5">
                {job.points.map((point) => (
                  <li
                    key={point}
                    className="flex max-w-2xl gap-2.5 text-sm leading-relaxed text-carbon-muted dark:text-ink-muted"
                  >
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-mint" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
