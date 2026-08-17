import { Download, FileText } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { SITE } from '../data/site'

export default function Resume() {
  return (
    <section id="resume" className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionHeading index="07" label="Resume" title="One page. Everything that matters." />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="card relative flex flex-col gap-8 overflow-hidden p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div
              aria-hidden
              className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-mint/10 blur-3xl"
            />
            <div className="relative max-w-xl">
              <p className="leading-relaxed text-carbon-muted dark:text-ink-muted">
                Download my latest resume for a concise overview of my education, experience,
                technical skills, projects and achievements.
              </p>
              <p className="mt-3 font-mono text-xs text-ink-faint">
                A4 · single page · ATS-friendly · PDF via your browser
              </p>
            </div>
            <div className="relative flex flex-wrap gap-3">
              <a href={SITE.resume} target="_blank" rel="noreferrer" className="btn-outline">
                <FileText size={16} />
                View Resume
              </a>
              <a
                href={`${SITE.resume}?print=1`}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <Download size={16} />
                Download PDF
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
