import type { Block } from 'payload'

export const Gallery: Block = {
  slug: 'gallery',
  labels: {
    singular: 'Galeria',
    plural: 'Galerias',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Titulo',
    },
    {
      name: 'images',
      type: 'array',
      label: 'Imagenes',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'image',
          type: 'upload',
          label: 'Imagen',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'caption',
          type: 'text',
          label: 'Leyenda',
        },
      ],
    },
    {
      name: 'columns',
      type: 'select',
      label: 'Columnas',
      defaultValue: '3',
      options: [
        { label: '2 columnas', value: '2' },
        { label: '3 columnas', value: '3' },
        { label: '4 columnas', value: '4' },
      ],
    },
  ],
}
