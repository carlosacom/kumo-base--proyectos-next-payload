import type { GlobalConfig } from 'payload'

import { adminOnly } from '../access'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Configuracion del Sitio',
  admin: {
    group: 'Configuracion',
  },
  access: {
    read: adminOnly,
    update: adminOnly,
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      label: 'Nombre del Sitio',
      required: true,
      defaultValue: 'Mi Sitio Web',
    },
    {
      name: 'siteDescription',
      type: 'textarea',
      label: 'Descripcion del Sitio',
      maxLength: 200,
      admin: {
        description: 'Breve descripcion para SEO y redes sociales',
      },
    },
    {
      name: 'logo',
      type: 'upload',
      label: 'Logo',
      relationTo: 'media',
      admin: {
        description: 'Logo principal del sitio (recomendado: PNG/SVG, fondo transparente)',
      },
    },
    {
      name: 'favicon',
      type: 'upload',
      label: 'Favicon',
      relationTo: 'media',
      admin: {
        description: 'Icono de pestana del navegador (recomendado: 32x32px ICO o PNG)',
      },
    },
  ],
}
