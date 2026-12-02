import React from 'react'

import type { Page } from '@/payload-types'
import { HeroCarouselClient } from '@/heros/HeroCarousel/Carousel.client'
import { heroMetaFor, loadNextEvent, resolveHeroCtas } from '@/heros/HeroCarousel'

type HeroProps = NonNullable<Page['hero']>

export const FeaturedEventHero: React.FC<HeroProps> = async (props) => {
  const { eyebrow, title, subtitle, ctas, bindNextEvent, media } = props
  const nextEvent = await loadNextEvent(bindNextEvent)

  return (
    <HeroCarouselClient
        slides={[
          {
            eyebrow: eyebrow ?? null,
            title: title || nextEvent?.title || '',
            subtitle: subtitle ?? null,
            media: media && typeof media !== 'number' ? media : null,
            ctas: resolveHeroCtas(ctas, nextEvent),
          },
        ]}
      meta={heroMetaFor(nextEvent)}
    />
  )
}
