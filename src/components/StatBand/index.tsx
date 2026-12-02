import React from 'react'

import { cn } from '@/utilities/ui'

export const StatBand: React.FC<{
  title: string
  stats: { value: string; label: string }[]
  id: string
}> = ({ title, stats, id }) => (
  <section aria-labelledby={id} className="tone-ink border-t border-border">
    <div className="container py-14 md:py-16">
      <h2 id={id} className="dateline text-center text-muted-foreground">
        {title}
      </h2>
      <dl
        className={cn(
          'mt-10 grid grid-cols-2 gap-y-10',
          stats.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-4',
        )}
      >
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={cn(
              'flex flex-col-reverse items-center text-center',
              i % 2 === 1 && 'border-l border-border',
              i > 0 && 'md:border-l md:border-border',
            )}
          >
            <dt className="dateline mt-3 text-foreground">{stat.label}</dt>
            <dd className="font-heading text-[clamp(3.25rem,2.2rem+4vw,5.5rem)] leading-[0.9] font-extrabold tracking-[-0.05em] text-transparent tabular-nums [-webkit-text-stroke:1.75px_var(--primary)]">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
)
