import { GraduationCap } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import CountUp from '../hooks/useCountUp'
import { EDUCATION } from '../data/education'

const GLANCE = [
  { value: 5, suffix: 'th', label: 'Semester', sub: 'B.E. Computer Science Engineering' },
  { value: 9.44, decimals: 2, suffix: ' / 10', label: 'Diploma CGPA', sub: 'Government Polytechnic Jamnagar' },
  { value: 2, suffix: '', label: 'Industry Internships', sub: 'Spring Boot · JavaScript' },
  { value: 5, suffix: '', label: 'Featured Projects', sub: 'Full-stack, Django & ML' },
  { value: 3, suffix: '', label: 'National Hackathon Experiences', sub: 'Top 75 · Top 100 · 36 hours' }
]

export default function Profile() {
  return (
    <section id="about" className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            index="01"
            label="Engineering Profile"
            title={
              <>
                Engineering with a <span className="text-gradient">builder's mindset.</span>
              </>
            }
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <Reveal delay={0.08}>
            <p className="text-lg leading-relaxed text-carbon-muted dark:text-ink-muted">
              Computer Science Engineering student with hands-on experience in full-stack and
              backend development through internships and end-to-end projects.
            </p>
            <p className="mt-5 leading-relaxed text-carbon-muted dark:text-ink-muted">
              I enjoy building practical software using React, Node.js, Django and Spring Boot,
              with experience across MongoDB, MySQL, PostgreSQL and SQLite. My work spans
              full-stack platforms, machine-learning integrations, APIs and database-driven
              applications.
            </p>
            <p className="mt-5 leading-relaxed text-carbon-muted dark:text-ink-muted">
              Currently in the 5th semester of B.E. Computer Science Engineering at LJIET,
              Ahmedabad — open to software development internships and full-time roles.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="card p-6 sm:p-7">
              <p className="corner-label mb-6">
                <span className="text-mint-dim dark:text-mint">AT A</span> GLANCE
              </p>
              <dl className="divide-y divide-paper-line dark:divide-surface-line">
                {GLANCE.map((item) => (
                  <div key={item.label} className="flex items-baseline justify-between gap-4 py-4 first:pt-0 last:pb-0">
                    <dt className="text-sm text-carbon-muted dark:text-ink-muted">{item.label}</dt>
                    <dd className="text-right">
                      <span className="stat-value">
                        <CountUp value={item.value} decimals={item.decimals ?? 0} suffix={item.suffix} />
                      </span>
                      {item.sub && (
                        <span className="block font-mono text-[10px] text-ink-faint">{item.sub}</span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-20">
          <div className="flex items-center gap-3">
            <GraduationCap size={18} className="text-mint-dim dark:text-mint" />
            <h3 className="font-display text-xl font-bold tracking-tight text-carbon dark:text-ink">
              Education
            </h3>
          </div>
          <div className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
            {EDUCATION.map((ed, i) => (
              <div
                key={ed.school}
                className="relative border-l border-paper-line pl-6 dark:border-surface-line"
                style={{ marginLeft: i === 0 ? 0 : undefined }}
              >
                <span
                  aria-hidden
                  className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-mint"
                />
                <p className="corner-label mb-2">
                  <span className="text-mint-dim dark:text-mint">0{i + 1}</span> / {ed.location}
                </p>
                <p className="font-display text-base font-bold text-carbon dark:text-ink">{ed.degree}</p>
                <p className="mt-1 text-sm text-carbon-muted dark:text-ink-muted">{ed.school}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-mint-soft px-2 py-0.5 font-mono text-[11px] text-mint-dim dark:text-mint">
                    {ed.period}
                  </span>
                  {ed.meta && (
                    <span className="rounded-md border border-paper-line px-2 py-0.5 font-mono text-[11px] text-ink-faint dark:border-surface-line">
                      {ed.meta}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
