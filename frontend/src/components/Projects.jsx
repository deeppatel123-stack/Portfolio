import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import { SITE } from '../data/site'

function FeaturedProject({ project, index }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className="card group relative flex flex-col gap-6 overflow-hidden p-6 sm:col-span-2 sm:p-8 lg:flex-row lg:items-stretch"
    >
      <span
        aria-hidden
        className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-signal/10 blur-2xl transition-all duration-500 group-hover:bg-electric/15"
      />
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-signal-dim via-signal to-electric transition-transform duration-500 group-hover:scale-x-100"
      />

      <div className="relative flex flex-1 flex-col">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="chip border-signal/40 text-signal-dim dark:text-signal">★ featured</span>
          <span className="font-mono text-xs text-ink-faint">
            {String(index + 1).padStart(2, '0')} / {project.year}
          </span>
        </div>

        <h3 className="font-display text-2xl font-bold text-carbon transition-colors group-hover:text-signal-dim dark:text-ink dark:group-hover:text-signal">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-ink-muted">{project.tagline}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-signal-soft px-2 py-1 font-mono text-[11px] text-signal-dim dark:text-signal"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="relative flex flex-col gap-4 rounded-xl border border-void-line bg-paper-panel p-5 lg:w-80 lg:shrink-0 dark:bg-void-panel">
        <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
          key modules
        </p>
        <ul className="space-y-2.5">
          {project.highlights.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-signal-dim to-electric" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3 border-t border-void-line pt-4">
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noreferrer"
              className="btn-primary px-4 py-2 text-sm"
            >
              <ArrowUpRight size={14} />
              Live demo
            </a>
          )}
          <a
            href={project.links.github}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost px-4 py-2 text-sm"
          >
            <Github size={14} />
            Source
          </a>
        </div>
      </div>
    </motion.article>
  )
}

function ProjectCard({ project, index }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="card group relative flex flex-col overflow-hidden p-6 transition-transform hover:-translate-y-1"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-signal-dim via-signal to-electric transition-transform duration-500 group-hover:scale-x-100"
      />
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-xs text-ink-faint">
          {String(index + 1).padStart(2, '0')} · {project.year}
        </span>
        <span aria-hidden className="font-mono text-xs text-ink-faint/50">
          ./{project.id}
        </span>
      </div>

      <h3 className="font-display text-xl font-bold text-carbon transition-colors group-hover:text-signal-dim dark:text-ink dark:group-hover:text-signal">
        {project.title}
      </h3>
      <p className="mt-1 text-sm font-medium text-ink-muted">{project.tagline}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
        {project.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-signal-soft px-2 py-1 font-mono text-[11px] text-signal-dim dark:text-signal"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-5 flex gap-3 border-t border-void-line pt-4">
        {project.links.demo && (
          <a
            href={project.links.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-signal-dim hover:underline dark:text-signal"
          >
            <ArrowUpRight size={14} />
            Live demo
          </a>
        )}
        {project.links.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted transition-colors hover:text-carbon dark:hover:text-ink"
          >
            <Github size={14} />
            Source
          </a>
        )}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section-pad">
      <div className="container-x">
        <div className="relative mb-12 flex flex-wrap items-end justify-between gap-4">
          <span aria-hidden className="watermark">02</span>
          <div>
            <p className="section-kicker">02 · projects</p>
            <h2 className="section-title">
              Things I've <span className="text-gradient">built</span>
            </h2>
          </div>
          <a href={SITE.github} target="_blank" rel="noreferrer" className="btn-ghost">
            <Github size={16} />
            See all on GitHub
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {PROJECTS.map((project, i) =>
            project.highlight ? (
              <FeaturedProject key={project.id} project={project} index={i} />
            ) : (
              <ProjectCard key={project.id} project={project} index={i} />
            )
          )}
        </div>
      </div>
    </section>
  )
}