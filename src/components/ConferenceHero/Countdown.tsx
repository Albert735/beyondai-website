'use client'

import React, { useCallback, useSyncExternalStore } from 'react'

const UNITS = [
  { key: 'days', label: 'Days', ms: 86_400_000 },
  { key: 'hours', label: 'Hours', ms: 3_600_000 },
  { key: 'minutes', label: 'Minutes', ms: 60_000 },
  { key: 'seconds', label: 'Seconds', ms: 1_000 },
] as const

const split = (remaining: number) => {
  let rest = Math.max(0, remaining)
  return UNITS.map((unit) => {
    const value = Math.floor(rest / unit.ms)
    rest -= value * unit.ms
    return { ...unit, value }
  })
}

const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 1000)
  return () => window.clearInterval(id)
}

export const Countdown: React.FC<{ target: string }> = ({ target }) => {
  const targetMs = new Date(target).getTime()
  const getSnapshot = useCallback(() => Math.floor(Date.now() / 1000), [])
  const nowSeconds = useSyncExternalStore(subscribe, getSnapshot, () => null)

  const parts = nowSeconds === null ? null : split(targetMs - nowSeconds * 1000)
  if (parts && parts.every((p) => p.value === 0)) return null

  const days = parts?.[0].value

  return (
    <div>
      {days !== undefined && (
        <p className="sr-only">
          Starts in {days} day{days === 1 ? '' : 's'}
        </p>
      )}
      <div aria-hidden="true" className="flex items-start justify-center gap-2 sm:gap-3">
        {UNITS.map((unit, i) => {
          const value = parts ? String(parts[i].value).padStart(2, '0') : '--'
          return (
            <React.Fragment key={unit.key}>
              {i > 0 && (
                <span className="pt-3 font-heading text-2xl text-foreground/50 sm:pt-4 sm:text-3xl">
                  :
                </span>
              )}
              <div className="flex flex-col items-center gap-2">
                <div className="flex gap-1">
                  {value.split('').map((digit, d) => (
                    <span
                      key={d}
                      className="inline-flex h-14 w-10 items-center justify-center border border-border font-heading text-3xl font-semibold tabular-nums text-foreground sm:h-[4.5rem] sm:w-14 sm:text-5xl"
                    >
                      {digit}
                    </span>
                  ))}
                </div>
                <span className="dateline text-muted-foreground">{unit.label}</span>
              </div>
            </React.Fragment>
          )
        })}
      </div>
    </div>
  )
}
