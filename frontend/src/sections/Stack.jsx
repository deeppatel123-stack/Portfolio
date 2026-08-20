import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  SiPython,
  SiOpenjdk,
  SiJavascript,
  SiReact,
  SiHtml5,
  SiCss,
  SiBootstrap,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiDjango,
  SiSpringboot,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiSqlite,
  SiGit,
  SiGithub,
  SiFigma,
  SiStreamlit,
  SiVite,
  SiNumpy,
  SiPandas,
  SiPostman
} from 'react-icons/si'
import { Palette, Soup, Webhook } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { useTheme } from '../hooks/useTheme'
import { FILTERS, STACK_GROUPS } from '../data/skills'

const ICON_MAP = {
  SiPython,
  SiOpenjdk,
  SiJavascript,
  SiReact,
  SiHtml5,
  SiCss,
  SiBootstrap,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiDjango,
  SiSpringboot,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiSqlite,
  SiGit,
  SiGithub,
  SiFigma,
  SiStreamlit,
  SiVite,
  SiNumpy,
  SiPandas,
  SiPostman,
  'lucide:Soup': Soup,
  'lucide:Webhook': Webhook,
  'lucide:Palette': Palette
}

function resolveIcon(key) {
  return ICON_MAP[key] ?? Soup
}

export default function Stack() {
  const reduceMotion = useReducedMotion()
  const { theme } = useTheme()
  const [filter, setFilter] = useState('all')

  const activeGroup = useMemo(
    () => (filter === 'all' ? null : STACK_GROUPS.find((g) => g.id === filter)),
    [filter]
  )

  return (
    <section id="skills" className="section-pad relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-mint/[0.06] blur-3xl dark:bg-mint/[0.05]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-violet/[0.05] blur-3xl dark:bg-violet/[0.04]"
      />

      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            index="03"
            label="Technology Stack"
            title={
              <>
                A stack I <span className="text-gradient">build with.</span>
              </>
            }
            sub="Languages, frameworks, databases and tools I use to design, build and ship software."
          />
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mb-12 flex flex-wrap gap-2" role="group" aria-label="Filter technologies">
            {FILTERS.map((f) => {
              const isActive = filter === f.id
              return (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  aria-pressed={isActive}
                  className={`relative rounded-full px-4 py-2.5 font-mono text-xs transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint-dim dark:focus-visible:outline-mint ${
                    isActive
                      ? 'font-semibold text-mint-dim dark:text-mint'
                      : 'text-carbon-muted hover:text-mint-dim dark:text-ink-muted dark:hover:text-mint'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-mint-dim bg-mint-soft shadow-[0_0_18px_-6px_rgba(18,169,138,0.55)] dark:border-mint dark:bg-mint/10 dark:shadow-[0_0_18px_-6px_rgba(47,224,184,0.45)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span
                      aria-hidden
                      className={`h-1.5 w-1.5 rounded-full bg-current transition-transform duration-300 ${
                        isActive ? 'scale-100' : 'scale-0'
                      }`}
                    />
                    {f.label}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <div className="relative">
          <p
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[11vw] font-bold leading-none tracking-tighter text-carbon/[0.04] lg:text-[9rem] dark:text-ink/[0.05]"
          >
            FULL STACK
          </p>

          <div className="relative">
            {STACK_GROUPS.map((group, gi) => {
              const dimmed = activeGroup !== null && activeGroup.id !== group.id
              const emphasized = activeGroup !== null && activeGroup.id === group.id
              return (
                <motion.div
                  key={group.id}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: gi * 0.06 }}
                  className={`grid gap-4 border-b border-paper-line py-8 transition-all duration-300 sm:grid-cols-[230px_1fr] sm:gap-10 sm:py-10 last:border-b-0 dark:border-surface-line ${
                    dimmed ? 'opacity-35 saturate-[0.55]' : 'opacity-100'
                  }`}
                >
                  <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-1.5">
                    <span className="font-mono text-[10px] text-ink-faint">0{gi + 1}</span>
                    <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-carbon dark:text-ink">
                      {group.label}
                    </h3>
                    <span
                      aria-hidden
                      className="hidden h-px w-16 bg-gradient-to-r from-mint-dim to-transparent sm:block dark:from-mint"
                    />
                  </div>

                  <div className="group/row flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-paper-line pt-5 transition-opacity duration-300 sm:border-t-0 sm:pt-0 dark:border-surface-line">
                    {group.items.map((item, ii) => {
                      const Icon = resolveIcon(item.icon)
                      const iconColor = item.darkColor && theme === 'dark' ? item.darkColor : item.color
                      return (
                        <motion.div
                          key={`${group.id}-${item.name}`}
                          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: ii * 0.05 }}
                          className="relative"
                        >
                          <div
                            aria-hidden
                            className="pointer-events-none absolute -top-11 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-lg border border-paper-line bg-paper-panel px-3 py-1.5 text-center opacity-0 shadow-panel transition-opacity duration-200 group-hover/tech:opacity-100 dark:border-surface-line dark:bg-surface-panel2"
                          >
                            <p className="font-mono text-[10px] font-semibold text-mint-dim dark:text-mint">
                              {item.name}
                            </p>
                            <p className="mt-0.5 font-mono text-[9px] text-carbon-muted dark:text-ink-muted">
                              {item.desc}
                            </p>
                          </div>

                          <div
                            className={`group/tech relative flex cursor-default items-center gap-2.5 py-2 transition-all duration-300 group-hover/row:opacity-40 hover:opacity-100 hover:-translate-y-0.5 ${
                              emphasized ? '-translate-y-0.5' : ''
                            }`}
                          >
                            <span
                              aria-hidden
                              className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-mint-dim to-violet transition-transform duration-300 group-hover/tech:scale-x-100 dark:from-mint dark:to-violet"
                            />
                            <Icon
                              size={20}
                              style={{ color: iconColor }}
                              className={`transition-all duration-300 group-hover/tech:scale-110 group-hover/tech:drop-shadow-[0_0_10px_currentColor] ${
                                emphasized
                                  ? 'scale-110 drop-shadow-[0_0_14px_currentColor]'
                                  : ''
                              }`}
                            />
                            <span
                              className={`font-display text-sm font-semibold tracking-tight transition-colors duration-300 ${
                                emphasized
                                  ? 'text-carbon dark:text-ink'
                                  : 'text-carbon-muted group-hover/tech:text-carbon dark:text-ink-muted dark:group-hover/tech:text-ink'
                              }`}
                            >
                              {item.name}
                            </span>
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
