import { describe, expect, it } from 'vitest'

import { buildContentSecurityPolicy } from '../../headers'

const directive = (policy: string, name: string) =>
  policy
    .split('; ')
    .find((part) => part.startsWith(`${name} `) || part === name)
    ?.split(' ')
    .slice(1) ?? null

const production = buildContentSecurityPolicy({
  allowEval: false,
  preview: false,
  mediaOrigin: 'https://media.example.net',
  sentryOrigin: 'https://o1.ingest.sentry.io',
})

describe('buildContentSecurityPolicy', () => {
  it('never allows eval in production', () => {
    expect(directive(production, 'script-src')).not.toContain("'unsafe-eval'")
  })

  it('allows every Luma host that event fields accept', () => {
    expect(directive(production, 'frame-src')).toEqual(
      expect.arrayContaining([
        'https://lu.ma',
        'https://www.lu.ma',
        'https://luma.com',
        'https://www.luma.com',
      ]),
    )
  })

  it('lets CMS videos and images load from the media origin', () => {
    expect(directive(production, 'media-src')).toContain('https://media.example.net')
    expect(directive(production, 'img-src')).toContain('https://media.example.net')
  })

  it('lets the browser report to Sentry', () => {
    expect(directive(production, 'connect-src')).toContain('https://o1.ingest.sentry.io')
  })

  it('adds the Vercel toolbar only on preview deployments', () => {
    expect(production).not.toContain('vercel.live')
    expect(buildContentSecurityPolicy({ allowEval: false, preview: true })).toContain(
      'https://vercel.live',
    )
  })

  it('omits unset origins instead of emitting empty sources', () => {
    const bare = buildContentSecurityPolicy({ allowEval: false, preview: false, mediaOrigin: '', sentryOrigin: '' })
    expect(bare).not.toMatch(/ {2}|' ;/)
    expect(directive(bare, 'media-src')).toEqual(["'self'", 'blob:'])
  })
})
