import type React from 'react'
import type { Page, Post } from '@/payload-types'

import { getCachedRedirects } from '@/utilities/getRedirects'
import { normalizeRedirectPath } from '@/utilities/normalizeRedirectPath'
import { notFound, redirect } from 'next/navigation'
import { unstable_cache } from 'next/cache'
import configPromise from '@payload-config'
import { getPayload } from 'payload'

interface Props {
  disableNotFound?: boolean
  url: string
}

export const PayloadRedirects: React.FC<Props> = async ({ disableNotFound, url }) => {
  const redirects = await getCachedRedirects()()

  const requestedPath = normalizeRedirectPath(url)
  const redirectItem = redirects.find(
    (redirect) => normalizeRedirectPath(redirect.from) === requestedPath,
  )

  if (redirectItem) {
    if (redirectItem.to?.url) {
      redirect(redirectItem.to.url)
    }

    let redirectUrl: string

    if (typeof redirectItem.to?.reference?.value === 'string') {
      const collection = redirectItem.to?.reference?.relationTo
      const id = redirectItem.to?.reference?.value

      const document = (await unstable_cache(
        async () => {
          const payload = await getPayload({ config: configPromise })
          const { docs } = await payload.find({
            collection,
            depth: 0,
            where: { slug: { equals: id } },
          })
          return docs[0]
        },
        [collection, id],
        { tags: [`${collection}_${id}`] },
      )()) as Page | Post
      redirectUrl = `${redirectItem.to?.reference?.relationTo !== 'pages' ? `/${redirectItem.to?.reference?.relationTo}` : ''}/${
        document?.slug
      }`
    } else {
      redirectUrl = `${redirectItem.to?.reference?.relationTo !== 'pages' ? `/${redirectItem.to?.reference?.relationTo}` : ''}/${
        typeof redirectItem.to?.reference?.value === 'object'
          ? redirectItem.to?.reference?.value?.slug
          : ''
      }`
    }

    if (redirectUrl) redirect(redirectUrl)
  }

  if (disableNotFound) return null

  notFound()
}
