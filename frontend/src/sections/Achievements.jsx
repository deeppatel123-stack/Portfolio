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
                Milestones worth <span className="text-gradient">mentioning.</span>
              </>
            }
            sub="Selected from thousands of participants at national hackathons — and still shipping."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {ACHIEVEMENTS.map((a, i) => (
            <motion.article
              key={a.title}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card group relative flex flex-col overflow-hidden p-6 transition-all hover:-translate-y-1 hover:shadow-lift sm:p-7"
            >
              <div
                aria-hidden
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-mint/10 blur-2xl transition-opacity group-hover:opacity-100"
              />
              <div className="flex items-start justify-between">
                <span className="font-display text-4xl font-bold tracking-tight text-gradient sm:text-5xl">
                  {a.highlight}
                </span>
                <Trophy size={18} className="text-mint-dim dark:text-mint" />
              </div>

              <p className="mt-6 corner-label">
                <span className="text-mint-dim dark:text-mint">{a.index}</span> / {a.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-carbon-muted dark:text-ink-muted">
                {a.description}
              </p>
              <p className="mt-4 border-t border-paper-line pt-4 font-mono text-[10px] uppercase tracking-widest text-ink-faint dark:border-surface-line">
                {a.meta}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
