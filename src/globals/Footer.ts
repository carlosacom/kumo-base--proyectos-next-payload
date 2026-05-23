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
      label: 'Mostrar redes sociales en el footer',
      defaultValue: true,
    },
  ],
}
