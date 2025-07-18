// src/pages/SpecialtyPage.tsx
import { useEffect, useState } from 'react'
import { useParams }              from 'react-router-dom'
import { CONTRAST_THEME, type ContrastStyles } from '../theme/contrastTheme'
import { getAcademicYear } from '../utils/academicYear';

interface ProgramType {
  duration_of_studies: string;
  order: number;
  credit_points: number;
  fee_per_year: number;
  financing: string;
  budget_places: number;
  study_type: string;
  previous_education_level: string;
  continue_studies: string;
  job_opportunities: string;
  short: string;
}

interface Program {
  id: number
  category_slug: string       // <-- matches the DB slug
  program: string
  qualification: string
  edu_type: string
  acquired_education_level: string
  content: string
  slug:string
  name: string
  types: ProgramType[];
}

export default function SpecialtyPage() {
  const { category, levelSlug } =
    useParams<{ levelSlug: string, category: string; }>()

  const [programs, setPrograms] = useState<Program[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string|null>(null)

  // contrast logic (same as before)…
  const [contrast, setContrast] = useState(
    document.documentElement.getAttribute('data-contrast') || 'default'
  )
  useEffect(() => {
    const obs = new MutationObserver(() =>
      setContrast(
        document.documentElement.getAttribute('data-contrast') || 'default'
      )
    )
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-contrast'],
    })
    return () => obs.disconnect()
  }, [])
  const styles: ContrastStyles =
    CONTRAST_THEME[contrast] || CONTRAST_THEME.default

  useEffect(() => {
    if (!category || !levelSlug) return

    setLoading(true)
    fetch(`${import.meta.env.VITE_API_URL}/programs`)
      .then(res => {
        if (!res.ok) throw new Error(res.statusText)
        return res.json()
      })
      .then(payload => {
        // unwrap the ResourceCollection wrapper:
        const allPrograms: Program[] = payload.data

        // filter by your two‑segment URL:
        const filtered = allPrograms.filter(
          p =>
            p.category_slug === category &&
            p.slug === levelSlug
        )

        setPrograms(filtered)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [category, levelSlug])

  if (loading) return <p style={{ color: styles.text }}></p>
  if (error)   return <p style={{ color: styles.text }}>Kļūda: {error}</p>
  if (programs.length === 0)
    return (
      <p style={{ color: styles.text }}>
        Nekas nav atrasts priekš “{category}/{levelSlug}”.
      </p>
    )

  const p = programs[0]
  const t = p.types[0]

 const TYPE_MAP: Record<string,string> = {
  full: 'pilna_laika',
  part: 'neklatiene',
};

const rawType   = p.types?.[0]?.study_type || p.edu_type;
const studyType = TYPE_MAP[rawType] || 'pilna_laika';  // fallback if needed

const registrationUrl = `https://registracija.ljk.lv/${studyType}/${p.slug}/${p.category_slug}`;

  return (
    
    <section style={{
      background: styles.bg,
      color: styles.text,
      minHeight: '100vh',
    }}>
      <header
        style={{
          position: 'sticky',
          top: '80px',
          zIndex: 10,
          backgroundColor: styles.element ?? ''
        }}
      >
        <div
          className="max-w-[1000px] mx-auto px-4 flex items-center justify-start"
          style={{ height: '2.9rem' }}
        >
          <h1
            className="font-bold text-md uppercase text-left"
            style={{ color: styles.buttonText ?? '' }}
          >
            {p.name || '…'}
          </h1>
        </div>
      </header>
      <div className="mx-auto px-4 max-w-screen-md md:max-w-screen-lg xl:max-w-screen-xl">
         <table className="min-w-full mb-8 border mt-8">
          <tbody>
            
            <tr>
              <th className="border px-4 py-2 text-left">Studiju programma</th>
              <td className="border px-4 py-2 font-bold opacity-80 ">{p.program}</td>
            </tr>
            <tr>
              <th className="border px-4 py-2 text-left">Iegūstamās izglītības līmenis</th>
              <td className="border px-4 py-2">{p.acquired_education_level}</td>
            </tr>
            <tr>
              <th className="border px-4 py-2 text-left">Iegūstamā kvalifikācija</th>
              <td className="border px-4 py-2">{p.qualification}</td>
            </tr>
          </tbody>
        </table>
        <h1 className='font-bold text-center text-lg uppercase'>
            PILNA LAIKA
        </h1>
        <table className="min-w-full mb-8 border mt-4">
          
            <tr>
                <th className="border px-4 py-2 text-left">Studiju ilgums</th>
                <td className="border px-4 py-2">{t.duration_of_studies} gadi</td>
            </tr>
            <tr>
              <th className="border px-4 py-2 text-left">Nepieciešamā iepriekšējā izglītība</th>
              <td className="border px-4 py-2">{t.previous_education_level}</td>
            </tr>
            <tr>
              <th className="border px-4 py-2 text-left">Finansējums</th>
              <td className="border px-4 py-2">{t.financing}</td>
            </tr>
            <tr>
              <th className="border px-4 py-2 text-left">Studiju turpināšanas iespējas</th>
              <td className="border px-4 py-2">{t.continue_studies}</td>
            </tr>
            <tr>
              <th className="border px-4 py-2 text-left">Darba iespējas</th>
              <td className="border px-4 py-2">{t.job_opportunities}</td>
            </tr>
          </table>
         <h1 className='font-bold text-center text-lg uppercase mb-4'>
            Uzņemšana {getAcademicYear()} mācību gads
        </h1>
        <table className="min-w-full mb-8 border mt-4">
          <tr>
              <th className="border px-4 py-2 text-left">Valsts budžeta vietas</th>
              <td className="border px-4 py-2">'nav noradits korekts skaitlis'</td>
            </tr>
            <tr>
              <th className="border px-4 py-2 text-left">Sākums</th>
              <td className="border px-4 py-2">'nav noradits korekts skaitlis'</td>
            </tr>
              <tr>
              <th className="border px-4 py-2 text-left">Beigas</th>
              <td className="border px-4 py-2">'nav noradits korekts skaitlis'</td>
            </tr>
              <tr>
              <th className="border px-4 py-2 text-left">Maksa par reģistrāciju</th>
              <td className="border px-4 py-2">'nav noradits korekts skaitlis' EUR</td>
            </tr>
        </table>
        <a
            href={registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 mb-6 py-2 rounded font-medium transition-colors duration-200 shadow text-center hover:opacity-90 mx-auto"
                style={{
                  background: styles.element,
                  color: styles.buttonText,
                  border: `1px solid ${styles.buttonBorder}`,
                  display: 'block',
                  width: '30%',
                }}
              >
                Pieteikties
              </a>
        <div
          className="prose mb-10"
          style={{ color: styles.text }}
          dangerouslySetInnerHTML={{ __html: p.content }}
        />
      </div>
    </section>
  )
}
