import React from 'react'

import type { ObjectivesGridBlock as ObjectivesGridBlockType } from '@/payload-types'
import {
  AiBrain,
  Badge,
  CalendarDays,
  Globe,
  Justice,
  Megaphone,
  Microscope,
  Mortarboard,
  Package,
  Quill,
  Rocket,
  UserGroup,
} from '@/components/Icon'
import { Section } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { Reveal } from '@/components/Reveal'
import { cn } from '@/utilities/ui'

type Props = ObjectivesGridBlockType & { disableInnerContainer?: boolean }

const ICONS: [RegExp, typeof AiBrain][] = [
  [/event|conference|forum|convene/, CalendarDays],
  [/writing|publish|content/, Quill],
  [/research|evidence|data/, Microscope],
  [/media|communicat|story|visibility|brand/, Megaphone],
  [/community|outreach|network|partner/, UserGroup],
  [/logistic|operation/, Package],
  [/policy|governance|regulat/, Justice],
  [/educat|literacy|capacity|skill|learn/, Mortarboard],
  [/africa|global|continent|international/, Globe],
  [/innovat|startup|growth/, Rocket],
  [/trust|ethic|responsib|accountab/, Badge],
]

const iconFor = (title: string) =>
  ICONS.find(([re]) => re.test(title.toLowerCase()))?.[1] ?? AiBrain

export const ObjectivesGridBlock: React.FC<Props> = ({ eyebrow, heading, items }) => {
  if (!items || items.length === 0) return null

  const tail = items.length % 3

  return (
    <Section tone="ink">
      <SectionHeader eyebrow={eyebrow} heading={heading} />

      <ol className="mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-6">
        {items.map((item, i) => {
          const Icon = iconFor(item.title)
          const n = item.number || String(i + 1).padStart(2, '0')
          const wide = items.length === 4 || (tail === 2 && i >= items.length - 2)
          const last = items.length % 2 === 1 && i === items.length - 1

          return (
            <Reveal
              as="li"
              key={i}
              delay={(i % 3) * 60}
              className={cn('lg:col-span-2', wide && 'lg:col-span-3', last && 'md:col-span-2')}
            >
              <div className="group flex h-full min-h-64 flex-col gap-10 border border-border bg-card p-6 transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-primary/60 md:p-8">
                <div className="flex items-start justify-between">
                  <span className="flex size-12 items-center justify-center bg-primary text-primary-foreground transition-transform duration-300 group-hover:-translate-y-0.5">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>

                  <span aria-hidden="true" className="dateline text-primary">
                    {n}
                  </span>
                </div>

                <div className="mt-auto">
                  <h3 className="text-title text-foreground">{item.title}</h3>

                  {item.description && (
                    <p className="mt-3 max-w-[48ch] text-[0.9375rem] leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          )
        })}
      </ol>
    </Section>
  )
}
