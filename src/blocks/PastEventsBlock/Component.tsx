import React from 'react'

import type { PastEventsBlockType } from '@/payload-types'
import { Section } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { EventArchive } from '@/components/Events/EventArchive'
import { getPastEvents } from '@/blocks/_data/cached-queries'

type Props = PastEventsBlockType & { disableInnerContainer?: boolean }

export const PastEventsBlockComponent: React.FC<Props> = async ({ eyebrow, heading, limit }) => {
  const events = await getPastEvents(limit ?? 20)
  if (events.length === 0) return null

  return (
    <Section>
      <SectionHeader eyebrow={eyebrow} heading={heading} />
      <div className="mt-12 md:mt-16">
        <EventArchive events={events} />
      </div>
    </Section>
  )
}
