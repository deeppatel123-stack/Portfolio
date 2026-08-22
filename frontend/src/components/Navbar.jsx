import { useEffect, useState } from 'react'
import { FileText, Menu, Moon, Sun, X } from 'lucide-react'
import { SECTION_IDS, useActiveSection } from '../hooks/useActiveSection'
import { SITE } from '../data/site'

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' }
]

export default function Navbar({ theme, onToggleTheme }) {
  const active = useActiveSection()
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const scrollTo = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all ${
          scrolled
            ? 'border-b border-paper-line bg-paper-panel/85 backdrop-blur-md dark:border-surface-line dark:bg-surface-soft/85'
            : 'bg-transparent'
        }`}
      >
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-mint-dim via-mint to-violet"
          style={{ transform: `scaleX(${progress})` }}
        />
        <nav className="container-x flex h-16 items-center justify-between" aria-label="Main">
          <button
            onClick={() => scrollTo('home')}
            className="group"
            aria-label="Go to top"
          >
            <span className="font-display text-lg font-bold tracking-tight text-carbon transition-colors group-hover:text-mint-dim dark:text-ink dark:group-hover:text-mint">
              deep<span className="text-mint-dim dark:text-mint">.</span>
              <span className="font-medium text-carbon-muted dark:text-ink-muted">dev</span>
            </span>
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`relative rounded-md px-3 py-1.5 text-sm transition-colors ${
                  active === link.id
                    ? 'font-semibold text-mint-dim dark:text-mint'
                    : 'text-carbon-muted hover:text-carbon dark:text-ink-muted dark:hover:text-ink'
                }`}
              >
                {link.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-mint-dim to-violet transition-opacity duration-300 dark:from-mint dark:to-violet ${
                    active === link.id ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a href={SITE.resume} target="_blank" rel="noreferrer" className="btn-outline hidden px-3.5 py-1.5 text-xs lg:inline-flex">
              <FileText size={14} />
              View Resume
            </a>
            <button
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="rounded-lg border border-paper-line p-2.5 text-carbon-muted transition-colors hover:border-mint-dim hover:text-mint-dim dark:border-surface-line dark:text-ink-muted dark:hover:border-mint dark:hover:text-mint"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="rounded-lg border border-paper-line p-2.5 text-carbon-muted transition-colors hover:border-mint-dim hover:text-mint-dim md:hidden dark:border-surface-line dark:text-ink-muted dark:hover:border-mint dark:hover:text-mint"
            >
              <Menu size={16} />
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-paper-panel dark:bg-surface-soft">
          <div className="container-x flex h-16 items-center justify-between">
            <span className="font-display text-lg font-bold tracking-tight text-carbon dark:text-ink">
              deep<span className="text-mint-dim dark:text-mint">.</span>
              <span className="font-medium text-carbon-muted dark:text-ink-muted">dev</span>
            </span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="rounded-lg border border-paper-line p-2 text-carbon-muted dark:border-surface-line dark:text-ink-muted"
            >
              <X size={16} />
            </button>
          </div>
          <nav className="container-x flex flex-1 flex-col justify-center gap-1 pb-16" aria-label="Mobile">
            {SECTION_IDS.filter((id) => id !== 'home').map((id) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`flex items-center justify-between rounded-lg px-4 py-4 text-left font-display text-2xl font-bold capitalize transition-colors ${
                  active === id ? 'bg-mint-soft text-mint-dim dark:text-mint' : 'text-carbon dark:text-ink'
                }`}
              >
                {id}
                <span className="font-mono text-xs text-ink-faint">0{SECTION_IDS.indexOf(id)}</span>
              </button>
            ))}
            <a
              href={SITE.resume}
              target="_blank"
              rel="noreferrer"
              className="mt-6 btn-primary w-full"
            >
              <FileText size={16} />
              View Resume
            </a>
          </nav>
        </div>
      )}
    </>
  )
}
