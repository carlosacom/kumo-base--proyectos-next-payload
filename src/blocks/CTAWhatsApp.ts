import type { Block } from 'payload'

export const CTAWhatsApp: Block = {
  slug: 'cta-whatsapp',
  labels: {
    singular: 'CTA WhatsApp',
    plural: 'CTAs WhatsApp',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Titulo',
      required: true,
      defaultValue: 'Contactanos por WhatsApp',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Descripcion',
      defaultValue:
        'Estamos listos para ayudarte. Escríbenos y te responderemos a la brevedad.',
    },
    {
      name: 'buttonText',
      type: 'text',
      label: 'Texto del boton',
      defaultValue: 'Escribenos ahora',
    },
    {
      name: 'message',
      type: 'text',
      label: 'Mensaje predefinido',
      defaultValue: 'Hola, me gustaria recibir informacion',
      admin: {
        description: 'Mensaje que se envia automaticamente al abrir WhatsApp',
      },
    },
    {
      name: 'style',
      type: 'select',
      label: 'Estilo',
      defaultValue: 'primary',
      options: [
        { label: 'Principal', value: 'primary' },
        { label: 'Outline', value: 'outline' },
        { label: 'Flotante', value: 'floating' },
      ],
    },
  ],
}
