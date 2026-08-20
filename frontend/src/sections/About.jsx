import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import CountUp from '../hooks/useCountUp'
import { EDUCATION } from '../data/education'

const SNAPSHOT = [
  { value: 5, suffix: 'th', label: 'Semester', sub: 'B.E. Computer Science Engineering' },
  { value: 9.44, decimals: 2, suffix: '/10', label: 'Diploma CGPA', sub: 'Government Polytechnic Jamnagar' },
  { value: 2, suffix: '', label: 'Internships', sub: 'Spring Boot · JavaScript' },
  { value: 5, suffix: '', label: 'Featured Projects', sub: 'Full-stack, Django & ML' },
  { value: 3, suffix: '', label: 'Hackathon Achievements', sub: 'Top 75 · Top 100 · 36 hours' }
]

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            index="01"
            label="About"
            title={
              <>
                A developer focused on building{' '}
                <span className="text-gradient">things that work.</span>
              </>
            }
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:items-start">
          <Reveal delay={0.08}>
            <div className="space-y-5 leading-relaxed text-carbon-muted dark:text-ink-muted">
              <p className="text-lg text-carbon dark:text-ink">
                I'm Deep Patel — a Computer Science Engineering student in my 5th semester at
                LJIET, Ahmedabad, building full-stack software across the MERN stack, Django and
                Spring Boot.
              </p>
              <p>
                I started with a Diploma in Computer Engineering (CGPA 9.44/10), where I learned
                to think in systems — from REST APIs and databases to machine-learning
                integrations. Since then I've built platforms end-to-end, worked on real
                engineering teams through internships, and shipped under pressure at national
                hackathons.
              </p>
              <p>
                My focus is practical software: applications that solve a real problem, are
                engineered properly, and ship. I'm currently open to software development
                internships and full-time roles.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="card h-auto p-6 sm:p-8">
              <div className="mb-7 flex items-center justify-between">
                <p className="corner-label">
                  <span className="text-mint-dim dark:text-mint">CAREER</span> SNAPSHOT
                </p>
                <p className="font-mono text-[10px] text-ink-faint">2026</p>
              </div>
              <dl className="divide-y divide-paper-line dark:divide-surface-line">
                {SNAPSHOT.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <dt className="text-sm text-carbon-muted dark:text-ink-muted">{item.label}</dt>
                    <dd className="text-right">
                      <span className="stat-value">
                        <CountUp
                          value={item.value}
                          decimals={item.decimals ?? 0}
                          suffix={item.suffix}
                        />
                      </span>
                      {item.sub && (
                        <span className="block font-mono text-[10px] text-ink-faint">
                          {item.sub}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-20">
          <p className="kicker mb-10">
            <span className="text-mint-dim dark:text-mint">EDU</span> EDUCATION
          </p>
          <div className="relative border-l border-paper-line pl-8 sm:pl-10 dark:border-surface-line">
            {EDUCATION.map((ed, i) => (
              <div key={ed.school} className="relative pb-10 last:pb-0 sm:pb-12">
                <span
                  aria-hidden
                  className="absolute -left-[41px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-paper bg-mint sm:-left-[49px] dark:border-surface"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-lg font-bold tracking-tight text-carbon dark:text-ink">
                    {ed.degree}
                  </h3>
                  <span className="font-mono text-xs text-ink-faint">{ed.period}</span>
                </div>
                <p className="mt-1 text-sm text-carbon-muted dark:text-ink-muted">{ed.school}</p>
                {ed.meta && (
                  <p className="mt-1.5 font-mono text-xs text-mint-dim dark:text-mint">
                    {ed.meta}
                  </p>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
