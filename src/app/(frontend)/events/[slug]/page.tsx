import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import React from 'react'
import Link from 'next/link'
import RichText from '@/components/RichText'
import { Media } from '@/components/Media'
import { LumaEmbed } from '@/components/LumaEmbed'
import { Reveal } from '@/components/Reveal'
import { ButtonLink } from '@/components/ButtonLink'
import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { generateMeta } from '@/utilities/generateMeta'

import type { Event } from '@/payload-types'
import {
  eventDateCompact,
  eventDateRange,
  eventDateShort,
  eventTime,
} from '@/utilities/formatEventDate'
import { CalendarDays, MapPin, Tag, type IconProps } from '@/components/Icon'
import { eventTypeDescriptor, eventTypeLabel, eventVenue, isUpcoming } from '@/utilities/eventMeta'
import { StructuredData, eventSchema } from '@/components/StructuredData'
import { collectSlugs } from '@/utilities/staticParams'
import { decodeSlug, queryBySlug } from '@/utilities/queryBySlug'
import { LivePreviewListener } from '@/components/LivePreviewListener'

const BREAK_KEYWORDS = [
  'break',
  'lunch',
  'intermission',
  'networking',
  'reception',
  'dinner',
  'coffee',
  'tea',
  'registration',
  'check-in',
]

function isBreakItem(item: { time: string; title: string }): boolean {
  if (!item.time || item.time.trim() === '') return true
  const lower = item.title.toLowerCase()
  return BREAK_KEYWORDS.some((keyword) => lower.includes(keyword))
}

type Args = {
  params: Promise<{ slug: string }>
}

export const revalidate = 3600

export async function generateStaticParams() {
  return collectSlugs('events')
}

export default async function EventPage({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug } = await paramsPromise
  const decodedSlug = decodeSlug(slug)
  const event = decodedSlug ? await queryBySlug('events', decodedSlug, 2) : null

  if (!event) {
    notFound()
  }

  const {
    title,
    date,
    endDate,
    description,
    flyerImage,
    heroImage,
    hosts,
    speakers,
    agenda,
    lumaEventUrl,
    lumaEmbedUrl,
    eventType,
    eventStatus,
  } = event

  const venue = eventVenue(event)
  const descriptor = eventTypeDescriptor(eventType)
  const upcoming = isUpcoming(event)
  const cancelled = eventStatus === 'cancelled'
  const hero = heroImage && typeof heroImage !== 'number' ? heroImage : null
  const flyer = flyerImage && typeof flyerImage !== 'number' ? flyerImage : null
  const visual = hero ?? flyer

  return (
    <article>
      {draft && <LivePreviewListener />}
      <StructuredData data={eventSchema(event)} />

      <header className="container pt-12 pb-10 md:pt-20 md:pb-14">
        <p className="eyebrow">
          {eventTypeLabel(eventType)}
          {descriptor && <span className="normal-case tracking-normal"> · {descriptor}</span>}
        </p>
        <h1 className="mt-6 max-w-[22ch] text-hero text-balance break-words text-foreground">
          {title}
        </h1>
        <p className="dateline mt-6 text-muted-foreground">
          {eventDateRange(date, endDate)} · {eventTime(date)} (Accra)
        </p>
      </header>

      <div className="container pb-16 md:pb-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 space-y-14 md:space-y-20 lg:col-span-8">
            <div className="media-frame relative aspect-[16/10]">
              {visual ? (
                <Media
                  resource={visual}
                  fill
                  imgClassName={hero ? 'object-cover' : 'object-contain'}
                  size="(min-width: 1024px) 60vw, 100vw"
                  priority
                />
              ) : (
                <MediaPlaceholder label={eventTypeLabel(eventType)} />
              )}
            </div>

            {description && (
              <div className="max-w-[68ch]">
                <div className="prose max-w-none text-foreground">
                  <RichText data={description} enableGutter={false} />
                </div>
              </div>
            )}

            <PeopleList heading="Hosts" rows={hosts} />
            <PeopleList heading="Speakers" rows={speakers} />

            {agenda && agenda.length > 0 && (
              <section aria-labelledby="schedule-heading">
                <h2 id="schedule-heading" className="text-section">
                  Schedule
                </h2>
                <ol className="mt-8 border-b border-border">
                  {agenda.map((item, i) => {
                    const isBreak = isBreakItem(item)
                    return (
                      <li
                        key={item.id ?? i}
                        className={
                          isBreak
                            ? 'border-t border-border bg-muted px-4 py-4 md:px-6'
                            : 'grid gap-2 border-t border-border py-6 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-8'
                        }
                      >
                        {!isBreak && <p className="dateline text-muted-foreground">{item.time}</p>}
                        <div className="min-w-0">
                          <h3 className={isBreak ? 'text-lg' : 'text-title'}>{item.title}</h3>
                          {item.description && (
                            <p className="mt-2 max-w-[60ch] leading-relaxed text-muted-foreground">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </li>
                    )
                  })}
                </ol>
              </section>
            )}

            {upcoming && lumaEmbedUrl && (
              <section id="register" aria-labelledby="register-heading" className="scroll-mt-24">
                <h2 id="register-heading" className="text-section">
                  Register
                </h2>
                <div className="mt-8">
                  <LumaEmbed embedUrl={lumaEmbedUrl} eventUrl={lumaEventUrl} />
                </div>
              </section>
            )}
          </div>

          <aside
            aria-label="Event details"
            className="lg:col-span-4 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start"
          >
            <div className="border border-border bg-card p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 bg-muted py-4 pr-4 pl-5">
                <p>
                  <span className="block font-semibold text-foreground">
                    {eventDateCompact(date)}
                  </span>
                  <span className="block text-[0.9375rem] text-muted-foreground">
                    {eventTime(date)} (Accra)
                  </span>
                </p>
                {upcoming && !cancelled && (lumaEventUrl || lumaEmbedUrl) && (
                  <ButtonLink href={lumaEventUrl || '#register'} arrow>
                    Register
                    {lumaEventUrl && <span className="sr-only"> on Luma</span>}
                  </ButtonLink>
                )}
              </div>

              <dl className="mt-6 grid gap-3">
                <Fact Icon={CalendarDays} label="Date" value={eventDateRange(date, endDate)} />
                {venue && <Fact Icon={MapPin} label="Venue" value={venue} />}
                <Fact Icon={Tag} label="Type" value={eventTypeLabel(eventType)} />
              </dl>

              {cancelled ? (
                <p className="mt-6 border-t border-border pt-6 font-medium text-destructive">
                  This event has been cancelled.
                </p>
              ) : (
                !upcoming && (
                  <div className="mt-6 space-y-4 border-t border-border pt-6">
                    <p className="text-[0.9375rem] text-muted-foreground">This event has ended.</p>
                    <Link
                      href="/events"
                      className="link-underline inline-flex min-h-11 items-center"
                    >
                      See more events
                    </Link>
                  </div>
                )
              )}
            </div>
          </aside>
        </div>
      </div>
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug } = await paramsPromise
  const decodedSlug = decodeSlug(slug)
  const event = decodedSlug ? await queryBySlug('events', decodedSlug, 2) : null

  if (!event) return {}

  return generateMeta({
    doc: event,
    fallback: {
      title: event.title,
      description: event.date
        ? `Join us for ${event.title} on ${eventDateShort(event.date)}.`
        : `Join us for ${event.title}.`,
      image: event.heroImage || event.flyerImage,
    },
    path: `/events/${slug}`,
  })
}

function Fact({
  Icon,
  label,
  value,
}: {
  Icon: React.ComponentType<IconProps>
  label: string
  value: string
}) {
  return (
    <div className="flex items-start gap-3 text-[0.9375rem]">
      <dt className="flex shrink-0 items-center">
        <Icon className="mt-0.5 size-4 text-muted-foreground" />
        <span className="sr-only">{label}</span>
      </dt>
      <dd className="min-w-0 break-words text-foreground">{value}</dd>
    </div>
  )
}

function PeopleList({
  heading,
  rows,
}: {
  heading: string
  rows?: NonNullable<Event['speakers']> | null
}) {
  const people = (rows ?? []).flatMap(({ person, role }) =>
    person && typeof person !== 'number' ? [{ person, role }] : [],
  )

  if (people.length === 0) return null

  const id = `${heading.toLowerCase()}-heading`

  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="text-section">
        {heading}
      </h2>
      <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
        {people.map(({ person, role }, i) => (
          <Reveal key={person.id} as="li" delay={i * 50} className="min-w-0">
            <div className="media-frame relative aspect-square">
              {person.photo && typeof person.photo !== 'number' ? (
                <Media resource={person.photo} fill imgClassName="object-cover" size="240px" />
              ) : (
                <MediaPlaceholder label={person.name.charAt(0)} />
              )}
            </div>
            <h3 className="mt-4 text-lg break-words">{person.name}</h3>
            {(role || person.title) && (
              <p className="mt-1 text-[0.9375rem] text-muted-foreground">{role || person.title}</p>
            )}
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
