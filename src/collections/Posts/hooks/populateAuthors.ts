import type { CollectionAfterReadHook, PayloadRequest } from 'payload'

const DEFAULT_AUTHOR_NAME = 'Beyond AI'

type Author = { id: number | string; name?: string | null }

const AUTHOR_CACHE = Symbol.for('beyond-ai.populateAuthors.cache')

const authorCache = (req: PayloadRequest): Map<string, Author | null> => {
  const context = req.context as Record<symbol, Map<string, Author | null> | undefined>
  return (context[AUTHOR_CACHE] ??= new Map())
}

const lookupAuthors = async (req: PayloadRequest, ids: string[]): Promise<Author[]> => {
  const cache = authorCache(req)
  const missing = ids.filter((id) => !cache.has(id))

  if (missing.length > 0) {
    const { docs } = await req.payload.find({
      collection: 'users',
      depth: 0,
      pagination: false,
      req,
      select: { name: true },
      where: { id: { in: missing } },
    })
    for (const id of missing) cache.set(id, null)
    for (const user of docs) cache.set(String(user.id), { id: user.id, name: user.name })
  }

  return ids.flatMap((id) => cache.get(id) ?? [])
}

export const populateAuthors: CollectionAfterReadHook = async ({ doc, req }) => {
  if (!doc) return doc

  if (doc.authorName) {
    doc.populatedAuthors = [{ id: 'manual', name: doc.authorName }]
    return doc
  }

  const ids: string[] = (Array.isArray(doc.authors) ? doc.authors : [])
    .map((author: unknown) =>
      typeof author === 'object' && author ? (author as { id?: unknown }).id : author,
    )
    .filter((id: unknown) => id !== undefined && id !== null)
    .map(String)

  const authors = ids.length > 0 ? await lookupAuthors(req, ids) : []

  if (authors.length > 0) {
    doc.populatedAuthors = authors.map(({ id, name }) => ({ id, name }))
  } else if (!doc.populatedAuthors?.length) {
    doc.populatedAuthors = [{ id: 'manual', name: DEFAULT_AUTHOR_NAME }]
  }

  return doc
}
