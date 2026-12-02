import React from 'react'

import type { FeaturedEventBlockType } from '@/payload-types'
import { EventFeature } from '@/components/Events/EventFeature'
import { Reveal } from '@/components/Reveal'
import { Section } from '@/components/Section'
import { Eyebrow } from '@/components/SectionHeader'
import { getUpcomingEvents } from '@/blocks/_data/cached-queries'

type Props = FeaturedEventBlockType & { disableInnerContainer?: boolean }

export const FeaturedEventBlockComponent: React.FC<Props> = async ({ eyebrow }) => {
  const events = await getUpcomingEvents(1)
  const event = events[0]
  if (!event) return null

  return (
    <Section>
      <Reveal>
        <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
        <EventFeature event={event} headingLevel="h2" />
      </Reveal>
    </Section>
  )
}
