import Link from 'next/link'
import React from 'react'
import { CalendarDays, Clock, MapPin } from '@/components/Icon'

import type { Event } from '@/payload-types'
import { ButtonLink } from '@/components/ButtonLink'
import { Media } from '@/components/Media'
import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { eventDateParts, eventDateRange } from '@/utilities/formatEventDate'
import { eventTypeLabel, eventVenue, isUpcoming } from '@/utilities/eventMeta'
import { excerptFromRichText } from '@/utilities/getReadingTime'

export const EventFeature: React.FC<{ event: Event; headingLevel?: 'h2' | 'h3' }> = ({
  event,
  headingLevel: Heading = 'h3',
}) => {
  const { title, slug, date, endDate, lumaEventUrl, eventType } = event
  const media = [event.heroImage, event.flyerImage].find((m) => m && typeof m !== 'number')
  const venue = eventVenue(event)
  const excerpt = excerptFromRichText(event.description as Record<string, unknown> | null, 180)
  const { day, month, time, weekday } = eventDateParts(date)
  const href = `/events/${slug}`
  const facts = [
    { Icon: CalendarDays, label: 'Date', value: eventDateRange(date, endDate) },
    { Icon: Clock, label: 'Time', value: `${time} (Accra)` },
    ...(venue ? [{ Icon: MapPin, label: 'Venue', value: venue }] : []),
  ]

  return (
    <article className="group relative grid grid-cols-1 border border-border bg-card transition-colors duration-200 hover:border-foreground/30 lg:grid-cols-12">
      <div className="media-frame media-zoom relative aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[30rem]">
        {media && typeof media !== 'number' ? (
          <Media
            resource={media}
            fill
            imgClassName="object-cover"
            size="(min-width: 1024px) 760px, 100vw"
          />
        ) : (
          <MediaPlaceholder label={eventTypeLabel(eventType)} />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-[oklch(14%_0.02_260/0.75)] to-transparent"
        />
        <div aria-hidden="true" className="absolute top-3 left-4 flex items-start gap-2 md:top-4 md:left-6">
          <span className="font-heading text-[4.5rem] leading-[0.9] font-extrabold tracking-[-0.05em] text-transparent tabular-nums [-webkit-text-stroke:1.75px_var(--primary)] md:text-[5.5rem]">
            {day}
          </span>
          <span className="dateline mt-2.5 leading-snug text-white md:mt-3.5">
            {month}
            <br />
            {weekday}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-6 p-6 sm:p-8 lg:col-span-5 lg:p-10">
        <span className="dateline inline-flex h-7 w-fit items-center bg-foreground px-2.5 text-background">
          {eventTypeLabel(eventType)}
        </span>

        <div>
          <Heading className="text-[clamp(1.625rem,1.3rem+1.3vw,2.375rem)] leading-[1.1] text-balance text-foreground">
            <Link href={href} className="stretched-link">
              {title}
            </Link>
          </Heading>
          {excerpt && (
            <p className="mt-4 line-clamp-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
              {excerpt}
            </p>
          )}
        </div>

        <dl className="grid gap-3 border-t border-border pt-5">
          {facts.map(({ Icon, label, value }) => (
            <div key={label} className="flex items-start gap-3 text-[0.9375rem]">
              <dt className="flex shrink-0 items-center">
                <Icon aria-hidden="true" className="mt-0.5 size-4 text-muted-foreground" />
                <span className="sr-only">{label}</span>
              </dt>
              <dd className="min-w-0 text-foreground">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="relative z-10 mt-auto flex flex-col gap-3 sm:flex-row">
          {isUpcoming(event) && lumaEventUrl && (
            <ButtonLink href={lumaEventUrl} className="w-full sm:w-auto">
              Register on Luma
            </ButtonLink>
          )}
          <ButtonLink href={href} variant="outline" arrow className="w-full sm:w-auto">
            Event details
          </ButtonLink>
        </div>
      </div>
    </article>
  )
}
