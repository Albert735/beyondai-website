import React from 'react'
import { Check } from '@/components/Icon'

import type { SponsorshipTiersBlock as SponsorshipTiersBlockType } from '@/payload-types'
import { Section, toneFromBackground } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { ButtonLink } from '@/components/ButtonLink'
import { Reveal } from '@/components/Reveal'
import { cn } from '@/utilities/ui'

type Props = SponsorshipTiersBlockType & { disableInnerContainer?: boolean }

function splitAmount(amount?: string | null): { prefix?: string; value?: string } {
  if (!amount) return {}
  const match = amount.trim().match(/^([A-Za-z]{2,4})\s+(.*)$/)
  if (match) return { prefix: match[1], value: match[2] }
  return { value: amount }
}

const FORM_HREF = '#sponsor-form'

export const SponsorshipTiersBlock: React.FC<Props> = ({
  eyebrow,
  heading,
  subheading,
  background = 'white',
  tiers,
  footnote,
}) => {
  if (!tiers || tiers.length === 0) return null

  return (
    <Section tone={toneFromBackground(background)}>
      <SectionHeader eyebrow={eyebrow} heading={heading} subheading={subheading} />

      <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
        {tiers.map((tier, i) => {
          const featured = Boolean(tier.highlighted)
          const { prefix, value } = splitAmount(tier.amount)

          return (
            <Reveal as="li" key={i} delay={i * 60} className="h-full">
              <div
                className={cn(
                  'flex h-full flex-col bg-background',
                  featured && 'border border-foreground',
                )}
              >
                {featured && (
                  <p className="dateline bg-primary px-4 py-2 text-primary-foreground">Flagship</p>
                )}
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <h3 className="text-title text-foreground">{tier.name}</h3>

                  {(prefix || value) && (
                    <p className="mt-5 flex items-baseline gap-2 text-foreground">
                      {prefix && <span className="dateline text-muted-foreground">{prefix}</span>}
                      {value && (
                        <span className="font-heading text-price font-semibold tracking-[-0.02em] tabular-nums">
                          {value}
                        </span>
                      )}
                    </p>
                  )}

                  {tier.features && tier.features.length > 0 && (
                    <ul className="mt-6 flex-1 space-y-3 border-t border-border pt-6">
                      {tier.features.map((f, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-muted-foreground"
                        >
                          <Check
                            className="mt-0.5 size-4 shrink-0 text-foreground"
                            aria-hidden="true"
                          />
                          <span>{f.feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <ButtonLink
                    href={FORM_HREF}
                    variant={featured ? 'default' : 'outline'}
                    className="mt-8 w-full"
                  >
                    Talk to us
                    <span className="sr-only"> about {tier.name}</span>
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          )
        })}
      </ul>

      {footnote && (
        <Reveal delay={100} className="mt-6">
          <div className="flex flex-col gap-4 bg-background p-7 md:flex-row md:items-center md:justify-between md:p-8">
            <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">{footnote}</p>
            <ButtonLink href={FORM_HREF} variant="outline" arrow className="shrink-0">
              Need a custom package? Talk to us
            </ButtonLink>
          </div>
        </Reveal>
      )}
    </Section>
  )
}
