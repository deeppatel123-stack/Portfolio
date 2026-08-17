import { useEffect, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { BookOpen, ExternalLink, GitFork, Github, Star, Users, WifiOff } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { SITE } from '../data/site'

const API = `https://api.github.com/users/${SITE.githubUsername}`

const KNOWN_REPOS = [
  { name: 'SkillSync-AI-Career-Intelligence-Platform', title: 'SkillSync AI' },
  { name: 'Rental-Management-System', title: 'Rental Management System' },
  { name: 'CineWave', title: 'CineWave' },
  { name: 'Gear-Guard', title: 'GearGuard' },
  { name: 'DocClassifier', title: 'DocClassifier' }
]

const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  HTML: '#e34c26',
  CSS: '#563d7c',
  'Jupyter Notebook': '#DA5B0B',
  C: '#555555',
  'C++': '#f34b7d'
}

const DAYS = ['Mon', 'Wed', 'Fri']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function intensityClass(count) {
  if (count <= 0) return 'bg-paper-line dark:bg-surface-line'
  if (count <= 1) return 'bg-mint-dim/30 dark:bg-mint/25'
  if (count <= 2) return 'bg-mint-dim/55 dark:bg-mint/45'
  if (count <= 4) return 'bg-mint-dim/80 dark:bg-mint/70'
  return 'bg-mint dark:bg-mint'
}

function buildHeatmap(events) {
  const weeks = 8
  const cells = []
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const counts = new Map()
  for (const ev of events) {
    const date = new Date(ev.created_at)
    date.setHours(0, 0, 0, 0)
    const key = date.toISOString().slice(0, 10)
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }

  for (let w = weeks - 1; w >= 0; w--) {
    const weekStart = new Date(today)
    weekStart.setDate(today.getDate() - w * 7 - 6)
    const week = []
    for (let d = 0; d < 7; d++) {
      const day = new Date(weekStart)
      day.setDate(weekStart.getDate() + d)
      const key = day.toISOString().slice(0, 10)
      week.push({ date: day, count: counts.get(key) ?? 0 })
    }
    cells.push(week)
  }
  return cells
}

export default function GitHub() {
  const reduceMotion = useReducedMotion()
  const [profile, setProfile] = useState(null)
  const [repos, setRepos] = useState([])
  const [heatmap, setHeatmap] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    Promise.all([
      fetch(`${API}`, { signal: controller.signal }),
      fetch(`${API}/repos?sort=updated&per_page=100`, { signal: controller.signal }),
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
      .then(([profileData, repoData, events]) => {
        if (!Array.isArray(repoData)) throw new Error('Unexpected response')
        setProfile(profileData)
        setRepos(repoData)
        setHeatmap(buildHeatmap(Array.isArray(events) ? events : []))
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

  const languages = useMemo(() => {
    const counts = {}
    for (const repo of repos) {
      if (!repo.language) continue
      counts[repo.language] = (counts[repo.language] ?? 0) + 1
    }
    const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([lang, count]) => ({ lang, count, pct: Math.round((count / total) * 100) }))
  }, [repos])

  const selectedRepos = useMemo(() => {
    const matched = []
    const byName = new Map(repos.map((r) => [r.name, r]))
    for (const known of KNOWN_REPOS) {
      const repo = byName.get(known.name)
      if (repo) matched.push({ ...repo, displayTitle: known.title })
    }
    const matchedNames = new Set(matched.map((r) => r.name))
    for (const repo of repos) {
      if (matched.length >= 6) break
      if (!matchedNames.has(repo.name)) {
        matched.push({ ...repo, displayTitle: null })
      }
    }
    return matched
  }, [repos])

  const stats = profile
    ? [
        { icon: BookOpen, label: 'Public repos', value: profile.public_repos ?? 0 },
        { icon: Users, label: 'Followers', value: profile.followers ?? 0 },
        { icon: Users, label: 'Following', value: profile.following ?? 0 }
      ]
    : []

  const formatDate = (iso) =>
    iso ? new Date(iso).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) : ''

  return (
    <section id="github" className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            index="06"
            label="GitHub"
            title={
              <>
                Live from <span className="text-gradient">GitHub.</span>
              </>
            }
            sub="Real data fetched from the GitHub API — public activity, languages and repositories."
            right={
              <a href={SITE.github} target="_blank" rel="noreferrer" className="btn-outline">
                <Github size={15} />
                @{SITE.githubUsername}
              </a>
            }
          />
        </Reveal>

        {loading && (
          <div className="card p-8">
            <p className="font-mono text-sm text-ink-faint">
              <span className="animate-blink">▍</span> fetching github data…
            </p>
          </div>
        )}

        {error && (
          <div className="card flex flex-col items-center gap-4 p-10 text-center">
            <WifiOff size={32} className="text-ink-faint" />
            <p className="max-w-md text-sm leading-relaxed text-carbon-muted dark:text-ink-muted">{error}</p>
            <a href={SITE.github} target="_blank" rel="noreferrer" className="btn-outline">
              <Github size={15} />
              Open profile instead
            </a>
          </div>
        )}

        {!loading && !error && (
          <div className="space-y-10">
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map(({ icon: Icon, label, value }) => (
                <div key={label} className="card flex items-center gap-4 p-5">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-mint-soft text-mint-dim dark:text-mint">
                    <Icon size={17} />
                  </span>
                  <div>
                    <p className="font-display text-2xl font-bold tracking-tight text-carbon dark:text-ink">
                      {value.toLocaleString('en-IN')}
                    </p>
                    <p className="corner-label mt-0.5">{label}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="card p-6 sm:p-7">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <p className="corner-label">
                  <span className="text-mint-dim dark:text-mint">ACTIVITY</span> · LAST 8 WEEKS
                </p>
                <div className="flex items-center gap-2">
                  <span className="corner-label">Less</span>
                  {['bg-paper-line dark:bg-surface-line', 'bg-mint-dim/30 dark:bg-mint/25', 'bg-mint-dim/55 dark:bg-mint/45', 'bg-mint-dim/80 dark:bg-mint/70', 'bg-mint dark:bg-mint'].map(
                    (cls) => (
                      <span key={cls} className={`h-3 w-3 rounded-[3px] ${cls}`} />
                    )
                  )}
                  <span className="corner-label">More</span>
                </div>
              </div>

              {heatmap.length === 0 || heatmap.every((w) => w.every((d) => d.count === 0)) ? (
                <p className="text-sm text-carbon-muted dark:text-ink-muted">
                  No public events in the last 8 weeks — the repositories below are still live.
                </p>
              ) : (
                <div className="overflow-x-auto pb-2">
                  <div className="grid grid-cols-8 gap-1.5" style={{ minWidth: '560px' }}>
                    <div className="col-span-1 flex flex-col justify-between py-0.5">
                      <span className="font-mono text-[9px] text-ink-faint">{MONTHS[(new Date().getMonth() + 11) % 12]}</span>
                      <span className="font-mono text-[9px] text-ink-faint">{MONTHS[new Date().getMonth()]}</span>
                    </div>
                    {heatmap.map((week, w) => (
                      <div key={w} className="flex flex-col gap-1.5">
                        {week.map((day) => (
                          <span
                            key={day.date.toISOString()}
                            title={`${day.date.toDateString()} — ${day.count} event${day.count === 1 ? '' : 's'}`}
                            className={`h-3.5 w-3.5 rounded-[3px] ${intensityClass(day.count)}`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {languages.length > 0 && (
              <div className="card p-6 sm:p-7">
                <p className="corner-label mb-6">
                  <span className="text-mint-dim dark:text-mint">LANGUAGES</span> ACROSS REPOSITORIES
                </p>
                <div className="space-y-4">
                  {languages.map(({ lang, pct }) => (
                    <div key={lang}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 text-carbon-muted dark:text-ink-muted">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: LANGUAGE_COLORS[lang] ?? '#8B92A0' }}
                          />
                          {lang}
                        </span>
                        <span className="font-mono text-xs text-ink-faint">{pct}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-paper-line dark:bg-surface-line">
                        <motion.div
                          initial={reduceMotion ? { width: `${pct}%` } : { width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                          className="h-full rounded-full bg-gradient-to-r from-mint-dim to-violet"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <p className="corner-label mb-5">
                <span className="text-mint-dim dark:text-mint">SELECTED</span> REPOSITORIES
              </p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {selectedRepos.map((repo, i) => (
                  <motion.a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="card group relative flex flex-col overflow-hidden p-5 transition-all hover:-translate-y-1 hover:shadow-lift"
                  >
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-mint-dim via-mint to-violet transition-transform duration-400 group-hover:scale-x-100"
                    />
                    <div className="flex items-center gap-2">
                      <Github size={15} className="text-mint-dim dark:text-mint" />
                      <span className="font-mono text-sm font-semibold text-carbon transition-colors group-hover:text-mint-dim dark:text-ink dark:group-hover:text-mint">
                        {repo.displayTitle ?? repo.name}
                      </span>
                      <ExternalLink size={12} className="ml-auto text-ink-faint opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-carbon-muted dark:text-ink-muted">
                      {repo.description || 'No description provided.'}
                    </p>
                    <div className="mt-4 flex items-center gap-4 text-xs text-ink-faint">
                      {repo.language && (
                        <span className="flex items-center gap-1.5">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: LANGUAGE_COLORS[repo.language] ?? '#8B92A0' }}
                          />
                          {repo.language}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Star size={11} />
                        {repo.stargazers_count ?? 0}
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork size={11} />
                        {repo.forks_count ?? 0}
                      </span>
                      {repo.updated_at && (
                        <span className="ml-auto font-mono">{formatDate(repo.updated_at)}</span>
                      )}
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
