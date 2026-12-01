import 'server-only'

import configPromise from '@payload-config'
import { draftMode } from 'next/headers'
import { getPayload, type DataFromCollectionSlug } from 'payload'
import { cache } from 'react'

type RoutedCollection = 'pages' | 'posts' | 'events'

export const queryBySlug = cache(
  async <T extends RoutedCollection>(
    collection: T,
    slug: string,
    depth?: number,
  ): Promise<DataFromCollectionSlug<T> | null> => {
    const { isEnabled: draft } = await draftMode()
    const payload = await getPayload({ config: configPromise })

    const { docs } = await payload.find({
      collection,
      depth,
      draft,
      limit: 1,
      overrideAccess: draft,
      pagination: false,
      where: { slug: { equals: slug } },
    })

    return (docs[0] as DataFromCollectionSlug<T> | undefined) ?? null
  },
)

export const decodeSlug = (slug: string): string | null => {
  try {
    return decodeURIComponent(slug)
  } catch {
    return null
  }
}
