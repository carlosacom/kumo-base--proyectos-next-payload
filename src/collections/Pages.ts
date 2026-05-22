import type { CollectionConfig } from 'payload'

import { adminOrEditor, publicRead } from '../access'
import { Hero } from '../blocks/Hero'
import { CTAWhatsApp } from '../blocks/CTAWhatsApp'
import { TextWithImage } from '../blocks/TextWithImage'
import { Features } from '../blocks/Features'
import { Gallery } from '../blocks/Gallery'
import { FAQ } from '../blocks/FAQ'
import { seoField } from '../fields/seo'
import { slugField } from '../fields/slug'

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: {
    singular: 'Pagina',
    plural: 'Paginas',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'status', 'updatedAt'],
  },
  access: {
    read: publicRead,
    create: adminOrEditor,
    update: adminOrEditor,
    delete: adminOrEditor,
  },
  versions: {
    drafts: true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Titulo',
      required: true,
    },
    ...slugField({ label: 'URL' }),
    {
      name: 'blocks',
      type: 'blocks',
      label: 'Bloques de contenido',
      blocks: [Hero, TextWithImage, CTAWhatsApp, Features, Gallery, FAQ],
    },
    seoField,
    {
      name: 'publishedAt',
      type: 'date',
      label: 'Fecha de publicacion',
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
  ],
}
