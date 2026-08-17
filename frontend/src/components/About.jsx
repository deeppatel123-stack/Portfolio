import { GraduationCap, Target } from 'lucide-react'
import { ACHIEVEMENTS, EDUCATION } from '../data/experience'

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-x">
        <div className="relative mb-12">
          <span aria-hidden className="watermark">01</span>
          <p className="section-kicker">01 · about</p>
          <h2 className="section-title">
            A short story, long on <span className="text-gradient">building</span>
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="card p-6 sm:p-8">
            <p className="leading-relaxed text-ink-muted">
              I'm a Computer Science Engineering student at L.J. Institute of Engineering and
              Technology, Ahmedabad, currently in my 5th semester. My focus is practical
              software: React interfaces that feel good, Node.js, Express and Django backends
              that stay fast, and MongoDB or SQL data layers that don't fight back.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              I completed a Diploma in Computer Engineering with a CGPA of 9.44 and interned
              with Exgloma (JavaScript) and Just Digital Web (Java Spring Boot), where I built
              REST APIs and worked with database integration. I've also shipped full-stack
              projects in three national hackathons — and I'm open to internships and
              full-time roles.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {ACHIEVEMENTS.map((a, i) => (
                <div
                  key={a}
                  className="group flex items-start gap-3 rounded-lg border border-void-line bg-paper-panel p-4 transition-all hover:-translate-y-0.5 hover:border-signal/40 dark:bg-void-panel"
                >
                  <span className="mt-0.5 shrink-0 font-mono text-xs font-bold text-signal-dim dark:text-signal">
                    0{i + 1}
                  </span>
                  <Target
                    size={16}
                    className="mt-0.5 shrink-0 text-ink-faint transition-colors group-hover:text-signal-dim dark:group-hover:text-signal"
                  />
                  <span className="text-sm text-ink-muted">{a}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card flex flex-col p-6 sm:p-8">
            <div className="mb-4 flex items-center gap-3">
              <GraduationCap size={20} className="text-signal-dim dark:text-signal" />
              <h3 className="font-display text-lg font-semibold text-carbon dark:text-ink">
                Education
              </h3>
            </div>
            {EDUCATION.map((ed) => (
              <div key={ed.degree} className="border-l-2 border-void-line pl-4">
                <p className="font-semibold text-carbon dark:text-ink">{ed.degree}</p>
                <p className="text-sm text-ink-muted">{ed.school}</p>
                <p className="mt-1 font-mono text-xs text-signal-dim dark:text-signal">
                  {ed.period}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{ed.detail}</p>
              </div>
            ))}

            <div className="mt-8 rounded-lg border border-signal/20 bg-signal-soft p-4">
              <p className="font-mono text-sm text-signal-dim dark:text-signal">$ status</p>
              <p className="mt-1 text-sm text-ink-muted">
                Open to internships &amp; full-time roles — currently building in public.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}