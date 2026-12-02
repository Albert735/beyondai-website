'use client'

import React from 'react'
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
import { trackEvent } from '@/utilities/analytics'
import { useFormSubmit } from '@/utilities/useFormSubmit'

export const ContactForm: React.FC<{ className?: string }> = ({ className }) => {
  const { status, errorMessage, onSubmit, reset } = useFormSubmit(
    '/api/contact',
    (formData) => ({
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
      source: 'contact-form',
      website: formData.get('website'),
    }),
    () => trackEvent('contact_submit', { source: 'contact-form' }),
  )

  const loading = status === 'loading'

  if (status === 'success') {
    return (
      <FormSuccess className={className}>
        <p className="flex items-center gap-2 font-heading text-title text-foreground">
          <CheckCircle2 className="size-5 text-success" aria-hidden="true" />
          Message sent
        </p>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
          Thank you for reaching out. A member of the team will reply by email, usually within 48
          hours.
        </p>
        <Button type="button" variant="outline" className="mt-6" onClick={reset}>
          Send another message
        </Button>
      </FormSuccess>
    )
  }

  return (
    <form onSubmit={onSubmit} className={className} aria-label="Contact us">
      <p className="mb-6 text-sm text-muted-foreground">Fields marked * are required.</p>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="contact-name">
            Name <RequiredMark />
          </Label>
          <Input
            id="contact-name"
            name="name"
            placeholder="Ama Mensah"
            autoComplete="name"
            required
          />
        </div>
        <div>
          <Label htmlFor="contact-email">
            Email <RequiredMark />
          </Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="contact-subject">Subject</Label>
          <Input id="contact-subject" name="subject" placeholder="What is this about?" />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="contact-message">
            Message <RequiredMark />
          </Label>
          <Textarea
            id="contact-message"
            name="message"
            placeholder="How can we help?"
            rows={6}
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
        {loading ? 'Sending…' : 'Send message'}
      </Button>
      <PrivacyNotice className="mt-4" purpose="We'll only use these details to reply to you." />
    </form>
  )
}
