import React from 'react'

import { ButtonLink } from '@/components/ButtonLink'
import { isSafeHref } from '@/utilities/resolveLinkHref'
import { LUMA_HOSTNAMES } from '@/fields/validateUrlField'
import { cn } from '@/utilities/ui'

const LUMA_HOSTS = new Set(LUMA_HOSTNAMES)

const isLumaUrl = (value: string): boolean => {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && LUMA_HOSTS.has(url.hostname)
  } catch {
    return false
  }
}

export const LumaEmbed: React.FC<{
  embedUrl?: string | null
  eventUrl?: string | null
  className?: string
}> = ({ embedUrl, eventUrl, className }) => {
  const fallback = eventUrl && isSafeHref(eventUrl) ? eventUrl : null

  if (embedUrl && isLumaUrl(embedUrl)) {
    return (
      <div className={className}>
        <div className="border border-border bg-card">
          <iframe
            src={embedUrl}
            loading="lazy"
            allowFullScreen
            title="Event registration on Luma"
            className="block h-[640px] min-h-[560px] w-full border-0 md:h-[600px]"
          />
        </div>
        {fallback && (
          <div className="mt-4">
            <ButtonLink href={fallback} variant="link" className="px-0">
              Open registration on Luma
            </ButtonLink>
          </div>
        )}
      </div>
    )
  }

  if (fallback) {
    return (
      <div className={cn(className)}>
        <ButtonLink href={fallback} size="lg" className="w-full sm:w-auto">
          Open registration on Luma
        </ButtonLink>
      </div>
    )
  }

  return null
}
