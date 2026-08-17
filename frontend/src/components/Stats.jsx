const STATS = [
  { value: '26+', label: 'Public GitHub Repos' },
  { value: '2', label: 'Internships' },
  { value: '3', label: 'Hackathons' },
  { value: '9.44', label: 'Diploma CGPA' }
]

const CELL_CLASS = [
  'md:border-l-0',
  'border-l md:border-l',
  'border-t border-l-0 md:border-l md:border-t-0',
  'border-t border-l md:border-l md:border-t-0'
]

export default function Stats() {
  return (
    <section aria-label="Highlights" className="border-y border-void-line bg-paper-panel dark:bg-void-soft">
      <div className="container-x grid grid-cols-2 md:grid-cols-4">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className={`border-void-line px-4 py-8 text-center transition-colors hover:bg-signal-soft/40 ${CELL_CLASS[i]}`}
          >
            <p className="font-display text-3xl font-bold text-carbon dark:text-ink sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-1.5 font-mono text-[11px] uppercase tracking-widest text-ink-faint">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}