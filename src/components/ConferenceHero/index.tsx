import React from 'react'

import type { Media as MediaType } from '@/payload-types'
import { Media } from '@/components/Media'
import { CtaGroup, type CmsCta } from '@/components/ButtonLink'
import { Eyebrow, renderLines } from '@/components/SectionHeader'
import { Highlight } from '@/components/Highlight'
import { Countdown } from './Countdown'

export const ConferenceHero: React.FC<{
  eyebrow?: string | null
  heading?: string | null
  headingAccent?: string | null
  subtitle?: string | null
  ctas?: CmsCta[] | null
  media?: MediaType | null
  startsAt?: string | null
  marquee?: string[]
}> = ({ eyebrow, heading, headingAccent, subtitle, ctas, media, startsAt, marquee }) => {
  const trimmed = heading?.replace(/\s+$/, '') ?? ''
  const ticker = marquee?.filter(Boolean) ?? []

  return (
    <header className="tone-ink relative isolate overflow-hidden">
      {media && (
        <div className="absolute inset-0 -z-10">
          <Media
            resource={media}
            fill
            priority
            imgClassName="object-cover opacity-60"
            size="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/55 via-background/70 to-background" />
        </div>
      )}

      <div className="container flex flex-col items-center py-20 text-center md:py-28 lg:py-32">
        <Eyebrow className="mb-6 justify-center">{eyebrow}</Eyebrow>
        {(trimmed || headingAccent) && (
          <h1 className="max-w-[16ch] text-display text-foreground">
            {trimmed && renderLines(trimmed)}
            {headingAccent && (
              <>
                {trimmed && ' '}
                <Highlight>{headingAccent}</Highlight>
              </>
            )}
          </h1>
        )}
        {subtitle && <p className="mt-6 max-w-2xl text-lead text-muted-foreground">{subtitle}</p>}
        {startsAt && (
          <div className="mt-10 md:mt-12">
            <Countdown target={startsAt} />
          </div>
        )}
        <CtaGroup ctas={ctas} className="mt-10 justify-center md:mt-12" />
      </div>

      {ticker.length > 0 && (
        <div className="tone-default overflow-hidden border-y border-border py-4 md:py-5">
          <p className="sr-only">{ticker.join(' · ')}</p>
          <div aria-hidden="true" className="marquee flex w-max">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {Array.from({ length: 3 }).flatMap((_, r) =>
                  ticker.map((item, i) => (
                    <span
                      key={`${copy}-${r}-${i}`}
                      className="flex items-center font-heading text-[clamp(1.75rem,1.2rem+2.4vw,3.25rem)] leading-none font-semibold tracking-[-0.02em] whitespace-nowrap text-foreground"
                    >
                      {item}
                      <span className="mx-6 inline-block size-2.5 bg-foreground md:mx-10" />
                    </span>
                  )),
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
