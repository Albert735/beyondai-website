'use client'

import React, { useMemo, useState, useCallback, useRef } from 'react'
import dynamic from 'next/dynamic'
import { useRouter, useSearchParams } from 'next/navigation'
import Image from 'next/image'
import { cn } from '@/utilities/ui'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { buildMediaLoader } from '@/utilities/payloadImageLoader'

import type { Event, GalleryImage, Media } from '@/payload-types'

const GalleryLightbox = dynamic(() => import('./GalleryLightbox'), { ssr: false })

type EventTab = { title: string; slug: string }

type GalleryGridProps = {
  images: GalleryImage[]
  events: EventTab[]
}

function toPhoto(img: GalleryImage) {
  const media = img.image as Media
  const src = getMediaUrl(media.url, media.updatedAt)
  return {
    src,
    width: media.width ?? 800,
    height: media.height ?? 600,
    alt: media.alt || img.caption || '',
    key: String(img.id),
    caption: img.caption || '',
    loader: buildMediaLoader(media),
  }
}

function toSlide(img: GalleryImage) {
  const media = img.image as Media
  const src = getMediaUrl(media.url, media.updatedAt)
  return {
    src,
    width: media.width ?? 800,
    height: media.height ?? 600,
    alt: media.alt || img.caption || '',
    caption: img.caption || undefined,
    loader: buildMediaLoader(media),
  }
}

export const GalleryGrid: React.FC<GalleryGridProps> = ({ images, events }) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const activeEvent = searchParams.get('event') || ''

  const [lightboxIndex, setLightboxIndex] = useState(-1)
  const [lightboxReady, setLightboxReady] = useState(false)
  const triggerRef = useRef<HTMLElement | null>(null)

  const closeLightbox = useCallback(() => {
    setLightboxIndex(-1)
    triggerRef.current?.focus()
  }, [])

  const handleFilterClick = useCallback(
    (slug: string) => {
      if (slug === '') {
        router.push('/gallery', { scroll: false })
      } else {
        router.push(`/gallery?event=${encodeURIComponent(slug)}`, { scroll: false })
      }
    },
    [router],
  )

  const filteredImages = useMemo(() => {
    if (!activeEvent) return images
    return images.filter((img) => {
      if (!img.event || typeof img.event === 'number') return false
      return (img.event as Event).slug === activeEvent
    })
  }, [images, activeEvent])

  const photos = useMemo(() => filteredImages.map(toPhoto), [filteredImages])
  const slides = useMemo(() => filteredImages.map(toSlide), [filteredImages])

  type TabWithCount = EventTab & { count: number }

  const allTabs: TabWithCount[] = useMemo(() => {
    const tabsWithCounts = events.map((e) => {
      const count = images.filter((img) => {
        if (!img.event || typeof img.event === 'number') return false
        return (img.event as Event).slug === e.slug
      }).length
      return { ...e, count }
    })
    return [{ title: 'All', slug: '', count: images.length }, ...tabsWithCounts]
  }, [events, images])

  return (
    <>
      <div className="border-y border-border bg-background">
        <div className="container">
          <div
            role="group"
            aria-label="Filter photos by event"
            className="scrollbar-hide flex gap-2 overflow-x-auto py-3"
          >
            {allTabs.map((tab) => {
              const isActive = tab.slug === activeEvent

              return (
                <button
                  key={tab.slug}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleFilterClick(tab.slug)}
                  className={cn(
                    'inline-flex min-h-11 items-center whitespace-nowrap border px-4 text-sm font-medium transition-colors',
                    isActive
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground',
                  )}
                >
                  {tab.title}
                  <span className="ml-1.5 text-xs tabular-nums">({tab.count})</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <section className="container py-12 md:py-16">
        {photos.length > 0 ? (
          <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {photos.map((photo, index) => {
              const name = photo.alt || `Open photo ${index + 1}`
              return (
                <li key={photo.key} className="mb-4 break-inside-avoid">
                  <button
                    type="button"
                    aria-label={name}
                    onClick={(e) => {
                      triggerRef.current = e.currentTarget
                      setLightboxReady(true)
                      setLightboxIndex(index)
                    }}
                    className="group relative block w-full overflow-hidden bg-muted text-left"
                    style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                  >
                    <Image
                      fill
                      src={photo.src}
                      loader={photo.loader}
                      alt=""
                      sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 50vw, 33vw"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:motion-safe:scale-[1.03]"
                    />
                    {photo.caption && (
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12 text-sm text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                        {photo.caption}
                      </span>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        ) : (
          <div className="py-20 text-center">
            <p className="text-muted-foreground">No photos found for this event.</p>
          </div>
        )}
      </section>

      {lightboxReady && (
        <GalleryLightbox
          index={lightboxIndex}
          slides={slides}
          close={closeLightbox}
          onIndexChange={setLightboxIndex}
        />
      )}
    </>
  )
}
