import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Github } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ProjectModal from '../components/ProjectModal'
import { PROJECTS } from '../data/projects'

function ProjectCard({ project, onOpen, index }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.07 }}
      className="group/card relative flex h-full flex-col rounded-2xl border border-paper-line bg-paper-panel p-6 shadow-panel transition-all duration-300 hover:-translate-y-1 hover:border-mint-dim/50 hover:shadow-lift dark:border-surface-line dark:bg-surface-panel dark:hover:border-mint/40"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs font-semibold tracking-wider text-carbon-muted/70 transition-colors duration-300 group-hover/card:text-mint-dim dark:text-ink-faint dark:group-hover/card:text-mint">
          {project.index}
        </span>
        <span className="corner-label">{project.year}</span>
      </div>

      <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-carbon/90 transition-colors duration-300 group-hover/card:text-carbon dark:text-ink/90 dark:group-hover/card:text-ink">
        {project.title}
      </h3>

      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-carbon-muted dark:text-ink-muted">
        {project.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span key={tech} className="pill">
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-paper-line pt-4 dark:border-surface-line">
        <button
          onClick={() => (project.demo ? window.open(project.demo, '_blank', 'noreferrer') : onOpen())}
          className="btn-ghost group/btn !gap-1.5 p-0 text-sm"
        >
          View Project
          <ArrowRight
            size={14}
            className="transition-transform duration-200 group-hover/card:translate-x-1"
          />
        </button>
        {project.repoName && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost !gap-1.5 p-0 text-sm"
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

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <ProjectCard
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