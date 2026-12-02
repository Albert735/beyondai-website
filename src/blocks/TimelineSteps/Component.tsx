import React from 'react'

import type { TimelineStepsBlock as TimelineStepsBlockType } from '@/payload-types'
import { Section } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { Reveal } from '@/components/Reveal'
import { cn } from '@/utilities/ui'

type Props = TimelineStepsBlockType & { disableInnerContainer?: boolean }

export const TimelineStepsBlock: React.FC<Props> = ({ eyebrow, heading, steps }) => {
  if (!steps || steps.length === 0) return null

  return (
    <Section>
      <SectionHeader eyebrow={eyebrow} heading={heading} />
      <ol
        className={cn(
          'mt-12 grid grid-cols-1 md:mt-16 lg:gap-x-6',
          steps.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3',
        )}
      >
        {steps.map((step, i) => {
          const n = String(i + 1).padStart(2, '0')
          const hasNext = i < steps.length - 1
          return (
            <Reveal
              as="li"
              key={i}
              delay={i * 100}
              className="grid grid-cols-[4.5rem_1fr] gap-x-5 lg:flex lg:flex-col"
            >
              <div className="flex flex-col items-center lg:flex-row lg:items-center lg:gap-5">
                <span
                  aria-hidden="true"
                  className="font-heading text-[4rem] leading-[0.9] font-extrabold tracking-[-0.05em] text-transparent tabular-nums [-webkit-text-stroke:1.5px_var(--primary-deep)] lg:text-[5.5rem]"
                >
                  {n}
                </span>
                {hasNext && (
                  <span aria-hidden="true" className="my-4 w-px flex-1 bg-border lg:my-0 lg:h-px lg:w-auto" />
                )}
              </div>
              <div className={cn('pt-2 lg:mt-8 lg:pt-0 lg:pr-6', hasNext && 'pb-12 lg:pb-0')}>
                <p className="dateline text-muted-foreground">Step {n}</p>
                <h3 className="mt-3 text-title text-foreground">{step.title}</h3>
                <p className="mt-3 max-w-[40ch] text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </Reveal>
          )
        })}
      </ol>
    </Section>
  )
}
