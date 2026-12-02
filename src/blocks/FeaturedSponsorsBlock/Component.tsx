import React from 'react'

import type { FeaturedSponsorsBlockType } from '@/payload-types'
import { SponsorGrid } from '@/components/SponsorGrid'
import { Section } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { Reveal } from '@/components/Reveal'
import { getFeaturedSponsors } from '@/blocks/_data/cached-queries'

type Props = FeaturedSponsorsBlockType & { disableInnerContainer?: boolean }

export const FeaturedSponsorsBlockComponent: React.FC<Props> = async ({
  heading,
  limit,
  featuredOnly,
}) => {
  const sponsors = await getFeaturedSponsors(limit ?? 10, featuredOnly ?? true)
  if (sponsors.length === 0) return null

  return (
    <Section tone="muted" spacing="sm">
      <SectionHeader heading={heading} align="center" className="mb-10 md:mb-12" />
      <Reveal>
        <SponsorGrid sponsors={sponsors} variant="band" />
      </Reveal>
    </Section>
  )
}
