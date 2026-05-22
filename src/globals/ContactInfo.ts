import type { GlobalConfig } from 'payload'

import { adminOnly } from '../access'

const socialPlatforms = [
  { label: 'Facebook', value: 'facebook' },
  { label: 'Instagram', value: 'instagram' },
  { label: 'TikTok', value: 'tiktok' },
  { label: 'X / Twitter', value: 'x-twitter' },
  { label: 'YouTube', value: 'youtube' },
  { label: 'LinkedIn', value: 'linkedin' },
  { label: 'Pinterest', value: 'pinterest' },
  { label: 'WhatsApp', value: 'whatsapp' },
]

export const ContactInfo: GlobalConfig = {
  slug: 'contact-info',
  label: 'Informacion de Contacto',
  admin: {
    group: 'Configuracion',
  },
  access: {
    read: adminOnly,
    update: adminOnly,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contacto',
          fields: [
            {
              name: 'phone',
              type: 'text',
              label: 'Telefono',
              admin: {
                placeholder: 'Ej: +34 123 456 789',
              },
            },
            {
              name: 'whatsapp',
              type: 'text',
              label: 'WhatsApp',
              admin: {
                placeholder: 'Ej: +34 123 456 789',
                description: 'Si se deja vacio, se usara el numero de telefono',
              },
            },
            {
              name: 'email',
              type: 'email',
              label: 'Email',
              admin: {
                placeholder: 'Ej: info@misitio.com',
              },
            },
          ],
        },
        {
          label: 'Redes Sociales',
          fields: [
            {
              name: 'socialLinks',
              type: 'array',
              label: 'Redes Sociales',
              labels: {
                singular: 'Red Social',
                plural: 'Redes Sociales',
              },
              fields: [
                {
                  name: 'platform',
                  type: 'select',
                  label: 'Plataforma',
                  required: true,
                  options: socialPlatforms,
                },
                {
                  name: 'url',
                  type: 'text',
                  label: 'URL',
                  required: true,
                  admin: {
                    placeholder: 'Ej: https://instagram.com/tuusuario',
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
