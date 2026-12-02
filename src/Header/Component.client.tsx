'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'
import { Menu, X } from '@/components/Icon'

import type { Header } from '@/payload-types'
import { resolveLinkHref } from '@/utilities/resolveLinkHref'
import { cn } from '@/utilities/ui'
import { DEFAULT_HEADER_NAV_ITEMS, DEFAULT_HEADER_CTA } from './defaults'
import { SiteLogo } from '@/components/SiteLogo'
import { ButtonLink } from '@/components/ButtonLink'

interface HeaderClientProps {
  data: Header
  logoUrl?: string | null
  logoAlt?: string
  logoHeight?: number | null
}

const NavLink: React.FC<{
  href: string
  className?: string
  newTab?: boolean
  active?: boolean
  children: React.ReactNode
}> = ({ href, className, newTab, active, children }) => {
  const [intent, setIntent] = useState(false)
  const arm = () => setIntent(true)

  return (
    <Link
      href={href}
      prefetch={intent ? null : false}
      onMouseEnter={arm}
      onFocus={arm}
      aria-current={active ? 'page' : undefined}
      {...(newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {})}
      className={className}
    >
      {children}
    </Link>
  )
}

export const HeaderClient: React.FC<HeaderClientProps> = ({
  data,
  logoUrl,
  logoAlt,
  logoHeight,
}) => {
  const pathname = usePathname()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    dialogRef.current?.close()
  }, [pathname])

  const navItemsFromCMS = (data?.navItems ?? []).map((item) => ({
    label: item.link?.label ?? '',
    href: resolveLinkHref(item.link),
    newTab: item.link?.newTab ?? false,
  }))
  const navItems = navItemsFromCMS.length > 0 ? navItemsFromCMS : DEFAULT_HEADER_NAV_ITEMS

  const cta = data?.ctaButton
  const resolvedCta = cta?.link?.label
    ? {
        label: cta.link.label,
        href: resolveLinkHref(cta.link),
        newTab: cta.link.newTab ?? false,
        enabled: cta.enabled !== false,
      }
    : { ...DEFAULT_HEADER_CTA, newTab: false, enabled: true }

  const isActive = (href: string) =>
    href !== '#' && (pathname === href || (href !== '/' && pathname.startsWith(href + '/')))

  const openMenu = () => dialogRef.current?.showModal()
  const closeMenu = () => dialogRef.current?.close()

  return (
    <>
      <div aria-hidden="true" className="h-16 md:h-[4.5rem]" />
      <header className="tone-ink absolute inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/90">
        <div className="container">
          <div className="flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
            <Link
              href="/"
              className="shrink-0 text-foreground"
              aria-label={`${logoAlt ?? 'Beyond AI'} home`}
            >
              <SiteLogo
                src={logoUrl}
                alt={logoAlt}
                height={logoHeight}
                loading="eager"
                fetchPriority="high"
              />
            </Link>

            <nav aria-label="Main" className="hidden xl:block">
              <ul className="flex items-center gap-1">
                {navItems.map((link) => {
                  const active = isActive(link.href)

                  return (
                    <li key={link.href + link.label}>
                      <NavLink
                        href={link.href}
                        newTab={link.newTab}
                        active={active}
                        className={cn(
                          'inline-flex h-10 items-center rounded-full px-4 text-sm font-medium transition-colors duration-200',
                          active
                            ? 'bg-primary text-primary-foreground rounded-full'
                            : 'text-foreground/75 hover:bg-foreground/10 hover:text-foreground rounded-full',
                        )}
                      >
                        {link.label}
                      </NavLink>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-1.5">
              {resolvedCta.enabled && (
                <ButtonLink
                  href={resolvedCta.href}
                  newTab={resolvedCta.newTab}
                  size="sm"
                  className="hidden sm:inline-flex rounded-full"
                >
                  {resolvedCta.label}
                </ButtonLink>
              )}

              <button
                type="button"
                className="inline-flex h-11 items-center gap-2 px-3 text-sm font-semibold text-foreground hover:bg-foreground/[0.06] xl:hidden"
                onClick={openMenu}
                aria-haspopup="dialog"
                aria-expanded={menuOpen}
                aria-controls="site-menu"
              >
                <Menu className="size-5" aria-hidden="true" />
                Menu
              </button>
            </div>
          </div>
        </div>

        <dialog
          ref={dialogRef}
          id="site-menu"
          aria-label="Site menu"
          onClose={() => setMenuOpen(false)}
          onToggle={(e) => setMenuOpen((e.currentTarget as HTMLDialogElement).open)}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeMenu()
          }}
          className="tone-default m-0 h-dvh max-h-none w-full max-w-none bg-background p-0 text-foreground backdrop:bg-ink/40 open:flex open:flex-col motion-safe:open:animate-in motion-safe:open:fade-in motion-safe:open:slide-in-from-top-2 motion-safe:open:duration-300 xl:hidden"
        >
          <div className="container flex h-[4.5rem] shrink-0 items-center justify-between border-b border-border">
            <Link
              href="/"
              onClick={closeMenu}
              className="text-foreground"
              aria-label={`${logoAlt ?? 'Beyond AI'} home`}
            >
              <SiteLogo src={logoUrl} alt={logoAlt} height={logoHeight} loading="eager" />
            </Link>
            <button
              type="button"
              onClick={closeMenu}
              className="-mr-3 inline-flex h-11 items-center gap-2 px-3 text-sm font-semibold hover:bg-foreground/[0.06]"
            >
              <X className="size-5" aria-hidden="true" />
              Close
            </button>
          </div>

          <nav
            aria-label="Main"
            className="container flex-1 overflow-y-auto py-4"
            onClick={(e) => {
              if ((e.target as HTMLElement).closest('a')) closeMenu()
            }}
          >
            <ul>
              {navItems.map((link, i) => {
                const active = isActive(link.href)
                return (
                  <li
                    key={link.href + link.label}
                    className="border-b border-border motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:fill-mode-both motion-safe:duration-500"
                    style={{ animationDelay: `${60 + i * 35}ms` }}
                  >
                    <NavLink
                      href={link.href}
                      newTab={link.newTab}
                      active={active}
                      className={cn(
                        'flex min-h-14 items-center justify-between gap-4 py-3 font-heading text-[1.75rem] leading-tight font-semibold tracking-[-0.02em] transition-colors sm:text-3xl',
                        active ? 'text-foreground' : 'text-foreground/80 hover:text-foreground',
                      )}
                    >
                      <span className={cn(active && 'underline decoration-2 underline-offset-8')}>
                        {link.label}
                      </span>
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </nav>

          {resolvedCta.enabled && (
            <div className="container shrink-0 border-t border-border py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <ButtonLink
                href={resolvedCta.href}
                newTab={resolvedCta.newTab}
                size="lg"
                arrow
                className="w-full rounded-full"
              >
                {resolvedCta.label}
              </ButtonLink>
            </div>
          )}
        </dialog>
      </header>
    </>
  )
}
