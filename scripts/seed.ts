import { getPayload } from 'payload'
import config from '@payload-config'

import type { SanitizedConfig } from 'payload'

export const script = async (config: SanitizedConfig) => {
  const payload = await getPayload({ config })

  const { totalDocs } = await payload.count({ collection: 'users' })

  if (totalDocs === 0) {
    await payload.create({
      collection: 'users',
      data: {
        email: 'admin@admin.com',
        password: 'admin123',
        role: 'admin',
      },
    })
    payload.logger.info('Admin user created: admin@admin.com / admin123')
  }

  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteName: 'Mi Sitio Web',
      siteDescription: 'Soluciones profesionales para tu negocio',
    },
  })

  await payload.updateGlobal({
    slug: 'header',
    data: {
      navLinks: [
        { label: 'Inicio', url: '/' },
        { label: 'Blog', url: '/blog' },
      ],
    },
  })

  await payload.updateGlobal({
    slug: 'footer',
    data: {
      copyright: `© ${new Date().getFullYear()} Mi Empresa. Todos los derechos reservados.`,
      showSocialLinks: true,
    },
  })

  await payload.updateGlobal({
    slug: 'contact-info',
    data: {},
  })

  payload.logger.info('Globals seeded successfully')
}
