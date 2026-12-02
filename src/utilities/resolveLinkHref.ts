type LinkLike = {
  type?: 'reference' | 'custom' | null
  url?: string | null
  reference?:
    | {
        relationTo: 'pages' | 'posts' | string
        value:
          | {
              slug?: string | null
            }
          | number
          | string
          | null
      }
    | null
    | undefined
} | null | undefined

export const docHref = (relationTo: string, slug: string): string =>
  relationTo === 'pages' ? (slug === 'home' ? '/' : `/${slug}`) : `/${relationTo}/${slug}`

export function isSafeHref(url: string): boolean {
  const value = url.trim()
  if (!value) return false

  if (/^[/#?]/.test(value)) return true

  return /^(https?:\/\/|mailto:|tel:)/i.test(value)
}

export function resolveLinkHref(link: LinkLike): string {
  if (!link) return '#'

  if (link.type === 'reference' && link.reference && typeof link.reference.value === 'object') {
    const slug = link.reference.value?.slug
    return slug ? docHref(link.reference.relationTo, slug) : '#'
  }

  if (link.url && isSafeHref(link.url)) return link.url

  return '#'
}
