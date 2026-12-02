import React from 'react'
import { Media } from '@/components/Media'
import { cn } from '@/utilities/ui'

import type { Sponsor } from '@/payload-types'

const logoBase =
  'w-auto max-w-full object-contain grayscale motion-safe:transition motion-safe:duration-200 group-hover:grayscale-0 group-focus-visible:grayscale-0'

const bandLogo = `${logoBase} max-h-10 opacity-70 group-hover:opacity-100 group-focus-visible:opacity-100 md:max-h-12`
const gridLogo = `${logoBase} max-h-16 opacity-80 group-hover:opacity-100 group-focus-visible:opacity-100`

export const SponsorGrid: React.FC<{
  sponsors: Sponsor[]
  className?: string
  variant?: 'band' | 'grid'
}> = ({ sponsors, className, variant = 'band' }) => {
  const withLogos = sponsors.filter((s) => s.logo && typeof s.logo !== 'number')
  if (!withLogos.length) return null

  const band = variant === 'band'

  return (
    <ul
      className={cn(
        band
          ? 'flex flex-wrap items-center justify-center gap-x-14 gap-y-10'
          : 'flex flex-wrap justify-center pt-px pl-px',
        className,
      )}
    >
      {withLogos.map((sponsor) => {
        const inner = (
          <>
            <Media
              resource={sponsor.logo as Exclude<Sponsor['logo'], number>}
              className="flex items-center justify-center"
              imgClassName={band ? bandLogo : gridLogo}
              size={band ? '160px' : '(min-width: 1024px) 20vw, 40vw'}
            />
            {sponsor.url && <span className="sr-only">{sponsor.name} (opens in a new tab)</span>}
          </>
        )

        return (
          <li
            key={sponsor.id}
            className={band ? 'flex' : '-mt-px -ml-px flex aspect-3/2 w-1/2 border border-border bg-background sm:w-1/3 lg:w-1/4'}
          >
            {sponsor.url ? (
              <a
                href={sponsor.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'group flex items-center justify-center',
                  band
                    ? 'min-h-11 min-w-11'
                    : 'w-full p-6 transition-colors duration-200 hover:bg-muted md:p-8',
                )}
              >
                {inner}
              </a>
            ) : (
              <div
                role="img"
                aria-label={sponsor.name}
                className={cn(
                  'group flex items-center justify-center',
                  !band && 'w-full p-6 md:p-8',
                )}
              >
                {inner}
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
