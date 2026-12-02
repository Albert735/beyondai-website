import React from 'react'

import type {
  StatementSectionBlock as StatementSectionBlockType,
  Media as MediaDoc,
} from '@/payload-types'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { Reveal } from '@/components/Reveal'
import { Section, toneFromBackground } from '@/components/Section'
import { Eyebrow, renderLines } from '@/components/SectionHeader'
import { ButtonLink } from '@/components/ButtonLink'
import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { resolveLinkHref } from '@/utilities/resolveLinkHref'
import { cn } from '@/utilities/ui'

type Props = StatementSectionBlockType & { disableInnerContainer?: boolean }

const CollageCell: React.FC<{
  resource?: (number | null) | MediaDoc
  className?: string
  size?: string
}> = ({ resource, className, size = '(min-width: 1024px) 33vw, 50vw' }) => (
  <div className={cn('media-frame relative', className)}>
    {resource && typeof resource !== 'number' ? (
      <Media resource={resource} fill imgClassName="object-cover" size={size} />
    ) : (
      <MediaPlaceholder label="" />
    )}
  </div>
)

export const StatementSectionBlock: React.FC<Props> = ({
  layout,
  eyebrow,
  heading,
  sideCta,
  subheading,
  body,
  showIcon,
  image,
  collageImages,
  background = 'secondary',
}) => {
  const tone = toneFromBackground(background)
  const sideCtaLink = sideCta?.link
  const sideCtaHref = sideCtaLink ? resolveLinkHref(sideCtaLink) : '#'
  const sideCtaLabel = sideCtaLink?.label
  const hasSideCta = Boolean(sideCtaLabel) && sideCtaHref !== '#'

  const cta = hasSideCta ? (
    <ButtonLink
      href={sideCtaHref}
      variant="outline"
      arrow
      newTab={sideCtaLink?.newTab ? true : undefined}
      className="w-full sm:w-auto"
    >
      {sideCtaLabel}
    </ButtonLink>
  ) : null

  const copy = (
    <div>
      {showIcon && <span aria-hidden="true" className="mb-6 block size-3 bg-primary" />}
      {subheading && <h3 className="mb-4 text-title text-foreground">{subheading}</h3>}
      {body && (
        <div className="text-base leading-relaxed text-muted-foreground md:text-[1.0625rem] [&_p]:mb-4 last:[&_p]:mb-0">
          <RichText data={body} enableGutter={false} />
        </div>
      )}
    </div>
  )

  if (layout === 'collage') {
    const lines = (heading ?? '').split(/\r?\n/)
    return (
      <Section tone={tone}>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
            {heading && (
              <h2 className="text-[clamp(2.5rem,1.6rem+4vw,5rem)] leading-[1] tracking-tight text-foreground">
                {lines.map((line, i) => (
                  <span key={i} className={cn('block', i % 2 === 1 && 'lg:pl-[1.5em]')}>
                    {line}
                  </span>
                ))}
              </h2>
            )}
          </div>
          <Reveal className="lg:col-span-5 lg:pt-4">
            {copy}
            {cta && <div className="mt-8">{cta}</div>}
          </Reveal>
        </div>
        <Reveal delay={120}>
          <div className="mt-14 grid grid-cols-2 gap-3 md:mt-20 lg:grid-cols-12 lg:items-start lg:gap-6">
            <CollageCell
              resource={collageImages?.main}
              className="col-span-2 aspect-4/5 sm:col-span-1 lg:col-span-5"
            />
            <CollageCell
              resource={collageImages?.topRight}
              className="aspect-4/3 sm:mt-16 lg:col-span-4 lg:mt-24"
            />
            <CollageCell
              resource={collageImages?.bottomRight}
              className="col-span-2 aspect-4/3 sm:col-span-1 sm:mt-8 lg:col-span-3 lg:mt-10"
            />
          </div>
        </Reveal>
      </Section>
    )
  }

  const hasImage = image && typeof image !== 'number'

  return (
    <Section tone={tone}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Eyebrow className="mb-5">{eyebrow}</Eyebrow>
          {heading && (
            <h2 className="max-w-[20ch] text-section text-balance text-foreground">
              {renderLines(heading)}
            </h2>
          )}
          {cta && <div className="mt-8">{cta}</div>}
        </div>
        <Reveal className="lg:col-span-5 lg:pt-2">{copy}</Reveal>
      </div>
      {hasImage && (
        <Reveal delay={120}>
          <div className="media-frame relative mt-12 aspect-4/3 md:mt-16 lg:aspect-21/9">
            <Media resource={image} fill imgClassName="object-cover" size="(min-width: 1280px) 1200px, 100vw" />
          </div>
        </Reveal>
      )}
    </Section>
  )
}
