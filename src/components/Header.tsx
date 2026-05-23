import { getPayload } from 'payload'
import config from '@payload-config'

export async function Header() {
  const payload = await getPayload({ config })

  const [header, settings] = await Promise.all([
    payload.findGlobal({ slug: 'header', depth: 0 }),
    payload.findGlobal({ slug: 'site-settings', depth: 1 }),
  ])

  const navLinks = header.navLinks ?? []
  const cta = header.ctaButton
  const logo = settings.logo
  const logoUrl = typeof logo === 'object' && logo?.url ? logo.url : null

  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-[1100px] items-center gap-8 px-6 h-16">
        <a href="/" className="flex items-center font-bold text-lg shrink-0">
          {logoUrl ? (
            <img src={logoUrl} alt={settings.siteName} className="h-9 w-auto" />
          ) : (
            settings.siteName
          )}
        </a>

        <ul className="flex items-center gap-5 ml-auto list-none">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={link.url} className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {cta?.label && cta.type === 'whatsapp' && (
          <a
            href={`https://wa.me/${cta.link || ''}?text=${encodeURIComponent(cta.message || '')}`}
            className="inline-flex items-center rounded-md bg-[#25d366] px-5 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity shrink-0"
            target="_blank"
            rel="noopener noreferrer"
          >
            {cta.label}
          </a>
        )}
      </nav>
    </header>
  )
}
