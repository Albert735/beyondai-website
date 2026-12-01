import type { NextConfig } from 'next'

import { LUMA_HOSTNAMES } from './src/utilities/lumaHosts'

const baselineHeaders = [
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains',
  },
  {
    key: 'Reporting-Endpoints',
    value: 'csp-endpoint="/api/csp-report"',
  },
]

const originOf = (value?: string): string => {
  if (!value) return ''
  try {
    return new URL(value).origin
  } catch {
    return ''
  }
}

const GOOGLE_ANALYTICS = [
  'https://*.googletagmanager.com',
  'https://*.google-analytics.com',
  'https://*.analytics.google.com',
]

const VERCEL_TOOLBAR = {
  script: ['https://vercel.live'],
  connect: ['https://vercel.live', 'wss://ws-us3.pusher.com'],
  img: ['https://vercel.live', 'https://vercel.com'],
  frame: ['https://vercel.live'],
  font: ['https://vercel.live', 'https://assets.vercel.com'],
  style: ['https://vercel.live'],
}

type Directives = Record<string, string[]>

const serialize = (directives: Directives): string =>
  Object.entries(directives)
    .map(([name, sources]) => [name, ...new Set(sources.filter(Boolean))].join(' '))
    .join('; ')

export const buildContentSecurityPolicy = ({
  allowEval = process.env.NODE_ENV !== 'production',
  preview = process.env.VERCEL_ENV === 'preview',
  mediaOrigin = originOf(process.env.S3_PUBLIC_URL),
  sentryOrigin = originOf(process.env.NEXT_PUBLIC_SENTRY_DSN),
}: {
  allowEval?: boolean
  preview?: boolean
  mediaOrigin?: string
  sentryOrigin?: string
} = {}): string => {
  const toolbar = (key: keyof typeof VERCEL_TOOLBAR) => (preview ? VERCEL_TOOLBAR[key] : [])

  return serialize({
    'default-src': ["'self'"],
    'script-src': [
      "'self'",
      "'unsafe-inline'",
      allowEval ? "'unsafe-eval'" : '',
      ...GOOGLE_ANALYTICS,
      ...toolbar('script'),
    ],
    'style-src': ["'self'", "'unsafe-inline'", ...toolbar('style')],
    'img-src': ["'self'", 'data:', 'blob:', mediaOrigin, ...GOOGLE_ANALYTICS, ...toolbar('img')],
    'media-src': ["'self'", 'blob:', mediaOrigin],
    'font-src': ["'self'", 'data:', ...toolbar('font')],
    'connect-src': ["'self'", mediaOrigin, sentryOrigin, ...GOOGLE_ANALYTICS, ...toolbar('connect')],
    'frame-src': ["'self'", ...LUMA_HOSTNAMES.map((host) => `https://${host}`), ...toolbar('frame')],
    'worker-src': ["'self'", 'blob:'],
    'object-src': ["'none'"],
    'base-uri': ["'self'"],
    'form-action': ["'self'"],
    'frame-ancestors': ["'self'"],
    'upgrade-insecure-requests': [],
    'report-uri': ['/api/csp-report'],
    'report-to': ['csp-endpoint'],
  })
}

export const headers: NextConfig['headers'] = async () => [
  {
    source: '/:path((?!admin(?:/|$)).*)',
    headers: [
      ...baselineHeaders,
      { key: 'Content-Security-Policy', value: buildContentSecurityPolicy() },
    ],
  },
  {
    source: '/admin/:path*',
    headers: [
      ...baselineHeaders,
      { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
      {
        key: 'Content-Security-Policy-Report-Only',
        value: buildContentSecurityPolicy({ allowEval: true }),
      },
    ],
  },
]
