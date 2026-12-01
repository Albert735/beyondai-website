import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, PayloadRequest } from 'payload'

import { revalidate } from '../../../hooks/revalidate'

const revalidateEventsFor = async (req: PayloadRequest, personId?: number) => {
  if (req.context.disableRevalidate) return

  const { docs } = await req.payload.find({
    collection: 'events',
    depth: 0,
    pagination: false,
    req,
    select: { slug: true },
    ...(personId !== undefined && {
      where: {
        or: [{ 'hosts.person': { equals: personId } }, { 'speakers.person': { equals: personId } }],
      },
    }),
  })

  revalidate(req, {
    paths: [...docs.flatMap((event) => (event.slug ? [`/events/${event.slug}`] : [])), '/events', '/'],
    tags: ['events'],
  })
}

export const revalidatePerson: CollectionAfterChangeHook = async ({ doc, req }) => {
  await revalidateEventsFor(req, doc.id)
  return doc
}

export const revalidateDeletePerson: CollectionAfterDeleteHook = async ({ doc, req }) => {
  await revalidateEventsFor(req)
  return doc
}
