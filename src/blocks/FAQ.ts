import type { Block } from 'payload'

export const FAQ: Block = {
  slug: 'faq',
  labels: {
    singular: 'FAQ',
    plural: 'FAQs',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Titulo',
      defaultValue: 'Preguntas Frecuentes',
    },
    {
      name: 'items',
      type: 'array',
      label: 'Preguntas',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'question',
          type: 'text',
          label: 'Pregunta',
          required: true,
        },
        {
          name: 'answer',
          type: 'richText',
          label: 'Respuesta',
          required: true,
        },
      ],
    },
  ],
}
