import { getPayload } from 'payload'
import config from '@payload-config'

export default async function HomePage() {
  const payload = await getPayload({ config })

  const [settings, contactInfo] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings', depth: 0 }),
    payload.findGlobal({ slug: 'contact-info', depth: 0 }),
  ])

  const siteName = settings.siteName
  const phone = contactInfo.phone

  return (
    <div>
      <section className="bg-gray-50 py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Bienvenido a {siteName}
        </h1>
        <p className="text-lg text-gray-500 max-w-lg mx-auto mb-8">
          {settings.siteDescription || 'Soluciones profesionales para tu negocio'}
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          {phone && (
            <a
              href={`https://wa.me/${phone}`}
              className="inline-block rounded-lg bg-[#25d366] px-7 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
              target="_blank"
              rel="noopener noreferrer"
            >
              Contactanos por WhatsApp
            </a>
          )}
          <a
            href="/blog"
            className="inline-block rounded-lg bg-gray-900 px-7 py-3 text-sm font-semibold text-white hover:bg-gray-800 transition-colors"
          >
            Ver Blog
          </a>
        </div>
      </section>

      <section className="py-20 px-6 max-w-[1100px] mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Nuestros Servicios</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="border border-gray-200 rounded-xl p-8">
              <h3 className="font-semibold text-lg mb-3">Servicio {i}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Descripcion del servicio que se ofrece a los clientes.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-900 text-white py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-3">Listo para empezar?</h2>
        <p className="text-gray-400 mb-6">Contactanos y te responderemos a la brevedad.</p>
        {contactInfo.email && (
          <a
            href={`mailto:${contactInfo.email}`}
            className="inline-block rounded-lg bg-[#25d366] px-7 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
          >
            Escribenos por Email
          </a>
        )}
      </section>
    </div>
  )
}
