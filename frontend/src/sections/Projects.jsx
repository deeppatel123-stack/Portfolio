import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, Github } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ProjectModal from '../components/ProjectModal'
import { PROJECTS } from '../data/projects'

function FeaturedVisual({ project }) {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -inset-6 rounded-2xl bg-gradient-to-br from-mint/15 via-transparent to-violet/15 blur-2xl"
      />
      <div className="relative overflow-hidden rounded-xl border border-paper-line bg-paper-panel shadow-panel dark:border-surface-line dark:bg-surface-panel">
        <div className="flex items-center gap-2 border-b border-paper-line px-4 py-3 dark:border-surface-line">
          <span className="h-2 w-2 rounded-full bg-paper-line dark:bg-surface-line2" />
          <span className="h-2 w-2 rounded-full bg-paper-line dark:bg-surface-line2" />
          <span className="h-2 w-2 rounded-full bg-mint" />
          <span className="ml-2 font-mono text-[10px] tracking-wide text-ink-faint">
            skillsync.ai / opportunities
          </span>
        </div>

        <div className="grid gap-4 p-5 sm:grid-cols-[1fr_1.3fr] sm:p-6">
          <div className="hidden space-y-2 rounded-lg border border-paper-line bg-paper-panel p-3 sm:block dark:border-surface-line dark:bg-surface-panel2">
            {['Dashboard', 'Opportunities', 'Applications', 'Colleges', 'Companies'].map(
              (item, i) => (
                <div
                  key={item}
                  className={`flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[10px] font-medium ${
                    i === 1
                      ? 'bg-mint-soft font-semibold text-mint-dim dark:text-mint'
                      : 'text-ink-faint'
                  }`}
                >
                  <span className="h-1 w-1 rounded-full bg-current" />
                  {item}
                </div>
              )
            )}
          </div>

          <div className="space-y-2.5">
            {[
              { tag: 'INTERNSHIP', company: 'Acme Labs', accent: true },
              { tag: 'HACKATHON', company: 'Campus Tech', accent: false },
              { tag: 'JOB', company: 'Nova Systems', accent: false }
            ].map((card) => (
              <div
                key={card.company}
                className="rounded-lg border border-paper-line bg-paper-panel p-3 dark:border-surface-line dark:bg-surface-panel2"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-widest ${
                      card.accent
                        ? 'bg-mint text-surface'
                        : 'bg-paper-line text-carbon-muted dark:bg-surface-line dark:text-ink-muted'
                    }`}
                  >
                    {card.tag}
                  </span>
                  <span className="h-1.5 w-16 rounded-full bg-paper-line dark:bg-surface-line" />
                </div>
                <div className="mt-2.5 h-2 w-3/4 rounded-full bg-paper-line dark:bg-surface-line" />
                <div className="mt-1.5 h-2 w-1/2 rounded-full bg-paper-line dark:bg-surface-line" />
              </div>
            ))}
            <div className="flex items-center gap-1.5 pt-0.5 font-mono text-[9px] tracking-wide text-ink-faint">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-mint" />
              RECOMMENDATIONS · DJANGO + ML
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function FeaturedProject({ project, onOpen }) {
  const reduceMotion = useReducedMotion()

  return (
    <Reveal>
      <article className="card relative grid overflow-hidden p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-mint/10 blur-3xl"
        />
        <div className="relative order-2 lg:order-1">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="font-display text-5xl font-bold leading-none text-mint-dim/30 dark:text-mint/25">
                {project.index}
              </span>
              <span className="pill border-mint/40 text-mint-dim dark:border-mint/30 dark:text-mint">
                featured build
              </span>
            </div>
            <span className="corner-label">{project.year}</span>
          </div>

          <h3 className="mt-6 font-display text-3xl font-bold tracking-tight text-carbon sm:text-4xl dark:text-ink">
            {project.title}
          </h3>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
            MERN Stack · Django · Machine Learning
          </p>
          <p className="mt-5 max-w-xl leading-relaxed text-carbon-muted dark:text-ink-muted">
            {project.description}
          </p>

          <ul className="mt-6 max-w-xl space-y-2.5">
            {project.features.slice(0, 3).map((feature) => (
              <li
                key={feature}
                className="flex gap-3 text-sm leading-relaxed text-carbon-muted dark:text-ink-muted"
              >
                <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-mint-soft">
                  <Check size={10} className="text-mint-dim dark:text-mint" />
                </span>
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span key={tech} className="pill">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button onClick={onOpen} className="btn-primary">
              Case Study
              <ArrowUpRight size={15} />
            </button>
            <a href={project.github} target="_blank" rel="noreferrer" className="btn-outline">
              <Github size={15} />
              GitHub
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <FeaturedVisual project={project} />
        </div>
      </article>
    </Reveal>
  )
}

function EditorialRow({ project, onOpen, index }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className={`group grid gap-6 border-t border-paper-line py-10 lg:grid-cols-[72px_1fr_auto] lg:gap-10 ${
        index % 2 === 1 ? 'lg:pl-24' : ''
      } dark:border-surface-line`}
    >
      <span className="hidden font-display text-3xl font-bold text-mint-dim/30 transition-colors group-hover:text-mint-dim dark:text-mint/25 dark:group-hover:text-mint lg:block">
        {project.index}
      </span>

      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="font-display text-2xl font-bold tracking-tight text-carbon transition-colors group-hover:text-mint-dim dark:text-ink dark:group-hover:text-mint">
            {project.title}
          </h3>
          <span className="corner-label hidden sm:block">{project.year}</span>
        </div>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-carbon-muted dark:text-ink-muted">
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

      <div className="flex flex-wrap items-start gap-4 lg:flex-col lg:items-end">
        <button onClick={onOpen} className="btn-ghost group/btn flex items-center gap-1.5">
          Case study
          <ArrowUpRight
            size={14}
            className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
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
                Selected work, built <span className="text-gradient">end-to-end.</span>
              </>
            }
            sub="Full-stack platforms, machine-learning systems and practical applications built from idea to implementation."
          />
        </Reveal>

        <FeaturedProject project={featured} onOpen={() => setActiveProject(featured)} />

        <div className="mt-10">
          {rest.map((project, i) => (
            <EditorialRow
              key={project.id}
              project={project}
              index={i + 1}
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
