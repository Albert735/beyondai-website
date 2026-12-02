'use client'

import React from 'react'
import Link from 'next/link'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { ArrowLeft, ArrowRight, Pause, Play } from '@/components/Icon'

import type { Media as MediaType } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { Media } from '@/components/Media'
import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { CtaGroup, type CmsCta } from '@/components/ButtonLink'
import { Eyebrow } from '@/components/SectionHeader'
import { Highlight } from '@/components/Highlight'

type EmblaApi = NonNullable<ReturnType<typeof useEmblaCarousel>[1]>

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

const subscribeReducedMotion = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

const useReducedMotion = () =>
  React.useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => true,
  )

export type CarouselSlide = {
  eyebrow?: string | null
  title: string
  headingAccent?: string | null
  subtitle?: string | null
  media: MediaType | null
  ctas: CmsCta[]
}

export type HeroMeta = {
  label: string
  title: string
  href: string
  date: string
  venue?: string | null
}

const HeroSlide: React.FC<{ slide: CarouselSlide; first: boolean; meta?: HeroMeta | null }> = ({
  slide,
  first,
  meta,
}) => {
  const { eyebrow, title, headingAccent, subtitle, media, ctas } = slide
  const Heading = first ? 'h1' : 'h2'

  return (
    <div className="container pt-4 md:pt-6">
      <div className="tone-ink relative isolate flex min-h-[clamp(34rem,78svh,46rem)] flex-col justify-between overflow-hidden md:min-h-[clamp(32rem,72vh,44rem)]">
        <div className="absolute inset-0 -z-10">
          {media ? (
            <Media
              resource={media}
              fill
              imgClassName={cn(
                'object-cover',
                first &&
                  'motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-105 motion-safe:duration-1000',
              )}
              size="(min-width: 1376px) 1296px, 100vw"
              priority={first}
            />
          ) : (
            <MediaPlaceholder label="" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[oklch(14%_0.03_264/0.92)] via-[oklch(14%_0.03_264/0.45)] to-[oklch(14%_0.03_264/0.25)] md:bg-gradient-to-r md:from-[oklch(14%_0.03_264/0.88)] md:via-[oklch(14%_0.03_264/0.5)] md:to-transparent" />
        </div>

        <div className="max-w-3xl p-6 pt-10 sm:p-10 lg:p-14">
          <Eyebrow className="mb-5">{eyebrow}</Eyebrow>
          {(title || headingAccent) && (
            <Heading className="text-display text-foreground">
              {title}
              {headingAccent && (
                <>
                  {title && ' '}
                  <Highlight>{headingAccent}</Highlight>
                </>
              )}
            </Heading>
          )}
          {subtitle && (
            <p className="mt-5 max-w-xl text-lead text-foreground/80 md:mt-6">{subtitle}</p>
          )}
          <CtaGroup ctas={ctas} className="mt-8" />
        </div>

        {meta && (
          <div className="grid grid-cols-1 gap-4 border-t border-border p-6 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:items-end sm:gap-10 sm:p-10 lg:px-14 lg:py-8">
            <div className="min-w-0">
              <p className="dateline text-foreground/70">{meta.label}</p>
              <Link
                href={meta.href}
                className="mt-1.5 block font-heading text-lg leading-snug font-semibold tracking-[-0.01em] text-foreground underline-offset-4 hover:underline md:text-xl"
              >
                {meta.title}
              </Link>
            </div>
            <p className="text-[0.9375rem] leading-snug text-foreground sm:text-right">{meta.date}</p>
            {meta.venue && (
              <p className="text-[0.9375rem] leading-snug text-foreground sm:max-w-56 sm:text-right">
                {meta.venue}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

const SlideControls: React.FC<{
  api: EmblaApi | undefined
  count: number
  autoplays: boolean
}> = ({ api, count, autoplays }) => {
  const [selectedIndex, setSelectedIndex] = React.useState(0)
  const [isPlaying, setIsPlaying] = React.useState(autoplays)

  React.useEffect(() => {
    if (!api) return
    const onSelect = () => setSelectedIndex(api.selectedScrollSnap())
    onSelect()
    api.on('select', onSelect)
    api.on('reInit', onSelect)
    return () => {
      api.off('select', onSelect)
      api.off('reInit', onSelect)
    }
  }, [api])

  const toggleAutoplay = React.useCallback(() => {
    const autoplay = api?.plugins()?.autoplay as { play: () => void; stop: () => void } | undefined
    if (!autoplay) return
    if (isPlaying) {
      autoplay.stop()
      setIsPlaying(false)
    } else {
      autoplay.play()
      setIsPlaying(true)
    }
  }, [api, isPlaying])

  const iconButton =
    'inline-flex size-11 items-center justify-center border border-border text-foreground transition-colors duration-200 hover:border-foreground hover:bg-foreground/[0.04]'

  return (
    <div className="container">
      <div className="flex items-center justify-between gap-6 py-3">
        <div className="flex items-center gap-4">
          <p className="dateline text-foreground tabular-nums" aria-live="polite">
            <span className="sr-only">Slide </span>
            {String(selectedIndex + 1).padStart(2, '0')}
            <span className="text-muted-foreground"> / {String(count).padStart(2, '0')}</span>
          </p>
          <div className="hidden items-center gap-1.5 sm:flex">
            {Array.from({ length: count }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show slide ${i + 1}`}
                aria-current={i === selectedIndex ? 'true' : undefined}
                onClick={() => api?.scrollTo(i)}
                className="group flex h-11 items-center"
              >
                <span
                  className={cn(
                    'block h-0.5 transition-all duration-500 ease-out',
                    i === selectedIndex
                      ? 'w-12 bg-foreground'
                      : 'w-6 bg-foreground/20 group-hover:bg-foreground/50',
                  )}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {autoplays && (
            <button
              type="button"
              aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
              onClick={toggleAutoplay}
              className={iconButton}
            >
              {isPlaying ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
          )}
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => api?.scrollPrev()}
            className={iconButton}
          >
            <ArrowLeft className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => api?.scrollNext()}
            className={iconButton}
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export const HeroCarouselClient: React.FC<{ slides: CarouselSlide[]; meta?: HeroMeta | null }> = ({
  slides,
  meta,
}) => {
  const reduceMotion = useReducedMotion()
  const hasMultiple = slides.length > 1

  const plugins = React.useMemo(
    () =>
      hasMultiple && !reduceMotion
        ? [Autoplay({ delay: 7000, stopOnInteraction: true, stopOnMouseEnter: true, stopOnFocusIn: true })]
        : [],
    [hasMultiple, reduceMotion],
  )

  const [emblaRef, api] = useEmblaCarousel(
    { loop: true, align: 'start', duration: 32, watchDrag: hasMultiple },
    plugins,
  )

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      api?.scrollPrev()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      api?.scrollNext()
    }
  }

  return (
    <div
      className="tone-default relative"
      {...(hasMultiple
        ? {
            role: 'region',
            'aria-roledescription': 'carousel',
            'aria-label': 'Featured highlights',
            onKeyDownCapture: onKeyDown,
          }
        : {})}
    >
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {slides.map((slide, i) => (
            <div
              key={i}
              {...(hasMultiple
                ? { role: 'group', 'aria-roledescription': 'slide', 'aria-label': `${i + 1} of ${slides.length}` }
                : {})}
              className="min-w-0 shrink-0 grow-0 basis-full"
            >
              <HeroSlide slide={slide} first={i === 0} meta={meta} />
            </div>
          ))}
        </div>
      </div>

      {hasMultiple && (
        <SlideControls api={api} count={slides.length} autoplays={plugins.length > 0} />
      )}
    </div>
  )
}
