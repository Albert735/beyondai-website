import React from 'react'

import { cn } from '@/utilities/ui'

export const Highlight: React.FC<{
  children: React.ReactNode
  draw?: boolean
  className?: string
}> = ({ children, draw = false, className }) => (
  <span className={cn('hl', draw && 'hl-draw', className)}>{children}</span>
)
