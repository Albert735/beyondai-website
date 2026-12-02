import React from 'react'

import type { FAQBlockType as FAQBlockData } from '@/payload-types'
import RichText from '@/components/RichText'
import { Section } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { Reveal } from '@/components/Reveal'
import { FAQ } from '@/components/FAQ'

type Props = FAQBlockData & { disableInnerContainer?: boolean }

export const FAQBlockComponent: React.FC<Props> = ({ eyebrow, heading, items }) => {
  if (!items || items.length === 0) return null

  return (
    <Section>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
          <SectionHeader eyebrow={eyebrow} heading={heading} />
        </div>
        <Reveal className="lg:col-span-8">
          <FAQ
            items={items.map((item) => ({
              question: item.question,
              answer: <RichText data={item.answer} enableGutter={false} />,
            }))}
          />
        </Reveal>
      </div>
    </Section>
  )
}
