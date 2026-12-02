import React, { type CSSProperties } from 'react'

import { cn } from '@/utilities/ui'

interface SiteLogoProps {
  src?: string | null
  alt?: string
  height?: number | null
  className?: string
  loading?: 'lazy' | 'eager'
  fetchPriority?: 'auto' | 'high' | 'low'
}

const LOGO_ASPECT_RATIO = 3.2

export const SiteLogo: React.FC<SiteLogoProps> = ({
  src,
  alt = 'Beyond AI',
  height = 56,
  className = '',
  loading = 'lazy',
  fetchPriority = 'low',
}) => {
  if (!src) {
    return (
      <span className={cn('inline-flex items-center gap-2.5', className)}>
        <img
          src="/emblem.webp"
          alt=""
          width={40}
          height={40}
          className="size-9 md:size-10"
          loading={loading}
          fetchPriority={fetchPriority}
          decoding="async"
        />
        <span className="font-heading text-[1.3rem] leading-none font-semibold tracking-[-0.02em] whitespace-nowrap">
          {alt}
        </span>
      </span>
    )
  }

  const logoHeight = height ?? 56
  const style = { '--logo-h': `${logoHeight}px` } as CSSProperties

  return (
    <img
      src={src}
      alt={alt}
      width={Math.round(logoHeight * LOGO_ASPECT_RATIO)}
      height={logoHeight}
      style={style}
      className={cn('site-logo', className)}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
    />
  )
}
