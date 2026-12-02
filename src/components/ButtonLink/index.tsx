import Link from 'next/link'
import React from 'react'
import { ArrowRight, ArrowUpRight } from '@/components/Icon'

import { buttonVariants, type ButtonProps } from '@/components/ui/button'
import { cn } from '@/utilities/ui'

const isExternalHref = (href: string) => /^https?:\/\//i.test(href)

type ButtonLinkProps = {
  href: string
  children: React.ReactNode
  variant?: ButtonProps['variant']
  size?: ButtonProps['size']
  className?: string
  newTab?: boolean
  arrow?: boolean
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
}

export const ButtonLink: React.FC<ButtonLinkProps> = ({
  href,
  children,
  variant = 'default',
  size = 'default',
  className,
  newTab,
  arrow = false,
  onClick,
}) => {
  const external = isExternalHref(href)
  const opensNewTab = newTab ?? external
  const classes = cn(buttonVariants({ variant, size }), className)
  const Icon = external ? ArrowUpRight : ArrowRight
  const content = (
    <>
      {children}
      {(arrow || external) && <Icon aria-hidden="true" />}
      {opensNewTab && <span className="sr-only"> (opens in a new tab)</span>}
    </>
  )

  if (external || opensNewTab) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        {...(opensNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    )
  }

  return (
    <Link href={href} className={classes} onClick={onClick}>
      {content}
    </Link>
  )
}

export type CmsCta = {
  label: string
  href?: string | null
  variant?: 'primary' | 'outline' | null
}

export const CtaGroup: React.FC<{
  ctas: CmsCta[] | null | undefined
  className?: string
  size?: ButtonProps['size']
}> = ({ ctas, className, size = 'lg' }) => {
  if (!ctas || ctas.length === 0) return null

  return (
    <div className={cn('flex flex-col gap-3 sm:flex-row sm:flex-wrap', className)}>
      {ctas.map((cta, i) => (
        <ButtonLink
          key={`${cta.label}-${i}`}
          href={cta.href || '#'}
          variant={cta.variant === 'outline' ? 'outline' : 'default'}
          size={size}
          arrow={cta.variant !== 'outline'}
          className="w-full sm:w-auto rounded-full"
        >
          {cta.label}
        </ButtonLink>
      ))}
    </div>
  )
}
