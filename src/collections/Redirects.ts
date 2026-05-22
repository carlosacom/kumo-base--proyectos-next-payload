import type { CollectionConfig } from 'payload'

import { adminOnly } from '../access'

export const Redirects: CollectionConfig = {
  slug: 'redirects',
  labels: {
    singular: 'Redireccion',
    plural: 'Redirecciones',
  },
  admin: {
    useAsTitle: 'from',
    defaultColumns: ['from', 'to', 'type', 'updatedAt'],
    group: 'Configuracion',
  },
  access: {
    read: adminOnly,
    create: adminOnly,
    update: adminOnly,
    delete: adminOnly,
  },
  fields: [
    {
      name: 'from',
      type: 'text',
      label: 'URL origen',
      required: true,
      index: true,
      admin: {
        placeholder: 'Ej: /pagina-antigua, /blog/post-viejo',
        description: 'La URL que quieres redirigir (sin dominio)',
      },
    },
    {
      name: 'to',
      type: 'text',
      label: 'URL destino',
      required: true,
      admin: {
        placeholder: 'Ej: /nueva-pagina, https://otrodominio.com',
        description: 'URL a la que redirigir (relativa o absoluta)',
      },
    },
    {
      name: 'type',
      type: 'select',
      label: 'Tipo de redireccion',
      defaultValue: '301',
      options: [
        { label: '301 - Permanente', value: '301' },
        { label: '302 - Temporal', value: '302' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
  ],
}
