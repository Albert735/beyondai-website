'use client'

import React from 'react'
import { CheckCircle2 } from '@/components/Icon'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  FormError,
  FormSuccess,
  HoneypotField,
  PrivacyNotice,
  RequiredMark,
} from '@/components/FormStatus'
import { trackEvent } from '@/utilities/analytics'
import { useFormSubmit } from '@/utilities/useFormSubmit'

export const NewsletterForm: React.FC<{ className?: string; compact?: boolean }> = ({
  className,
  compact = false,
}) => {
  const uid = React.useId()
  const { status, errorMessage, onSubmit } = useFormSubmit(
    '/api/newsletter',
    (formData) => ({
      email: formData.get('email'),
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      city: formData.get('city'),
      country: formData.get('country'),
      website: formData.get('website'),
    }),
    () => trackEvent('newsletter_subscribe'),
  )

  if (status === 'success') {
    return (
      <FormSuccess className={className}>
        <p className="flex items-center gap-2 font-heading text-title text-foreground">
          <CheckCircle2 className="size-5 text-success" aria-hidden="true" />
          Check your inbox to confirm
        </p>
        <p className="mt-2 text-[0.9375rem] text-muted-foreground">
          We&apos;ve sent you a confirmation link. Click it to finish subscribing to AI Pulse.
        </p>
      </FormSuccess>
    )
  }

  if (compact) {
    return (
      <form onSubmit={onSubmit} className={className} aria-label="Subscribe to AI Pulse">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_auto]">
          <div>
            <Label htmlFor={`${uid}nl-compact-firstName`} className="sr-only">
              First name
            </Label>
            <Input
              id={`${uid}nl-compact-firstName`}
              name="firstName"
              placeholder="First name"
              autoComplete="given-name"
            />
          </div>
          <div>
            <Label htmlFor={`${uid}nl-compact-email`} className="sr-only">
              Email address
            </Label>
            <Input
              id={`${uid}nl-compact-email`}
              name="email"
              type="email"
              placeholder="Email address"
              autoComplete="email"
              required
              aria-describedby={`${uid}nl-compact-privacy`}
            />
          </div>
          <HoneypotField />
          <Button type="submit" disabled={status === 'loading'} aria-busy={status === 'loading'}>
            {status === 'loading' ? 'Subscribing…' : 'Subscribe'}
          </Button>
        </div>
        <PrivacyNotice
          id={`${uid}nl-compact-privacy`}
          className="mt-3"
          purpose="We'll email you AI Pulse and nothing else. Unsubscribe any time."
        />
        {status === 'error' && <FormError className="mt-3" message={errorMessage} />}
      </form>
    )
  }

  const loading = status === 'loading'

  return (
    <form onSubmit={onSubmit} className={className} aria-label="Subscribe to AI Pulse">
      <p className="mb-6 text-sm text-muted-foreground">Fields marked * are required.</p>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor={`${uid}nl-firstName`}>First name</Label>
          <Input
            id={`${uid}nl-firstName`}
            name="firstName"
            placeholder="Ama"
            autoComplete="given-name"
          />
        </div>
        <div>
          <Label htmlFor={`${uid}nl-lastName`}>Last name</Label>
          <Input
            id={`${uid}nl-lastName`}
            name="lastName"
            placeholder="Mensah"
            autoComplete="family-name"
          />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor={`${uid}nl-email`}>
            Email <RequiredMark />
          </Label>
          <Input
            id={`${uid}nl-email`}
            name="email"
            type="email"
            inputMode="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </div>
        <div>
          <Label htmlFor={`${uid}nl-city`}>City</Label>
          <Input id={`${uid}nl-city`} name="city" placeholder="Accra" autoComplete="address-level2" />
        </div>
        <div>
          <Label htmlFor={`${uid}nl-country`}>Country</Label>
          <Input id={`${uid}nl-country`} name="country" placeholder="Ghana" autoComplete="country-name" />
        </div>
      </div>
      <HoneypotField />
      {status === 'error' && <FormError className="mt-6" message={errorMessage} />}
      <Button
        type="submit"
        size="lg"
        className="mt-6 w-full sm:w-auto"
        disabled={loading}
        aria-busy={loading}
      >
        {loading ? 'Subscribing…' : 'Subscribe to AI Pulse'}
      </Button>
      <PrivacyNotice
        className="mt-4"
        purpose="We'll email you AI Pulse and nothing else, and you'll get a confirmation link first. Unsubscribe any time."
      />
    </form>
  )
}
