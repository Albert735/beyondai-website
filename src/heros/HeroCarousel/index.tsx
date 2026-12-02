import React from 'react'

import type { Event, Media, Page } from '@/payload-types'
import { getNextEvent } from '@/blocks/_data/cached-queries'
import { eventDateRange, eventTime } from '@/utilities/formatEventDate'
import { eventVenue } from '@/utilities/eventMeta'

import { HeroCarouselClient, type CarouselSlide, type HeroMeta } from './Carousel.client'

type HeroProps = NonNullable<Page['hero']>

type CmsCta = {
  label: string
  href?: string | null
  variant?: 'primary' | 'outline' | null
  useEventLumaUrl?: boolean | null
}

export const resolveHeroCtas = (ctas: CmsCta[] | null | undefined, nextEvent: Event | null) =>
  (ctas ?? []).map((cta) => ({
    label: cta.label,
    href: cta.useEventLumaUrl && nextEvent?.lumaEventUrl ? nextEvent.lumaEventUrl : cta.href || '#',
    variant: (cta.variant ?? 'primary') as 'primary' | 'outline',
  }))

export const heroMetaFor = (event: Event | null): HeroMeta | null => {
  if (!event) return null
  return {
    label: 'Next event',
    title: event.title,
    href: `/events/${event.slug}`,
    date: `${eventDateRange(event.date, event.endDate)} · ${eventTime(event.date)}`,
    venue: eventVenue(event),
  }
}

export const loadNextEvent = async (bind?: boolean | null): Promise<Event | null> => {
  if (!bind) return null
  try {
    return await getNextEvent()
  } catch {
    return null
  }
}

export const HeroCarousel: React.FC<HeroProps> = async (props) => {
  const { slides, bindNextEvent } = props
  const nextEvent = await loadNextEvent(bindNextEvent)

  const resolvedSlides: CarouselSlide[] = (slides ?? []).map((slide) => ({
    eyebrow: slide.eyebrow ?? null,
    title: slide.title,
    headingAccent: slide.headingAccent ?? null,
    subtitle: slide.subtitle ?? null,
    media: slide.media && typeof slide.media !== 'number' ? (slide.media as Media) : null,
    ctas: resolveHeroCtas(slide.ctas, nextEvent),
  }))

  if (resolvedSlides.length === 0) return null

  return (
    <HeroCarouselClient slides={resolvedSlides} meta={heroMetaFor(nextEvent)} />
  )
}
