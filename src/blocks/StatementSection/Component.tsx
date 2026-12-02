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
  resource?: number | null | MediaDoc
  className?: string
  size?: string
}> = ({ resource, className, size = '(min-width: 1024px) 33vw, 50vw' }) => (
  <div className={cn('media-frame relative overflow-hidden rounded-2xl', className)}>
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
      className="w-full rounded-full sm:w-auto"
    >
      {sideCtaLabel}
    </ButtonLink>
  ) : null

  const copy = (
    <div>
      {showIcon && (
        <span aria-hidden="true" className="mb-5 block size-2.5 rounded-full bg-primary" />
      )}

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
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Eyebrow className="mb-6">{eyebrow}</Eyebrow>

            {heading && (
              <h2 className="text-balance text-[clamp(2.5rem,1.6rem+4vw,5rem)] leading-[1] tracking-tight text-foreground">
                {lines.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </h2>
            )}

            <Reveal className="mt-8">
              {copy}
              {cta && <div className="mt-8">{cta}</div>}
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7">
            <div className="grid grid-cols-2 items-center gap-3 sm:gap-5">
              <CollageCell
                resource={collageImages?.main}
                className="col-span-2 aspect-[16/10] sm:col-span-1 sm:row-span-2 sm:aspect-[3/4]"
              />
              <CollageCell resource={collageImages?.topRight} className="aspect-[4/3]" />
              <CollageCell resource={collageImages?.bottomRight} className="aspect-[4/3]" />
            </div>
          </Reveal>
        </div>
      </Section>
    )
  }

  const hasImage = image && typeof image !== 'number'

  return (
    <Section>
      <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-3xl bg-ink">
        {hasImage && (
          <Media
            resource={image}
            fill
            imgClassName="object-cover"
            size="(min-width: 1280px) 1200px, 100vw"
          />
        )}

        <div aria-hidden="true" className="absolute inset-0 bg-black/55" />

        <Reveal className="relative z-10 flex min-h-[28rem] flex-col items-center justify-center px-6 py-16 text-center md:min-h-[34rem] md:px-12">
          <Eyebrow className="mb-5 text-white">{eyebrow}</Eyebrow>

          {heading && (
            <h2 className="max-w-[18ch] text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl">
              {renderLines(heading)}
            </h2>
          )}

          {subheading && <h3 className="mt-5 text-lg text-white md:text-xl">{subheading}</h3>}

          {body && (
            <div className="mt-3 max-w-2xl text-base leading-relaxed text-white/85 [&_h2]:text-white [&_h3]:text-white [&_li]:text-white/85 [&_p]:text-white/85 [&_strong]:text-white">
              <RichText data={body} enableGutter={false} />
            </div>
          )}

          {hasSideCta && (
            <ButtonLink
              href={sideCtaHref}
              variant="default"
              newTab={sideCtaLink?.newTab ? true : undefined}
              className="mt-7 rounded-full bg-white px-6 text-foreground hover:bg-white/90"
            >
              {sideCtaLabel}
            </ButtonLink>
          )}
        </Reveal>
      </div>
    </Section>
  )
}
