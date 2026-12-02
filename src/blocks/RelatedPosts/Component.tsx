import clsx from 'clsx'
import React from 'react'
import RichText from '@/components/RichText'

import type { Post } from '@/payload-types'

import { ArticleCard } from '@/components/ArticleCard'
import { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

type RelatedPostsProps = {
  className?: string
  docs?: Post[]
  introContent?: DefaultTypedEditorState
}

export const RelatedPosts: React.FC<RelatedPostsProps> = (props) => {
  const { className, docs, introContent } = props

  return (
    <section aria-labelledby="related-posts-heading" className={clsx('lg:container', className)}>
      {introContent && <RichText data={introContent} enableGutter={false} />}

      <h2 id="related-posts-heading" className="text-section mb-8">
        Continue reading
      </h2>

      <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
        {docs?.map((doc) => {
          return (
            <li key={doc.id} className="min-w-0">
              <ArticleCard post={doc} />
            </li>
          )
        })}
      </ul>
    </section>
  )
}
