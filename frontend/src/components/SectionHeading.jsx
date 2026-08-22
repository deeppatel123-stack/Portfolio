export default function SectionHeading({ index, label, title, sub, right }) {
  return (
    <div className="mb-14">
      <p className="kicker">
        <span className="text-mint-dim dark:text-mint">{index}</span>
        {label}
      </p>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="max-w-2xl font-display text-[clamp(1.75rem,3.4vw,2.25rem)] font-bold leading-tight tracking-tight text-carbon dark:text-ink">
            {title}
          </h2>
          {sub && <p className="mt-4 max-w-xl text-base leading-relaxed text-carbon-muted dark:text-ink-muted">{sub}</p>}
        </div>
        {right}
      </div>
    </div>
  )
}
