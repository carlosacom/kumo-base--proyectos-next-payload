import type { Block } from 'payload'

export const Hero: Block = {
  slug: 'hero',
  labels: {
    singular: 'Hero',
    plural: 'Heroes',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Titulo',
      required: true,
    },
    {
      name: 'subtitle',
      type: 'textarea',
      label: 'Subtitulo',
    },
    {
      name: 'backgroundImage',
      type: 'upload',
      label: 'Imagen de Fondo',
      relationTo: 'media',
    },
    {
      name: 'cta',
      type: 'group',
      label: 'Boton CTA',
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Texto del boton',
          defaultValue: 'Contactanos',
        },
        {
          name: 'type',
          type: 'select',
          label: 'Tipo de CTA',
          defaultValue: 'whatsapp',
          options: [
            { label: 'WhatsApp', value: 'whatsapp' },
            { label: 'Telefono', value: 'phone' },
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
