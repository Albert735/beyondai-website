import React from 'react'
import Link from 'next/link'
import { ArrowRight } from '@/components/Icon'

import { Media } from '@/components/Media'
import type { Event } from '@/payload-types'
import { eventDateParts } from '@/utilities/formatEventDate'
import { eventTypeLabel, eventVenue } from '@/utilities/eventMeta'

export const EventRow: React.FC<{ event: Event; showThumbnail?: boolean }> = ({
  event,
  showThumbnail = false,
}) => {
  const { day, month, year, time, weekday } = eventDateParts(event.date)
  const venue = eventVenue(event)
  const image =
    showThumbnail && event.flyerImage && typeof event.flyerImage !== 'number'
      ? event.flyerImage
      : null

  return (
    <Link
      href={`/events/${event.slug}`}
      className="group grid grid-cols-1 gap-4 border border-border bg-card p-5 transition-colors duration-200 hover:border-foreground/30 sm:grid-cols-[9rem_minmax(0,1fr)_auto] sm:items-start sm:gap-8 md:p-7"
    >
      <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-3">
        <span className="dateline inline-flex h-6 items-center bg-foreground px-2 text-background">
          {eventTypeLabel(event.eventType)}
        </span>
        <p className="text-[0.9375rem] leading-snug text-foreground">
          <span className="sm:block">
            {weekday}, {month.charAt(0) + month.slice(1).toLowerCase()} {day}
          </span>
          <span className="text-muted-foreground sm:block">
            <span className="sm:hidden"> · </span>
            {time} · {year}
          </span>
        </p>
      </div>

      <div className="min-w-0">
        <h3 className="text-[clamp(1.25rem,1.05rem+0.9vw,1.75rem)] leading-[1.15] text-balance break-words text-foreground">
          {event.title}
        </h3>
        {venue && <p className="mt-2 text-[0.9375rem] break-words text-muted-foreground">{venue}</p>}
      </div>

      <div className="hidden items-center gap-6 sm:flex">
        {image && (
          <div className="media-frame media-zoom relative hidden aspect-[4/3] w-36 md:block lg:w-44">
            <Media resource={image} fill imgClassName="object-cover" size="176px" />
          </div>
        )}
        <ArrowRight
          aria-hidden="true"
          className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-foreground"
        />
      </div>
    </Link>
  )
}
