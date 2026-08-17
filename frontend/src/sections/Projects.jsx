import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, Github } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ProjectModal from '../components/ProjectModal'
import { PROJECTS } from '../data/projects'

function FeaturedProject({ project, onOpen }) {
  const reduceMotion = useReducedMotion()

  return (
    <Reveal>
      <article className="card relative grid gap-10 overflow-hidden p-6 sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div
          aria-hidden
          className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-mint/10 blur-3xl"
        />
        <div className="relative">
          <div className="flex items-center gap-4">
            <span className="font-display text-5xl font-bold text-mint-dim/30 dark:text-mint/25">
              {project.index}
            </span>
            <span className="pill border-mint/40 text-mint-dim dark:border-mint/30 dark:text-mint">
              featured build
            </span>
          </div>

          <h3 className="mt-5 font-display text-3xl font-bold tracking-tight text-carbon dark:text-ink">
            {project.title}
          </h3>
          <p className="mt-2 text-base font-medium text-carbon-muted dark:text-ink-muted">
            {project.tagline}
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-carbon-muted dark:text-ink-muted">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span key={tech} className="pill">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button onClick={onOpen} className="btn-primary">
              View case study
              <ArrowUpRight size={15} />
            </button>
            <a href={project.github} target="_blank" rel="noreferrer" className="btn-outline">
              <Github size={15} />
              Source
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-xl border border-paper-line bg-paper-panel p-6 dark:border-surface-line dark:bg-surface-panel">
            <p className="corner-label mb-5">
              <span className="text-mint-dim dark:text-mint">KEY</span> FEATURES
            </p>
            <ul className="space-y-3">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-sm leading-relaxed text-carbon-muted dark:text-ink-muted">
                  <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-mint-soft">
                    <Check size={10} className="text-mint-dim dark:text-mint" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function ProjectRow({ project, onOpen, index }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="grid gap-6 border-t border-paper-line py-10 lg:grid-cols-[90px_1fr_auto] lg:gap-10 dark:border-surface-line"
    >
      <span className="hidden font-display text-3xl font-bold text-mint-dim/30 dark:text-mint/25 lg:block">
        {project.index}
      </span>

      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="font-display text-2xl font-bold tracking-tight text-carbon dark:text-ink">
            {project.title}
          </h3>
          <span className="corner-label hidden sm:block">{project.year}</span>
        </div>
        <p className="mt-1.5 max-w-2xl text-sm text-carbon-muted dark:text-ink-muted">
          {project.tagline}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span key={tech} className="pill">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-start gap-3 lg:flex-col lg:items-end">
        <button
          onClick={onOpen}
          className="btn-ghost group flex items-center gap-1.5"
        >
          Case study
          <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="btn-ghost flex items-center gap-1.5"
        >
          <Github size={14} />
          Source
        </a>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null)

  const [featured, ...rest] = PROJECTS

  return (
    <section id="projects" className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            index="02"
            label="Selected Builds"
            title={
              <>
                Things I've built — <span className="text-gradient">properly.</span>
              </>
            }
            sub="Each project below was designed, built and shipped end-to-end. Open any case study for the problem, solution and architecture."
          />
        </Reveal>

        <FeaturedProject project={featured} onOpen={() => setActiveProject(featured)} />

        <div className="mt-6">
          {rest.map((project, i) => (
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
