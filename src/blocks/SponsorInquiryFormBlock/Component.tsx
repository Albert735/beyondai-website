import React from 'react'

import type { SponsorInquiryFormBlockType } from '@/payload-types'
import { SponsorInquiryForm } from '@/components/SponsorInquiryForm'
import { Section } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { Reveal } from '@/components/Reveal'

type Props = SponsorInquiryFormBlockType & { disableInnerContainer?: boolean }

const STEPS = [
  {
    title: 'Share your goals',
    body: 'Tell us your objectives and the audience you want to reach.',
  },
  { title: 'We shape a package', body: 'We tailor visibility, speaking, and activation to fit.' },
  { title: 'Partner & activate', body: 'Confirm, and we onboard you ahead of the convening.' },
]

export const SponsorInquiryFormBlockComponent: React.FC<Props> = ({
  eyebrow,
  heading,
  subheading,
  contactEmail,
}) => {
  return (
    <Section tone="muted" id="sponsor-form" className="scroll-mt-24">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionHeader eyebrow={eyebrow} heading={heading} subheading={subheading} />

          <ol className="mt-10 border-t border-border">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-4 border-b border-border py-5">
                <span className="dateline pt-1 tabular-nums">0{i + 1}</span>
                <div>
                  <p className="font-heading text-lg text-foreground">{step.title}</p>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-6 text-[0.9375rem] text-muted-foreground">
            We respond within <span className="font-medium text-foreground">2 business days</span>.
            {contactEmail && (
              <>
                {' '}
                Prefer email?{' '}
                <a
                  href={`mailto:${contactEmail}`}
                  className="link-underline inline-flex min-h-11 items-center font-medium text-foreground"
                >
                  {contactEmail}
                </a>
              </>
            )}
          </p>
        </Reveal>

        <Reveal delay={80} className="lg:col-span-7">
          <SponsorInquiryForm />
        </Reveal>
      </div>
    </Section>
  )
}
