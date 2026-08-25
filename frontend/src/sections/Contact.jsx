import { useState } from 'react'
import { CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { SITE } from '../data/site'
import { api } from '../lib/api'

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
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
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

    setSending(true)
    try {
      await api.submitContact(form)
      setSent(true)
    } catch (err) {
      setError(err.message || 'Failed to send message. Please try again.')
    } finally {
      setSending(false)
    }
  }

  const inputClass =
    'w-full rounded-lg border border-paper-line bg-paper-panel px-4 py-2.5 text-sm text-carbon outline-none transition-colors focus:border-mint-dim placeholder:text-ink-faint dark:border-surface-line dark:bg-surface-panel dark:text-ink dark:focus:border-mint'

  return (
    <section id="contact" className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            index="06"
            label="Contact"
            title={
              <>
                Let's build <span className="text-gradient">something.</span>
              </>
            }
            sub="Have a project, internship opportunity or collaboration in mind? Let's connect."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <Reveal delay={0.08}>
            <div className="border-y border-paper-line dark:border-surface-line">
              {CHANNELS.map(({ icon: Icon, label, value, href }) => {
                const inner = (
                  <>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-paper-line text-mint-dim transition-colors group-hover:border-mint-dim group-hover:bg-mint-soft dark:border-surface-line dark:text-mint dark:group-hover:border-mint dark:group-hover:bg-mint/10">
                      <Icon size={15} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="corner-label">{label}</p>
                      <p className="truncate font-mono text-sm font-semibold text-carbon dark:text-ink">
                        {value}
                      </p>
                    </div>
                  </>
                )
                return href ? (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    className="group flex items-center gap-4 border-b border-paper-line py-4 last:border-b-0 last:pb-0 transition-colors hover:text-mint-dim dark:border-surface-line dark:hover:text-mint"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={label} className="flex items-center gap-4 border-b border-paper-line py-4 last:border-b-0 last:pb-0 dark:border-surface-line">
                    {inner}
                  </div>
                )
              })}
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="card p-6 sm:p-8">
              {sent ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <CheckCircle2 size={42} className="text-mint-dim dark:text-mint" />
                  <h3 className="mt-4 font-display text-xl font-bold text-carbon dark:text-ink">
                    Message sent!
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-carbon-muted dark:text-ink-muted">
                    Thanks, {form.name || 'friend'}! Your message has been received.
                    I'll get back to you soon.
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
                      className="rounded-lg border border-red-300 bg-red-50 px-4 py-2.5 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      disabled={sending}
                      className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {sending ? (
                        <>
                          <Loader2 size={15} className="animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          Send Message
                        </>
                      )}
                    </button>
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
