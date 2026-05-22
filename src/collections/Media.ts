import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: {
    singular: 'Medio',
    plural: 'Medios',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Texto Alternativo',
      required: true,
      admin: {
        description: 'Texto alternativo para accesibilidad (accesibilidad SEO)',
      },
    },
    {
      name: 'caption',
      type: 'text',
      label: 'Leyenda',
      admin: {
        description: 'Texto que aparece debajo de la imagen (opcional)',
      },
    },
  ],
  upload: true,
}
