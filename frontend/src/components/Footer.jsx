import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { SITE } from '../data/site'

const SOCIALS = [
  { icon: Github, href: SITE.github, label: 'GitHub' },
  { icon: Linkedin, href: SITE.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${SITE.email}`, label: 'Email' }
]

export default function Footer() {
  return (
    <footer className="border-t border-paper-line py-12 dark:border-surface-line">
      <div className="container-x flex flex-col items-center justify-between gap-8 sm:flex-row sm:items-start">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-bold tracking-tight text-carbon dark:text-ink">
            deep<span className="text-mint-dim dark:text-mint">.</span>
            <span className="font-medium text-carbon-muted dark:text-ink-muted">dev</span>
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-faint">
            Software / Full Stack Developer
          </p>
          <p className="mt-4 font-mono text-[11px] text-ink-faint">
            Built with React · © {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {SOCIALS.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="rounded-lg border border-paper-line p-2.5 text-carbon-muted transition-colors hover:border-mint-dim hover:text-mint-dim dark:border-surface-line dark:text-ink-muted dark:hover:border-mint dark:hover:text-mint"
            >
              <Icon size={15} />
            </a>
          ))}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="rounded-lg border border-paper-line p-2.5 text-carbon-muted transition-colors hover:border-mint-dim hover:text-mint-dim dark:border-surface-line dark:text-ink-muted dark:hover:border-mint dark:hover:text-mint"
          >
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  )
}
