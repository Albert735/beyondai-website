import type { CollectionConfig, Field } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { slugField } from 'payload'
import { revalidateRoutedDoc } from '../../hooks/revalidate'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { syncEventStatus } from './hooks/syncEventStatus'

import { LUMA_HOSTNAMES, validateHostedUrlField } from '@/fields/validateUrlField'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

const peopleArray = (name: 'hosts' | 'speakers', label: string): Field => ({
  name,
  type: 'array',
  label,
  admin: {
    initCollapsed: true,
  },
  fields: [
    {
      name: 'person',
      type: 'relationship',
      relationTo: 'people',
    },
    {
      name: 'role',
      type: 'text',
      admin: {
        description: "Optional. Overrides the person's own title for this event only.",
      },
    },
    { name: 'name', type: 'text', admin: { hidden: true } },
    { name: 'title', type: 'text', admin: { hidden: true } },
    { name: 'bio', type: 'textarea', admin: { hidden: true } },
    { name: 'photo', type: 'upload', relationTo: 'media', admin: { hidden: true } },
  ],
})

const eventRevalidation = revalidateRoutedDoc({
  toPath: (slug) => `/events/${slug}`,
  paths: ['/events', '/'],
  tags: ['events', 'events-sitemap'],
})

export const Events: CollectionConfig<'events'> = {
  slug: 'events',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ['title', 'date', 'eventStatus', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) => generatePreviewPath({ slug: data?.slug, collection: 'events', req }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({ slug: data?.slug as string, collection: 'events', req }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Details',
          fields: [
            {
              name: 'eventType',
              type: 'select',
              label: 'Event Type',
              defaultValue: 'ai-watch',
              options: [
                { label: 'AI Watch — Monthly Forum', value: 'ai-watch' },
                { label: 'Nyansa Futures — Conference', value: 'nyansa-futures' },
                { label: 'Beyond the Algorithm — Storytelling', value: 'beyond-the-algorithm' },
                { label: 'Other', value: 'other' },
              ],
              required: true,
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'date',
                  type: 'date',
                  required: true,
                  admin: {
                    date: {
                      pickerAppearance: 'dayAndTime',
                    },
                    width: '50%',
                  },
                },
                {
                  name: 'endDate',
                  type: 'date',
                  admin: {
                    date: {
                      pickerAppearance: 'dayAndTime',
                    },
                    width: '50%',
                  },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'location',
                  type: 'text',
                  admin: {
                    width: '50%',
                  },
                },
                {
                  name: 'isVirtual',
                  type: 'checkbox',
                  label: 'Virtual Event',
                  defaultValue: false,
                  admin: {
                    width: '50%',
                  },
                },
              ],
            },
            {
              name: 'description',
              type: 'richText',
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
                    FixedToolbarFeature(),
                    InlineToolbarFeature(),
                  ]
                },
              }),
              required: true,
            },
            {
              name: 'flyerImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Event Flyer / Image',
              admin: {
                description:
                  'The primary image representing the event (official flyer). Shown as the event card thumbnail and as the poster on the event detail page.',
              },
            },
            {
              name: 'heroImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Hero Image',
              admin: {
                description:
                  "Banner/background image that visually represents the event's theme. Used as the full-bleed background on the event detail and homepage heroes. Does not have to be the flyer.",
              },
            },
          ],
        },
        {
          label: 'Hosts, Speakers & Agenda',
          fields: [
            peopleArray('hosts', 'Hosts'),
            peopleArray('speakers', 'Speakers'),
            {
              name: 'agenda',
              type: 'array',
              label: 'Agenda',
              admin: {
                initCollapsed: true,
              },
              fields: [
                {
                  name: 'time',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'title',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'description',
                  type: 'textarea',
                },
              ],
            },
          ],
        },
        {
          label: 'Registration',
          fields: [
            {
              name: 'lumaEventUrl',
              type: 'text',
              label: 'Luma Event URL',
              validate: validateHostedUrlField(LUMA_HOSTNAMES),
              admin: {
                description: 'Link to the Luma event page for registration',
              },
            },
            {
              name: 'lumaEmbedUrl',
              type: 'text',
              label: 'Luma Embed URL',
              validate: validateHostedUrlField(LUMA_HOSTNAMES),
              admin: {
                description: 'Optional: Luma embed URL for inline registration widget',
              },
            },
            {
              name: 'partnerLogos',
              type: 'relationship',
              label: 'Event Partners',
              relationTo: 'sponsors',
              hasMany: true,
              admin: {
                description: 'Select sponsors/partners associated with this event',
              },
            },
          ],
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),
            MetaDescriptionField({}),
            PreviewField({
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'eventStatus',
      type: 'select',
      label: 'Event Status',
      defaultValue: 'upcoming',
      options: [
        { label: 'Upcoming', value: 'upcoming' },
        { label: 'Past', value: 'past' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
      required: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    slugField(),
  ],
  hooks: {
    beforeChange: [syncEventStatus],
    afterChange: [eventRevalidation.afterChange],
    afterDelete: [eventRevalidation.afterDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 1000,
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
