import { useState } from 'react'
import { CheckCircle2, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { SITE } from '../data/site'

const CHANNELS = [
  { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Phone, label: 'Phone', value: SITE.phone, href: SITE.phoneHref },
  { icon: MapPin, label: 'Location', value: SITE.location },
  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/deep-patel-80b1a9323', href: SITE.linkedin },
  { icon: Github, label: 'GitHub', value: `github.com/${SITE.githubUsername}`, href: SITE.github }
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in all fields.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.')
      return
    }

    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const inputClass =
    'w-full rounded-lg border border-paper-line bg-paper-panel px-4 py-2.5 text-sm text-carbon outline-none transition-colors focus:border-mint-dim placeholder:text-ink-faint dark:border-surface-line dark:bg-surface-panel dark:text-ink dark:focus:border-mint'

  return (
    <section id="contact" className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            index="08"
            label="Contact"
            title={
              <>
                Let's build something <span className="text-gradient">useful.</span>
              </>
            }
            sub="Have a project, internship opportunity, or collaboration in mind? I'm always open to meaningful software engineering opportunities."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <Reveal delay={0.08}>
            <div className="space-y-3">
              {CHANNELS.map(({ icon: Icon, label, value, href }) =>
                href ? (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    className="card group flex items-center gap-4 p-4 transition-all hover:-translate-y-0.5 hover:shadow-lift"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-mint-soft text-mint-dim transition-colors group-hover:bg-mint group-hover:text-surface dark:text-mint">
                      <Icon size={17} />
                    </span>
                    <div className="min-w-0">
                      <p className="corner-label">{label}</p>
                      <p className="truncate text-sm font-semibold text-carbon dark:text-ink">{value}</p>
                    </div>
                  </a>
                ) : (
                  <div key={label} className="card flex items-center gap-4 p-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-mint-soft text-mint-dim dark:text-mint">
                      <Icon size={17} />
                    </span>
                    <div className="min-w-0">
                      <p className="corner-label">{label}</p>
                      <p className="truncate text-sm font-semibold text-carbon dark:text-ink">{value}</p>
                    </div>
                  </div>
                )
              )}
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="card p-6 sm:p-8">
              {sent ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <CheckCircle2 size={42} className="text-mint-dim dark:text-mint" />
                  <h3 className="mt-4 font-display text-xl font-bold text-carbon dark:text-ink">
                    Message ready to send!
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-carbon-muted dark:text-ink-muted">
                    Your email app should have opened with the message drafted to {SITE.email}.
                    Thanks, {form.name || 'friend'} — I'll get back to you soon.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false)
                      setForm({ name: '', email: '', message: '' })
                    }}
                    className="mt-6 btn-outline"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block corner-label" htmlFor="name">
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        autoComplete="name"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block corner-label" htmlFor="email">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        autoComplete="email"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block corner-label" htmlFor="message">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={6}
                      placeholder="Tell me about your project or opportunity…"
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg border border-paper-line bg-paper-panel px-4 py-2.5 text-sm text-carbon-muted dark:border-surface-line dark:bg-surface-panel dark:text-ink-muted"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <button type="submit" className="btn-primary">
                      <Send size={15} />
                      Send Message
                    </button>
                    <p className="font-mono text-[11px] text-ink-faint">
                      Opens your email app with the message pre-filled — no backend needed.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
