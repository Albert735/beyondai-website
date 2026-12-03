import React from 'react'

import type { TestimonialListBlock as TestimonialListBlockType } from '@/payload-types'
import { Media } from '@/components/Media'
import { Section } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { Reveal } from '@/components/Reveal'
import { cn } from '@/utilities/ui'

type Props = TestimonialListBlockType & { disableInnerContainer?: boolean }

const initials = (name: string) =>
  name
    .replace(/\./g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

export const TestimonialListBlock: React.FC<Props> = ({ eyebrow, heading, items }) => {
  if (!items || items.length === 0) return null

  return (
    <Section tone="ink">
      <SectionHeader eyebrow={eyebrow} heading={heading} />

      <ul
        className={cn(
          'mt-12 grid grid-cols-1 gap-4 md:mt-16',
          items.length === 2 || items.length === 4
            ? 'md:grid-cols-2'
            : 'md:grid-cols-2 lg:grid-cols-3',
        )}
      >
        {items.map((item, i) => (
          <Reveal as="li" key={i} delay={i * 80}>
            <figure className="flex h-full flex-col border border-border bg-card p-7 transition-colors duration-200 hover:border-foreground/30 md:p-10 lg:p-12">
              <span
                aria-hidden="true"
                className="font-heading text-[5rem] leading-[0.6] font-bold text-primary"
              >
                &ldquo;
              </span>

              <blockquote className="mt-6 flex-1 text-[clamp(1.25rem,1.1rem+0.6vw,1.625rem)] leading-[1.35] font-medium tracking-[-0.015em] text-balance text-foreground">
                <p>{item.quote}</p>
              </blockquote>

              <figcaption className="mt-10 flex items-center gap-4 border-t border-border pt-6">
                {item.avatar && typeof item.avatar !== 'number' ? (
                  <div className="media-frame relative size-12 shrink-0 overflow-hidden">
                    <Media resource={item.avatar} fill imgClassName="object-cover" size="48px" />
                  </div>
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex size-12 shrink-0 items-center justify-center bg-foreground font-heading text-base font-bold text-background"
                  >
                    {initials(item.author)}
                  </span>
                )}

                <div>
                  <p className="font-semibold text-foreground">{item.author}</p>
                  {item.role && <p className="text-sm text-muted-foreground">{item.role}</p>}
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
