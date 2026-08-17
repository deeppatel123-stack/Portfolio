import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { SITE } from '../data/site'

export default function Footer() {
  return (
    <footer className="border-t border-void-line py-10">
      <div className="container-x flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div>
          <p className="font-mono text-sm text-ink-faint">
            $ echo "thanks for visiting" <span className="text-signal-dim dark:text-signal">→ done</span>
          </p>
          <p className="mt-1 font-mono text-xs text-ink-faint/70">
            © {new Date().getFullYear()} Deep Patel — React, Vite &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex items-center gap-2">
          {[
            { icon: Github, href: SITE.github, label: 'GitHub' },
            { icon: Linkedin, href: SITE.linkedin, label: 'LinkedIn' },
            { icon: Mail, href: `mailto:${SITE.email}`, label: 'Email' }
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="rounded-md border border-void-line p-2 text-ink-muted transition-colors hover:border-signal-dim hover:text-signal-dim dark:hover:border-signal dark:hover:text-signal"
            >
              <Icon size={15} />
            </a>
          ))}

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="ml-2 rounded-md border border-void-line p-2 text-ink-muted transition-colors hover:border-signal-dim hover:text-signal-dim dark:hover:border-signal dark:hover:text-signal"
          >
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  )
}