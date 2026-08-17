import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { SITE } from '../data/site'

const SOCIALS = [
  { icon: Github, href: SITE.github, label: 'GitHub' },
  { icon: Linkedin, href: SITE.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${SITE.email}`, label: 'Email' }
]

export default function Footer() {
  return (
    <footer className="border-t border-paper-line py-10 dark:border-surface-line">
      <div className="container-x flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="grid h-6 w-6 place-items-center rounded bg-mint font-mono text-[10px] font-bold text-surface">
            dp
          </span>
          <p className="font-mono text-xs text-carbon-muted dark:text-ink-muted">
            © {new Date().getFullYear()} Deep Patel · Ahmedabad, India
          </p>
        </div>

        <p className="hidden font-mono text-[11px] tracking-[0.2em] text-ink-faint md:block">
          BUILD · API · DATA · AI · SHIP
        </p>

        <div className="flex items-center gap-2">
          {SOCIALS.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="rounded-lg border border-paper-line p-2 text-carbon-muted transition-colors hover:border-mint-dim hover:text-mint-dim dark:border-surface-line dark:text-ink-muted dark:hover:border-mint dark:hover:text-mint"
            >
              <Icon size={15} />
            </a>
          ))}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="ml-2 rounded-lg border border-paper-line p-2 text-carbon-muted transition-colors hover:border-mint-dim hover:text-mint-dim dark:border-surface-line dark:text-ink-muted dark:hover:border-mint dark:hover:text-mint"
          >
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  )
}
