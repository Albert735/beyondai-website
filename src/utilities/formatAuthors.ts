import type { Post } from '@/payload-types'

const authorList = new Intl.ListFormat('en-GB', { type: 'conjunction' })

export const formatAuthors = (
  authors: NonNullable<NonNullable<Post['populatedAuthors']>[number]>[],
): string => authorList.format(authors.flatMap((author) => (author.name ? [author.name] : [])))
