import React from 'react'

import { cn } from '@/utilities/ui'
import { Highlight } from '@/components/Highlight'

const cleanEyebrow = (value?: string | null) =>
  value
    ?.trim()
    .replace(/^\[\s*(.*?)\s*\]$/, '$1')
    .trim() || null

export const Eyebrow: React.FC<{
  children?: string | null
  className?: string
  as?: 'p' | 'span'
}> = ({ children, className, as: Tag = 'p' }) => {
  const text = cleanEyebrow(children)
  if (!text) return null
  return <Tag className={cn('eyebrow', className)}>{text}</Tag>
}

export const renderLines = (value: string): React.ReactNode =>
  value.split(/\r?\n/).map((line, i, arr) => (
    <React.Fragment key={i}>
      {line}
      {i < arr.length - 1 && <br />}
    </React.Fragment>
  ))

type SectionHeaderProps = {
  eyebrow?: string | null
  heading?: string | null
  headingAccent?: string | null
  subheading?: string | null
  onColored?: boolean
  className?: string
  align?: 'start' | 'center'
  size?: 'section' | 'hero'
  as?: 'h1' | 'h2'
  action?: React.ReactNode
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  heading,
  headingAccent,
  subheading,
  className,
  align = 'start',
  size = 'section',
  as = 'h2',
  action,
}) => {
  if (!eyebrow && !heading && !headingAccent && !subheading) return null

  const Heading = as
  const centered = align === 'center'

  const body = (
    <div className={cn(centered && 'mx-auto max-w-3xl text-center', !action && className)}>
      <Eyebrow className={cn('mb-5', centered && 'justify-center')}>{eyebrow}</Eyebrow>
      {(heading || headingAccent) && (
        <Heading
          className={cn(
            'text-foreground text-balance',
            size === 'hero' ? 'text-hero' : 'text-section',
            !centered && 'max-w-[22ch]',
          )}
        >
          {heading && renderLines(heading)}
          {headingAccent && (
            <>
              {heading && ' '}
              <Highlight>{headingAccent}</Highlight>
            </>
          )}
        </Heading>
      )}
      {subheading && (
        <p
          className={cn(
            'mt-5 max-w-2xl text-lead text-muted-foreground',
            centered && 'mx-auto',
          )}
        >
          {subheading}
        </p>
      )}
    </div>
  )

  if (!action) return body

  return (
    <div
      className={cn(
        'flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12',
        className,
      )}
    >
      {body}
      <div className="shrink-0">{action}</div>
    </div>
  )
}
