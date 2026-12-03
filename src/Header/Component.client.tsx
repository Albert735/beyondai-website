'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from '@/components/Icon'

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

type NavItem = {
  label: string
  href: string
  newTab?: boolean
}

const INVOLVED_FALLBACKS = [
  { key: 'sponsor', label: 'Sponsors', href: '/sponsors' },
  { key: 'volunteer', label: 'Volunteer', href: '/volunteer' },
  { key: 'contact', label: 'Contact', href: '/contact' },
]

const involvedKey = (item: NavItem) => {
  const path = item.href.split(/[?#]/)[0].toLowerCase()
  const label = item.label.toLowerCase()
  return INVOLVED_FALLBACKS.find(({ key }) => path.includes(key) || label.includes(key))?.key
}

const NavLink: React.FC<{
  href: string
  className?: string
  newTab?: boolean
  active?: boolean
  onClick?: () => void
  children: React.ReactNode
}> = ({ href, className, newTab, active, onClick, children }) => {
  const [intent, setIntent] = useState(false)

  const armPrefetch = () => setIntent(true)

  return (
    <Link
      href={href}
      prefetch={intent ? null : false}
      onMouseEnter={armPrefetch}
      onFocus={armPrefetch}
      onClick={onClick}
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
  const desktopDropdownRef = useRef<HTMLDetailsElement>(null)
  const mobileDropdownRef = useRef<HTMLDetailsElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    dialogRef.current?.close()
    desktopDropdownRef.current?.removeAttribute('open')
    mobileDropdownRef.current?.removeAttribute('open')
  }, [pathname])

  useEffect(() => {
    const closeDropdownOnOutsideClick = (event: PointerEvent) => {
      if (!desktopDropdownRef.current?.contains(event.target as Node)) {
        desktopDropdownRef.current?.removeAttribute('open')
      }
    }

    document.addEventListener('pointerdown', closeDropdownOnOutsideClick)
    return () => {
      document.removeEventListener('pointerdown', closeDropdownOnOutsideClick)
    }
  }, [])

  const navItemsFromCMS: NavItem[] = (data?.navItems ?? []).map((item) => ({
    label: item.link?.label ?? '',
    href: resolveLinkHref(item.link),
    newTab: item.link?.newTab ?? false,
  }))

  const allNavItems = navItemsFromCMS.length > 0 ? navItemsFromCMS : DEFAULT_HEADER_NAV_ITEMS

  const primaryNavItems = allNavItems.filter((item) => !involvedKey(item))

  const involvedItems: NavItem[] = INVOLVED_FALLBACKS.map(
    ({ key, label, href }) =>
      allNavItems.find((item) => involvedKey(item) === key) ?? { label, href },
  )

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

  const involvedIsActive = involvedItems.some((item) => isActive(item.href))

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
                {primaryNavItems.map((item) => {
                  const active = isActive(item.href)

                  return (
                    <li key={item.href + item.label}>
                      <NavLink
                        href={item.href}
                        newTab={item.newTab}
                        active={active}
                        className={cn(
                          'inline-flex h-10 items-center px-4 text-sm font-medium transition-colors duration-200',
                          active
                            ? 'bg-primary text-primary-foreground'
                            : 'text-foreground/75 hover:bg-foreground/10 hover:text-foreground',
                        )}
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  )
                })}

                <li>
                  <details ref={desktopDropdownRef} className="group relative">
                    <summary
                      className={cn(
                        'flex h-10 cursor-pointer list-none items-center gap-2 px-4 text-sm font-medium transition-colors duration-200 [&::-webkit-details-marker]:hidden',
                        involvedIsActive
                          ? 'bg-primary text-primary-foreground'
                          : 'text-foreground/75 hover:bg-foreground/10 hover:text-foreground',
                      )}
                    >
                      Get Involved
                      <ChevronDown
                        aria-hidden="true"
                        className="size-4 transition-transform duration-200 group-open:rotate-180"
                      />
                    </summary>

                    <div className="absolute top-full right-0 z-50 mt-3 min-w-52 origin-top-right border border-border bg-background p-2 text-foreground shadow-xl motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 motion-safe:duration-200">
                      <ul id="desktop-get-involved-menu" className="flex flex-col">
                        {involvedItems.map((item) => (
                          <li key={item.href + item.label}>
                            <NavLink
                              href={item.href}
                              newTab={item.newTab}
                              active={isActive(item.href)}
                              onClick={() => desktopDropdownRef.current?.removeAttribute('open')}
                              className={cn(
                                'flex px-4 py-3 text-sm transition-colors',
                                isActive(item.href)
                                  ? 'bg-primary/15 text-foreground'
                                  : 'text-foreground/75 hover:bg-foreground/[0.06] hover:text-foreground',
                              )}
                            >
                              {item.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </details>
                </li>
              </ul>
            </nav>

            <div className="flex items-center gap-1.5">
              {resolvedCta.enabled && (
                <ButtonLink
                  href={resolvedCta.href}
                  newTab={resolvedCta.newTab}
                  size="sm"
                  className="hidden sm:inline-flex"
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
          onToggle={(event) => setMenuOpen((event.currentTarget as HTMLDialogElement).open)}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeMenu()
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
            onClick={(event) => {
              if ((event.target as HTMLElement).closest('a')) closeMenu()
            }}
          >
            <ul>
              {primaryNavItems.map((item, i) => {
                const active = isActive(item.href)

                return (
                  <li
                    key={item.href + item.label}
                    className="border-b border-border motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:fill-mode-both motion-safe:duration-500"
                    style={{ animationDelay: `${60 + i * 35}ms` }}
                  >
                    <NavLink
                      href={item.href}
                      newTab={item.newTab}
                      active={active}
                      className={cn(
                        'flex min-h-14 items-center justify-between gap-4 py-3 font-heading text-[1.75rem] leading-tight font-semibold tracking-[-0.02em] transition-colors sm:text-3xl',
                        active ? 'text-foreground' : 'text-foreground/80 hover:text-foreground',
                      )}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                )
              })}

              <li className="border-b border-border motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:fill-mode-both motion-safe:duration-500">
                <details ref={mobileDropdownRef} className="group">
                  <summary
                    className={cn(
                      'flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-heading text-[1.75rem] leading-tight font-semibold tracking-[-0.02em] [&::-webkit-details-marker]:hidden sm:text-3xl',
                      involvedIsActive
                        ? 'text-foreground'
                        : 'text-foreground/80 hover:text-foreground',
                    )}
                  >
                    Get Involved
                    <ChevronDown
                      aria-hidden="true"
                      className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>

                  <ul className="ml-1 border-l border-border pb-4 pl-5 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 motion-safe:duration-200">
                    {involvedItems.map((item) => (
                      <li key={item.href + item.label}>
                        <NavLink
                          href={item.href}
                          newTab={item.newTab}
                          active={isActive(item.href)}
                          className={cn(
                            'flex min-h-12 items-center py-2 text-lg transition-colors',
                            isActive(item.href)
                              ? 'text-foreground'
                              : 'text-foreground/70 hover:text-foreground',
                          )}
                        >
                          {item.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            </ul>
          </nav>

          {resolvedCta.enabled && (
            <div className="container shrink-0 border-t border-border py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <ButtonLink
                href={resolvedCta.href}
                newTab={resolvedCta.newTab}
                size="lg"
                arrow
                className="w-full"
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
