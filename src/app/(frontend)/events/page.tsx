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

export default async function EventsPage() {
  const { isEnabled: draft } = await draftMode()

  const page = await queryBySlug('pages', 'events')

  if (!page) {
    return <PayloadRedirects url="/events" />
  }

  const { hero, layout } = page

  return (
    <article>
      <PayloadRedirects disableNotFound url="/events" />
      {draft && <LivePreviewListener />}
      <RenderHero {...hero} />
      <RenderBlocks blocks={layout} />
    </article>
  )
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await queryBySlug('pages', 'events')
  return generateMeta({ doc: page, path: '/events' })
}
