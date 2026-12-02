'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Pause, Play } from '@/components/Icon'

import type { Media as MediaType } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { Media } from '@/components/Media'
import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { CtaGroup, type CmsCta } from '@/components/ButtonLink'
import { Eyebrow } from '@/components/SectionHeader'
import { Highlight } from '@/components/Highlight'

const AUTOPLAY_MS = 7000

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
  count: number
  selectedIndex: number
  goTo: (index: number) => void
  isPlaying: boolean | null
  togglePlaying: () => void
}> = ({ count, selectedIndex, goTo, isPlaying, togglePlaying }) => {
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
                onClick={() => goTo(i)}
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
          {isPlaying !== null && (
            <button
              type="button"
              aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
              onClick={togglePlaying}
              className={iconButton}
            >
              {isPlaying ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
          )}
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => goTo(selectedIndex - 1)}
            className={iconButton}
          >
            <ArrowLeft className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => goTo(selectedIndex + 1)}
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
  const autoplays = hasMultiple && !reduceMotion

  const trackRef = React.useRef<HTMLDivElement>(null)
  const [selectedIndex, setSelectedIndex] = React.useState(0)
  const [stopped, setStopped] = React.useState(false)
  const [paused, setPaused] = React.useState(false)

  const goTo = React.useCallback(
    (index: number) => {
      const track = trackRef.current
      if (!track) return
      const wrapped = (index + slides.length) % slides.length
      track.scrollTo({ left: wrapped * track.clientWidth, behavior: reduceMotion ? 'auto' : 'smooth' })
    },
    [slides.length, reduceMotion],
  )

  const interact = (index: number) => {
    setStopped(true)
    goTo(index)
  }

  React.useEffect(() => {
    const track = trackRef.current
    if (!track || !hasMultiple) return
    const onScroll = () => setSelectedIndex(Math.round(track.scrollLeft / track.clientWidth))
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => track.removeEventListener('scroll', onScroll)
  }, [hasMultiple])

  React.useEffect(() => {
    if (!autoplays || stopped || paused) return
    const id = window.setTimeout(() => goTo(selectedIndex + 1), AUTOPLAY_MS)
    return () => window.clearTimeout(id)
  }, [autoplays, stopped, paused, selectedIndex, goTo])

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      interact(selectedIndex - 1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      interact(selectedIndex + 1)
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
            onMouseEnter: () => setPaused(true),
            onMouseLeave: () => setPaused(false),
            onFocusCapture: () => setPaused(true),
            onBlurCapture: () => setPaused(false),
          }
        : {})}
    >
      <div
        ref={trackRef}
        onPointerDown={hasMultiple ? () => setStopped(true) : undefined}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            {...(hasMultiple
              ? { role: 'group', 'aria-roledescription': 'slide', 'aria-label': `${i + 1} of ${slides.length}` }
              : {})}
            className="w-full shrink-0 snap-start"
          >
            <HeroSlide slide={slide} first={i === 0} meta={meta} />
          </div>
        ))}
      </div>

      {hasMultiple && (
        <SlideControls
          count={slides.length}
          selectedIndex={selectedIndex}
          goTo={interact}
          isPlaying={autoplays ? !stopped : null}
          togglePlaying={() => setStopped((value) => !value)}
        />
      )}
    </div>
  )
}
