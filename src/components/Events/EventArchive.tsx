import React from 'react'

import { Reveal } from '@/components/Reveal'
import type { Event } from '@/payload-types'
import { eventYear } from '@/utilities/formatEventDate'
import { EventRow } from './EventRow'

export const EventArchive: React.FC<{ events: Event[] }> = ({ events }) => {
  const groups: { year: string; events: Event[] }[] = []
  for (const event of events) {
    const year = eventYear(event.date)
    const last = groups[groups.length - 1]
    if (last && last.year === year) last.events.push(event)
    else groups.push({ year, events: [event] })
  }

  return (
    <div className="space-y-12 md:space-y-16">
      {groups.map((group) => (
        <div key={group.year} className="grid gap-4 md:grid-cols-[8rem_minmax(0,1fr)] md:gap-8">
          <h3 className="font-heading text-2xl font-semibold tracking-[-0.02em] text-muted-foreground tabular-nums md:sticky md:top-[calc(var(--header-h)+1.5rem)] md:self-start">
            {group.year}
          </h3>
          <ul className="space-y-3">
            {group.events.map((event, i) => (
              <Reveal key={event.id} as="li" delay={Math.min(i, 5) * 40}>
                <EventRow event={event} showThumbnail />
              </Reveal>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
