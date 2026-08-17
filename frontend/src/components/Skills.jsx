import { motion, useReducedMotion } from 'framer-motion'
import { Code2, Database, Layout, Server, Wrench } from 'lucide-react'
import { MARQUEE_SKILLS, SKILL_GROUPS } from '../data/skills'

const ICONS = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  wrench: Wrench
}

export default function Skills() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="skills" className="section-pad">
      <div className="container-x">
        <div className="relative mb-12">
          <span aria-hidden className="watermark">03</span>
          <p className="section-kicker">03 · skills</p>
          <h2 className="section-title">
            Tools I reach for <span className="text-gradient">daily</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, gi) => {
            const Icon = ICONS[group.icon] ?? Code2
            return (
              <motion.div
                key={group.title}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: gi * 0.1 }}
                className="card group p-6 transition-transform hover:-translate-y-0.5"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="rounded-lg bg-signal-soft p-2 text-signal-dim transition-colors group-hover:bg-electric-soft group-hover:text-electric dark:text-signal">
                    <Icon size={18} />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-carbon dark:text-ink">
                    {group.title}
                  </h3>
                  <span className="ml-auto font-mono text-[10px] uppercase tracking-widest text-ink-faint">
                    0{gi + 1}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-void-line bg-paper-panel px-2.5 py-1.5 font-mono text-xs text-ink-muted transition-all hover:-translate-y-0.5 hover:border-signal-dim hover:text-signal-dim hover:shadow-glow dark:bg-void-panel dark:hover:border-signal dark:hover:text-signal"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-12 overflow-hidden border-y border-void-line py-4">
          <div className="flex w-max animate-marquee gap-8">
            {[...MARQUEE_SKILLS, ...MARQUEE_SKILLS].map((skill, i) => (
              <span
                key={`${skill}-${i}`}
                className="whitespace-nowrap font-mono text-sm text-ink-faint"
              >
                <span className="text-signal-dim dark:text-signal">◆</span> {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}