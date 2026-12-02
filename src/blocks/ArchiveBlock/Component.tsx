import type { Post, ArchiveBlock as ArchiveBlockProps } from '@/payload-types'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import RichText from '@/components/RichText'

import { ArticleCard } from '@/components/ArticleCard'

export const ArchiveBlock: React.FC<
  ArchiveBlockProps & {
    id?: string
  }
> = async (props) => {
  const { id, categories, introContent, limit: limitFromProps, populateBy, selectedDocs } = props

  const limit = limitFromProps || 3

  let posts: Post[] = []

  if (populateBy === 'collection') {
    const payload = await getPayload({ config: configPromise })

    const categoryIds = (categories ?? []).map((category) =>
      typeof category === 'object' ? category.id : category,
    )

    const { docs } = await payload.find({
      collection: 'posts',
      depth: 1,
      limit,
      overrideAccess: false,
      sort: '-publishedAt',
      ...(categoryIds.length > 0 && { where: { categories: { in: categoryIds } } }),
    })

    posts = docs
  } else {
    posts = (selectedDocs ?? []).flatMap(({ value }) => (typeof value === 'object' ? [value] : []))
  }

  return (
    <div className="section-y-sm" id={`block-${id}`}>
      {introContent && (
        <div className="container mb-12">
          <RichText className="ms-0 max-w-[68ch]" data={introContent} enableGutter={false} />
        </div>
      )}
      <ul className="container grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
        {posts.map((post) => (
          <li key={post.id} className="min-w-0">
            <ArticleCard post={post} />
          </li>
        ))}
      </ul>
    </div>
  )
}
