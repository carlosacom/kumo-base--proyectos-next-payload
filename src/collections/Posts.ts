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

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: {
    singular: 'Post',
    plural: 'Posts',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'author', 'categories', 'status', 'publishedAt'],
    group: 'Blog',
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
      name: 'excerpt',
      type: 'textarea',
      label: 'Extracto',
      admin: {
        description: 'Resumen breve del post que aparece en listados',
      },
    },
    {
      name: 'featuredImage',
      type: 'upload',
      label: 'Imagen destacada',
      relationTo: 'media',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'content',
      type: 'blocks',
      label: 'Contenido',
      blocks: [
        {
          slug: 'rich-text',
          labels: {
            singular: 'Texto enriquecido',
            plural: 'Texto enriquecido',
          },
          fields: [
            {
              name: 'richText',
              type: 'richText',
              label: 'Contenido',
              required: true,
            },
          ],
        },
        Hero,
        TextWithImage,
        CTAWhatsApp,
        Features,
        Gallery,
        FAQ,
      ],
    },
    {
      name: 'categories',
      type: 'relationship',
      label: 'Categorias',
      relationTo: 'categories',
      hasMany: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'author',
      type: 'relationship',
      label: 'Autor',
      relationTo: 'users',
      defaultValue: ({ user }) => user?.id,
      admin: {
        position: 'sidebar',
        readOnly: true,
      },
    },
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
    seoField,
  ],
}
