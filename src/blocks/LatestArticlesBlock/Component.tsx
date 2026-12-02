import React from 'react'

import type { LatestArticlesBlockType } from '@/payload-types'
import { ArticleCard } from '@/components/ArticleCard'
import { ButtonLink } from '@/components/ButtonLink'
import { Section } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { Reveal } from '@/components/Reveal'
import { getLatestPosts } from '@/blocks/_data/cached-queries'

type Props = LatestArticlesBlockType & { disableInnerContainer?: boolean }

export const LatestArticlesBlockComponent: React.FC<Props> = async ({
  eyebrow,
  heading,
  ctaLabel,
  ctaHref,
  limit,
}) => {
  const posts = await getLatestPosts(limit ?? 3)
  if (posts.length === 0) return null

  return (
    <Section>
      <SectionHeader
        eyebrow={eyebrow}
        heading={heading}
        action={
          ctaLabel && ctaHref ? (
            <ButtonLink href={ctaHref} variant="outline" arrow>
              {ctaLabel}
            </ButtonLink>
          ) : undefined
        }
      />
      <ul className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
        {posts.map((post, i) => (
          <Reveal key={post.id} as="li" delay={i * 60} className="min-w-0">
            <ArticleCard post={post} />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
