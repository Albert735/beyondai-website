'use client'

import React, { useState } from 'react'
import { CheckCircle2 } from '@/components/Icon'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  FormError,
  FormSuccess,
  HoneypotField,
  PrivacyNotice,
  RequiredMark,
} from '@/components/FormStatus'
import { ButtonLink } from '@/components/ButtonLink'
import { trackEvent } from '@/utilities/analytics'
import { useFormSubmit } from '@/utilities/useFormSubmit'

const AREAS_OF_INTEREST = [
  { label: 'Event support', value: 'event-support' },
  { label: 'Research and writing', value: 'research-writing' },
  { label: 'Media and communications', value: 'media-communications' },
  { label: 'Community outreach', value: 'community-outreach' },
  { label: 'Logistics', value: 'logistics' },
]

export const VolunteerForm: React.FC<{ className?: string }> = ({ className }) => {
  const [selectedAreas, setSelectedAreas] = useState<string[]>([])

  const toggleArea = (value: string) => {
    setSelectedAreas((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    )
  }

  const { status, errorMessage, onSubmit } = useFormSubmit(
    '/api/volunteer',
    (formData) => ({
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      city: formData.get('city'),
      country: formData.get('country'),
      areasOfInterest: selectedAreas,
      message: formData.get('message'),
      website: formData.get('website'),
    }),
    () => trackEvent('volunteer_signup'),
  )

  const loading = status === 'loading'

  if (status === 'success') {
    return (
      <FormSuccess className={className}>
        <p className="flex items-center gap-2 font-heading text-title text-foreground">
          <CheckCircle2 className="size-5 text-success" aria-hidden="true" />
          Thanks for volunteering
        </p>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
          We&apos;ll be in touch by email with opportunities that match your interests. In the
          meantime, see what&apos;s coming up.
        </p>
        <ButtonLink href="/events" variant="outline" arrow className="mt-6">
          Browse events
        </ButtonLink>
      </FormSuccess>
    )
  }

  return (
    <form onSubmit={onSubmit} className={className} aria-label="Volunteer sign-up">
      <p className="mb-6 text-sm text-muted-foreground">Fields marked * are required.</p>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="vol-name">
            Name <RequiredMark />
          </Label>
          <Input
            id="vol-name"
            name="name"
            placeholder="Ama Mensah"
            autoComplete="name"
            required
          />
        </div>
        <div>
          <Label htmlFor="vol-email">
            Email <RequiredMark />
          </Label>
          <Input
            id="vol-email"
            name="email"
            type="email"
            inputMode="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </div>
        <div>
          <Label htmlFor="vol-phone">Phone</Label>
          <Input
            id="vol-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            placeholder="+233 20 000 0000"
            autoComplete="tel"
          />
        </div>
        <div>
          <Label htmlFor="vol-city">City</Label>
          <Input id="vol-city" name="city" placeholder="Accra" autoComplete="address-level2" />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="vol-country">Country</Label>
          <Input
            id="vol-country"
            name="country"
            placeholder="Ghana"
            autoComplete="country-name"
          />
        </div>
        <fieldset className="md:col-span-2">
          <legend className="mb-1 text-sm font-semibold text-foreground">Areas of interest</legend>
          <p className="mb-3 text-sm text-muted-foreground">Choose as many as you like.</p>
          <div className="flex flex-wrap gap-2">
            {AREAS_OF_INTEREST.map((area) => {
              const selected = selectedAreas.includes(area.value)
              return (
                <button
                  key={area.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleArea(area.value)}
                  className={`min-h-11 border px-4 text-sm font-medium transition-colors duration-200 ${
                    selected
                      ? 'border-foreground bg-foreground text-background'
                      : 'border-input bg-card text-foreground hover:border-foreground/60'
                  }`}
                >
                  {area.label}
                </button>
              )
            })}
          </div>
        </fieldset>
        <div className="md:col-span-2">
          <Label htmlFor="vol-message">Short message</Label>
          <Textarea
            id="vol-message"
            name="message"
            placeholder="Tell us a bit about yourself and what you'd like to help with"
            rows={4}
          />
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
        {loading ? 'Sending…' : 'Sign up to volunteer'}
      </Button>
      <PrivacyNotice
        className="mt-4"
        purpose="We'll only use these details to contact you about volunteering."
      />
    </form>
  )
}
