import React from 'react'

import type { NewsletterFormBlockType } from '@/payload-types'
import { NewsletterForm } from '@/components/NewsletterForm'
import { Section } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'

type Props = NewsletterFormBlockType & { disableInnerContainer?: boolean }

export const NewsletterFormBlockComponent: React.FC<Props> = ({
  heading,
  subheading,
  variant = 'full',
}) => {
  const compact = variant === 'compact'

  return (
    <Section tone="muted">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <div className={compact ? 'lg:col-span-6' : 'lg:col-span-5'}>
          <SectionHeader eyebrow="AI Pulse" heading={heading} subheading={subheading} />
        </div>
        <div className={compact ? 'lg:col-span-6 lg:self-end' : 'lg:col-span-7'}>
          <NewsletterForm compact={compact} />
        </div>
      </div>
    </Section>
  )
}
