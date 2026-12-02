'use client'

import React from 'react'

import { ButtonLink } from '@/components/ButtonLink'
import { Button } from '@/components/ui/button'
import { Section } from '@/components/Section'
import { Eyebrow } from '@/components/SectionHeader'

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  React.useEffect(() => {
    console.error('Route error:', error.digest ?? error.message)
  }, [error])

  return (
    <Section>
      <Eyebrow className="mb-6">Error</Eyebrow>
      <h1 className="text-hero max-w-[16ch] text-balance">Something went wrong</h1>
      <p className="mt-6 max-w-[56ch] text-lead text-muted-foreground">
        This page failed to load. It is not something you did, and trying again often works.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Button size="lg" onClick={reset} className="w-full sm:w-auto">
          Try again
        </Button>
        <ButtonLink href="/" variant="outline" size="lg" className="w-full sm:w-auto">
          Back to home
        </ButtonLink>
      </div>
      {error.digest && (
        <p className="dateline mt-10 text-muted-foreground">Reference: {error.digest}</p>
      )}
    </Section>
  )
}
