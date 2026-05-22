import type { GlobalConfig } from 'payload'

import { adminOnly } from '../access'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Footer / Pie de Pagina',
  admin: {
    group: 'Configuracion',
  },
  access: {
    read: adminOnly,
    update: adminOnly,
  },
  fields: [
    {
      name: 'columns',
      type: 'array',
      label: 'Columnas del footer',
      labels: {
        singular: 'Columna',
        plural: 'Columnas',
      },
      minRows: 1,
      maxRows: 4,
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Titulo de la columna',
          required: true,
        },
        {
          name: 'links',
          type: 'array',
          label: 'Enlaces',
          labels: {
            singular: 'Enlace',
            plural: 'Enlaces',
          },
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
            },
          ],
        },
      ],
      defaultValue: [
        {
          title: 'Navegacion',
          links: [
            { label: 'Inicio', url: '/' },
            { label: 'Servicios', url: '/servicios' },
            { label: 'Contacto', url: '/contacto' },
          ],
        },
        {
          title: 'Redes Sociales',
          links: [],
        },
        {
          title: 'Contacto',
          links: [],
        },
      ],
    },
    {
      name: 'copyright',
      type: 'text',
      label: 'Texto de copyright',
      admin: {
        placeholder: 'Ej: © 2024 Mi Empresa. Todos los derechos reservados.',
      },
    },
    {
      name: 'showSocialLinks',
      type: 'checkbox',
      label: 'Mostrar redes sociales del footer',
      defaultValue: true,
    },
  ],
}
