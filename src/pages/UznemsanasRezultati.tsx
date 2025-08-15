import React, { useState } from 'react'
import { Info } from 'lucide-react'
import StickyHeader from '../components/elements/StickyHeader'
import { useApi } from '../hooks/useApi' 
import { useContrast } from '../hooks/useContrast'

interface RegistrationInfo {
  name: string
  status: string
  submittedAt: string
  programName: string
  programDescription: string
  statusDescription: string
}

export default function UznemsanasRezultati() {
  const { styles, contrast } = useContrast();

  const [code, setCode] = useState('')
  const [submittedCode, setSubmittedCode] = useState<string | null>(null)

  const {
    data: info,
    error,
    isFetching,
    refetch,
  } = useApi<{ data: RegistrationInfo }, RegistrationInfo>(
    ['registration-info', submittedCode],
    submittedCode ? `/registration-codes/${encodeURIComponent(submittedCode)}` : '',
    {
      enabled: !!submittedCode,            
      retry: 1,
      staleTime: 5 * 60 * 1000,            
      gcTime: 30 * 60 * 1000,              
      select: (raw) => (raw as any).data ?? (raw as any), 
    }
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = code.trim()
    if (!trimmed) return
    if (trimmed === submittedCode) {
      // same code, revalidate now
      refetch()
    } else {
      setSubmittedCode(trimmed)
    }
  }

  return (
    <div style={{ backgroundColor: styles.bg, color: styles.text, minHeight: '40vh' }}>
      <StickyHeader>Uzņemšanas rezultāti</StickyHeader>

      <main style={{ color: styles.text, backgroundColor: styles.bg, padding: '1rem', paddingTop: '4rem' }}>
        <div style={{ maxWidth: 650, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Info block stays the same */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
            <Info size={20} strokeWidth={1.5} color={styles.text} style={{ flexShrink: 0, marginTop: 2 }} />
            <p style={{ fontSize: '1rem', lineHeight: 1.5, margin: 0, overflowWrap: 'break-word' }}>
              Lai pilnībā sekotu līdzi pieteikuma gaitai, lūdzu, ievadiet savu unikālo reģistrācijas kodu.<br />
              Šo kodu atradīsiet apstiprinājuma e-pastā ar tematu ‘Pieteikuma apstiprinājums’.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Ievadiet kodu"
              className="font-bold placeholder:font-normal"
              style={{
                flex: 1, minWidth: 0, padding: '0.8rem 1rem',
                border: `2px solid ${styles.buttonBorder}`, borderRadius: '0.25rem',
                fontSize: '1.3rem', background: styles.element, color: styles.buttonText,
              }}
            />
            <button
              type="submit"
              disabled={isFetching || !code.trim()}
              style={{
                flexShrink: 0, backgroundColor: styles.element, color: styles.buttonText,
                fontWeight: 'bold', padding: '1.06rem 1.5rem',
                border: `2px solid ${styles.buttonBorder}`, borderRadius: '0.25rem',
                fontSize: '1rem', cursor: isFetching || !code.trim() ? 'not-allowed' : 'pointer',
                opacity: isFetching || !code.trim() ? 0.6 : 1, transition: 'opacity 0.2s ease',
              }}
            >
              {isFetching ? 'Ielādē...' : 'SKATĪT'}
            </button>
          </form>

          {/* Error */}
          {error && (
            <div
              style={{
                padding: '1rem',
                backgroundColor: styles.bg,
                border: `1px solid ${contrast === 'default' ? 'crimson' : styles.text}`,
                borderRadius: '0.5rem',
              }}
            >
              <p style={{ margin: 0, color: contrast === 'default' ? 'crimson' : styles.text }}>
                {error.message}
              </p>
            </div>
          )}

          {/* Result */}
          {info && (
            <article
              style={{
                display: 'flex', flexDirection: 'column', gap: '1rem',
                padding: '1rem', backgroundColor: styles.bg2, borderRadius: '0.5rem',
                boxShadow: '0 1px 4px rgba(0,0,0,0.1)', marginBottom: '2rem',
              }}
            >
              <p style={{ margin: '0.5rem 0' }}><strong>Programma:</strong> {info.programName}</p>
              <p style={{ margin: '0.5rem 0' }}><strong>Kvalifikācija:</strong> {info.programDescription}</p>
              <p style={{ margin: '0.5rem 0' }}><strong>{info.statusDescription}</strong></p>
            </article>
          )}
        </div>
      </main>
    </div>
  )
}
