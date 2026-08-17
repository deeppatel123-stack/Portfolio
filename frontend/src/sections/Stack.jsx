import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { STACK_GROUPS } from '../data/skills'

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
            sub="The languages, frameworks and tools I use across frontend, backend, databases and application development."
          />
        </Reveal>

        <div className="border-t border-paper-line dark:border-surface-line">
          {STACK_GROUPS.map((group, gi) => (
            <Reveal key={group.label} delay={gi * 0.05}>
              <div className="group grid gap-2 border-b border-paper-line py-7 transition-colors sm:grid-cols-[220px_1fr] sm:gap-10 sm:py-9 dark:border-surface-line">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] text-ink-faint">0{gi + 1}</span>
                  <h3 className="font-display text-lg font-bold uppercase tracking-[0.14em] text-carbon dark:text-ink">
                    {group.label}
                  </h3>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
                  {group.items.map((item, ii) => (
                    <span key={item} className="group/tech flex items-baseline gap-5">
                      <span
                        className={`font-display text-xl font-semibold tracking-tight transition-colors sm:text-2xl ${
                          ii === 0
                            ? 'text-carbon dark:text-ink'
                            : 'text-carbon-muted dark:text-ink-muted'
                        } group-hover/tech:text-mint-dim dark:group-hover/tech:text-mint`}
                      >
                        {item}
                      </span>
                      {ii < group.items.length - 1 && (
                        <span aria-hidden className="text-sm text-ink-faint">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
