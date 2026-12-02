import React from 'react'

import { cn } from '@/utilities/ui'

export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = 'div',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li'
}) {
  const shift = Math.min(Math.round(delay / 2), 120)
  return (
    <Tag
      className={cn('reveal', className)}
      style={shift ? ({ '--reveal-shift': `${shift}px` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  )
}
