import type { Field, TextField } from 'payload'

type SlugFieldOptions = {
  fieldToUse?: string
  label?: string
}

export const slugField = ({
  fieldToUse = 'title',
  label = 'Slug',
}: SlugFieldOptions = {}): Field[] => [
  {
    name: 'slug',
    type: 'text',
    label,
    index: true,
    unique: true,
    admin: {
      position: 'sidebar',
    },
    hooks: {
      beforeValidate: [
        async ({ data, value, req }) => {
          if (value && typeof value === 'string' && value.trim()) {
            return value
              .toLowerCase()
              .replace(/[^a-z0-9-\u00f1\u00d1]+/g, '-')
              .replace(/^-+|-+$/g, '')
          }
          if (data?.[fieldToUse]) {
            const raw = String(data[fieldToUse])
            return raw
              .toLowerCase()
              .replace(/[^a-z0-9-\u00f1\u00d1]+/g, '-')
              .replace(/^-+|-+$/g, '')
          }
          return value
        },
      ],
    },
  } as TextField,
]
