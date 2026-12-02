import React from 'react'

import type { StatsRowBlock as StatsRowBlockType } from '@/payload-types'
import { Section } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { StatsGrid, type StatItem } from '@/components/AnimatedStats'

type Props = StatsRowBlockType & { disableInnerContainer?: boolean }

const parseStat = (number: string, label: string): StatItem => {
  const match = number.trim().match(/^(\D*?)(\d{1,3}(?:,\d{3})*|\d+)(\D*)$/)
  if (!match) return { text: number, label }
  return {
    prefix: match[1],
    value: Number(match[2].replace(/,/g, '')),
    suffix: match[3],
    grouped: match[2].includes(','),
    label,
  }
}

export const StatsRowBlock: React.FC<Props> = ({ heading, items }) => {
  if (!items || items.length === 0) return null

  return (
    <Section spacing="sm">
      {heading && <SectionHeader heading={heading} className="mb-12 md:mb-16" />}
      <StatsGrid stats={items.map((item) => parseStat(item.number, item.label))} />
    </Section>
  )
}
