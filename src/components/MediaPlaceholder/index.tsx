import React from 'react'

import { cn } from '@/utilities/ui'

export const MediaPlaceholder: React.FC<{ className?: string; label?: string }> = ({
  className,
  label = 'Beyond AI',
}) => (
  <div
    aria-hidden="true"
    className={cn('absolute inset-0 flex items-end overflow-hidden bg-muted p-5', className)}
  >
    <svg
      className="absolute -right-[12%] -top-[20%] h-[140%] text-foreground opacity-[0.07]"
      viewBox="0 0 200 200"
      fill="none"
    >
      <circle cx="100" cy="100" r="98" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="70" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="42" stroke="currentColor" strokeWidth="1.5" />
    </svg>
    {label && <span className="dateline relative text-muted-foreground">{label}</span>}
  </div>
)
