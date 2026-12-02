import React from 'react'
import { Mail, MapPin, Phone } from '@/components/Icon'

import type { ContactInfoBlockType, SiteSetting } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { Section } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { Reveal } from '@/components/Reveal'

type Props = ContactInfoBlockType & { disableInnerContainer?: boolean }

const Row: React.FC<{
  icon: React.ReactNode
  label: string
  children: React.ReactNode
  delay: number
}> = ({ icon, label, children, delay }) => (
  <Reveal delay={delay} className="border-t border-border pt-6">
    <dt className="dateline flex items-center gap-3 text-muted-foreground">
      <span aria-hidden="true" className="text-foreground">
        {icon}
      </span>
      {label}
    </dt>
    <dd className="mt-3 text-lg text-foreground">{children}</dd>
  </Reveal>
)

const linkClass = 'link-underline inline-flex min-h-11 items-center break-all'

export const ContactInfoBlockComponent: React.FC<Props> = async ({
  eyebrow,
  heading,
  subheading,
  showEmail = true,
  showPhone = true,
  showAddress = true,
}) => {
  const settings = (await getCachedGlobal('site-settings', 0)()) as SiteSetting | null

  return (
    <Section>
      <SectionHeader eyebrow={eyebrow} heading={heading} subheading={subheading} />
      <dl className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 md:mt-16 md:grid-cols-3">
        {showEmail && settings?.contactEmail && (
          <Row icon={<Mail className="size-5" />} label="Email" delay={0}>
            <a href={`mailto:${settings.contactEmail}`} className={linkClass}>
              {settings.contactEmail}
            </a>
          </Row>
        )}
        {showPhone && settings?.contactPhone && (
          <Row icon={<Phone className="size-5" />} label="Phone" delay={60}>
            <a href={`tel:${settings.contactPhone}`} className={linkClass}>
              {settings.contactPhone}
            </a>
          </Row>
        )}
        {showAddress && settings?.address && (
          <Row icon={<MapPin className="size-5" />} label="Address" delay={120}>
            <span className="whitespace-pre-line">{settings.address}</span>
          </Row>
        )}
      </dl>
    </Section>
  )
}
