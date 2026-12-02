import React from 'react'
import Link from 'next/link'

import { Media } from '@/components/Media'
import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { formatArticleDate, getArticleParts } from '@/components/ArticleCard'
import { cn } from '@/utilities/ui'

import type { ArticleCardPost } from '@/components/ArticleCard'

export const FeaturedArticleHero: React.FC<{
  post: ArticleCardPost
  className?: string
}> = ({ post, className }) => {
  const { image, firstCategory, authorNames, readingTime, description, href } =
    getArticleParts(post)

  return (
    <article
      className={cn(
        'group relative grid min-w-0 grid-cols-1 gap-8 border-y border-dashed border-border py-10 md:py-12 lg:grid-cols-12 lg:items-center lg:gap-14',
        className,
      )}
    >
      <div className="flex min-w-0 flex-col gap-4 lg:col-span-7">
        <p className="dateline text-muted-foreground">
          {post.publishedAt && (
            <time dateTime={post.publishedAt}>{formatArticleDate(post.publishedAt)}</time>
          )}
          {firstCategory && <> · {firstCategory.title}</>}
        </p>
        <h2 className="text-[clamp(1.75rem,1.4rem+1.5vw,2.75rem)] leading-[1.08] break-words text-foreground">
          <Link href={href} className="stretched-link decoration-2 underline-offset-[0.15em] group-hover:underline">
            {post.title}
          </Link>
        </h2>
        {description && (
          <p className="line-clamp-4 max-w-2xl text-lead text-muted-foreground">{description}</p>
        )}
        <p className="pt-1 text-sm text-foreground">
          {authorNames && <span className="font-medium">{authorNames}</span>}
          {authorNames && <span className="text-muted-foreground"> · </span>}
          <span className="text-muted-foreground">{readingTime} min read</span>
        </p>
      </div>

      <div className="media-frame media-zoom relative order-first aspect-[16/10] lg:order-none lg:col-span-5">
        {image ? (
          <Media
            resource={image}
            fill
            priority
            imgClassName="object-cover"
            size="(min-width:1024px) 42vw, 100vw"
          />
        ) : (
          <MediaPlaceholder label={firstCategory?.title || 'Beyond AI'} />
        )}
      </div>
    </article>
  )
}
