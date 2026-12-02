import React, { useId } from 'react'
import { ChevronDown } from '@/components/Icon'

import { cn } from '@/utilities/ui'

type FAQItem = {
  question: string
  answer: React.ReactNode
}

export const FAQ: React.FC<{
  items: FAQItem[]
  className?: string
}> = ({ items, className }) => {
  const group = useId()

  if (!items.length) return null

  return (
    <div className={cn('border-t border-border', className)}>
      {items.map((item, index) => (
        <details
          key={index}
          name={group}
          open={index === 0}
          className="group border-b border-border"
        >
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium text-foreground marker:content-none hover:text-foreground/70 motion-safe:transition-colors [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <ChevronDown
              className="size-5 shrink-0 text-muted-foreground motion-safe:transition-transform motion-safe:duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="max-w-[64ch] pr-10 pb-6 leading-relaxed text-muted-foreground">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  )
}
