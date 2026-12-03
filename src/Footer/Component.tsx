import { getCachedGlobal } from '@/utilities/getGlobals'
import { getBranding } from '@/utilities/getBranding'
import { resolveLinkHref } from '@/utilities/resolveLinkHref'
import Link from 'next/link'
import React from 'react'

import { NewsletterForm } from '@/components/NewsletterForm'
import { SiteLogo } from '@/components/SiteLogo'
import { SocialLinks } from '@/components/SocialLinks'
import { Eyebrow } from '@/components/SectionHeader'

import { DEFAULT_FOOTER_COLUMNS } from './defaults'

const linkClass =
  'inline-flex min-h-8 items-center text-[0.9375rem] text-muted-foreground transition-colors duration-200 hover:text-foreground'

export async function Footer() {
  const [siteSettings, footerData, { logoUrl, logoAlt, logoHeight }] = await Promise.all([
    getCachedGlobal('site-settings', 1),
    getCachedGlobal('footer', 1),
    getBranding(),
  ])

  const columnsFromCMS = (footerData?.linkColumns ?? []).map((col) => ({
    heading: col.heading,
    links: (col.links ?? []).map((item) => ({
      label: item.link?.label ?? '',
      href: resolveLinkHref(item.link),
      newTab: item.link?.newTab ?? false,
    })),
  }))
  const columns =
    columnsFromCMS.length > 0
      ? columnsFromCMS
      : DEFAULT_FOOTER_COLUMNS.map((c) => ({
          heading: c.heading,
          links: c.links.map((l) => ({ label: l.label, href: l.href, newTab: l.newTab ?? false })),
        }))

  const newsletterHeading = footerData?.newsletter?.heading || 'Newsletter'
  const newsletterSubheading = footerData?.newsletter?.subheading || 'Subscribe to AI Pulse'

  const copyrightTemplate = footerData?.copyrightText || '© {year} Beyond AI. All rights reserved.'
  const copyright = copyrightTemplate.replace('{year}', String(new Date().getFullYear()))

  const social = siteSettings?.socialLinks

  return (
    <footer className="tone-ink mt-auto border-t border-border">
      <div className="container">
        <div
          id="footer-newsletter"
          className="grid grid-cols-1 gap-10 border-b border-border py-16 md:py-20 lg:grid-cols-12 lg:items-end lg:gap-12"
        >
          <div className="lg:col-span-6">
            <Eyebrow className="mb-5">{newsletterHeading}</Eyebrow>
            <h2 className="max-w-[16ch] text-section text-foreground">{newsletterSubheading}</h2>
          </div>
          <div className="lg:col-span-6">
            <NewsletterForm compact />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-12 py-14 md:grid-cols-4 lg:grid-cols-12">
          <div className="col-span-2 md:col-span-4 lg:col-span-4">
            <Link
              href="/"
              className="inline-block text-foreground"
              aria-label={`${logoAlt ?? 'Beyond AI'} home`}
            >
              <SiteLogo src={logoUrl} alt={logoAlt} height={logoHeight} />
            </Link>
            <p className="mt-5 max-w-sm text-[0.9375rem] leading-relaxed text-muted-foreground">
              {siteSettings?.siteDescription ||
                'A civic platform for AI governance and digital transformation in Africa.'}
            </p>
            <SocialLinks
              twitter={social?.twitter}
              linkedin={social?.linkedin}
              instagram={social?.instagram}
              youtube={social?.youtube}
              facebook={social?.facebook}
              className="mt-6"
            />
          </div>

          {columns.map((column, i) => (
            <nav
              key={`${column.heading}-${i}`}
              aria-label={column.heading}
              className="lg:col-span-2"
            >
              <h3 className="mb-4 font-sans text-xs font-semibold tracking-[0.14em] text-foreground uppercase">
                {column.heading}
              </h3>
              <ul className="flex flex-col gap-1">
                {column.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      {...(link.newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {})}
                      className={linkClass}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {(siteSettings?.contactEmail || siteSettings?.contactPhone || siteSettings?.address) && (
            <div className="col-span-2 md:col-span-2 lg:col-span-4">
              <h3 className="mb-4 font-sans text-xs font-semibold tracking-[0.14em] text-foreground uppercase">
                Contact
              </h3>
              <address className="flex flex-col gap-1 not-italic">
                {siteSettings?.contactEmail && (
                  <a href={`mailto:${siteSettings.contactEmail}`} className={linkClass}>
                    {siteSettings.contactEmail}
                  </a>
                )}
                {siteSettings?.contactPhone && (
                  <a
                    href={`tel:${siteSettings.contactPhone.replace(/\s+/g, '')}`}
                    className={linkClass}
                  >
                    {siteSettings.contactPhone}
                  </a>
                )}
                {siteSettings?.address && (
                  <p className="mt-2 max-w-xs text-[0.9375rem] leading-relaxed whitespace-pre-line text-muted-foreground">
                    {siteSettings.address}
                  </p>
                )}
              </address>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3 border-t border-border py-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>{copyright}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <Link
              href="/privacy"
              className="inline-flex min-h-8 items-center hover:text-foreground"
            >
              Privacy
            </Link>
          </div>
        </div>

        <div className="flex items-center justify-center px-4 py-8 text-secondary">
          <h1 className="text-center text-[clamp(2.5rem,12vw,12rem)] leading-none tracking-tight">
            BeyondAI.Africa
          </h1>
        </div>

        {/* <div className="relative isolate flex justify-center overflow-hidden py-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,var(--primary)/15%,transparent_65%)]"
          />

          <h1 className="beyond-title text-center text-[clamp(3rem,13vw,12rem)] leading-[0.9] font-black tracking-[-0.08em] text-primary">
            <span className="sr-only">BeyondAI.Africa</span>
            <span aria-hidden="true" className="beyond-title__word">
              BeyondAI
            </span>
            <span aria-hidden="true" className="beyond-title__accent">
              .Africa
            </span>
          </h1>
        </div> */}
      </div>
    </footer>
  )
}
