import Link from 'next/link'
import React from 'react'
import { ArrowRight, Search as SearchIcon } from '@/components/Icon'

import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/Reveal'
import { Section } from '@/components/Section'
import { Eyebrow } from '@/components/SectionHeader'

const DESTINATIONS: { href: string; label: string; description: string }[] = [
  { href: '/events', label: 'Events', description: 'Upcoming and past convenings, panels, and workshops.' },
  { href: '/posts', label: 'Articles', description: 'Commentary and research on AI policy and digital sovereignty.' },
  { href: '/nyansa-futures', label: 'Nyansa Futures', description: 'The flagship conference on AI governance in Africa.' },
  { href: '/contact', label: 'Contact', description: 'Questions, press, and partnership enquiries.' },
]

export default function NotFound() {
  return (
    <Section>
      <Reveal>
        <Eyebrow className="mb-6">404</Eyebrow>
        <h1 className="text-hero max-w-[16ch] text-balance">Page not found</h1>
        <p className="mt-6 max-w-[56ch] text-lead text-muted-foreground">
          The link may be out of date. Beyond AI moved to a new website in 2026, so older addresses
          no longer exist. Search the site, or pick up from one of the sections below.
        </p>
      </Reveal>

      <Reveal delay={80} className="mt-10 max-w-xl">
        <form action="/search" method="get" role="search">
          <label htmlFor="notfound-search" className="sr-only">
            Search the site
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <SearchIcon
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
              />
              <input
                id="notfound-search"
                name="q"
                type="search"
                placeholder="Search articles and events"
                className="h-12 w-full border border-input bg-background pl-12 pr-4 text-base transition-colors placeholder:text-muted-foreground"
              />
            </div>
            <Button type="submit" size="lg" className="h-12 shrink-0">
              Search
            </Button>
          </div>
        </form>
      </Reveal>

      <Reveal delay={160} className="mt-16 max-w-3xl">
        <h2 className="text-title mb-4">Popular destinations</h2>
        <ul className="border-b border-border">
          {DESTINATIONS.map((item) => (
            <li key={item.href} className="border-t border-border">
              <Link
                href={item.href}
                className="group flex min-h-11 items-center justify-between gap-6 py-5 transition-colors hover:bg-muted md:px-3"
              >
                <span>
                  <span className="block font-heading text-lg font-semibold">{item.label}</span>
                  <span className="mt-1 block text-[0.9375rem] text-muted-foreground">
                    {item.description}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-5 shrink-0 transition-transform motion-safe:group-hover:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
