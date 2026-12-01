import type { ArrayField, Field } from 'payload'

import type { LinkAppearances } from './link'

import { link } from './link'

type LinkGroupType = (options?: {
  appearances?: LinkAppearances[] | false
  overrides?: Partial<ArrayField>
}) => Field

export const linkGroup: LinkGroupType = ({ appearances, overrides = {} } = {}) => {
  return {
    name: 'links',
    type: 'array',
    fields: [
      link({
        appearances,
      }),
    ],
    ...overrides,
    admin: { initCollapsed: true, ...overrides.admin },
  } as Field
}
