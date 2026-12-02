'use client'

import { useEffect, useRef, useState } from 'react'

import { cn } from '@/utilities/ui'

export type StatItem = {
  value?: number
  prefix?: string
  suffix?: string
  grouped?: boolean
  text?: string
  label: string
}

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4)
}

function AnimatedNumber({
  value,
  prefix = '',
  suffix = '',
  grouped = true,
}: {
  value: number
  prefix?: string
  suffix?: string
  grouped?: boolean
}) {
  const [display, setDisplay] = useState(value)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    let started = false
    setDisplay(0)

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return
        started = true
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min((now - start) / 1600, 1)
          setDisplay(Math.round(easeOutQuart(progress) * value))
          if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.3 },
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  return (
    <span ref={ref}>
      {prefix}
      {display.toLocaleString('en-US', { useGrouping: grouped })}
      {suffix}
    </span>
  )
}

const MD_COLS: Record<number, string> = {
  1: 'md:grid-cols-1',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-4',
}

export const StatsGrid: React.FC<{
  stats: StatItem[]
  labelClassName?: string
}> = ({ stats, labelClassName }) => {
  const cols = stats.length > 4 ? 3 : Math.max(stats.length, 1)

  return (
    <dl className={cn('grid grid-cols-2 gap-x-6 gap-y-12', MD_COLS[cols])}>
      {stats.map((stat, i) => (
        <div
          key={`${stat.label}-${i}`}
          className={cn(
            'flex flex-col-reverse justify-end',
            i % cols !== 0 && 'md:border-l md:border-border md:pl-8',
          )}
        >
          <dt className={cn('mt-3 eyebrow', labelClassName)}>{stat.label}</dt>
          <dd className="font-heading text-[clamp(2.75rem,2rem+3vw,4.5rem)] leading-none font-semibold tracking-[-0.03em] text-foreground tabular-nums">
            {typeof stat.value === 'number' ? (
              <AnimatedNumber
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                grouped={stat.grouped}
              />
            ) : (
              stat.text
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}
