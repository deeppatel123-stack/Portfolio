import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { BookOpen, Github, GitFork, ExternalLink, Star, Users, WifiOff } from 'lucide-react'
import { SITE } from '../data/site'

const API = `https://api.github.com/users/${SITE.githubUsername}`

const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  HTML: '#e34c26',
  CSS: '#563d7c',
  'Jupyter Notebook': '#DA5B0B',
  C: '#555555',
  'C++': '#f34b7d',
  PHP: '#4F5D95',
  Dart: '#00B4AB',
  Go: '#00ADD8',
  Rust: '#dea584'
}

function formatDate(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })
}

function RepoCard({ repo, i }) {
  const reduceMotion = useReducedMotion()
  const color = LANGUAGE_COLORS[repo.language] ?? '#8B92A0'

  return (
    <motion.a
      key={repo.id ?? repo.name}
      href={repo.html_url ?? `https://github.com/${SITE.githubUsername}/${repo.name}`}
      target="_blank"
      rel="noreferrer"
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: i * 0.06 }}
      className="card group relative flex flex-col overflow-hidden p-5 transition-transform hover:-translate-y-1"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-signal-dim via-signal to-electric transition-transform duration-500 group-hover:scale-x-100"
      />
      <div className="flex items-center gap-2">
        <Github size={16} className="text-signal-dim dark:text-signal" />
        <span className="font-mono text-sm font-semibold text-carbon transition-colors group-hover:text-signal-dim dark:text-ink dark:group-hover:text-signal">
          {repo.name}
        </span>
      </div>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
        {repo.description || 'No description provided.'}
      </p>
      <div className="mt-4 flex items-center gap-4 text-xs text-ink-faint">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
            {repo.language}
          </span>
        )}
        <span className="flex items-center gap-1">
          <Star size={12} />
          {repo.stargazers_count?.toLocaleString() ?? 0}
        </span>
        <span className="flex items-center gap-1">
          <GitFork size={12} />
          {repo.forks_count?.toLocaleString() ?? 0}
        </span>
        {repo.updated_at && (
          <span className="ml-auto font-mono">{formatDate(repo.updated_at)}</span>
        )}
      </div>
    </motion.a>
  )
}

function SkeletonCard() {
  return (
    <div className="card flex flex-col gap-3 p-5">
      <div className="h-4 w-1/3 animate-pulse rounded bg-void-line dark:bg-void-line2" />
      <div className="h-3 w-full animate-pulse rounded bg-void-line dark:bg-void-line2" />
      <div className="h-3 w-2/3 animate-pulse rounded bg-void-line dark:bg-void-line2" />
      <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-void-line dark:bg-void-line2" />
    </div>
  )
}

export default function GitHubActivity() {
  const reduceMotion = useReducedMotion()
  const [profile, setProfile] = useState(null)
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    Promise.all([
      fetch(`${API}`, { signal: controller.signal }),
      fetch(`${API}/repos?sort=updated&per_page=6`, { signal: controller.signal })
    ])
      .then(async ([resProfile, resRepos]) => {
        if (!resProfile.ok || !resRepos.ok) {
          throw new Error('GitHub API request failed')
        }
        return Promise.all([resProfile.json(), resRepos.json()])
      })
      .then(([profileData, repoData]) => {
        if (!Array.isArray(repoData)) throw new Error('Unexpected response')
        setProfile(profileData)
        setRepos(repoData)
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

  const stats = profile
    ? [
        { icon: BookOpen, label: 'Repos', value: profile.public_repos ?? 0 },
        { icon: Users, label: 'Followers', value: profile.followers ?? 0 },
        { icon: Users, label: 'Following', value: profile.following ?? 0 }
      ]
    : []

  return (
    <section id="github" className="section-pad">
      <div className="container-x">
        <div className="relative mb-12 flex flex-wrap items-end justify-between gap-4">
          <span aria-hidden className="watermark">05</span>
          <div>
            <p className="section-kicker">05 · github</p>
            <h2 className="section-title">
              Latest on <span className="text-gradient">GitHub</span>
            </h2>
          </div>
          <a href={SITE.github} target="_blank" rel="noreferrer" className="btn-ghost">
            <Github size={16} />
            @{SITE.githubUsername}
          </a>
        </div>

        {profile && !loading && !error && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 grid gap-4 sm:grid-cols-3"
          >
            {stats.map(({ icon: Icon, label, value }) => (
              <div key={label} className="card flex items-center gap-4 p-4">
                <span className="rounded-lg bg-signal-soft p-2.5 text-signal-dim dark:text-signal">
                  <Icon size={18} />
                </span>
                <div>
                  <p className="font-mono text-lg font-bold text-carbon dark:text-ink">
                    {value.toLocaleString()}
                  </p>
                  <p className="font-mono text-xs text-ink-faint">{label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {loading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        )}

        {error && (
          <div className="card flex flex-col items-center gap-4 p-10 text-center">
            <WifiOff size={36} className="text-ink-faint" />
            <p className="max-w-md text-sm leading-relaxed text-ink-muted">{error}</p>
            <a href={SITE.github} target="_blank" rel="noreferrer" className="btn-ghost">
              <Github size={16} />
              Open profile instead
            </a>
          </div>
        )}

        {!loading && !error && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo, i) => (
              <RepoCard key={repo.id} repo={repo} i={i} />
            ))}
          </div>
        )}

        {!loading && !error && repos.length > 0 && (
          <div className="mt-8 text-center">
            <a href={SITE.github} target="_blank" rel="noreferrer" className="btn-ghost">
              <ExternalLink size={16} />
              Explore all repositories
            </a>
          </div>
        )}
      </div>
    </section>
  )
}