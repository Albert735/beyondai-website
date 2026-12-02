import type { Metadata } from 'next'
import React from 'react'
import { PageHero } from '@/heros/PageHero'
import { Section, type SectionTone } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { ButtonLink } from '@/components/ButtonLink'
import { Reveal } from '@/components/Reveal'
import { Media } from '@/components/Media'
import { ArrowUpRight } from '@/components/Icon'
import { PhotoCta } from '@/components/PhotoCta'
import { getFeaturedSponsors, getGalleryPhotos } from '@/blocks/_data/cached-queries'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { cn } from '@/utilities/ui'

import type { Sponsor } from '@/payload-types'

const PartnerCard: React.FC<{ sponsor: Sponsor; large?: boolean }> = ({ sponsor, large }) => {
  const logo = typeof sponsor.logo === 'object' ? sponsor.logo : null

  return (
    <div className="group relative flex h-full flex-col border border-border bg-background transition-colors duration-200 hover:border-foreground/30">
      <div
        className={cn(
          'flex items-center justify-center bg-white',
          large ? 'aspect-[16/10] p-10 md:p-12' : 'aspect-[4/3] p-7 md:p-8',
        )}
      >
        {logo ? (
          <Media
            resource={logo}
            className={cn('flex w-full items-center justify-center', large ? 'h-24' : 'h-16')}
            imgClassName="size-full object-contain motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-[1.04]"
            size={large ? '(min-width: 1024px) 400px, 50vw' : '(min-width: 1024px) 280px, 50vw'}
          />
        ) : (
          <span className="text-title text-foreground">{sponsor.name}</span>
        )}
      </div>
      <div className="flex flex-1 items-start justify-between gap-4 border-t border-border px-5 py-4">
        <div className="min-w-0">
          <h3 className="font-sans text-[0.9375rem] font-semibold tracking-normal text-foreground">
            {sponsor.url ? (
              <a
                href={sponsor.url}
                target="_blank"
                rel="noopener noreferrer"
                className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:outline-2 after:focus-visible:outline-offset-2 after:focus-visible:outline-ring"
              >
                {sponsor.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              sponsor.name
            )}
          </h3>
          {large && sponsor.description && (
            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
              {sponsor.description}
            </p>
          )}
        </div>
        {sponsor.url && (
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground transition-[color,translate] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
          />
        )}
      </div>
    </div>
  )
}

const Tier: React.FC<{
  eyebrow: string
  heading: string
  sponsors: Sponsor[]
  tone?: SectionTone
  large?: boolean
}> = ({ eyebrow, heading, sponsors, tone = 'default', large }) =>
  sponsors.length > 0 ? (
    <Section tone={tone}>
      <Reveal>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeader eyebrow={eyebrow} heading={heading} />
          <p className="dateline text-muted-foreground">
            {String(sponsors.length).padStart(2, '0')}{' '}
            {sponsors.length === 1 ? 'partner' : 'partners'}
          </p>
        </div>
      </Reveal>
      <ul
        className={cn(
          'mt-10 grid gap-3 md:mt-14',
          large
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
        )}
      >
        {sponsors.map((sponsor, i) => (
          <Reveal key={sponsor.id} as="li" delay={(i % 4) * 60}>
            <PartnerCard sponsor={sponsor} large={large} />
          </Reveal>
        ))}
      </ul>
    </Section>
  ) : null

export const revalidate = 3600

export default async function SponsorsPage() {
  const [allSponsors, photos] = await Promise.all([
    getFeaturedSponsors(100, false),
    getGalleryPhotos(16),
  ])

  const sponsors = allSponsors.filter((s) => s.type === 'sponsor')
  const collaborators = allSponsors.filter((s) => s.type === 'collaborator')
  const mediaPartners = allSponsors.filter((s) => s.type === 'media-partner')

  return (
    <article>
      <PageHero
        type="pageHero"
        eyebrow="Partnership"
        heading="Sponsors and"
        headingAccent="partners"
        subtitle="Beyond AI is made possible by sponsors and partners who share our commitment to responsible AI governance in Africa."
        media={photos[0]}
        ctas={[
          { label: 'Become a sponsor', href: '/become-a-sponsor', variant: 'primary' },
          { label: 'Contact us', href: '/contact', variant: 'outline' },
        ]}
      />

      {allSponsors.length > 0 ? (
        <>
          <Tier eyebrow="Sponsors" heading="Backing the initiative" sponsors={sponsors} large />
          <Tier
            eyebrow="Collaborators"
            heading="Building it with us"
            sponsors={collaborators}
            tone="muted"
          />
          <Tier eyebrow="Media partners" heading="Telling the story" sponsors={mediaPartners} />
        </>
      ) : (
        <Section spacing="sm">
          <p className="max-w-[68ch] text-lead text-muted-foreground">
            We are currently seeking sponsors and partners. Interested in supporting Beyond AI?
          </p>
        </Section>
      )}

      <PhotoCta
        photo={photos[1]}
        heading="Interested in partnering?"
        subheading="Support the Beyond AI initiative and help shape AI governance in Africa."
      >
        <ButtonLink href="/become-a-sponsor" size="lg" arrow>
          Become a sponsor
        </ButtonLink>
      </PhotoCta>
    </article>
  )
}

export const metadata: Metadata = {
  alternates: { canonical: '/sponsors' },
  openGraph: mergeOpenGraph({ title: 'Sponsors & Partners', url: '/sponsors' }),
  title: 'Sponsors & Partners',
  description:
    'Meet the sponsors and partners supporting the Beyond AI initiative in advancing AI governance in Africa.',
}
