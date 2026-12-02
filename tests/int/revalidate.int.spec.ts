import { beforeEach, describe, expect, it, vi } from 'vitest'

const { revalidatePath, revalidateTag } = vi.hoisted(() => ({
  revalidatePath: vi.fn(),
  revalidateTag: vi.fn(),
}))
vi.mock('next/cache', () => ({ revalidatePath, revalidateTag }))

import { revalidate, revalidateRoutedDoc } from '@/hooks/revalidate'

const req = (context: Record<string, unknown> = {}) =>
  ({ context, payload: { logger: { warn: vi.fn() } } }) as never

const hooks = revalidateRoutedDoc({
  toPath: (slug) => `/events/${slug}`,
  paths: ['/events'],
  tags: ['events'],
})

const change = (doc: object, previousDoc: object, context = {}) =>
  hooks.afterChange({ doc, previousDoc, req: req(context) } as never)

const paths = () => revalidatePath.mock.calls.map(([path]) => path)

describe('revalidateRoutedDoc', () => {
  beforeEach(() => {
    revalidatePath.mockClear()
    revalidateTag.mockClear()
  })

  it('revalidates the page, listings and tags on publish', () => {
    change({ slug: 'a', _status: 'published' }, {})

    expect(paths()).toEqual(['/events/a', '/events'])
    expect(revalidateTag).toHaveBeenCalledWith('events', 'max')
  })

  it('revalidates the old path when a published doc is unpublished', () => {
    change({ slug: 'a', _status: 'draft' }, { slug: 'a', _status: 'published' })

    expect(paths()).toEqual(['/events/a', '/events'])
  })

  it('revalidates both paths when a published slug changes', () => {
    change({ slug: 'b', _status: 'published' }, { slug: 'a', _status: 'published' })

    expect(paths()).toEqual(['/events/b', '/events/a', '/events'])
  })

  it('does nothing for draft autosaves of an unpublished doc', () => {
    change({ slug: 'a', _status: 'draft' }, { slug: 'a', _status: 'draft' })

    expect(revalidatePath).not.toHaveBeenCalled()
    expect(revalidateTag).not.toHaveBeenCalled()
  })

  it('honours context.disableRevalidate', () => {
    change({ slug: 'a', _status: 'published' }, {}, { disableRevalidate: true })

    expect(revalidatePath).not.toHaveBeenCalled()
  })

  it('revalidates the deleted doc path', () => {
    hooks.afterDelete({ doc: { slug: 'a' }, req: req() } as never)

    expect(paths()).toEqual(['/events/a', '/events'])
  })
})

describe('revalidate', () => {
  it('logs instead of throwing when called outside a Next request', () => {
    revalidatePath.mockImplementationOnce(() => {
      throw new Error('static generation store missing')
    })
    const request = req()

    expect(() => revalidate(request, { paths: ['/'] })).not.toThrow()
    expect((request as { payload: { logger: { warn: unknown } } }).payload.logger.warn).toHaveBeenCalled()
  })
})
