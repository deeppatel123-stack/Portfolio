import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { SECTION_IDS, useActiveSection } from '../hooks/useActiveSection'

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
            ? 'border-b border-void-line bg-paper-panel/85 backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-signal-dim via-signal to-electric"
          style={{ transform: `scaleX(${progress})` }}
        />
        <nav className="container-x flex h-16 items-center justify-between">
          <button
            onClick={() => scrollTo('home')}
            className="font-mono text-sm font-bold tracking-tight text-carbon dark:text-ink"
          >
            <span className="text-signal-dim dark:text-signal">~</span> deep<span className="text-signal-dim dark:text-signal">@</span>dev
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                  active === link.id
                    ? 'bg-signal-soft text-signal-dim dark:text-signal'
                    : 'text-ink-muted hover:text-carbon dark:hover:text-ink'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="rounded-md border border-void-line p-2 text-ink-muted transition-colors hover:text-carbon dark:hover:text-ink"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="rounded-md border border-void-line p-2 text-ink-muted transition-colors hover:text-carbon dark:hover:text-ink md:hidden"
            >
              <Menu size={16} />
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-paper-panel dark:bg-void-soft">
          <div className="container-x flex h-16 items-center justify-between">
            <span className="font-mono text-sm font-bold text-carbon dark:text-ink">
              <span className="text-signal-dim dark:text-signal">~</span> deep
            </span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="rounded-md border border-void-line p-2 text-ink-muted"
            >
              <X size={16} />
            </button>
          </div>
          <div className="container-x flex flex-1 flex-col justify-center gap-2 pb-16">
            {SECTION_IDS.filter((id) => id !== 'home').map((id) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`text-left font-display text-3xl font-bold capitalize transition-colors ${
                  active === id ? 'text-signal-dim dark:text-signal' : 'text-carbon dark:text-ink'
                }`}
              >
                {id}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
