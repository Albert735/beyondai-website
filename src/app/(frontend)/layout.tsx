import type { Metadata } from 'next'

import { Geist_Mono } from 'next/font/google'
import localFont from 'next/font/local'
import React, { Suspense } from 'react'

const luxeUno = localFont({
  src: [
    { path: './fonts/LuxeUno-Light.woff2', weight: '300', style: 'normal' },
    { path: './fonts/LuxeUno-Regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/LuxeUno-Italic.woff2', weight: '400', style: 'italic' },
    { path: './fonts/LuxeUno-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: './fonts/LuxeUno-Bold.woff2', weight: '700', style: 'normal' },
    { path: './fonts/LuxeUno-Heavy.woff2', weight: '800', style: 'normal' },
  ],
  variable: '--font-luxe-uno',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
  weight: ['400', '500'],
})

import { AdminBar } from '@/components/AdminBar'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { draftMode } from 'next/headers'

import './globals.css'
import { getServerSideURL } from '@/utilities/getURL'
import { getThemeStyle } from '@/utilities/getThemeStyle'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { SiteSetting } from '@/payload-types'
import Script from 'next/script'
import { GoogleAnalytics } from '@next/third-parties/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { AnalyticsPageView } from '@/components/Analytics/AnalyticsPageView'
import { CookieConsent } from '@/components/CookieConsent'
import { StructuredData, organizationSchema } from '@/components/StructuredData'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()
  const settings = (await getCachedGlobal('site-settings', 1)()) as SiteSetting | null
  const themeCss = getThemeStyle(settings)
  const gaId = process.env.NEXT_PUBLIC_GA_ID

  const favicon =
    settings?.branding?.favicon && typeof settings.branding.favicon !== 'number'
      ? settings.branding.favicon
      : null
  const faviconUrl = favicon?.url

  return (
    <html className={`${luxeUno.variable} ${geistMono.variable}`} lang="en" data-scroll-behavior="smooth">
      <head>
        {themeCss && <style dangerouslySetInnerHTML={{ __html: themeCss }} />}
        {faviconUrl ? (
          <link href={faviconUrl} rel="icon" />
        ) : (
          <>
            <link href="/favicon.ico" rel="icon" sizes="32x32" />
            <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
          </>
        )}
      </head>
      <body>
        <StructuredData data={organizationSchema(settings)} />
        {gaId ? (
          <Script id="ga-consent-default" strategy="beforeInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});`}
          </Script>
        ) : null}
        <AdminBar
          adminBarProps={{
            preview: isEnabled,
          }}
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-primary focus:px-5 focus:py-3 focus:font-semibold focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        {gaId ? <CookieConsent /> : null}
        {gaId ? (
          <>
            <Suspense fallback={null}>
              <AnalyticsPageView />
            </Suspense>
            <GoogleAnalytics gaId={gaId} />
          </>
        ) : null}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  title: {
    default: 'Beyond AI | AI Governance & Digital Transformation in Africa',
    template: 'Beyond AI | %s',
  },
  description:
    'Beyond AI is a civic platform shaping the future of AI governance and digital transformation in Africa.',
  openGraph: mergeOpenGraph(),
  twitter: {
    card: 'summary_large_image',
    creator: '@beyondai_africa',
  },
}
