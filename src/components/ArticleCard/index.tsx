import Link from 'next/link'
import React from 'react'

import type { Category, Media as MediaType, Post } from '@/payload-types'
import { Media } from '@/components/Media'
import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { getReadingTime } from '@/utilities/getReadingTime'
import { cn } from '@/utilities/ui'

export type ArticleCardPost = {
  title: string
  slug: string
  categories?: (number | Category)[] | null
  meta?: { image?: number | MediaType | null; description?: string | null } | null
  heroImage?: number | MediaType | null
  populatedAuthors?: { id?: string | null; name?: string | null }[] | null
  publishedAt?: string | null
  content?: Post['content']
}

type HeadingLevel = 'h2' | 'h3' | 'h4'

export const formatArticleDate = (value: string) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''

  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export const getArticleParts = (post: ArticleCardPost) => {
  const image = [post.heroImage, post.meta?.image].find((m) => m && typeof m === 'object')
  const firstCategory = post.categories?.find((c): c is Category => typeof c === 'object')
  const authorNames = post.populatedAuthors
    ?.map((a) => a.name)
    .filter(Boolean)
    .join(', ')
  const readingTime = Math.max(
    1,
    getReadingTime(post.content as Record<string, unknown> | null) || 1,
  )

  return {
    image: image && typeof image === 'object' ? image : null,
    firstCategory,
    authorNames,
    readingTime,
    description: post.meta?.description,
    href: `/posts/${post.slug}`,
  }
}

const ArticleMeta: React.FC<{
  publishedAt?: string | null
  readingTime: number
  authorNames?: string
}> = ({ publishedAt, readingTime, authorNames }) => {
  const formattedDate = publishedAt ? formatArticleDate(publishedAt) : ''

  return (
    <div className="space-y-1">
      <p className="dateline text-muted-foreground">
        {formattedDate && publishedAt && (
          <>
            <time dateTime={publishedAt}>{formattedDate}</time>
            {' · '}
          </>
        )}
        {readingTime} min read
      </p>
      {authorNames && <p className="text-sm text-foreground break-words">{authorNames}</p>}
    </div>
  )
}

export const ArticleCard: React.FC<{
  post: ArticleCardPost
  className?: string
  headingLevel?: HeadingLevel
}> = ({ post, className, headingLevel = 'h3' }) => {
  const { image, firstCategory, authorNames, readingTime, description, href } =
    getArticleParts(post)
  const Heading: HeadingLevel = headingLevel

  return (
    <article
      className={cn('group relative flex h-full min-w-0 flex-col items-start gap-5', className)}
    >
      <div className="media-frame media-zoom relative aspect-[4/3] w-full overflow-hidden">
        {image ? (
          <Media
            resource={image}
            fill
            imgClassName="object-cover"
            size="(min-width: 768px) 32vw, 100vw"
          />
        ) : (
          <MediaPlaceholder label={firstCategory?.title || 'Beyond AI'} />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col items-start gap-3">
        {firstCategory?.title && (
          <p className="dateline text-muted-foreground">{firstCategory.title}</p>
        )}

        <Heading className="text-title break-words text-foreground">
          <Link
            href={href}
            className="stretched-link decoration-1 underline-offset-4 outline-none group-hover:underline focus-visible:underline focus-visible:ring-2 focus-visible:ring-offset-2"
          >
            {post.title}
          </Link>
        </Heading>

        {description && (
          <p className="line-clamp-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}

        <div className="mt-auto pt-3">
          <ArticleMeta
            publishedAt={post.publishedAt}
            readingTime={readingTime}
            authorNames={authorNames}
          />
        </div>
      </div>
    </article>
  )
}

export const ArticleEntry: React.FC<{
  post: ArticleCardPost
  className?: string
  headingLevel?: HeadingLevel
}> = ({ post, className, headingLevel = 'h3' }) => {
  const { firstCategory, authorNames, readingTime, description, href } = getArticleParts(post)
  const Heading: HeadingLevel = headingLevel
  const formattedDate = post.publishedAt ? formatArticleDate(post.publishedAt) : ''

  return (
    <article className={cn('group relative flex h-full min-w-0 flex-col', className)}>
      <p className="dateline text-muted-foreground">
        {formattedDate && post.publishedAt && (
          <time dateTime={post.publishedAt}>{formattedDate}</time>
        )}
        {formattedDate && firstCategory && ' · '}
        {firstCategory?.title}
      </p>

      <Heading className="mt-4 text-[clamp(1.25rem,1.1rem+0.5vw,1.5rem)] leading-[1.2] break-words text-foreground">
        <Link
          href={href}
          className="stretched-link decoration-1 underline-offset-4 outline-none group-hover:underline focus-visible:underline focus-visible:ring-2 focus-visible:ring-offset-2"
        >
          {post.title}
        </Link>
      </Heading>

      {description && (
        <p className="mt-4 line-clamp-4 text-[0.9375rem] leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}

      <p className="mt-auto pt-5 text-sm text-foreground">
        {authorNames && (
          <>
            <span className="font-medium">{authorNames}</span>
            <span className="text-muted-foreground"> · </span>
          </>
        )}
        <span className="text-muted-foreground">{readingTime} min read</span>
      </p>
    </article>
  )
}
