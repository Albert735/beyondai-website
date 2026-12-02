import React from 'react'

import type { VolunteerFormBlockType } from '@/payload-types'
import { VolunteerForm } from '@/components/VolunteerForm'
import { Section } from '@/components/Section'
import { SectionHeader } from '@/components/SectionHeader'
import { Reveal } from '@/components/Reveal'
import { Media } from '@/components/Media'
import { getGalleryPhotos } from '@/blocks/_data/cached-queries'

type Props = VolunteerFormBlockType & { disableInnerContainer?: boolean }

export const VolunteerFormBlockComponent = async ({ eyebrow, heading, subheading }: Props) => {
  const photo = (await getGalleryPhotos(8))[4] ?? null

  return (
    <Section tone="muted" id="volunteer-form" className="scroll-mt-24">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <SectionHeader eyebrow={eyebrow} heading={heading} subheading={subheading} />
            {photo && (
              <div className="media-frame relative mt-10 hidden aspect-[4/5] lg:block">
                <Media resource={photo} fill imgClassName="object-cover" size="40vw" />
              </div>
            )}
          </div>
        </Reveal>
        <Reveal delay={80} className="lg:col-span-7">
          <VolunteerForm />
        </Reveal>
      </div>
    </Section>
  )
}
