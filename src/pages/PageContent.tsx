// src/pages/PageContent.tsx
import { Link, useOutletContext, useLoaderData } from 'react-router-dom'

type Context = {
  page: { slug: string; title: string; content: string }
  styles: {
    bg: string
    text: string
    element: string
    buttonText: string
    buttonBorder: string
    linkColor: string
  }
}

interface ProgramMeta {
  title: string
  description: string
  image: string
  href: string
}

interface Program {
  category_slug: string
  slug: string
}

export default function PageContent() {
  const { page, styles } = useOutletContext<Context>()
  if (!page) {
  return (
    <section style={{ background: styles.bg, color: styles.text }}>
      <div className="-mt-4 max-w-full mx-auto">
      </div>
    </section>
  )
}

  const loaderData = useLoaderData<{
    bannerData?: ProgramMeta
    variants?: Program[]
  }>()
  const bannerData = loaderData?.bannerData
  const variants = loaderData?.variants ?? []

  const isProgramOverview = Boolean(bannerData)
  const bannerImage = bannerData?.image

  const slugToLabel = (level: string) => {
    if (level.includes('pamat')) return 'Pēc pamatskolas'
    if (level.includes('vidusskolas') || level.includes('vidus'))
      return 'Pēc vidusskolas'
    if (level.includes('jurskolas') || level.includes('jūrskolas'))
      return 'Pēc jūrskolas'
    return `Pēc ${level.replace(/-/g, ' ')}`
  }

  return (
    <section style={{ background: styles.bg, color: styles.text }}>
      <div className="-mt-4 max-w-full mx-auto">
        {isProgramOverview && bannerImage && (
          <div
            className="w-full h-72 mb-8 bg-center bg-cover md:mb-18"
            style={{ backgroundImage: `url(${bannerImage})` }}
          />
        )}

        {/* page-content class for scoped styling */}
        <article
          className="mt-7 prose max-w-none page-content"
          style={{ color: styles.text }}
          dangerouslySetInnerHTML={{ __html: page.content }}
        />

        {/* Dynamic link color from theme */}
        <style>{`
          .page-content a {
            color: ${styles.element};
          }
          .page-content a:hover {
            opacity: 0.8;
          }
        `}</style>

        {isProgramOverview && variants.length > 0 && (
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 mt-12 md:mt-20 mb-6">
            {variants.map(v => (
              <Link
                key={v.slug}
                to={`/uznemsana/${v.slug}/${page.slug}`}
                className="w-full md:w-auto max-w-xs text-center px-4 py-2 rounded shadow font-medium text-base hover:opacity-90 transition"
                style={{
                  background: styles.element,
                  color: styles.buttonText,
                  border: `1px solid ${styles.buttonBorder}`,
                }}
              >
                {slugToLabel(v.slug)}
              </Link>
            ))}
          </div>
        )}

        {page.slug === 'kontakti' && (
          <div className="mt-8">
            <h2 className="text-xl font-bold mb-4">Atrašanās vieta</h2>
            <div className="w-full h-96 rounded overflow-hidden shadow">
              <iframe
                title="Liepājas Jūrniecības koledža Karte"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2617.823528013125!2d20.997844238295723!3d56.51394588388485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46faa614d79ad73f%3A0x1735514f5637cc74!2zTGllcMSBamFzIErFq3JuaWVjxKtiYXMga29sZWTFvmE!5e0!3m2!1slv!2slv!4v1752474466685!5m2!1slv!2slv"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
