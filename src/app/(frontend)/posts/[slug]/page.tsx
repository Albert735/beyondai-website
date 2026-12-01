import type { Metadata } from 'next'

import { RelatedPosts } from '@/blocks/RelatedPosts/Component'
import { PayloadRedirects } from '@/components/PayloadRedirects'
import { draftMode } from 'next/headers'
import React from 'react'
import RichText from '@/components/RichText'

import type { Post } from '@/payload-types'

import { PostHero } from '@/heros/PostHero'
import { generateMeta } from '@/utilities/generateMeta'
import { decodeSlug, queryBySlug } from '@/utilities/queryBySlug'
import { notFound } from 'next/navigation'
import { getServerSideURL } from '@/utilities/getURL'
import { ReadingProgressBar } from '@/components/ReadingProgressBar'
import { ShareBar } from '@/components/ShareBar'
import { AuthorBio } from '@/components/AuthorBio'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { StructuredData, articleSchema } from '@/components/StructuredData'
import { collectSlugs } from '@/utilities/staticParams'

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
    <article className="pt-16 pb-16 bg-white text-black">
      <StructuredData
        data={articleSchema(
          post,
          (post.populatedAuthors ?? [])
            .map((a) => a?.name)
            .filter((n): n is string => Boolean(n)),
        )}
      />
      <ReadingProgressBar />
      <ShareBar title={post.title} url={getServerSideURL() + url} />

      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      <PostHero post={post} />

      <div className="flex flex-col items-center gap-4 pt-8">
        <div className="container">
          <RichText
            className="max-w-[48rem] mx-auto drop-cap-article"
            data={post.content}
            enableGutter={false}
          />

          {post.populatedAuthors && post.populatedAuthors.length > 0 && (
            <>
              <hr className="max-w-[48rem] mx-auto my-12 border-gray-200" />
              <AuthorBio authors={post.populatedAuthors} />
            </>
          )}

          {post.relatedPosts && post.relatedPosts.length > 0 && (
            <RelatedPosts
              className="mt-12 max-w-[52rem] lg:grid lg:grid-cols-subgrid col-start-1 col-span-3 grid-rows-[2fr]"
              docs={post.relatedPosts.filter((post) => typeof post === 'object')}
            />
          )}
        </div>
      </div>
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
