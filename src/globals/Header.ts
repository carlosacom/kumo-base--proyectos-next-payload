import type { GlobalConfig } from 'payload'

import { adminOnly } from '../access'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Header / Menu Superior',
  admin: {
    group: 'Configuracion',
  },
  access: {
    read: adminOnly,
    update: adminOnly,
  },
  fields: [
    {
      name: 'navLinks',
      type: 'array',
      label: 'Enlaces de navegacion',
      labels: {
        singular: 'Enlace',
        plural: 'Enlaces',
      },
      minRows: 1,
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Texto',
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          label: 'URL',
          required: true,
          admin: {
            placeholder: 'Ej: /servicios, /contacto, https://...',
          },
        },
      ],
      defaultValue: [
        { label: 'Inicio', url: '/' },
        { label: 'Servicios', url: '/servicios' },
        { label: 'Contacto', url: '/contacto' },
      ],
    },
    {
      name: 'ctaButton',
      type: 'group',
      label: 'Boton CTA del menu',
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Texto del boton',
          defaultValue: 'Escribenos',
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
        {
          name: 'message',
          type: 'text',
          label: 'Mensaje WhatsApp',
          defaultValue: 'Hola, me gustaria recibir informacion',
          admin: {
            condition: (_, siblingData) => siblingData?.type === 'whatsapp',
          },
        },
      ],
    },
  ],
}
