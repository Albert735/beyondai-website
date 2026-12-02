import React from 'react'

import type { SplitContentBlock as SplitContentBlockType } from '@/payload-types'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { Section, toneFromBackground } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { ButtonLink } from '@/components/ButtonLink'
import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { Reveal } from '@/components/Reveal'
import { resolveLinkHref } from '@/utilities/resolveLinkHref'
import { cn } from '@/utilities/ui'

type Props = SplitContentBlockType & { disableInnerContainer?: boolean }

export const SplitContentBlock: React.FC<Props> = ({
  eyebrow,
  heading,
  headingAccent,
  body,
  image,
  imagePosition = 'right',
  background = 'white',
  links,
}) => {
  const imageRight = imagePosition !== 'left'
  const hasImage = image && typeof image !== 'number'
  const ctas = (Array.isArray(links) ? links : []).filter(({ link }) => link?.label)

  return (
    <Section tone={toneFromBackground(background)} spacing="none" contained={false}>
      <Reveal className="grid grid-cols-1 lg:grid-cols-11">
        <div
          className={cn(
            'flex flex-col justify-center gap-8 px-4 py-14 md:px-8 md:py-20 lg:col-span-6 lg:py-24',
            imageRight
              ? 'lg:order-1 lg:pr-14 lg:pl-[max(2.5rem,calc((100vw-var(--container-max))/2+2.5rem))]'
              : 'lg:order-2 lg:pl-14 lg:pr-[max(2.5rem,calc((100vw-var(--container-max))/2+2.5rem))]',
          )}
        >
          <SectionHeader eyebrow={eyebrow} heading={heading} headingAccent={headingAccent} />
          <div>
            {body && (
              <div className="max-w-[60ch] text-base leading-relaxed text-foreground/85 md:text-[1.0625rem] [&_h2]:mt-8 [&_h2]:border-t [&_h2]:border-border [&_h2]:pt-6 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-foreground [&_h3]:mt-8 [&_h3]:mb-2 [&_h3]:border-t [&_h3]:border-border [&_h3]:pt-6 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-foreground [&_h3+p]:text-[0.9375rem] [&_h3+p]:text-muted-foreground [&_p]:mb-4 last:[&_p]:mb-0">
                <RichText data={body} enableGutter={false} enableProse={false} />
              </div>
            )}
            {ctas.length > 0 && (
              <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {ctas.map(({ link }, i) => (
                  <li key={i}>
                    <ButtonLink
                      href={resolveLinkHref(link)}
                      variant={link.appearance === 'outline' ? 'outline' : 'default'}
                      arrow={link.appearance !== 'outline'}
                      newTab={link.newTab ? true : undefined}
                      className="w-full sm:w-auto"
                    >
                      {link.label}
                    </ButtonLink>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <figure className={cn('relative flex flex-col lg:col-span-5', imageRight ? 'lg:order-2' : 'lg:order-1')}>
          <div className="media-frame relative aspect-4/3 flex-1 sm:aspect-16/10 lg:aspect-auto lg:min-h-[40rem]">
            {hasImage ? (
              <Media
                resource={image}
                fill
                imgClassName="object-cover"
                size="(min-width: 1024px) 42vw, 100vw"
              />
            ) : (
              <MediaPlaceholder />
            )}
          </div>
          {hasImage && image.caption && (
            <figcaption className="dateline absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pt-10 pb-4 text-white">
              <RichText data={image.caption} enableGutter={false} enableProse={false} />
            </figcaption>
          )}
        </figure>
      </Reveal>
    </Section>
  )
}
