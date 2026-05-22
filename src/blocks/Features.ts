import type { Block } from 'payload'

export const Features: Block = {
  slug: 'features',
  labels: {
    singular: 'Caracteristicas',
    plural: 'Caracteristicas',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Titulo de la seccion',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Descripcion',
    },
    {
      name: 'items',
      type: 'array',
      label: 'Caracteristicas',
      required: true,
      minRows: 1,
      maxRows: 12,
      fields: [
        {
          name: 'icon',
          type: 'select',
          label: 'Icono',
          options: [
            { label: 'Estrella', value: 'star' },
            { label: 'Corazon', value: 'heart' },
            { label: 'Check', value: 'check' },
            { label: 'Rayo', value: 'lightning' },
            { label: 'Escudo', value: 'shield' },
            { label: 'Grafico', value: 'chart' },
            { label: 'Mundo', value: 'globe' },
            { label: 'Persona', value: 'user' },
            { label: 'Personalizado', value: 'custom' },
          ],
        },
        {
          name: 'iconUrl',
          type: 'text',
          label: 'URL del icono (SVG/PNG)',
          admin: {
            condition: (_, siblingData) => siblingData?.icon === 'custom',
          },
        },
        {
          name: 'title',
          type: 'text',
          label: 'Titulo',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Descripcion',
        },
      ],
    },
  ],
}
