import { motion, useReducedMotion } from 'framer-motion'
import {
  SiGithub,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiDjango,
  SiSpringboot
} from 'react-icons/si'
import { ArrowUpRight, Brain, FileText, Network, Send } from 'lucide-react'
import { SITE } from '../data/site'
import { useTheme } from '../hooks/useTheme'

const FRAGMENTS = [
  { text: 'REACT', x: '4%', y: '14%', size: 'text-2xl', accent: false, delay: 0 },
  { text: 'DJANGO', x: '84%', y: '20%', size: 'text-xl', accent: true, delay: 1.2 },
  { text: 'NODE.JS', x: '76%', y: '70%', size: 'text-xl', accent: false, delay: 2.1 },
  { text: 'MONGODB', x: '6%', y: '76%', size: 'text-lg', accent: false, delay: 3 },
  { text: 'SPRING BOOT', x: '88%', y: '48%', size: 'text-lg', accent: false, delay: 1.8 },
  { text: 'ML', x: '14%', y: '46%', size: 'text-xl', accent: true, delay: 2.6 }
]

const CODE_FRAGMENTS = [
  { text: "await api.post('/apply')", x: '4%', y: '6%' },
  { text: 'model.predict(doc)', x: '64%', y: '4%' },
  { text: '{ title, stack, tags }', x: '56%', y: '46%' },
  { text: 'SELECT * FROM opportunities;', x: '-2%', y: '52%' },
  { text: '@RestController', x: '36%', y: '86%' },
  { text: 'npm run build ✓', x: '76%', y: '84%' }
]

function CanvasNode({ icon: Icon, label, color, x, y, floatDelay }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: floatDelay }}
      style={{ left: x, top: y }}
      className="absolute z-10"
    >
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : { y: [0, -6, 0], transition: { duration: 7, repeat: Infinity, ease: 'easeInOut', delay: floatDelay } }
        }
        className="flex items-center gap-2 rounded-full border border-paper-line bg-paper-panel/80 py-1.5 pl-2 pr-3.5 shadow-panel backdrop-blur-sm dark:border-surface-line dark:bg-surface-panel/80"
      >
        <Icon size={15} style={{ color }} />
        <span className="font-mono text-[11px] font-semibold text-carbon dark:text-ink">
          {label}
        </span>
      </motion.div>
    </motion.div>
  )
}

function FlowLine({ left, top, height, delay }) {
  const reduceMotion = useReducedMotion()
  return (
    <div
      aria-hidden
      className="absolute w-px bg-gradient-to-b from-mint-dim/40 via-mint/40 to-violet/40"
      style={{ left, top, height }}
    >
      {!reduceMotion && (
        <span className="animate-flow absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-mint shadow-[0_0_8px_rgba(47,224,184,0.8)]" />
      )}
    </div>
  )
}

function CodeCanvas() {
  const reduceMotion = useReducedMotion()
  const { theme } = useTheme()
  const githubColor = theme === 'dark' ? '#E6EDF3' : '#181717'
  const djangoColor = theme === 'dark' ? '#44B78B' : '#092E20'

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden
      className="relative mx-auto w-full"
      style={{ perspective: '1400px' }}
    >
      <div
        className="relative h-[340px] w-full sm:h-[420px] lg:h-[500px]"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateX(4deg)' }}
      >
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-mint/15 via-transparent to-violet/15 blur-2xl"
        />

        {CODE_FRAGMENTS.map((f) => (
          <motion.span
            key={f.text}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="absolute hidden font-mono text-[10px] tracking-wide text-ink-faint/80 sm:block"
            style={{ left: f.x, top: f.y }}
          >
            <motion.span
              className="inline-block"
              animate={
                reduceMotion
                  ? undefined
                  : { y: [0, -5, 0], transition: { duration: 9, repeat: Infinity, ease: 'easeInOut' } }
              }
            >
              {f.text}
            </motion.span>
          </motion.span>
        ))}

        <motion.span
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute right-[6%] top-[2%]"
        >
          <motion.span
            className="inline-block"
            animate={
              reduceMotion
                ? undefined
                : { y: [0, -7, 0], transition: { duration: 8, repeat: Infinity, ease: 'easeInOut' } }
            }
          >
            <SiGithub size={22} style={{ color: githubColor }} className="opacity-70" />
          </motion.span>
        </motion.span>

        <FlowLine left="24%" top="30%" height="40%" delay={0} />
        <FlowLine left="50%" top="34%" height="32%" delay={1.6} />
        <FlowLine left="76%" top="30%" height="40%" delay={3.2} />

        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden
        >
          <line
            x1="24"
            y1="70"
            x2="76"
            y2="70"
            stroke="#2FE0B8"
            strokeOpacity="0.35"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            strokeDasharray="3 4"
            className={reduceMotion ? '' : 'animate-dash'}
          />
          <line
            x1="50"
            y1="66"
            x2="50"
            y2="70"
            stroke="#9CA6FF"
            strokeOpacity="0.5"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <circle cx="50" cy="68" r="0.8" fill="#9CA6FF" />
        </svg>

        <CanvasNode icon={SiReact} label="React" color="#61DAFB" x="17%" y="18%" floatDelay={0.4} />
        <CanvasNode icon={SiNodedotjs} label="Node.js" color="#5FA04E" x="18%" y="50%" floatDelay={0.7} />
        <CanvasNode icon={SiMongodb} label="MongoDB" color="#47A248" x="16%" y="70%" floatDelay={1} />

        <CanvasNode icon={SiDjango} label="Django" color={djangoColor} x="43%" y="22%" floatDelay={0.6} />
        <CanvasNode icon={Brain} label="Machine Learning" color="#9CA6FF" x="38%" y="66%" floatDelay={0.9} />

        <CanvasNode icon={SiSpringboot} label="Spring Boot" color="#6DB33F" x="69%" y="18%" floatDelay={0.8} />
        <CanvasNode icon={Network} label="REST APIs" color="#2FE0B8" x="68%" y="70%" floatDelay={1.1} />

        <motion.span
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="absolute left-[8%] top-[10%] hidden lg:block"
        >
          <motion.span
            className="inline-block"
            animate={
              reduceMotion
                ? undefined
                : { y: [0, -6, 0], transition: { duration: 10, repeat: Infinity, ease: 'easeInOut' } }
            }
          >
            <SiReact size={20} style={{ color: '#61DAFB' }} className="opacity-60" />
          </motion.span>
        </motion.span>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const reduceMotion = useReducedMotion()

  const fade = (delay) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }
  })

  return (
    <section id="home" className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-52 left-1/3 h-[30rem] w-[40rem] -translate-x-1/2 rounded-full bg-mint/[0.09] blur-3xl dark:bg-mint/[0.06]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-violet/[0.08] blur-3xl dark:bg-violet/[0.05]"
      />

      {FRAGMENTS.map((f) => (
        <motion.span
          key={f.text}
          aria-hidden
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: f.delay }}
          className="pointer-events-none absolute hidden select-none font-mono font-bold tracking-[0.3em] lg:block"
          style={{ left: f.x, top: f.y }}
        >
          <motion.span
            className={`inline-block ${f.size} ${
              f.accent
                ? 'text-mint-dim/10 dark:text-mint/10'
                : 'text-carbon/[0.05] dark:text-ink/[0.06]'
            }`}
            animate={
              reduceMotion
                ? undefined
                : { y: [0, -10, 0], transition: { duration: 9, repeat: Infinity, ease: 'easeInOut' } }
            }
          >
            {f.text}
          </motion.span>
        </motion.span>
      ))}

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        <div>
          <motion.p {...fade(0)} className="kicker">
            <span className="text-mint-dim dark:text-mint">01</span> · SOFTWARE ENGINEER
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            className="mt-7 font-display text-6xl font-bold leading-[0.98] tracking-tight text-carbon sm:text-7xl lg:text-8xl dark:text-ink"
          >
            Deep Patel
          </motion.h1>

          <motion.p
            {...fade(0.16)}
            className="mt-6 font-display text-2xl font-semibold leading-snug tracking-tight text-carbon sm:text-3xl dark:text-ink"
          >
            Full Stack Developer building{' '}
            <span className="text-gradient">practical software.</span>
          </motion.p>

          <motion.p
            {...fade(0.22)}
            className="mt-3 font-mono text-sm tracking-wide text-ink-faint"
          >
            <span className="text-mint-dim dark:text-mint">MERN</span> ·{' '}
            <span className="text-mint-dim dark:text-mint">Django</span> ·{' '}
            <span className="text-mint-dim dark:text-mint">Spring Boot</span> · Machine Learning
          </motion.p>

          <motion.div {...fade(0.27)} className="mt-7">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-mint-dim/30 bg-mint-soft px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-carbon dark:border-mint/25 dark:bg-mint/[0.07] dark:text-ink">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
              </span>
              <span className="text-mint-dim dark:text-mint">Open&nbsp;to</span>
              software internships &amp; full-time roles
            </p>
          </motion.div>

          <motion.p
            {...fade(0.33)}
            className="mt-7 max-w-2xl leading-relaxed text-carbon-muted dark:text-ink-muted"
          >
            Computer Science Engineering student focused on building full-stack applications,
            REST APIs, database-driven systems and intelligent software solutions.
          </motion.p>

          <motion.div {...fade(0.42)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              View Projects
              <ArrowUpRight size={16} />
            </a>
            <a href={SITE.resume} target="_blank" rel="noreferrer" className="btn-outline">
              <FileText size={16} />
              View Resume
            </a>
            <a href="#contact" className="btn-ghost">
              <Send size={16} />
              Contact Me
            </a>
          </motion.div>

          <motion.div
            {...fade(0.52)}
            className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-paper-line pt-6 font-mono text-xs text-ink-faint dark:border-surface-line"
          >
            <span>Ahmedabad, Gujarat</span>
            <span aria-hidden className="text-mint-dim dark:text-mint">
              ·
            </span>
            <span>B.E. CSE — 5th Semester</span>
            <span aria-hidden className="text-mint-dim dark:text-mint">
              ·
            </span>
            <span>9.44 Diploma CGPA</span>
          </motion.div>
        </div>

        <CodeCanvas />
      </div>
    </section>
  )
}
