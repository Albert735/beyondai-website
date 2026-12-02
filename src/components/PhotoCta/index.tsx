import React from 'react'

import type { Media as MediaDoc } from '@/payload-types'
import { Media } from '@/components/Media'
import { Reveal } from '@/components/Reveal'
import { SectionHeader } from '@/components/SectionHeader'

export const PhotoCta: React.FC<{
  photo?: MediaDoc | null
  heading: string
  subheading?: string
  children: React.ReactNode
}> = ({ photo, heading, subheading, children }) => (
  <section className="tone-ink relative isolate overflow-hidden">
    {photo && (
      <>
        <Media
          resource={photo}
          fill
          imgClassName="object-cover"
          pictureClassName="absolute inset-0 -z-20"
          size="100vw"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/85 to-background/40"
        />
      </>
    )}
    <div className="container section-y">
      <Reveal>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader heading={heading} subheading={subheading} />
          <div className="shrink-0">{children}</div>
        </div>
      </Reveal>
    </div>
  </section>
)
