import React from 'react'

import type { Page } from '@/payload-types'
import { Media } from '@/components/Media'
import { CtaGroup } from '@/components/ButtonLink'
import { Eyebrow, renderLines } from '@/components/SectionHeader'
import { Highlight } from '@/components/Highlight'

type HeroProps = NonNullable<Page['hero']>

export const PageHero: React.FC<HeroProps> = ({
  eyebrow,
  heading,
  headingAccent,
  subtitle,
  ctas,
  media,
}) => {
  const hasMedia = media && typeof media !== 'number'
  const trimmedHeading = heading?.replace(/\s+$/, '') ?? ''

  const title = (trimmedHeading || headingAccent) && (
    <h1 className="max-w-[18ch] text-balance text-center text-hero text-foreground">
      {trimmedHeading && renderLines(trimmedHeading)}
      {headingAccent && (
        <>
          {trimmedHeading && ' '}
          <Highlight>{headingAccent}</Highlight>
        </>
      )}
    </h1>
  )

  if (hasMedia) {
    return (
      <header className="tone-ink relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Media
            resource={media}
            fill
            priority
            imgClassName="object-cover motion-safe:animate-in motion-safe:fade-in motion-safe:duration-700"
            size="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[oklch(14%_0.02_260/0.92)] via-[oklch(14%_0.02_260/0.78)] to-[oklch(14%_0.02_260/0.6)] md:bg-gradient-to-r md:from-[oklch(14%_0.02_260/0.9)] md:via-[oklch(14%_0.02_260/0.6)] md:to-[oklch(14%_0.02_260/0.15)]" />
        </div>

        <div className="container flex min-h-[clamp(32rem,72svh,46rem)] flex-col items-center justify-center pt-24 pb-14 text-center md:pb-20">
          <Eyebrow className="mb-6 w-fit">{eyebrow}</Eyebrow>
          {title}

          {subtitle && (
            <p className="mx-auto mt-6 max-w-2xl text-lead text-foreground/85">{subtitle}</p>
          )}

          <CtaGroup ctas={ctas} className="mt-8 justify-center" size="default" />
        </div>
      </header>
    )
  }

  return (
    <header className="tone-default">
      <div className="container flex flex-col items-center pt-16 pb-12 text-center md:pt-24 md:pb-16 lg:pt-28">
        <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
        {title}

        {subtitle && (
          <p className="mx-auto mt-6 max-w-2xl text-lead text-muted-foreground">{subtitle}</p>
        )}

        <CtaGroup ctas={ctas} className="mt-8 justify-center" size="default" />
      </div>

      <div className="container">
        <div className="h-px bg-border" />
      </div>
    </header>
  )
}
