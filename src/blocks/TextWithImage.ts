import type { Block } from 'payload'

export const TextWithImage: Block = {
  slug: 'text-with-image',
  labels: {
    singular: 'Texto + Imagen',
    plural: 'Texto + Imagen',
  },
  fields: [
    {
      name: 'layout',
      type: 'select',
      label: 'Diseno',
      defaultValue: 'text-left',
      options: [
        { label: 'Texto izquierda, Imagen derecha', value: 'text-left' },
        { label: 'Imagen izquierda, Texto derecha', value: 'image-left' },
      ],
    },
    {
      name: 'title',
      type: 'text',
      label: 'Titulo',
      required: true,
    },
    {
      name: 'content',
      type: 'richText',
      label: 'Contenido',
    },
    {
      name: 'image',
      type: 'upload',
      label: 'Imagen',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'cta',
      type: 'group',
      label: 'Boton (opcional)',
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Texto del boton',
        },
        {
          name: 'type',
          type: 'select',
          label: 'Tipo',
          defaultValue: 'whatsapp',
          options: [
            { label: 'WhatsApp', value: 'whatsapp' },
            { label: 'Pagina interna', value: 'internal' },
            { label: 'URL externa', value: 'external' },
          ],
        },
        {
          name: 'link',
          type: 'text',
          label: 'Enlace',
          admin: {
            condition: (_, siblingData) =>
              siblingData?.type === 'internal' || siblingData?.type === 'external',
          },
        },
      ],
    },
  ],
}
