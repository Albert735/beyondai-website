import React from 'react'

import type { UpcomingEventsBlockType } from '@/payload-types'
import { EventFeature } from '@/components/Events/EventFeature'
import { EventRow } from '@/components/Events/EventRow'
import { ButtonLink } from '@/components/ButtonLink'
import { Reveal } from '@/components/Reveal'
import { Section } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { getUpcomingEvents } from '@/blocks/_data/cached-queries'

type Props = UpcomingEventsBlockType & { disableInnerContainer?: boolean }

export const UpcomingEventsBlockComponent: React.FC<Props> = async ({
  eyebrow,
  heading,
  ctaLabel,
  ctaHref,
  variant,
  skipFirst,
  limit,
}) => {
  const requested = limit ?? 3
  const fetchCount = skipFirst ? requested + 1 : requested
  const allEvents = await getUpcomingEvents(fetchCount)
  const events = skipFirst ? allEvents.slice(1) : allEvents
  if (events.length === 0) return null

  const action =
    ctaLabel && ctaHref ? (
      <ButtonLink href={ctaHref} variant="outline" arrow>
        {ctaLabel}
      </ButtonLink>
    ) : undefined

  const numbered = variant === 'numberedList'
  const [first, ...rest] = events
  const rows = numbered ? events : rest

  return (
    <Section>
      <SectionHeader eyebrow={eyebrow} heading={heading} action={action} />
      <div className="mt-10 space-y-3 md:mt-14">
        {!numbered && first && (
          <Reveal>
            <EventFeature event={first} />
          </Reveal>
        )}
        {rows.length > 0 && (
          <ul className="space-y-3">
            {rows.map((event, i) => (
              <Reveal key={event.id} as="li" delay={i * 60}>
                <EventRow event={event} />
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </Section>
  )
}
