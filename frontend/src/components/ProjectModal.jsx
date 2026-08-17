import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Github, X } from 'lucide-react'

function ArchRow({ label, sub }) {
  return (
    <div className="rounded-lg border border-surface-line2 bg-paper-panel px-3 py-2.5 text-center dark:border-surface-line dark:bg-surface-panel2">
      <p className="font-mono text-xs font-semibold text-carbon dark:text-ink">{label}</p>
      {sub && <p className="mt-0.5 font-mono text-[10px] text-ink-faint">{sub}</p>}
    </div>
  )
}

function DownArrow() {
  return (
    <div className="flex justify-center py-0.5">
      <span className="text-xs text-mint-dim dark:text-mint">↓</span>
    </div>
  )
}

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const cs = project.caseStudy ?? {}

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[70] overflow-y-auto bg-surface/70 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto my-4 max-w-3xl rounded-2xl border border-paper-line bg-paper-panel shadow-panel sm:my-10 dark:border-surface-line dark:bg-surface-soft"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-paper-line px-6 py-4 sm:px-8 dark:border-surface-line">
          <p className="corner-label">
            <span className="text-mint-dim dark:text-mint">{project.index}</span> / case study
          </p>
          <button
            onClick={onClose}
            aria-label="Close case study"
            className="rounded-lg border border-paper-line p-2 text-carbon-muted transition-colors hover:border-mint-dim hover:text-mint-dim dark:border-surface-line dark:text-ink-muted dark:hover:border-mint dark:hover:text-mint"
          >
            <X size={16} />
          </button>
        </div>

        <div className="px-6 py-6 sm:px-8 sm:py-8">
          <h3 className="font-display text-2xl font-bold tracking-tight text-carbon sm:text-3xl dark:text-ink">
            {project.title}
          </h3>
          <p className="mt-2 text-sm text-carbon-muted dark:text-ink-muted">{project.tagline}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span key={tech} className="pill">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 space-y-7">
            <div className="grid gap-7 sm:grid-cols-2">
              <div>
                <p className="corner-label mb-2 text-mint-dim dark:text-mint">Problem</p>
                <p className="text-sm leading-relaxed text-carbon-muted dark:text-ink-muted">{cs.problem}</p>
              </div>
              <div>
                <p className="corner-label mb-2 text-mint-dim dark:text-mint">Solution</p>
                <p className="text-sm leading-relaxed text-carbon-muted dark:text-ink-muted">{cs.solution}</p>
              </div>
            </div>

            <div>
              <p className="corner-label mb-3 text-mint-dim dark:text-mint">Architecture</p>
              <div className="max-w-xs">
                {project.architecture?.map((row, i) => (
                  <div key={row.label}>
                    <ArchRow label={row.label} sub={row.sub} />
                    {i < project.architecture.length - 1 && <DownArrow />}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="corner-label mb-2 text-mint-dim dark:text-mint">Key features</p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-sm leading-relaxed text-carbon-muted dark:text-ink-muted">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-mint" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="corner-label mb-2 text-mint-dim dark:text-mint">What I built</p>
              <p className="text-sm leading-relaxed text-carbon-muted dark:text-ink-muted">{cs.built}</p>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3 border-t border-paper-line pt-6 dark:border-surface-line">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              <Github size={15} />
              View source on GitHub
            </a>
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="btn-primary">
                <ArrowUpRight size={15} />
                Live demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
