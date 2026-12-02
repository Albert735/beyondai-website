import React from 'react'
import { Clock, Mail, MapPin, Phone } from '@/components/Icon'

import type { ContactFormBlockType, SiteSetting } from '@/payload-types'
import { ContactForm } from '@/components/ContactForm'
import { SocialLinks } from '@/components/SocialLinks'
import { Section } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { Reveal } from '@/components/Reveal'
import { getCachedGlobal } from '@/utilities/getGlobals'

type Props = ContactFormBlockType & { disableInnerContainer?: boolean }

const linkClass =
  'inline-flex min-h-11 items-center text-[0.9375rem] text-foreground link-underline'

export const ContactFormBlockComponent: React.FC<Props> = async ({
  eyebrow,
  heading,
  subheading,
}) => {
  const settings = (await getCachedGlobal('site-settings', 1)()) as SiteSetting | null
  const social = settings?.socialLinks
  const hasSocial = Boolean(
    social?.twitter || social?.linkedin || social?.instagram || social?.youtube || social?.facebook,
  )

  return (
    <Section id="contact-form" className="scroll-mt-24">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionHeader eyebrow={eyebrow} heading={heading} subheading={subheading} />

          <ul className="mt-10 space-y-1 border-t border-border pt-6">
            <li className="flex items-center gap-3 text-[0.9375rem] text-muted-foreground">
              <Clock className="size-4 shrink-0" aria-hidden="true" />
              <span>We typically respond within 48 hours.</span>
            </li>
            {settings?.contactEmail && (
              <li className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <a href={`mailto:${settings.contactEmail}`} className={linkClass}>
                  {settings.contactEmail}
                </a>
              </li>
            )}
            {settings?.contactPhone && (
              <li className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <a href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`} className={linkClass}>
                  {settings.contactPhone}
                </a>
              </li>
            )}
            {settings?.address && (
              <li className="flex items-start gap-3 py-2 text-[0.9375rem] text-foreground">
                <MapPin className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="whitespace-pre-line">{settings.address}</span>
              </li>
            )}
          </ul>

          {hasSocial && (
            <div className="mt-6">
              <p className="eyebrow mb-3">Follow us</p>
              <SocialLinks
                twitter={social?.twitter}
                linkedin={social?.linkedin}
                instagram={social?.instagram}
                youtube={social?.youtube}
                facebook={social?.facebook}
              />
            </div>
          )}
        </Reveal>

        <Reveal delay={80} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  )
}
