import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, ChevronDown, Mail } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import { SITE } from '../data/site'

const TERMINAL_PROMPT = 'guest@deep-portfolio:~$'

const ROLES = ['Full-Stack Developer', 'CSE Student', 'Problem Solver', 'MERN · Django · Spring Boot']

const terminalCommands = {
  help: [
    { label: 'help', value: 'Show this help message' },
    { label: 'about', value: 'Who I am, in one paragraph' },
    { label: 'skills', value: 'My current tech stack' },
    { label: 'projects', value: 'Featured projects' },
    { label: 'experience', value: 'Internships + education' },
    { label: 'whoami', value: 'Just a dev, hi' },
    { label: 'stack', value: 'Favorite tools' },
    { label: 'status', value: 'Current availability' },
    { label: 'contact', value: 'Ways to reach me' },
    { label: 'clear', value: 'Clear the terminal' }
  ],
  about: [
    { label: '>', value: 'CSE undergrad & full-stack developer from Ahmedabad, India.' },
    { label: '>', value: 'I build practical software with React, Node.js, Express, Django and MongoDB.' }
  ],
  skills: [
    { label: '>', value: 'Python · Java · JavaScript · React · Node.js · Express · Django · Spring Boot' },
    { label: '>', value: 'MongoDB · MySQL · PostgreSQL · SQLite · Tailwind CSS · Bootstrap' }
  ],
  projects: PROJECTS.map((p) => ({
    label: '»',
    value: `${p.title} — ${p.tagline}`
  })),
  experience: [
    { label: '>', value: 'Java Spring Boot Intern @ Just Digital Web (Jun – Aug 2024)' },
    { label: '>', value: 'JavaScript Intern @ Exgloma (Aug 2023)' },
    { label: '>', value: 'BE CSE @ LJIET Ahmedabad (5th semester) · Diploma CGPA 9.44' }
  ],
  whoami: [{ label: '>', value: 'Deep Patel — builder, problem-solver, caffeine-powered.' }],
  stack: [
    { label: '>', value: 'Editor: VS Code · Stack: MERN + Django + Spring Boot · Theme: dark, always' }
  ],
  status: [
    { label: '>', value: 'Open to internships & full-time opportunities — currently building in public.' }
  ],
  contact: [
    { label: '>', value: `Email: ${SITE.email}` },
    { label: '>', value: `GitHub: ${SITE.github} · LinkedIn: ${SITE.linkedin}` }
  ]
}

export default function Hero() {
  const reduceMotion = useReducedMotion()
  const [lines, setLines] = useState([])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)

  const [roleText, setRoleText] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduceMotion) {
      setRoleText(ROLES[0])
      return
    }
    const current = ROLES[roleIndex % ROLES.length]
    const speed = deleting ? 35 : 75

    if (!deleting && roleText === current) {
      const pause = setTimeout(() => setDeleting(true), 1700)
      return () => clearTimeout(pause)
    }
    if (deleting && roleText === '') {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % ROLES.length)
      return
    }
    const timer = setTimeout(
      () => setRoleText(current.slice(0, roleText.length + (deleting ? -1 : 1))),
      speed
    )
    return () => clearTimeout(timer)
  }, [roleText, deleting, roleIndex, reduceMotion])

  const bootLines = [
    { label: '$', value: 'Initializing command center...' },
    { label: '>', value: 'System ready. Type "help" to get started.' }
  ]

  useEffect(() => {
    if (reduceMotion) {
      setLines(bootLines)
    } else {
      const timer = setTimeout(() => setLines(bootLines), 600)
      return () => clearTimeout(timer)
    }
  }, [])

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return

    const newLines = [{ label: ':', value: `${TERMINAL_PROMPT} ${raw}` }]

    if (cmd === 'clear') {
      setLines([])
      return
    }

    const output = terminalCommands[cmd]
    if (output) {
      newLines.push(...output)
    } else {
      newLines.push({
        label: '!',
        value: `command not found: ${cmd} — try "help"`
      })
    }

    setLines((prev) => [...prev, ...newLines])
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      runCommand(input)
      setHistory((prev) => [...prev, input])
      setHistoryIndex(-1)
      setInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length === 0) return
      const next = (historyIndex + 1) % history.length
      setHistoryIndex(next)
      setInput(history[history.length - 1 - next] ?? '')
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex <= 0) {
        setHistoryIndex(-1)
        setInput('')
      } else {
        setHistoryIndex(historyIndex - 1)
        setInput(history[history.length - 1 - (historyIndex - 1)] ?? '')
      }
    }
  }

  return (
    <section id="home" className="relative overflow-hidden pt-16">
      <div className="absolute inset-0 bg-grid bg-grid-light bg-[length:44px_44px] dark:bg-grid" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-signal/10 blur-3xl dark:bg-signal/10"
        animate={reduceMotion ? undefined : { opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-electric/10 blur-3xl dark:bg-electric/10"
        animate={reduceMotion ? undefined : { x: [0, 40, -10, 0], y: [0, -25, 15, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-signal/10 blur-3xl dark:bg-signal/10"
        animate={reduceMotion ? undefined : { x: [0, -30, 10, 0], y: [0, 25, -15, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container-x relative grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 flex flex-wrap items-center gap-3"
          >
            <span className="font-mono text-sm text-signal-dim dark:text-signal">$ whoami</span>
            <span className="chip border-signal/40 text-signal-dim dark:text-signal">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
              </span>
              Open to internships &amp; full-time roles
            </span>
          </motion.div>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="font-display text-4xl font-bold leading-tight tracking-tight text-carbon sm:text-5xl lg:text-6xl dark:text-ink"
          >
            Deep Patel
            <span className="mt-2 flex items-center gap-1 text-xl font-semibold text-ink-muted sm:text-2xl">
              <span className="text-gradient">{roleText}</span>
              {!reduceMotion && (
                <span aria-hidden className="ml-0.5 inline-block h-7 w-[3px] animate-blink bg-signal" />
              )}
            </span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            {SITE.headline}
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a href={SITE.resume} target="_blank" rel="noreferrer" className="btn-primary">
              <ArrowDown size={16} />
              View Résumé
            </a>
            <a href="#projects" className="btn-ghost">
              <ArrowUpRight size={16} />
              View Projects
            </a>
            <a href="#contact" className="btn-ghost">
              <Mail size={16} />
              Contact
            </a>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-10 flex flex-wrap gap-2"
          >
            {['React', 'Node.js', 'Express.js', 'Django', 'Spring Boot', 'MongoDB', 'Tailwind CSS'].map(
              (s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              )
            )}
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="w-full"
        >
          <div className="overflow-hidden rounded-xl border border-void-line bg-void shadow-panel">
            <div className="flex items-center gap-2 border-b border-void-line bg-void-panel px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
              <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
              <span className="h-3 w-3 rounded-full bg-[#28C840]" />
              <span className="ml-3 font-mono text-xs text-ink-faint">
                deep@portfolio — zsh
              </span>
            </div>

            <div
              className="terminal-scroll h-80 overflow-y-auto p-4 font-mono text-[13px] leading-relaxed"
              onClick={(e) => e.currentTarget.querySelector('input')?.focus()}
            >
              {lines.map((line, i) => (
                <div key={i} className="flex gap-2">
                  <span
                    className={`shrink-0 select-none ${
                      line.label === '!'
                        ? 'text-[#FFB454]'
                        : line.label === '»'
                          ? 'text-signal-dim dark:text-signal'
                          : 'text-ink-faint'
                    }`}
                  >
                    {line.label}
                  </span>
                  <span className="whitespace-pre-wrap text-ink">{line.value}</span>
                </div>
              ))}

              <div className="mt-1 flex gap-2">
                <span className="shrink-0 select-none text-signal-dim dark:text-signal">❯</span>
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onFocus={(e) => (e.target.selectionStart = e.target.value.length)}
                  spellCheck={false}
                  autoComplete="off"
                  aria-label="Terminal input"
                  className="w-full bg-transparent text-ink caret-signal outline-none placeholder:text-ink-faint"
                  placeholder="type a command…"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        aria-hidden
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 md:flex"
      >
        <span className="font-mono text-[11px] text-ink-faint">$ scroll to explore</span>
        <motion.span
          animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={14} className="text-signal-dim dark:text-signal" />
        </motion.span>
      </motion.div>
    </section>
  )
}
