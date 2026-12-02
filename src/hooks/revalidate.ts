import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  PayloadRequest,
} from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

type PathTarget = string | { path: string; type: 'layout' | 'page' }

type Targets = { paths?: PathTarget[]; tags?: string[] }

export function revalidate(req: PayloadRequest, { paths = [], tags = [] }: Targets): void {
  if (req.context.disableRevalidate) return

  try {
    for (const target of paths) {
      if (typeof target === 'string') revalidatePath(target)
      else revalidatePath(target.path, target.type)
    }
    for (const tag of tags) revalidateTag(tag, 'max')
  } catch (error) {
    req.payload.logger.warn({ err: error, paths, tags }, 'Revalidation skipped outside a Next request')
  }
}

export function revalidateOnChange(targets: Targets): {
  afterChange: CollectionAfterChangeHook
  afterDelete: CollectionAfterDeleteHook
} {
  return {
    afterChange: ({ doc, req }) => {
      revalidate(req, targets)
      return doc
    },
    afterDelete: ({ doc, req }) => {
      revalidate(req, targets)
      return doc
    },
  }
}

type RoutedDoc = { slug?: string | null; _status?: 'draft' | 'published' | null }

export function revalidateRoutedDoc({
  toPath,
  paths = [],
  tags = [],
}: Targets & { toPath: (slug: string) => string }): {
  afterChange: CollectionAfterChangeHook
  afterDelete: CollectionAfterDeleteHook
} {
  return {
    afterChange: ({ doc, previousDoc, req }) => {
      const current = doc as RoutedDoc
      const previous = previousDoc as RoutedDoc | undefined
      const changed = new Set<string>()

      if (current._status === 'published' && current.slug) changed.add(toPath(current.slug))

      if (
        previous?._status === 'published' &&
        previous.slug &&
        (previous.slug !== current.slug || current._status !== 'published')
      ) {
        changed.add(toPath(previous.slug))
      }

      if (changed.size > 0) revalidate(req, { paths: [...changed, ...paths], tags })
      return doc
    },
    afterDelete: ({ doc, req }) => {
      const slug = (doc as RoutedDoc | undefined)?.slug
      revalidate(req, { paths: [...(slug ? [toPath(slug)] : []), ...paths], tags })
      return doc
    },
  }
}

export const revalidateGlobal =
  (targets: Targets): GlobalAfterChangeHook =>
  ({ doc, req }) => {
    revalidate(req, targets)
    return doc
  }
