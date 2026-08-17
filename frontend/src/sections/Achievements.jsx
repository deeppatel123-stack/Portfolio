import { motion, useReducedMotion } from 'framer-motion'
import { Trophy } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { ACHIEVEMENTS } from '../data/achievements'

export default function Achievements() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="achievements" className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            index="05"
            label="Achievements"
            title={
              <>
                Milestones that <span className="text-gradient">mattered.</span>
              </>
            }
            sub="Selected from thousands of participants at national hackathons — and still shipping."
          />
        </Reveal>

        <div className="border-t border-paper-line dark:border-surface-line">
          {ACHIEVEMENTS.map((a, i) => (
            <motion.article
              key={a.title}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group grid gap-6 border-b border-paper-line py-10 sm:py-12 lg:grid-cols-[240px_1fr_auto] lg:gap-12 dark:border-surface-line"
            >
              <div className="flex items-center gap-5 lg:block">
                <span className="font-display text-6xl font-bold tracking-tight text-gradient sm:text-7xl">
                  {a.highlight}
                </span>
              </div>

              <div className="flex items-start gap-4">
                <div>
                  <p className="corner-label">
                    <span className="text-mint-dim dark:text-mint">0{i + 1}</span> / {a.title}
                  </p>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-carbon-muted dark:text-ink-muted">
                    {a.description}
                  </p>
                </div>
              </div>

              <div className="flex items-start justify-between gap-6 lg:flex-col lg:items-end">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-paper-line text-mint-dim transition-all group-hover:border-mint-dim group-hover:bg-mint-soft dark:border-surface-line dark:text-mint dark:group-hover:border-mint dark:group-hover:bg-mint/10">
                  <Trophy size={16} />
                </span>
                <p className="font-mono text-[10px] uppercase tracking-widest text-ink-faint">
                  {a.meta}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
