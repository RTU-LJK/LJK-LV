// src/pages/PageContent.tsx
import { useOutletContext } from 'react-router-dom'

type Context = {
  page: { slug: string; title: string; content: string }
  styles: { bg: string; text: string }
}

export default function PageContent() {
  const { page, styles } = useOutletContext<Context>()

  return (
    <section style={{ background: styles.bg, color: styles.text }}>
      <div className="py-8 max-w-[900px] mx-auto">
        <article
          className="prose max-w-none"
          dangerouslySetInnerHTML={{ __html: page.content }}
        />
        {page.slug === "kontakti" && (
          <div className="mt-8">
            <h2 className="text-xl font-bold mb-4">Atrašanās vieta</h2>
            <div className="w-full h-96 rounded overflow-hidden shadow">
              <iframe
                title="Liepājas Jūrniecības koledža Karte"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2617.823528013125!2d20.997844238295723!3d56.51394588388485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46faa614d79ad73f%3A0x1735514f5637cc74!2zTGllcMSBamFzIErFq3JuaWVjxKtiYXMga29sZWTFvmE!5e0!3m2!1slv!2slv!4v1752474466685!5m2!1slv!2slv"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
