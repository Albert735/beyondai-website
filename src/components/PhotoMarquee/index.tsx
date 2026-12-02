import React from 'react'

import type { Media as MediaDoc } from '@/payload-types'
import { Media } from '@/components/Media'

export const PhotoMarquee: React.FC<{ photos: MediaDoc[]; label: string }> = ({ photos, label }) =>
  photos.length > 3 ? (
    <section aria-label={label} className="overflow-hidden py-3">
      <div className="marquee flex w-max gap-3">
        {[...photos, ...photos].map((photo, i) => (
          <div
            key={`${photo.id}-${i}`}
            aria-hidden={i >= photos.length ? 'true' : undefined}
            className="media-frame relative h-48 w-72 shrink-0 md:h-64 md:w-96"
          >
            <Media resource={photo} fill imgClassName="object-cover" size="384px" />
          </div>
        ))}
      </div>
    </section>
  ) : null
