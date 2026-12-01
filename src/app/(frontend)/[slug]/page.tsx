import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import { draftMode } from 'next/headers'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RenderHero } from '@/heros/RenderHero'
import { generateMeta } from '@/utilities/generateMeta'
import { decodeSlug, queryBySlug } from '@/utilities/queryBySlug'
import { notFound, permanentRedirect } from 'next/navigation'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { collectSlugs } from '@/utilities/staticParams'

export const revalidate = 3600

export async function generateStaticParams() {
  const slugs = await collectSlugs('pages')

  return slugs.filter(({ slug }) => slug !== 'home')
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function Page({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = 'home' } = await paramsPromise
  const decodedSlug = decodeSlug(slug)
  if (!decodedSlug) notFound()
  if (decodedSlug === 'home') permanentRedirect('/')
  const url = '/' + decodedSlug
  const page = await queryBySlug('pages', decodedSlug)

  if (!page) {
    return <PayloadRedirects url={url} />
  }

  const { hero, layout } = page

  return (
    <article className="pb-24">
      {' '}
      <PayloadRedirects disableNotFound url={url} />
      {draft && <LivePreviewListener />}
      <RenderHero {...hero} />
      <RenderBlocks blocks={layout} />
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = 'home' } = await paramsPromise
  const decodedSlug = decodeSlug(slug)
  if (!decodedSlug) return {}
  const page = await queryBySlug('pages', decodedSlug)

  return generateMeta({
    doc: page,
    path: decodedSlug === 'home' ? '/' : `/${decodedSlug}`,
  })
}
