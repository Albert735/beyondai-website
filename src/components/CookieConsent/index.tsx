'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const STORAGE_KEY = 'ba-cookie-consent'

const REOPEN_EVENT = 'ba:reopen-cookie-consent'

export function reopenCookieConsent() {
  window.dispatchEvent(new Event(REOPEN_EVENT))
}

type ConsentValue = 'granted' | 'denied'

function updateConsent(value: ConsentValue) {
  window.gtag?.('consent', 'update', {
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
    analytics_storage: value,
  })
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let stored: string | null = null
    try {
      stored = localStorage.getItem(STORAGE_KEY)
    } catch {
      stored = null
    }

    if (stored === 'granted') {
      updateConsent('granted')
    } else if (stored !== 'denied') {
      setVisible(true)
    }
  }, [])

  useEffect(() => {
    const reopen = () => setVisible(true)
    window.addEventListener(REOPEN_EVENT, reopen)
    return () => window.removeEventListener(REOPEN_EVENT, reopen)
  }, [])

  const choose = (value: ConsentValue) => {
    try {
      localStorage.setItem(STORAGE_KEY, value)
    } catch {}
    updateConsent(value)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-body"
      className="tone-default fixed inset-x-0 bottom-0 z-[60] border-t border-border bg-background shadow-[0_-8px_30px_-12px_oklch(20%_0.035_264/0.18)] sm:shadow-[0_12px_40px_-12px_oklch(20%_0.035_264/0.25)] pb-[env(safe-area-inset-bottom)] motion-safe:animate-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-500 sm:inset-x-auto sm:bottom-4 sm:right-4 sm:w-full sm:max-w-md sm:border sm:pb-0"
    >
      <div className="p-5">
        <p id="cookie-consent-title" className="font-heading text-lg font-semibold">
          Cookies on this site
        </p>
        <p id="cookie-consent-body" className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
          We use cookies to understand how the site is used and to improve it. You can accept or
          decline. Read our{' '}
          <Link href="/privacy" className="text-foreground underline underline-offset-4">
            privacy policy
          </Link>
          .
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Button variant="outline" className="min-h-11" onClick={() => choose('denied')}>
            Decline
          </Button>
          <Button variant="outline" className="min-h-11" onClick={() => choose('granted')}>
            Accept
          </Button>
        </div>
      </div>
    </div>
  )
}
