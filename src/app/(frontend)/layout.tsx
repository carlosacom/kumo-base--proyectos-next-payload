import React from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import './styles.css'

export async function generateMetadata() {
  const payload = await getPayload({ config })
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })

  return {
    title: settings.siteName || 'Mi Sitio Web',
    description: settings.siteDescription || '',
  }
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="es">
      <body>
        <Header />
        <main className="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
