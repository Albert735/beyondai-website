import type { CollectionConfig } from 'payload'

import { isAdmin } from '../../access/isAdmin'

export const Volunteers: CollectionConfig<'volunteers'> = {
  slug: 'volunteers',
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: isAdmin,
    update: isAdmin,
  },
  admin: {
    defaultColumns: ['name', 'email', 'city', 'country', 'createdAt'],
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      maxLength: 120,
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'phone',
      type: 'text',
      maxLength: 40,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'city',
          type: 'text',
          maxLength: 100,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'country',
          type: 'text',
          maxLength: 100,
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      name: 'areasOfInterest',
      type: 'select',
      hasMany: true,
      label: 'Areas of Interest',
      options: [
        { label: 'Event Support', value: 'event-support' },
        { label: 'Research and Writing', value: 'research-writing' },
        { label: 'Media and Communications', value: 'media-communications' },
        { label: 'Community Outreach', value: 'community-outreach' },
        { label: 'Logistics', value: 'logistics' },
      ],
    },
    {
      name: 'message',
      type: 'textarea',
      maxLength: 5000,
    },
  ],
}
