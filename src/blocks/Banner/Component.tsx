import type { BannerBlock as BannerBlockProps } from 'src/payload-types'

import { cn } from '@/utilities/ui'
import React from 'react'
import { AlertTriangle, CheckCircle2, Info, XCircle } from '@/components/Icon'
import RichText from '@/components/RichText'

type Props = {
  className?: string
} & BannerBlockProps

const VARIANTS = {
  info: { Icon: Info, box: 'border-foreground/60 bg-muted' },
  warning: { Icon: AlertTriangle, box: 'border-primary bg-primary/12' },
  error: { Icon: XCircle, box: 'border-destructive bg-destructive/10' },
  success: { Icon: CheckCircle2, box: 'border-success bg-success/10' },
} as const

export const BannerBlock: React.FC<Props> = ({ className, content, style }) => {
  const { Icon, box } = VARIANTS[style ?? 'info'] ?? VARIANTS.info

  return (
    <div className={cn('mx-auto my-8 w-full', className)}>
      <div role="note" className={cn('flex items-start gap-4 border-l-[3px] px-5 py-4', box)}>
        <Icon aria-hidden="true" className="mt-1 size-5 shrink-0" />
        <div className="min-w-0 flex-1 break-words">
          <RichText data={content} enableGutter={false} enableProse={false} />
        </div>
      </div>
    </div>
  )
}
