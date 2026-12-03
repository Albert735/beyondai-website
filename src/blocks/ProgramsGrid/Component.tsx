import React from 'react'

import type { ProgramsGridBlock as ProgramsGridBlockType } from '@/payload-types'
import { Section, toneFromBackground } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { Reveal } from '@/components/Reveal'
import { Media } from '@/components/Media'

import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { cn } from '@/utilities/ui'

type Props = ProgramsGridBlockType & { disableInnerContainer?: boolean }

export const ProgramsGridBlock: React.FC<Props> = ({
  eyebrow,
  heading,
  subheading,
  background = 'primary',
  layout = 'grid',
  items,
}) => {
  if (!items || items.length === 0) return null

  const pair = items.length === 2 && items.every((item) => (item.description?.length ?? 0) <= 200)
  const tone = pair && layout !== 'showcase' ? 'muted' : toneFromBackground(background)

  return (
    <Section tone={tone}>
      {layout === 'showcase' ? (
        <>
          <div className="grid grid-cols-1 gap-6">
            <div className="lg:col-span-7">
              <SectionHeader eyebrow={eyebrow} heading={heading} />
            </div>
            {subheading && (
              <p className="max-w-[48ch] text-lead text-muted-foreground lg:col-span-5">
                {subheading}
              </p>
            )}
          </div>
          <ul
            tabIndex={0}
            aria-label={heading || 'Programs'}
            className="scrollbar-hide -mx-4 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 scroll-px-4 sm:grid sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 md:mt-16"
          >
            {items.map((item, i) => {
              const hasImage = item.image && typeof item.image !== 'number'

              return (
                <Reveal
                  as="li"
                  key={i}
                  delay={i * 60}
                  className="w-[78%] shrink-0 snap-start sm:w-auto sm:min-w-0"
                >
                  <div className="media-frame media-zoom relative aspect-[4/3] w-full overflow-hidden">
                    {hasImage ? (
                      <Media
                        resource={item.image!}
                        fill
                        imgClassName="object-cover"
                        size="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 78vw"
                      />
                    ) : (
                      <MediaPlaceholder />
                    )}
                  </div>

                  <h3 className="mt-5 text-title text-foreground">{item.title}</h3>

                  <p className="mt-2 line-clamp-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </Reveal>
              )
            })}
          </ul>
        </>
      ) : pair ? (
        <>
          <SectionHeader eyebrow={eyebrow} heading={heading} subheading={subheading} />
          <ul
            className={cn(
              'grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-16 lg:gap-24',
              (eyebrow || heading || subheading) && 'mt-12 md:mt-16',
            )}
          >
            {items.map((item, i) => (
              <Reveal as="li" key={i} delay={i * 80}>
                <figure>
                  <span
                    aria-hidden="true"
                    className="block font-heading text-[6rem] leading-[0.7] font-bold text-primary"
                  >
                    &ldquo;
                  </span>
                  <blockquote className="mt-6 text-[clamp(1.5rem,1.15rem+1.2vw,2.125rem)] leading-[1.2] font-medium tracking-[-0.02em] text-balance text-foreground">
                    {item.description}
                  </blockquote>
                  <figcaption className="mt-8">
                    <h3 className="font-sans text-base font-semibold tracking-normal text-foreground">
                      {item.title}
                    </h3>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </>
      ) : (
        <>
          <SectionHeader eyebrow={eyebrow} heading={heading} subheading={subheading} />
          <ol className="mt-12 border-b border-border md:mt-16">
            {items.map((item, i) => (
              <Reveal
                as="li"
                key={i}
                delay={i * 60}
                className={cn(
                  'grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 gap-y-3 border-t border-border py-8 md:grid-cols-[4rem_minmax(0,5fr)_minmax(0,6fr)] md:gap-x-8 md:py-9',
                  item.image ? 'md:items-start' : 'md:items-baseline',
                )}
              >
                <span aria-hidden="true" className="dateline text-muted-foreground">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  {item.image && typeof item.image !== 'number' && (
                    <Media
                      resource={item.image}
                      className="mb-5 flex"
                      imgClassName="h-14 w-auto max-w-[12rem] object-contain object-left"
                      size="192px"
                    />
                  )}
                  <h3 className="text-title text-foreground">{item.title}</h3>
                </div>
                <p className="col-start-2 max-w-[52ch] leading-relaxed text-muted-foreground md:col-start-3">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </ol>
        </>
      )}
    </Section>
  )
}
