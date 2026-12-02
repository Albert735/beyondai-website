import React from 'react'

import { cn } from '@/utilities/ui'

export type SectionTone = 'default' | 'muted' | 'ink'

const TONE_CLASS: Record<SectionTone, string> = {
  default: 'tone-default',
  muted: 'tone-muted',
  ink: 'tone-ink',
}

export const toneFromBackground = (background?: string | null): SectionTone => {
  switch (background) {
    case 'dark':
      return 'ink'
    case 'primary':
    case 'secondary':
    case 'muted':
      return 'muted'
    default:
      return 'default'
  }
}

export const Section: React.FC<{
  tone?: SectionTone
  spacing?: 'default' | 'sm' | 'none'
  className?: string
  containerClassName?: string
  contained?: boolean
  id?: string
  labelledBy?: string
  children: React.ReactNode
}> = ({
  tone = 'default',
  spacing = 'default',
  className,
  containerClassName,
  contained = true,
  id,
  labelledBy,
  children,
}) => (
  <section
    id={id}
    aria-labelledby={labelledBy}
    className={cn(
      TONE_CLASS[tone],
      spacing === 'default' && 'section-y',
      spacing === 'sm' && 'section-y-sm',
      className,
    )}
  >
    {contained ? <div className={cn('container', containerClassName)}>{children}</div> : children}
  </section>
)
