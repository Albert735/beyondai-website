'use client'

import React, { useCallback, useEffect, useRef } from 'react'
import Image, { type ImageLoader } from 'next/image'
import { ChevronLeft, ChevronRight, X } from '@/components/Icon'

type LightboxSlide = {
  src: string
  width: number
  height: number
  alt: string
  caption?: string
  loader?: ImageLoader
}

type GalleryLightboxProps = {
  index: number
  slides: LightboxSlide[]
  close: () => void
  onIndexChange: (index: number) => void
}

const navButton =
  'tone-ink inline-flex size-11 items-center justify-center border border-border bg-background text-foreground transition-colors hover:bg-foreground hover:text-background'

export default function GalleryLightbox({
  index,
  slides,
  close,
  onIndexChange,
}: GalleryLightboxProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const open = index >= 0 && index < slides.length
  const slide = open ? slides[index] : null

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  const step = useCallback(
    (delta: number) => {
      if (!slides.length) return
      onIndexChange((index + delta + slides.length) % slides.length)
    },
    [index, slides.length, onIndexChange],
  )

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      step(-1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      step(1)
    }
  }

  const onBackdrop = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) close()
  }

  return (
    <dialog
      ref={ref}
      aria-label="Photo viewer"
      onClose={close}
      onKeyDown={onKeyDown}
      onClick={onBackdrop}
      className="tone-ink m-0 size-full max-h-none max-w-none bg-background/95 p-0 text-foreground backdrop:bg-transparent motion-safe:open:animate-in motion-safe:open:fade-in motion-safe:open:duration-200"
    >
      {slide && (
        <div
          className="flex size-full flex-col items-center justify-center gap-4 px-4 py-16 md:px-24"
          onClick={onBackdrop}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close photo viewer"
            className={`${navButton} absolute right-4 top-4`}
          >
            <X aria-hidden="true" className="size-5" />
          </button>

          <Image
            key={slide.src}
            src={slide.src}
            loader={slide.loader}
            alt={slide.alt}
            width={slide.width}
            height={slide.height}
            sizes="100vw"
            className="h-auto max-h-[calc(100%-5rem)] w-auto max-w-full object-contain"
          />

          <div className="flex w-full max-w-3xl flex-col items-center gap-1 text-center">
            {slide.caption && <p className="text-base text-foreground">{slide.caption}</p>}
            <p aria-live="polite" className="dateline text-muted-foreground">
              {index + 1} / {slides.length}
            </p>
          </div>

          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className={`${navButton} absolute left-4 top-1/2 -translate-y-1/2`}
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className={`${navButton} absolute right-4 top-1/2 -translate-y-1/2`}
              >
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </>
          )}
        </div>
      )}
    </dialog>
  )
}
