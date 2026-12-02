import type { Metadata } from 'next'

import { RelatedPosts } from '@/blocks/RelatedPosts/Component'
import { PayloadRedirects } from '@/components/PayloadRedirects'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import React from 'react'
import RichText from '@/components/RichText'

import type { Post } from '@/payload-types'

import { PostHero } from '@/heros/PostHero'
import { generateMeta } from '@/utilities/generateMeta'
import { getServerSideURL } from '@/utilities/getURL'
import { ReadingProgressBar } from '@/components/ReadingProgressBar'
import { ShareBar } from '@/components/ShareBar'
import { AuthorBio } from '@/components/AuthorBio'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { StructuredData, articleSchema } from '@/components/StructuredData'
import { collectSlugs } from '@/utilities/staticParams'
import { decodeSlug, queryBySlug } from '@/utilities/queryBySlug'

export const revalidate = 3600

export async function generateStaticParams() {
  return collectSlugs('posts')
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function Post({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await paramsPromise
  const decodedSlug = decodeSlug(slug)
  if (!decodedSlug) notFound()
  const url = '/posts/' + decodedSlug
  const post = await queryBySlug('posts', decodedSlug)

  if (!post) return <PayloadRedirects url={url} />

  return (
    <article className="pb-16 md:pb-24">
      <StructuredData
        data={articleSchema(
          post,
          (post.populatedAuthors ?? [])
            .map((a) => a?.name)
            .filter((n): n is string => Boolean(n)),
        )}
      />
      <ReadingProgressBar />

      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      <PostHero post={post} />

      <div className="container mt-12 md:mt-16">
        <RichText
          className="prose-lg mx-auto max-w-[68ch] break-words leading-[1.7] drop-cap-article"
          data={post.content}
          enableGutter={false}
        />

        <div className="mt-12 md:mt-16">
          <ShareBar title={post.title} url={getServerSideURL() + url} />
        </div>

        {post.populatedAuthors && post.populatedAuthors.length > 0 && (
          <div className="mt-10">
            <AuthorBio authors={post.populatedAuthors} />
          </div>
        )}
      </div>

      {post.relatedPosts && post.relatedPosts.length > 0 && (
        <div className="container section-y-sm mt-12 border-t border-border md:mt-16">
          <RelatedPosts docs={post.relatedPosts.filter((post) => typeof post === 'object')} />
        </div>
      )}
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  const decodedSlug = decodeSlug(slug)
  if (!decodedSlug) return {}
  const post = await queryBySlug('posts', decodedSlug)

  return generateMeta({
    doc: post,
    fallback: {
      title: post?.title,
      image: post?.heroImage,
    },
    path: `/posts/${decodedSlug}`,
  })
}
