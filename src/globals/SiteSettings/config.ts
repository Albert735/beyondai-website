import type { GlobalConfig } from 'payload'

import { revalidateGlobal } from '../../hooks/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      revalidateGlobal({
        paths: [{ path: '/', type: 'layout' }],
        tags: ['global_site-settings'],
      }),
    ],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'General',
          fields: [
            {
              name: 'siteName',
              type: 'text',
              defaultValue: 'Beyond AI',
            },
            {
              name: 'siteDescription',
              type: 'textarea',
              defaultValue:
                'Beyond AI is a civic platform for AI governance and digital transformation in Africa.',
            },
          ],
        },
        {
          label: 'Branding',
          fields: [
            {
              name: 'branding',
              type: 'group',
              label: false,
              fields: [
                {
                  name: 'logo',
                  type: 'upload',
                  relationTo: 'media',
                  admin: {
                    description: 'Used in the header and footer. Uploaded file replaces /logo.png.',
                  },
                },
                {
                  name: 'logoDark',
                  type: 'upload',
                  relationTo: 'media',
                  admin: {
                    description:
                      'Optional. Used on dark sections (e.g. header with bg-dark). Falls back to primary logo if empty.',
                  },
                },
                {
                  name: 'logoHeight',
                  type: 'number',
                  min: 24,
                  max: 96,
                  defaultValue: 56,
                  admin: {
                    description: 'Desktop logo height in pixels (mobile auto-scales to ~70%).',
                  },
                },
                {
                  name: 'favicon',
                  type: 'upload',
                  relationTo: 'media',
                  admin: {
                    description: 'Optional. Replaces the default favicon. Accepts .ico, .svg, or .png.',
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'Theme',
          description: 'Layout tokens. Changes apply site-wide.',
          fields: [
            {
              name: 'theme',
              type: 'group',
              label: false,
              fields: [
                {
                  name: 'layout',
                  type: 'group',
                  label: 'Layout',
                  fields: [
                    {
                      name: 'radius',
                      type: 'number',
                      min: 0,
                      max: 24,
                      defaultValue: 0,
                      admin: { description: 'Border radius in pixels. 0 = sharp corners.' },
                    },
                    {
                      name: 'containerMaxWidth',
                      type: 'number',
                      min: 960,
                      max: 1920,
                      defaultValue: 1376,
                      admin: { description: 'Maximum container width in pixels at lg breakpoint and above.' },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Contact Info',
          fields: [
            {
              name: 'contactEmail',
              type: 'email',
              label: 'Email Address',
            },
            {
              name: 'contactPhone',
              type: 'text',
              label: 'Phone Number',
            },
            {
              name: 'address',
              type: 'textarea',
              label: 'Address',
            },
          ],
        },
        {
          label: 'Social Media',
          fields: [
            {
              name: 'socialLinks',
              type: 'group',
              fields: [
                {
                  name: 'twitter',
                  type: 'text',
                  label: 'Twitter / X URL',
                },
                {
                  name: 'linkedin',
                  type: 'text',
                  label: 'LinkedIn URL',
                },
                {
                  name: 'instagram',
                  type: 'text',
                  label: 'Instagram URL',
                },
                {
                  name: 'youtube',
                  type: 'text',
                  label: 'YouTube URL',
                },
                {
                  name: 'facebook',
                  type: 'text',
                  label: 'Facebook URL',
                },
              ],
            },
          ],
        },
        {
          label: 'Integrations',
          fields: [
            {
              name: 'mailchimpAudienceId',
              type: 'text',
              label: 'Mailchimp Audience ID',
              admin: {
                description:
                  'Can also be set via MAILCHIMP_AUDIENCE_ID environment variable. This field overrides the env var.',
              },
            },
          ],
        },
      ],
    },
  ],
}
