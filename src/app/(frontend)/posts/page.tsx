import type { Metadata } from 'next/types'

import { CategoryFilter } from '@/components/CategoryFilter'
import { FeaturedArticleHero } from '@/components/FeaturedArticleHero'
import { LoadMoreButton } from '@/components/LoadMoreButton'
import { ButtonLink } from '@/components/ButtonLink'
import { RenderHero } from '@/heros/RenderHero'
import { generateMeta } from '@/utilities/generateMeta'
import { queryBySlug } from '@/utilities/queryBySlug'
import configPromise from '@payload-config'
import { getPayload, type Where } from 'payload'
import React from 'react'

export const revalidate = 600

const PAGE_SIZE = 12

const ARTICLE_SELECT = {
  title: true,
  slug: true,
  categories: true,
  meta: true,
  heroImage: true,
  populatedAuthors: true,
  publishedAt: true,
  content: true,
} as const

type Args = {
  searchParams: Promise<{
    category?: string
  }>
}

export default async function Page({ searchParams: searchParamsPromise }: Args) {
  const { category } = await searchParamsPromise
  const payload = await getPayload({ config: configPromise })

  const findLatest = async (where: Where) => {
    const { docs } = await payload.find({
      collection: 'posts',
      depth: 1,
      limit: 1,
      overrideAccess: false,
      pagination: false,
      select: { ...ARTICLE_SELECT, featured: true },
      sort: '-publishedAt',
      where,
    })
    return docs[0] ?? null
  }

  const categoryFilter: Where = category ? { 'categories.slug': { equals: category } } : {}

  const [articlesPage, categories, featuredPost] = await Promise.all([
    queryBySlug('pages', 'posts'),
    payload.find({ collection: 'categories', depth: 0, limit: 100, pagination: false }),
    category
      ? findLatest(categoryFilter)
      : findLatest({ featured: { equals: true } }).then((post) => post ?? findLatest({})),
  ])

  const posts = await payload.find({
    collection: 'posts',
    depth: 1,
    limit: PAGE_SIZE,
    overrideAccess: false,
    select: ARTICLE_SELECT,
    sort: '-publishedAt',
    where: {
      ...categoryFilter,
      ...(featuredPost && { id: { not_equals: featuredPost.id } }),
    },
  })

  return (
    <div className="pb-16 md:pb-24">
      {articlesPage?.hero?.type && articlesPage.hero.type !== 'none' ? (
        <RenderHero {...articlesPage.hero} />
      ) : (
        <header className="container pt-16 pb-12 md:pt-24 md:pb-16 lg:pt-28">
          <p className="eyebrow mb-6">Articles</p>
          <h1 className="max-w-[18ch] text-hero text-foreground">Insights on AI governance in Africa</h1>
          <p className="mt-6 max-w-2xl text-lead text-muted-foreground">
            Analysis, policy and perspectives on AI governance and digital transformation.
          </p>
        </header>
      )}

      <div className="mt-8 md:mt-10">
        <CategoryFilter categories={categories.docs} activeCategory={category} />
      </div>

      {featuredPost && (
        <div className="container mt-10 md:mt-14">
          <FeaturedArticleHero post={featuredPost} />
        </div>
      )}

      <div className="container mt-10 md:mt-14">
        {posts.docs.length === 0 && !featuredPost ? (
          <div className="border-t border-border py-16 text-center">
            <h2 className="text-title">No articles here yet</h2>
            <p className="mx-auto mt-3 max-w-md text-muted-foreground">
              Try another category, or join AI Pulse to hear when new articles are published.
            </p>
            <ButtonLink href="/posts" variant="outline" className="mt-6">
              View all articles
            </ButtonLink>
          </div>
        ) : (
          <LoadMoreButton
            key={category || 'all'}
            initialPosts={posts.docs}
            totalDocs={posts.totalDocs}
            limit={PAGE_SIZE}
            category={category}
            excludeId={featuredPost?.id}
          />
        )}
      </div>
    </div>
  )
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await queryBySlug('pages', 'posts')
  if (page) return generateMeta({ doc: page, path: '/posts' })
  return { alternates: { canonical: '/posts' }, title: 'Articles' }
}
