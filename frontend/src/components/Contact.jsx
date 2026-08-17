import { useState } from 'react'
import { CheckCircle2, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react'
import { SITE } from '../data/site'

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

  return (
    <section id="contact" className="section-pad">
      <div className="container-x">
        <div className="relative mb-12">
          <span aria-hidden className="watermark">06</span>
          <p className="section-kicker">06 · contact</p>
          <h2 className="section-title">
            Let's build <span className="text-gradient">something</span>
          </h2>
          <p className="mt-3 max-w-xl text-ink-muted">
            Got a project, an internship, or just want to talk shop? My inbox is always open.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-4">
            {[
              { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
              { icon: Phone, label: 'Phone', value: SITE.phone, href: SITE.phoneHref },
              { icon: MapPin, label: 'Location', value: SITE.location, href: undefined },
              {
                icon: Github,
                label: 'GitHub',
                value: `github.com/${SITE.githubUsername}`,
                href: SITE.github
              },
              {
                icon: Linkedin,
                label: 'LinkedIn',
                value: 'linkedin.com/in/deep-patel-80b1a9323',
                href: SITE.linkedin
              }
            ].map(({ icon: Icon, label, value, href }) =>
              href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  className="card flex items-center gap-4 p-4 transition-transform hover:-translate-y-0.5"
                >
                  <span className="rounded-lg bg-signal-soft p-2.5 text-signal-dim dark:text-signal">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-ink-faint">{label}</p>
                    <p className="text-sm font-semibold text-carbon dark:text-ink">{value}</p>
                  </div>
                </a>
              ) : (
                <div
                  key={label}
                  className="card flex items-center gap-4 p-4"
                >
                  <span className="rounded-lg bg-signal-soft p-2.5 text-signal-dim dark:text-signal">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-ink-faint">{label}</p>
                    <p className="text-sm font-semibold text-carbon dark:text-ink">{value}</p>
                  </div>
                </div>
              )
            )}
          </div>

          <div className="card p-6 sm:p-8">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 size={44} className="text-signal-dim dark:text-signal" />
                <h3 className="mt-4 font-display text-xl font-bold text-carbon dark:text-ink">
                  Message ready to send!
                </h3>
                <p className="mt-2 max-w-sm text-sm text-ink-muted">
                  Your email app should have opened with the message drafted to{' '}
                  {SITE.email}. Thanks, {form.name || 'friend'} — I'll get back to you soon.
                </p>
                <button
                  onClick={() => {
                    setSent(false)
                    setForm({ name: '', email: '', message: '' })
                  }}
                  className="mt-6 btn-ghost"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-mono text-xs text-ink-muted" htmlFor="name">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Ada Lovelace"
                      className="w-full rounded-lg border border-void-line bg-paper-panel px-4 py-2.5 text-sm text-carbon outline-none transition-colors focus:border-signal-dim placeholder:text-ink-faint dark:bg-void-panel dark:text-ink dark:focus:border-signal"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-xs text-ink-muted" htmlFor="email">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="ada@example.com"
                      className="w-full rounded-lg border border-void-line bg-paper-panel px-4 py-2.5 text-sm text-carbon outline-none transition-colors focus:border-signal-dim placeholder:text-ink-faint dark:bg-void-panel dark:text-ink dark:focus:border-signal"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-xs text-ink-muted" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell me about your project…"
                    className="w-full resize-none rounded-lg border border-void-line bg-paper-panel px-4 py-2.5 text-sm text-carbon outline-none transition-colors focus:border-signal-dim placeholder:text-ink-faint dark:bg-void-panel dark:text-ink dark:focus:border-signal"
                  />
                </div>

                {error && (
                  <p className="rounded-lg border border-amber/40 bg-amber-soft px-4 py-2.5 text-sm text-amber-dim dark:text-amber">
                    {error}
                  </p>
                )}

                <button type="submit" className="btn-primary w-full justify-center sm:w-auto">
                  <Send size={16} />
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}