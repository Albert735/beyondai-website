'use client'

import React, { useState } from 'react'
import { CheckCircle2, ChevronDown } from '@/components/Icon'
import { cn } from '@/utilities/ui'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useFormSubmit } from '@/utilities/useFormSubmit'
import {
  FormError,
  FormSuccess,
  HoneypotField,
  PrivacyNotice,
  RequiredMark,
} from '@/components/FormStatus'

const PARTNERSHIP_OPTIONS = [
  { label: 'Sponsorship', value: 'sponsorship' },
  { label: 'Collaboration', value: 'collaboration' },
  { label: 'Media Partnership', value: 'media-partnership' },
  { label: 'In-Kind Support', value: 'in-kind-support' },
  { label: 'Other', value: 'other' },
]

export const SponsorInquiryForm: React.FC<{ className?: string }> = ({ className }) => {
  const [partnershipInterest, setPartnershipInterest] = useState('')

  const { status, errorMessage, onSubmit, reset } = useFormSubmit(
    '/api/contact',
    (formData) => ({
      name: formData.get('name'),
      email: formData.get('email'),
      subject: `Sponsor Inquiry – ${PARTNERSHIP_OPTIONS.find((o) => o.value === partnershipInterest)?.label || 'General'}`,
      message: formData.get('message'),
      source: 'sponsor-inquiry',
      organization: formData.get('organization'),
      jobTitle: formData.get('jobTitle'),
      website: formData.get('website'),
      partnershipInterest: partnershipInterest || undefined,
    }),
  )

  const loading = status === 'loading'

  if (status === 'success') {
    return (
      <FormSuccess className={className}>
        <p className="flex items-center gap-2 font-heading text-title text-foreground">
          <CheckCircle2 className="size-5 text-success" aria-hidden="true" />
          Inquiry received
        </p>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
          Thank you for your interest in partnering with Beyond AI. Our team will respond within 2
          business days.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6"
          onClick={() => {
            setPartnershipInterest('')
            reset()
          }}
        >
          Send another inquiry
        </Button>
      </FormSuccess>
    )
  }

  return (
    <form onSubmit={onSubmit} className={className} aria-label="Partnership inquiry">
      <p className="mb-6 text-sm text-muted-foreground">Fields marked * are required.</p>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="sponsor-name">
            Name <RequiredMark />
          </Label>
          <Input
            id="sponsor-name"
            name="name"
            placeholder="Ama Mensah"
            autoComplete="name"
            required
          />
        </div>
        <div>
          <Label htmlFor="sponsor-email">
            Work email <RequiredMark />
          </Label>
          <Input
            id="sponsor-email"
            name="email"
            type="email"
            inputMode="email"
            placeholder="you@organisation.org"
            autoComplete="email"
            required
          />
        </div>
        <div>
          <Label htmlFor="sponsor-org">
            Organization <RequiredMark />
          </Label>
          <Input
            id="sponsor-org"
            name="organization"
            placeholder="Organization name"
            autoComplete="organization"
            required
          />
        </div>
        <div>
          <Label htmlFor="sponsor-title">Job title</Label>
          <Input
            id="sponsor-title"
            name="jobTitle"
            placeholder="Head of Partnerships"
            autoComplete="organization-title"
          />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="sponsor-interest">Partnership interest</Label>
          <div className="relative">
            <select
              id="sponsor-interest"
              value={partnershipInterest}
              onChange={(event) => setPartnershipInterest(event.target.value)}
              className={cn(
                'flex h-12 w-full appearance-none rounded-none border border-input bg-card py-2 pr-11 pl-4 text-base transition-[border-color,box-shadow] duration-200 hover:border-foreground/60 focus-visible:border-foreground focus-visible:shadow-[0_0_0_1px_var(--ring)] focus-visible:outline-none',
                partnershipInterest ? 'text-foreground' : 'text-muted-foreground',
              )}
            >
              <option value="">Select partnership type</option>
              {PARTNERSHIP_OPTIONS.map((option) => (
                <option key={option.value} value={option.value} className="text-foreground">
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="sponsor-message">
            Message <RequiredMark />
          </Label>
          <Textarea
            id="sponsor-message"
            name="message"
            placeholder="Tell us about your organization and how you'd like to partner"
            rows={5}
            required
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
        {loading ? 'Sending…' : 'Submit inquiry'}
      </Button>
      <PrivacyNotice
        className="mt-4"
        purpose="We'll only use these details to respond to your enquiry."
      />
    </form>
  )
}
