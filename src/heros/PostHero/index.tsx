import React from 'react'

import type { Post } from '@/payload-types'

import { Media } from '@/components/Media'
import { formatArticleDate } from '@/components/ArticleCard'
import { formatAuthors } from '@/utilities/formatAuthors'
import { getReadingTime } from '@/utilities/getReadingTime'

export const PostHero: React.FC<{
  post: Post
}> = ({ post }) => {
  const { categories, heroImage, populatedAuthors, publishedAt, title, content, meta } = post

  const hasAuthors =
    populatedAuthors && populatedAuthors.length > 0 && formatAuthors(populatedAuthors) !== ''

  const readingTime = getReadingTime(content as Record<string, unknown> | null)
  const description = meta?.description

  const firstCategory = Array.isArray(categories)
    ? categories.find((c) => typeof c === 'object')
    : undefined

  return (
    <header className="tone-default">
      <div className="container pt-12 pb-10 md:pt-20 md:pb-14">
        {firstCategory && typeof firstCategory === 'object' && (
          <p className="eyebrow mb-6">{firstCategory.title}</p>
        )}
        <h1 className="text-hero max-w-[20ch] break-words text-foreground">{title}</h1>
        {description && (
          <p className="mt-6 max-w-2xl text-lead text-muted-foreground">{description}</p>
        )}
        <div className="mt-8 flex flex-col gap-1 border-t border-border pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
          {hasAuthors && (
            <span className="font-medium text-foreground">{formatAuthors(populatedAuthors)}</span>
          )}
          <p className="dateline text-muted-foreground">
            {publishedAt && (
              <>
                <time dateTime={publishedAt}>{formatArticleDate(publishedAt)}</time>
                {' · '}
              </>
            )}
            {readingTime} min read
          </p>
        </div>
      </div>

      {heroImage && typeof heroImage === 'object' && (
        <div className="container">
          <div className="media-frame aspect-[16/9]">
            <Media
              resource={heroImage}
              fill
              priority
              imgClassName="object-cover"
              size="(min-width: 1376px) 1296px, 100vw"
            />
          </div>
        </div>
      )}
    </header>
  )
}
