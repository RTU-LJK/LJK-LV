// src/components/ContactForm.tsx
import { useState, useEffect, type FormEvent } from 'react'
import { CONTRAST_THEME } from '../../theme/contrastTheme'

export default function ContactForm() {
  // Track contrast mode
  const [contrast, setContrast] = useState(
    document.documentElement.getAttribute('data-contrast') || 'default'
  )

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setContrast(
        document.documentElement.getAttribute('data-contrast') || 'default'
      )
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-contrast'],
    })
    return () => observer.disconnect()
  }, [])

  // Grab *all* the theme keys
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault()
    // TODO: integrate with backend API
    alert('Thanks! Your message has been sent.')
  }

  return (
    <section
      style={{
        background: styles.bg,
        color: styles.text,
        padding: '4rem 0',
      }}
    >
      <div className="mx-auto px-4 max-w-screen-md md:max-w-screen-lg xl:max-w-screen-xl">
        <div className="flex flex-col md:flex-row justify-between items-start mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">
            Uzdodiet Jautājumu
          </h2>
          <div className="mt-4 md:mt-0 text-right">
            <p className="text-sm">vai Zvaniet mums</p>
            <a
              href="tel:+37163424880"
              className="inline-block mt-1 text-lg font-medium"
              style={{ color: styles.element }}
            >
              +371 634 24880 
            </a>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleContactSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {/* Left column: inputs + disclaimer */}
          <div className="flex flex-col gap-4">
            <input
              type="text"
              required
              placeholder="Jūsu vārds"
              className="px-4 py-2 rounded focus:outline-none"
              style={{
                background: styles.element,
                color: styles.buttonText,
                border: `1px solid ${styles.buttonBorder}`,
              }}
            />
            <input
              type="email"
              required
              placeholder="Jūsu e-pasts"
              className="px-4 py-2 rounded focus:outline-none"
              style={{
                background: styles.element,
                color: styles.buttonText,
                border: `1px solid ${styles.buttonBorder}`,
              }}
            />
            <input
              type="text"
              required
              placeholder="Tēma"
              className="px-4 py-2 rounded focus:outline-none"
              style={{
                background: styles.element,
                color: styles.buttonText,
                border: `1px solid ${styles.buttonBorder}`,
              }}
            />

            <p
              className="text-sm mt-2"
              style={{ color: styles.text + '99' /* semi-transparent */ }}
            >
              Noklikšķinot uz “Nosūtīt Ziņu” pogas, jūs piekrītat izmantot mūsu “Veidlapu”
              noteikumus un piekrītat sīkfailu izmantošanai pārlūkprogrammā.
            </p>
          </div>

          {/* Right column: textarea + button */}
          <div className="flex flex-col justify-between">
            <textarea
              required
              placeholder="Jūsu ziņa"
              className="px-4 py-2 rounded h-48 resize-none focus:outline-none w-full"
              style={{
                background: styles.element,
                color: styles.buttonText,
                border: `1px solid ${styles.buttonBorder}`,
              }}
            />
            <button
              type="submit"
              className="self-end mt-4 px-6 py-3 rounded font-medium transition hover:opacity-90 cursor-pointer hover:scale-105"
              style={{
                background: styles.element,
                color: styles.buttonText,
                border: `1px solid ${styles.buttonBorder}`,
              }}
            >
              Nosūtīt Ziņu
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
