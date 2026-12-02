import React from 'react'

export const ReadingProgressBar: React.FC = () => (
  <div
    aria-hidden="true"
    className="reading-progress fixed left-0 right-0 top-[var(--header-h)] z-40 h-[3px] origin-left bg-primary"
  />
)
