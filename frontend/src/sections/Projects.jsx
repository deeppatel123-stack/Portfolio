import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ProjectModal from '../components/ProjectModal'
import { PROJECTS } from '../data/projects'

function ProjectRow({ project, onOpen, index }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative grid gap-6 border-t border-paper-line py-10 lg:grid-cols-[84px_1fr_auto] lg:gap-12 dark:border-surface-line"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-mint-dim via-mint to-violet transition-transform duration-500 group-hover:scale-x-100 dark:from-mint dark:via-mint dark:to-violet"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-mint/[0.07] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 dark:bg-mint/[0.06]"
      />

      <span className="font-display text-3xl font-bold tracking-tight text-mint-dim/25 transition-colors duration-300 group-hover:text-mint-dim sm:text-4xl dark:text-mint/20 dark:group-hover:text-mint">
        {project.index}
      </span>

      <div className="relative">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h3 className="font-display text-2xl font-bold tracking-tight text-carbon transition-transform duration-300 group-hover:translate-x-1 dark:text-ink">
            {project.title}
          </h3>
          <span className="corner-label">{project.year}</span>
        </div>

        {project.meta && (
          <p className="mt-1.5 font-mono text-xs text-mint-dim dark:text-mint">
            {project.meta}
          </p>
        )}

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-carbon-muted dark:text-ink-muted">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span key={tech} className="pill">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="relative flex flex-wrap items-start gap-x-6 gap-y-3 lg:flex-col lg:items-end">
        <button
          onClick={onOpen}
          className="btn-ghost group/btn flex items-center gap-1.5"
        >
          Case Study
          <ArrowUpRight
            size={14}
            className="opacity-0 transition-all duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:opacity-100"
          />
        </button>
        {project.repoName && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost flex items-center gap-1.5"
          >
            <Github size={14} />
            GitHub
          </a>
        )}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null)

  return (
    <section id="projects" className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            index="02"
            label="Selected Builds"
            title={
              <>
                Selected work, built <span className="text-gradient">end-to-end.</span>
              </>
            }
            sub="Full-stack platforms, machine-learning systems and practical applications built from idea to implementation."
          />
        </Reveal>

        <div className="border-b border-paper-line dark:border-surface-line">
          {PROJECTS.map((project, i) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={i}
              onOpen={() => setActiveProject(project)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}