import type { CollectionConfig } from 'payload'

import { adminOrEditor, publicRead } from '../access'

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: {
    singular: 'Categoria',
    plural: 'Categorias',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug'],
    group: 'Blog',
  },
  access: {
    read: publicRead,
    create: adminOrEditor,
    update: adminOrEditor,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Nombre',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      label: 'Slug',
      index: true,
      unique: true,
      admin: {
        position: 'sidebar',
      },
      hooks: {
        beforeValidate: [
          async ({ data, value }) => {
            if (value && typeof value === 'string' && value.trim()) {
              return value
                .toLowerCase()
                .replace(/[^a-z0-9-\u00f1\u00d1]+/g, '-')
                .replace(/^-+|-+$/g, '')
            }
            if (data?.name) {
              return String(data.name)
                .toLowerCase()
                .replace(/[^a-z0-9-\u00f1\u00d1]+/g, '-')
                .replace(/^-+|-+$/g, '')
            }
            return value
          },
        ],
      },
    },
  ],
}
