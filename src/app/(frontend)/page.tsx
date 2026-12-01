import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import { draftMode } from 'next/headers'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RenderHero } from '@/heros/RenderHero'
import { generateMeta } from '@/utilities/generateMeta'
import { queryBySlug } from '@/utilities/queryBySlug'
import { LivePreviewListener } from '@/components/LivePreviewListener'

export const revalidate = 3600

export default async function HomePage() {
  const { isEnabled: draft } = await draftMode()

  const page = await queryBySlug('pages', 'home')

  if (!page) {
    return <PayloadRedirects url="/" />
  }

  const { hero, layout } = page

  return (
    <article>
      <PayloadRedirects disableNotFound url="/" />
      {draft && <LivePreviewListener />}
      <RenderHero {...hero} />
      <RenderBlocks blocks={layout} />
    </article>
  )
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await queryBySlug('pages', 'home')
  return generateMeta({ doc: page, path: '/' })
}
