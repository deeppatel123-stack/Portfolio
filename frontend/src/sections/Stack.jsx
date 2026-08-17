import { Code2, Database, Layout, Server, Wrench } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { SKILL_GROUPS } from '../data/skills'

const ICONS = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  wrench: Wrench
}

export default function Stack() {
  return (
    <section id="skills" className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            index="03"
            label="Technology Stack"
            title={
              <>
                A stack built for <span className="text-gradient">building.</span>
              </>
            }
            sub="The languages, frameworks and tools I use across frontend, backend, data and tooling — selected for real products, not trends."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, gi) => {
            const Icon = ICONS[group.icon] ?? Code2
            return (
              <Reveal key={group.title} delay={gi * 0.06}>
                <div className="card group h-full p-6 transition-all hover:-translate-y-0.5 hover:shadow-lift">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 place-items-center rounded-lg bg-mint-soft text-mint-dim transition-colors group-hover:bg-mint group-hover:text-surface dark:text-mint">
                        <Icon size={17} />
                      </span>
                      <h3 className="font-display text-base font-bold tracking-tight text-carbon dark:text-ink">
                        {group.title}
                      </h3>
                    </div>
                    <span className="corner-label">
                      0{gi + 1}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
