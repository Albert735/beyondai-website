import type React from 'react'

import { getCachedRedirects } from '@/utilities/getRedirects'
import { normalizeRedirectPath } from '@/utilities/normalizeRedirectPath'
import { docHref } from '@/utilities/resolveLinkHref'
import { notFound, redirect } from 'next/navigation'

interface Props {
  disableNotFound?: boolean
  url: string
}

export const PayloadRedirects: React.FC<Props> = async ({ disableNotFound, url }) => {
  const redirects = await getCachedRedirects()()

  const requestedPath = normalizeRedirectPath(url)
  const match = redirects.find((item) => normalizeRedirectPath(item.from) === requestedPath)

  if (match?.to?.url) redirect(match.to.url)

  const reference = match?.to?.reference
  const slug = typeof reference?.value === 'object' ? reference.value?.slug : null

  if (reference && slug) redirect(docHref(reference.relationTo, slug))

  if (disableNotFound) return null

  notFound()
}
