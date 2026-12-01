import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import React from 'react'
import { Calendar, MapPin, Globe } from 'lucide-react'
import RichText from '@/components/RichText'
import { Media } from '@/components/Media'
import { LumaEmbed } from '@/components/LumaEmbed'
import { Reveal } from '@/components/Reveal'
import { generateMeta } from '@/utilities/generateMeta'

import type { Event } from '@/payload-types'
import { eventDate, eventDateShort, eventTime } from '@/utilities/formatEventDate'
import { StructuredData, eventSchema } from '@/components/StructuredData'
import { collectSlugs } from '@/utilities/staticParams'
import { decodeSlug, queryBySlug } from '@/utilities/queryBySlug'
import { LivePreviewListener } from '@/components/LivePreviewListener'

const EVENT_TYPE_LABELS: Record<string, string> = {
  'ai-watch': 'AI Watch — Monthly Forum',
  'nyansa-futures': 'Nyansa Futures — Conference',
  'beyond-the-algorithm': 'Beyond the Algorithm',
  other: 'Event',
}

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
    location,
    isVirtual,
    description,
    flyerImage,
    heroImage,
    hosts,
    speakers,
    agenda,
    lumaEventUrl,
    lumaEmbedUrl,
    eventType,
  } = event

  const formattedDate = eventDate(date)
  const formattedTime = eventTime(date)

  const hasHeroImage = heroImage && typeof heroImage !== 'number'
  const hasFlyer = flyerImage && typeof flyerImage !== 'number'

  return (
    <article>
      {draft && <LivePreviewListener />}
      <StructuredData data={eventSchema(event)} />

      <section className="relative min-h-[var(--hero-h)] bg-dark flex items-end overflow-hidden">
        {hasHeroImage && (
          <>
            <div className="absolute inset-0">
              <Media resource={heroImage} fill imgClassName="object-cover" />
            </div>
            <div className="absolute inset-0 bg-linear-to-t from-dark via-dark/70 to-dark/30" />
          </>
        )}
        {!hasHeroImage && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 60% 50% at 50% 40%, oklch(83.5% 0.16 165.7 / 0.07) 0%, transparent 70%)',
            }}
          />
        )}

        <div className="container relative z-10 py-16 md:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 lg:items-end">
            <div className={hasFlyer ? 'lg:col-span-8' : 'lg:col-span-12'}>
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-3 py-1 text-xs font-mono uppercase tracking-wider text-primary-deep border border-primary-deep/30">
                  {EVENT_TYPE_LABELS[eventType] || eventType}
                </span>
                {isVirtual && (
                  <span className="px-3 py-1 text-xs font-mono uppercase tracking-wider text-foreground/60 border border-foreground/20">
                    Virtual Event
                  </span>
                )}
              </div>

              <h1 className="text-hero text-foreground font-bold uppercase tracking-tight mb-8 max-w-4xl">
                {title}
              </h1>

              <div className="flex flex-wrap gap-6 text-foreground/80 mb-10">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary-deep" />
                  {formattedDate} at {formattedTime}
                </span>
                {endDate && (
                  <span>
                    &mdash;{' '}
                    {eventDate(endDate, { weekday: false })}
                  </span>
                )}
                {location && (
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary-deep" />
                    {location}
                  </span>
                )}
                {isVirtual && (
                  <span className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-primary-deep" />
                    Virtual
                  </span>
                )}
              </div>

              {lumaEventUrl && (
                <a
                  href={lumaEventUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-7 py-3.5 bg-primary text-primary-foreground font-semibold text-sm uppercase tracking-wider hover:brightness-110 transition-all"
                >
                  Register to Attend
                </a>
              )}
            </div>

            {hasFlyer && (
              <div className="lg:col-span-4">
                <div className="border-t-2 border-primary-deep bg-dark/40 shadow-2xl">
                  <Media resource={flyerImage} imgClassName="block h-auto w-full" />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-primary/30 to-transparent" />
      </section>

      {description && (
        <section className="bg-white py-16 md:py-20">
          <div className="container">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-4">
                  <p className="text-sm tracking-widest uppercase text-primary-deep mb-4 font-mono">
                    [About This Event]
                  </p>
                  <h2 className="text-lg md:text-xl font-bold uppercase tracking-tight text-gray-900">
                    What to Expect
                  </h2>
                  <div className="w-16 h-0.5 bg-primary mt-4" />
                </div>
                <div className="lg:col-span-8">
                  <div className="bg-white prose [&_p]:text-gray-700 [&_li]:text-gray-700 [&_h2]:text-gray-900 [&_h3]:text-gray-900 max-w-none">
                    <RichText data={description} enableGutter={false} />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <PeopleGrid eyebrow="[Hosts]" heading="Meet Your Hosts" rows={hosts} />

      <PeopleGrid eyebrow="[Speakers]" heading="Who's Speaking" rows={speakers} />

      {agenda && agenda.length > 0 && (
        <section className="bg-white py-16 md:py-20">
          <div className="container">
            <Reveal>
              <p className="text-sm tracking-widest uppercase text-primary-deep mb-4 font-mono">
                [Schedule]
              </p>
              <h2 className="text-section font-bold uppercase tracking-tight leading-[1.1] mb-16 text-gray-900">
                Schedule
              </h2>
            </Reveal>

            <div>
              {agenda.map((item, i) => {
                const isBreak = isBreakItem(item)

                if (isBreak) {
                  return (
                    <Reveal key={i} delay={i * 40}>
                      <div className="my-6">
                        <div className="bg-gray-100 py-8 px-8 md:px-12 rounded-lg">
                          <h3 className="text-lg md:text-xl font-bold uppercase tracking-tight text-gray-900">
                            {item.title}
                          </h3>
                          {item.description && (
                            <p className="text-gray-500 mt-2">{item.description}</p>
                          )}
                        </div>
                      </div>
                    </Reveal>
                  )
                }

                return (
                  <Reveal key={i} delay={i * 40}>
                    <div className="border-t border-gray-200 py-8 md:py-10">
                      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] lg:grid-cols-[220px_1fr_120px] gap-4 md:gap-8 items-start">
                        <div className="text-sm font-mono text-gray-400">
                          {item.time && `[ ${item.time} ]`}
                        </div>

                        <div>
                          <h3 className="text-lg md:text-xl font-bold uppercase tracking-tight text-gray-900 mb-2">
                            {item.title}
                          </h3>
                          {item.description && (
                            <p className="text-gray-500 leading-relaxed max-w-2xl">
                              {item.description}
                            </p>
                          )}
                        </div>

                        <div className="hidden lg:block" />
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {(lumaEmbedUrl || lumaEventUrl) && (
        <section className="bg-dark py-16 md:py-20">
          <div className="container max-w-3xl mx-auto">
            <Reveal>
              <p className="text-sm tracking-widest uppercase text-primary-deep mb-4 font-mono text-center">
                [Registration]
              </p>
              <h2 className="text-lg md:text-xl font-bold uppercase tracking-tight mb-8 text-foreground text-center">
                Register Now
              </h2>
              <LumaEmbed className="text-center" embedUrl={lumaEmbedUrl} eventUrl={lumaEventUrl} />
            </Reveal>
          </div>
        </section>
      )}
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

const PERSON_CLIP_PATH =
  'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)'

function PeopleGrid({
  eyebrow,
  heading,
  rows,
}: {
  eyebrow: string
  heading: string
  rows?: NonNullable<Event['speakers']> | null
}) {
  const people = (rows ?? []).flatMap(({ person, role }) =>
    person && typeof person !== 'number' ? [{ person, role }] : [],
  )

  if (people.length === 0) return null

  return (
    <section className="bg-dark py-16 md:py-20">
      <div className="container">
        <Reveal>
          <p className="text-sm tracking-widest uppercase text-primary-deep mb-4 font-mono">
            {eyebrow}
          </p>
          <h2 className="text-section text-foreground font-bold uppercase tracking-tight leading-[1.1] mb-12">
            {heading}
          </h2>
        </Reveal>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {people.map(({ person, role }, i) => (
            <Reveal key={person.id} delay={i * 50}>
              <div className="text-center group">
                {person.photo && typeof person.photo !== 'number' ? (
                  <div
                    className="relative w-40 h-40 mx-auto mb-4 overflow-hidden border-2 border-transparent group-hover:border-primary-deep transition-colors"
                    style={{ clipPath: PERSON_CLIP_PATH }}
                  >
                    <Media resource={person.photo} fill imgClassName="object-cover" size="160px" />
                  </div>
                ) : (
                  <div
                    className="w-40 h-40 mx-auto mb-4 bg-card flex items-center justify-center"
                    style={{ clipPath: PERSON_CLIP_PATH }}
                  >
                    <span aria-hidden="true" className="text-2xl font-bold text-primary-deep/40">
                      {person.name.charAt(0)}
                    </span>
                  </div>
                )}
                <h3 className="font-semibold text-foreground text-sm">{person.name}</h3>
                {(role || person.title) && (
                  <p className="text-xs text-muted-foreground mt-1">{role || person.title}</p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
