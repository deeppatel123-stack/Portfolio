import { useEffect, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Github, WifiOff } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import CountUp from '../hooks/useCountUp'
import { SITE } from '../data/site'

const API = `https://api.github.com/users/${SITE.githubUsername}`

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function fmtDay(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`
}

function fmtShort(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

function dayKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate()
  ).padStart(2, '0')}`
}

function buildStats(events, repos) {
  const counts = new Map()
  for (const ev of events) {
    const d = new Date(ev.created_at)
    const key = dayKey(d)
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }

  const days = [...counts.keys()].sort()
  const now = new Date()
  now.setHours(0, 0, 0, 0)

  let currentStreak = 0
  if (days.length > 0) {
    let cursor = new Date(now)
    if (!counts.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1)
    while (counts.has(dayKey(cursor))) {
      currentStreak += 1
      cursor.setDate(cursor.getDate() - 1)
    }
  }

  let longestStreak = 0
  let run = 0
  let prev = null
  for (const key of days) {
    if (prev) {
      const gap =
        (new Date(key) - new Date(prev)) / (1000 * 60 * 60 * 24)
      if (gap === 1) run += 1
      else run = 1
    } else {
      run = 1
    }
    longestStreak = Math.max(longestStreak, run)
    prev = key
  }

  let peakDay = null
  let topMonth = null
  const months = new Map()
  for (const [key, count] of counts.entries()) {
    if (!peakDay || count > peakDay.count) peakDay = { date: key, count }
    const m = key.slice(0, 7)
    months.set(m, (months.get(m) ?? 0) + count)
  }
  for (const [m, count] of months.entries()) {
    if (!topMonth || count > topMonth.count) topMonth = { month: m, count }
  }

  const dates = [
    ...repos.map((r) => r.created_at),
    ...events.map((e) => e.created_at)
  ].filter(Boolean)
  const firstActivity = dates.length ? dates.reduce((a, b) => (a < b ? a : b)) : null

  return {
    totalEvents: events.length,
    counts,
    currentStreak,
    longestStreak,
    peakDay,
    topMonth,
    firstActivity,
    years: buildYears(repos, events)
  }
}

function buildYears(repos, events) {
  const byYear = new Map()
  for (const r of repos) {
    const y = new Date(r.created_at).getFullYear()
    byYear.set(y, (byYear.get(y) ?? 0) + 1)
  }
  for (const ev of events) {
    const y = new Date(ev.created_at).getFullYear()
    byYear.set(y, (byYear.get(y) ?? 0) + 1)
  }
  const years = [...byYear.keys()].sort((a, b) => a - b)
  const min = years.length ? years[0] : new Date().getFullYear()
  const max = Math.max(years[years.length - 1] ?? min, new Date().getFullYear())
  const out = []
  for (let y = min; y <= max; y++) {
    out.push({ year: y, count: byYear.get(y) ?? 0 })
  }
  return out
}

export default function GitHub() {
  const reduceMotion = useReducedMotion()
  const [profile, setProfile] = useState(null)
  const [repos, setRepos] = useState([])
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    Promise.all([
      fetch(API, { signal: controller.signal }),
      fetch(`${API}/repos?sort=created&per_page=100`, { signal: controller.signal }),
      fetch(`${API}/events/public?per_page=100`, { signal: controller.signal })
    ])
      .then(async ([resProfile, resRepos, resEvents]) => {
        if (!resProfile.ok || !resRepos.ok) throw new Error('GitHub API request failed')
        return Promise.all([
          resProfile.json(),
          resRepos.json(),
          resEvents.ok ? resEvents.json() : []
        ])
      })
      .then(([profileData, repoData, eventData]) => {
        if (!Array.isArray(repoData)) throw new Error('Unexpected response')
        setProfile(profileData)
        setRepos(repoData)
        setEvents(Array.isArray(eventData) ? eventData : [])
        setError('')
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setError('Could not load GitHub data right now. Check your network and try again.')
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [])

  const stats = useMemo(() => buildStats(events, repos), [events, repos])

  const maxYearCount = Math.max(1, ...stats.years.map((y) => y.count))

  return (
    <section id="github" className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            index=""
            label="GitHub"
            title={
              <>
                Activity that speaks <span className="text-gradient">for itself.</span>
              </>
            }
            sub="A live developer timeline computed from the GitHub API — real public activity, no placeholders."
            right={
              <a href={SITE.github} target="_blank" rel="noreferrer" className="btn-outline">
                <Github size={15} />
                @{SITE.githubUsername}
              </a>
            }
          />
        </Reveal>

        {loading && (
          <div className="card p-10">
            <p className="font-mono text-sm text-ink-faint">
              <span className="animate-blink">▍</span> computing developer timeline…
            </p>
          </div>
        )}

        {error && (
          <div className="card flex flex-col items-center gap-4 p-10 text-center">
            <WifiOff size={32} className="text-ink-faint" />
            <p className="max-w-md text-sm leading-relaxed text-carbon-muted dark:text-ink-muted">
              {error}
            </p>
            <a href={SITE.github} target="_blank" rel="noreferrer" className="btn-outline">
              <Github size={15} />
              Open profile instead
            </a>
          </div>
        )}

        {!loading && !error && (
          <div className="card relative overflow-hidden p-6 sm:p-10">
            <div
              aria-hidden
              className="absolute inset-0 bg-dots bg-dots-light bg-[length:16px_16px] dark:bg-dots"
            />
            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  {profile?.avatar_url && (
                    <img
                      src={profile.avatar_url}
                      alt="GitHub avatar"
                      className="h-12 w-12 rounded-xl border border-paper-line dark:border-surface-line"
                    />
                  )}
                  <div>
                    <p className="font-display text-lg font-bold tracking-tight text-carbon dark:text-ink">
                      {profile?.name ?? 'Deep Patel'}
                    </p>
                    <a
                      href={SITE.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 font-mono text-xs text-ink-faint transition-colors hover:text-mint-dim dark:hover:text-mint"
                    >
                      @{SITE.githubUsername}
                      <ArrowUpRight size={11} />
                    </a>
                  </div>
                </div>
                <p className="corner-label">
                  <span className="text-mint-dim dark:text-mint">DEVELOPER</span> TIMELINE · LIVE
                </p>
              </div>

              <div className="mt-10">
                <p className="corner-label mb-5">YEAR TIMELINE</p>
                <div className="flex items-end gap-3 sm:gap-5">
                  {stats.years.map(({ year, count }) => {
                    const isCurrent = year === new Date().getFullYear()
                    return (
                      <div key={year} className="flex flex-1 flex-col items-center gap-2">
                        <span className="font-mono text-[10px] text-ink-faint">
                          {count > 0 ? count : ''}
                        </span>
                        <motion.div
                          initial={reduceMotion ? false : { scaleY: 0 }}
                          whileInView={{ scaleY: 1 }}
                          viewport={{ once: true, margin: '-40px' }}
                          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                          style={{ transformOrigin: 'bottom' }}
                          className={`h-20 w-full max-w-[64px] rounded-t-md ${
                            isCurrent
                              ? 'bg-gradient-to-t from-mint-dim to-mint'
                              : 'bg-paper-line dark:bg-surface-line2'
                          }`}
                          title={`${year} — ${count} public activities`}
                        />
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            isCurrent ? 'text-mint-dim dark:text-mint' : 'text-ink-faint'
                          }`}
                        >
                          {year}
                        </span>
                      </div>
                    )
                  })}
                  <div className="flex flex-1 flex-col items-center gap-2">
                    <span className="font-mono text-[10px] text-ink-faint">·</span>
                    <span
                      aria-hidden
                      className="h-20 w-full max-w-[64px] rounded-t-md border border-dashed border-mint-dim/40 dark:border-mint/30"
                    />
                    <span className="font-mono text-[11px] font-semibold text-mint-dim dark:text-mint">
                      NOW
                    </span>
                  </div>
                </div>
                <p className="mt-4 font-mono text-[10px] text-ink-faint">
                  {maxYearCount > 1
                    ? 'Bar height reflects public events + repositories per year.'
                    : 'One public event or repository count per bar — full history in progress.'}
                </p>
              </div>

              <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-paper-line bg-paper-line sm:grid-cols-3 dark:border-surface-line dark:bg-surface-line">
                <StatBlock
                  label="Contributions"
                  value={<CountUp value={stats.totalEvents} />}
                  suffix=""
                  sub="Last 90 days · public events"
                />
                <StatBlock
                  label="Current streak"
                  value={<CountUp value={stats.currentStreak} />}
                  suffix="d"
                  sub="Consecutive days"
                />
                <StatBlock
                  label="Longest streak"
                  value={<CountUp value={stats.longestStreak} />}
                  suffix="d"
                  sub="Consecutive days"
                />
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                <MetaCell label="Peak day" value={fmtDay(stats.peakDay?.date)} sub={`${stats.peakDay?.count ?? 0} events`} />
                <MetaCell
                  label="Top month"
                  value={fmtShort(stats.topMonth?.month)}
                  sub={`${stats.topMonth?.count ?? 0} events`}
                />
                <MetaCell label="First activity" value={fmtShort(stats.firstActivity)} sub="Earliest public repo / event" />
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-paper-line pt-6 dark:border-surface-line">
                <p className="font-mono text-[10px] uppercase tracking-widest text-ink-faint">
                  {profile ? `${profile.public_repos ?? 0} public repositories` : ''} ·{' '}
                  {stats.totalEvents} events analyzed
                </p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-ink-faint">
                  computed live from the GitHub API
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function StatBlock({ label, value, suffix, sub }) {
  return (
    <div className="bg-paper-panel p-6 dark:bg-surface-panel">
      <p className="corner-label">{label}</p>
      <p className="mt-3 font-display text-4xl font-bold tracking-tight text-carbon dark:text-ink">
        {value}
        {suffix && <span className="text-2xl text-mint-dim dark:text-mint">{suffix}</span>}
      </p>
      <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-ink-faint">{sub}</p>
    </div>
  )
}

function MetaCell({ label, value, sub }) {
  return (
    <div className="rounded-lg border border-paper-line bg-paper-panel/60 px-4 py-3.5 dark:border-surface-line dark:bg-surface-panel/60">
      <p className="corner-label">{label}</p>
      <p className="mt-1.5 font-display text-base font-bold tracking-tight text-carbon dark:text-ink">
        {value}
      </p>
      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-ink-faint">{sub}</p>
    </div>
  )
}
