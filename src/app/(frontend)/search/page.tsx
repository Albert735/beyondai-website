import type { Metadata } from 'next/types'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import { Search } from '@/search/Component'
import { ArticleCard } from '@/components/ArticleCard'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import type { ArticleCardPost } from '@/components/ArticleCard'
import { ButtonLink } from '@/components/ButtonLink'
import { SearchX } from '@/components/Icon'

type Args = {
  searchParams: Promise<{
    q: string
  }>
}

export default async function Page({ searchParams: searchParamsPromise }: Args) {
  const { q: query } = await searchParamsPromise
  const payload = await getPayload({ config: configPromise })

  const posts = await payload.find({
    collection: 'search',
    depth: 1,
    limit: 12,
    select: {
      title: true,
      slug: true,
      categories: true,
      meta: true,
    },
    pagination: false,
    ...(query
      ? {
          where: {
            or: [
              {
                title: {
                  like: query,
                },
              },
              {
                'meta.description': {
                  like: query,
                },
              },
              {
                'meta.title': {
                  like: query,
                },
              },
              {
                slug: {
                  like: query,
                },
              },
            ],
          },
        }
      : {}),
  })

  return (
    <div className="pb-16 md:pb-24">
      <header className="container pt-14 pb-10 md:pt-20 md:pb-12 lg:pt-24">
        <p className="eyebrow mb-6">Search</p>
        <h1 className="text-hero mb-8 text-foreground md:mb-10">Find an article</h1>
        <Search />
      </header>

      <div className="container border-t border-border pt-10 md:pt-12">
        {query && posts.totalDocs > 0 && (
          <h2 aria-live="polite" className="dateline mb-8 text-muted-foreground">
            {posts.totalDocs} result{posts.totalDocs !== 1 ? 's' : ''} for &ldquo;{query}&rdquo;
          </h2>
        )}

        {posts.totalDocs > 0 ? (
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
            {posts.docs.map((result, index) => {
              if (typeof result === 'object' && result !== null) {
                return (
                  <li key={index} className="min-w-0">
                    <ArticleCard post={result as unknown as ArticleCardPost} />
                  </li>
                )
              }
              return null
            })}
          </ul>
        ) : query ? (
          <div className="max-w-xl py-8" aria-live="polite">
            <SearchX aria-hidden="true" className="mb-6 size-10 text-muted-foreground" />
            <h2 className="text-title mb-3">No articles found for &ldquo;{query}&rdquo;</h2>
            <p className="mb-6 text-muted-foreground">
              Check the spelling, try fewer or more general words, or browse everything we have
              published.
            </p>
            <ButtonLink href="/posts" variant="outline" arrow>
              Browse all articles
            </ButtonLink>
          </div>
        ) : (
          <div className="max-w-xl py-8">
            <h2 className="text-title mb-3">Start typing to search</h2>
            <p className="mb-6 text-muted-foreground">
              Search by title, topic or keyword across all published articles.
            </p>
            <ButtonLink href="/posts" variant="outline" arrow>
              Browse all articles
            </ButtonLink>
          </div>
        )}
      </div>
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    alternates: { canonical: '/search' },
    openGraph: mergeOpenGraph({ title: 'Search', url: '/search' }),
    title: 'Search',
  }
}
