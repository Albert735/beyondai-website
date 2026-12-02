import type { Metadata } from 'next'
import React, { Suspense } from 'react'
import { getGalleryImages } from '@/blocks/_data/cached-queries'
import { PageHero } from '@/heros/PageHero'
import { GalleryGrid } from '@/components/GalleryGrid'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'

import type { Event } from '@/payload-types'

export const revalidate = 3600

export default async function GalleryPage() {
  const images = await getGalleryImages()

  const eventMap = new Map<string, string>()
  for (const img of images) {
    if (img.event && typeof img.event !== 'number') {
      const event = img.event as Event
      if (event.slug && event.title) {
        eventMap.set(event.slug, event.title)
      }
    }
  }
  const events = Array.from(eventMap, ([slug, title]) => ({ slug, title }))

  return (
    <article>
      <PageHero
        type="pageHero"
        eyebrow="Gallery"
        heading="Moments from our"
        headingAccent="events"
        subtitle="Relive panels, workshops, and community gatherings advancing AI governance across Africa."
      />

      <Suspense>
        <GalleryGrid images={images} events={events} />
      </Suspense>
      <div className="pb-16 md:pb-24" />
    </article>
  )
}

export const metadata: Metadata = {
  alternates: { canonical: '/gallery' },
  openGraph: mergeOpenGraph({ title: 'Gallery', url: '/gallery' }),
  title: 'Gallery',
  description:
    'Photos from Beyond AI events — panels, workshops, and community gatherings advancing AI governance in Africa.',
}
