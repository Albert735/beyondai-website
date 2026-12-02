import type { Metadata } from 'next'
import {
  AiBrain,
  Badge,
  Briefcase,
  Building,
  Check,
  Coins,
  Database,
  Globe,
  Hospital,
  Idea,
  Justice,
  Language,
  Microscope,
  Mortarboard,
  News,
  Rocket,
  Sparkles,
  UserGroup,
} from '@/components/Icon'
import { Highlight } from '@/components/Highlight'
import { cn } from '@/utilities/ui'
import { FAQ } from '@/components/FAQ'
import RichText from '@/components/RichText'
import { Media } from '@/components/Media'
import { RenderHero } from '@/heros/RenderHero'
import { generateMeta } from '@/utilities/generateMeta'
import { queryBySlug } from '@/utilities/queryBySlug'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { Reveal } from '@/components/Reveal'
import { Section } from '@/components/Section'
import { SectionHeader, Eyebrow } from '@/components/SectionHeader'
import { CtaGroup, type CmsCta } from '@/components/ButtonLink'
import { ConferenceHero } from '@/components/ConferenceHero'
import { getGalleryPhotos, getUpcomingEvents } from '@/blocks/_data/cached-queries'
import { StatBand } from '@/components/StatBand'
import { PhotoMarquee } from '@/components/PhotoMarquee'
import { PhotoCta } from '@/components/PhotoCta'
import { eventDateRange } from '@/utilities/formatEventDate'

import type { NyansaFuture } from '@/payload-types'

const pick = <T,>(text: string, rules: [RegExp, T][], fallback: T) =>
  rules.find(([re]) => re.test(text))?.[1] ?? fallback

const audienceIcon = (text: string) =>
  pick(
    text.toLowerCase(),
    [
      [/youth|emerging/, Sparkles],
      [/government|policymaker|regulat/, Building],
      [/researcher|scientist/, Microscope],
      [/founder|startup/, Rocket],
      [/civil society|advocate/, UserGroup],
      [/academic|student/, Mortarboard],
      [/journalist|media/, News],
      [/international|development/, Globe],
      [/corporate|leader/, Briefcase],
      [/investor|funder/, Coins],
    ],
    Idea,
  )

const themeIcon = (text: string) =>
  pick(
    text.toLowerCase(),
    [
      [/youth/, Sparkles],
      [/governance|regulation/, Justice],
      [/data|sovereign/, Database],
      [/health|agricult/, Hospital],
      [/accountab|ethic/, Badge],
      [/language/, Language],
    ],
    AiBrain,
  )

const stats = [
  { value: '2', label: 'Days' },
  { value: '6+', label: 'Themes' },
  { value: '500+', label: 'Attendees' },
  { value: '10+', label: 'Countries' },
]

export default async function NyansaFuturesPage() {
  const data = (await getCachedGlobal('nyansa-futures', 1)()) as NyansaFuture
  const cmsPage = await queryBySlug('pages', 'nyansa-futures')

  const faqItems =
    data?.faq?.map((item) => ({
      question: item.question,
      answer: item.answer,
    })) || []

  const attendees = data?.whoShouldAttend?.split('\n').filter(Boolean) || []
  const formatBlocks = data?.format?.split('\n\n').filter(Boolean) || []

  const ctas: CmsCta[] = [
    ...(data?.attendUrl
      ? [{ label: 'Register to attend', href: data.attendUrl, variant: 'primary' as const }]
      : []),
    { label: 'Become a sponsor', href: data?.sponsorUrl || '/become-a-sponsor', variant: 'outline' },
  ]

  const upcoming = await getUpcomingEvents(12)
  const conference = upcoming.find((e) => e.eventType === 'nyansa-futures') ?? null
  const marquee = conference
    ? ['Nyansa Futures', eventDateRange(conference.date, conference.endDate), conference.location ?? '']
    : []

  const cmsHero = cmsPage?.hero
  const aboutImage = data?.heroImage && typeof data.heroImage !== 'number' ? data.heroImage : null
  const gallery = await getGalleryPhotos(30)
  const photos = aboutImage ? [aboutImage, ...gallery.filter((m) => m.id !== aboutImage.id)] : gallery
  const mosaic = photos.slice(0, 3)
  const strip = photos.slice(3, 13)
  const formatPhoto = photos[13] ?? photos[1] ?? null
  const outcomesPhoto = photos[14] ?? photos[2] ?? null
  const ctaPhoto = photos[15] ?? photos[0] ?? null

  return (
    <article>
      {cmsHero && cmsHero.type === 'pageHero' ? (
        <ConferenceHero
          eyebrow={cmsHero.eyebrow}
          heading={cmsHero.heading}
          headingAccent={cmsHero.headingAccent}
          subtitle={cmsHero.subtitle}
          ctas={cmsHero.ctas}
          media={cmsHero.media && typeof cmsHero.media !== 'number' ? cmsHero.media : null}
          startsAt={conference?.date}
          marquee={marquee}
        />
      ) : cmsHero && cmsHero.type && cmsHero.type !== 'none' ? (
        <RenderHero {...cmsHero} />
      ) : (
        <ConferenceHero
          eyebrow="Flagship conference"
          heading="Africa's premier conference on"
          headingAccent="AI governance"
          subtitle={data?.subheadline}
          ctas={ctas}
          startsAt={conference?.date}
          marquee={marquee}
        />
      )}

      <StatBand id="conference-glance" title="Conference at a glance" stats={stats} />

      {data?.description && (
        <Section>
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
              <h2 className="text-hero text-balance lg:col-span-7">
                <span className="block">What is</span>
                <span className="block lg:pl-[1.5em]">
                  Nyansa <Highlight>Futures?</Highlight>
                </span>
              </h2>
              <div className="max-w-[60ch] text-[1.0625rem] leading-relaxed lg:col-span-5 lg:pt-4 [&_p]:mb-4 [&_p:first-of-type]:text-lead [&_p:first-of-type]:text-foreground">
                <RichText data={data.description} enableGutter={false} enableProse={false} />
              </div>
            </div>
          </Reveal>
          {mosaic.length > 0 && (
            <div className="mt-14 grid grid-cols-2 gap-3 md:mt-20 lg:grid-cols-12 lg:items-start lg:gap-5">
              {mosaic.map((photo, i) => (
                <Reveal
                  key={photo.id}
                  delay={i * 80}
                  className={cn(
                    i === 0 && 'col-span-2 lg:col-span-6',
                    i === 1 && 'lg:col-span-3 lg:mt-24',
                    i === 2 && 'lg:col-span-3 lg:mt-10',
                  )}
                >
                  <div className={cn('media-frame relative', i === 0 ? 'aspect-[16/11]' : 'aspect-[3/4]')}>
                    <Media
                      resource={photo}
                      fill
                      imgClassName="object-cover"
                      size={i === 0 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'}
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </Section>
      )}

      {data?.whyItMatters && (
        <Section tone="ink">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <Eyebrow className="mb-6">Purpose</Eyebrow>
                <h2 className="text-hero text-balance">
                  Why it <Highlight>matters</Highlight>
                </h2>
              </div>
              <div className="text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-7 [&_p]:mb-5 [&_p:first-of-type]:text-[clamp(1.375rem,1.1rem+1vw,1.875rem)] [&_p:first-of-type]:leading-[1.3] [&_p:first-of-type]:font-medium [&_p:first-of-type]:tracking-[-0.015em] [&_p:first-of-type]:text-foreground">
                <RichText data={data.whyItMatters} enableGutter={false} enableProse={false} />
              </div>
            </div>
          </Reveal>
        </Section>
      )}

      <PhotoMarquee photos={strip} label="Moments from past convenings" />

      {attendees.length > 0 && (
        <Section tone="muted">
          <SectionHeader
            eyebrow="Audience"
            heading="Who should attend"
            subheading="Nyansa Futures brings the people shaping, building and living with AI into the same room."
          />
          <ul className="mt-12 grid grid-cols-1 gap-3 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
            {attendees.map((item, i) => {
              const Icon = audienceIcon(item)
              return (
                <Reveal key={i} as="li" delay={(i % 3) * 60}>
                  <div className="group flex h-full items-start gap-4 border border-border bg-background p-5 transition-colors duration-200 hover:border-foreground/30 md:p-6">
                    <span className="flex size-11 shrink-0 items-center justify-center bg-primary/15 text-foreground transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-5" />
                    </span>
                    <span className="pt-2.5 leading-relaxed">{item.trim()}</span>
                  </div>
                </Reveal>
              )
            })}
          </ul>
        </Section>
      )}

      {data?.format && (
        <Section>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
                <SectionHeader eyebrow="Format" heading="Conference format" />
                {formatPhoto && (
                  <div className="media-frame relative mt-10 hidden aspect-[4/5] lg:block">
                    <Media resource={formatPhoto} fill imgClassName="object-cover" size="40vw" />
                  </div>
                )}
              </div>
            </div>
            <ol className="lg:col-span-7">
              {formatBlocks.map((block, i) => {
                const text = block.trim()
                const m = text.match(/^(.+?[.!?])(\s+[\s\S]*)?$/)
                return (
                  <Reveal key={i} as="li" delay={i * 60}>
                    <div className="border-t border-border py-8 first:pt-0 first:border-t-0 md:py-10">
                      {m ? (
                        <>
                          <p className="text-[clamp(1.25rem,1.05rem+0.8vw,1.625rem)] leading-snug font-medium tracking-[-0.015em] text-foreground">
                            {m[1]}
                          </p>
                          {m[2] && (
                            <p className="mt-3 max-w-[60ch] leading-relaxed text-muted-foreground">
                              {m[2].trim()}
                            </p>
                          )}
                        </>
                      ) : (
                        <p className="leading-relaxed text-muted-foreground">{text}</p>
                      )}
                    </div>
                  </Reveal>
                )
              })}
            </ol>
          </div>
        </Section>
      )}

      {data?.keyThemes && data.keyThemes.length > 0 && (
        <Section tone="ink">
          <SectionHeader eyebrow="Themes" heading="Key themes" />
          <ul className="mt-12 grid grid-cols-1 gap-3 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
            {data.keyThemes.map((item, i) => {
              const Icon = themeIcon(item.theme ?? '')
              return (
                <Reveal key={i} as="li" delay={(i % 3) * 60}>
                  <div className="group flex h-full min-h-64 flex-col gap-8 border border-border bg-ink-2 p-6 transition-colors duration-300 hover:border-primary md:p-8">
                    <Icon className="size-9 text-primary transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.5} />
                    <div className="mt-auto">
                      <h3 className="text-title text-foreground">{item.theme}</h3>
                      {item.description && (
                        <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </ul>
        </Section>
      )}

      {data?.expectedOutcomes && data.expectedOutcomes.length > 0 && (
        <Section tone="muted">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
                <SectionHeader
                  eyebrow="Outcomes"
                  heading="What the conference delivers"
                  subheading="Every edition ends with commitments, not just conversations."
                />
                {outcomesPhoto && (
                  <div className="media-frame relative mt-10 hidden aspect-[16/11] lg:block">
                    <Media resource={outcomesPhoto} fill imgClassName="object-cover" size="40vw" />
                  </div>
                )}
              </div>
            </div>
            <ul className="grid gap-3 lg:col-span-7">
              {data.expectedOutcomes.map((item, i) => (
                <Reveal key={i} as="li" delay={i * 60}>
                  <div className="flex items-start gap-5 bg-background p-5 md:p-6">
                    <span className="flex size-9 shrink-0 items-center justify-center bg-primary text-primary-foreground">
                      <Check aria-hidden="true" className="size-4" strokeWidth={2.25} />
                    </span>
                    <p className="pt-1 text-[1.0625rem] leading-relaxed">{item.outcome}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </Section>
      )}

      {faqItems.length > 0 && (
        <Section>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <SectionHeader eyebrow="FAQ" heading="Frequently asked questions" />
            </div>
            <div className="lg:col-span-8">
              <FAQ items={faqItems} />
            </div>
          </div>
        </Section>
      )}

      <PhotoCta
        photo={ctaPhoto}
        heading="Be part of Africa's AI future"
        subheading="Join policymakers, innovators, and thought leaders shaping responsible AI governance across the continent. Register now or partner with us."
      >
        <CtaGroup ctas={ctas} />
      </PhotoCta>
    </article>
  )
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await queryBySlug('pages', 'nyansa-futures')
  if (page) return generateMeta({ doc: page, path: '/nyansa-futures' })
  return {
    alternates: { canonical: '/nyansa-futures' },
    title: 'Nyansa Futures Conference',
    description:
      'Nyansa Futures gathers policymakers, innovators, academics, and civil society to discuss AI governance and digital transformation in Africa.',
  }
}
