import { useRouteError, isRouteErrorResponse, useNavigate } from 'react-router-dom'
import { CONTRAST_THEME } from '../theme/contrastTheme'

import WhiteRing from '../assets/glabsanas-rinkis-white.svg'
import BlackRing from '../assets/glabsanas-rinkis-black.svg'
import YellowRing from '../assets/glabsanas-rinkis-yellow.svg'

export default function ErrorPage() {
  const error = useRouteError()
  const navigate = useNavigate()

  // Determine current contrast key and styles
  const contrastKey = document.documentElement.getAttribute('data-contrast') || 'default'
  const styles = CONTRAST_THEME[contrastKey] || CONTRAST_THEME.default

  // Dynamically pick ring based on contrast position
  const contrastKeys = Object.keys(CONTRAST_THEME)
  const idx = contrastKeys.indexOf(contrastKey)
  // Index mapping: 0 → Black, 1 → Black, 2 → White, 3 → Yellow, 4 → Black
  const ringSrc = idx === 2 ? WhiteRing : idx === 3 ? YellowRing : BlackRing

  // Extract status code & text
  const status = isRouteErrorResponse(error) ? error.status : null
  const statusText = isRouteErrorResponse(error)
    ? error.statusText || 'Nezināms stāvoklis'
    : 'Kļūda'

  // Title based on status
  const title = status === 404 ? '404 Lapa nav atrasta' : 'Pazudām viļņos!'

  return (
    <div
      style={{
        backgroundColor: styles.bg,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Center card */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem',
        }}
      >
        <div
          style={{
            backgroundColor: styles.bg2,
            padding: '2rem',
            borderRadius: '1rem',
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
            maxWidth: '600px',
            width: '100%',
            textAlign: 'center',
            position: 'relative',
          }}
        >
          {/* Centered ring icon */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
            <img
              src={ringSrc}
              alt="Glābšanas riņķis"
              style={{ width: '74px', height: '74px' }}
            />
          </div>

          <h1 style={{ color: styles.text, fontSize: '1.75rem', marginBottom: '0.5rem' }}>
            {title}
          </h1>

          {status && (
            <p style={{ color: styles.text, fontSize: '1.25rem', marginBottom: '1rem' }}>
              {status} {statusText}
            </p>
          )}

          <p style={{ color: styles.text, marginTop: '1.5rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
            Izskatās, ka kompass nedaudz aizrāvies – ceļš atpakaļ atrodas sākumlapā.<br />
            Lūdzu, dodies turp, vai mēģini vēlreiz!
          </p>

          <button
            onClick={() => navigate('/')}
            style={{
              backgroundColor: styles.waveColor,
              color: styles.buttonText,
              padding: '0.75rem 1.5rem',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: 500,
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            Atpakaļ uz sākumlapu
          </button>
        </div>
      </div>

      {/* Wave footer */}
      <div style={{ width: '100%', overflow: 'hidden', lineHeight: 0 }}>
        <svg viewBox="0 0 1200 100" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '100px' }}>
          <path
            d="M0,30 C150,80 350,0 600,30 C850,60 1050,30 1200,50 L1200,100 L0,100 Z"
            fill={styles.buttonBorder}
          />
        </svg>
      </div>
    </div>
  )
}