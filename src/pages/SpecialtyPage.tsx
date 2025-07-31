import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { CONTRAST_THEME, type ContrastStyles } from '../theme/contrastTheme'
import { getAcademicYear } from '../utils/academicYear'

interface ProgramType {
  duration_of_studies: string
  order: number
  credit_points: number
  fee_per_year: number
  financing: string
  budget_places: number
  study_type: string
  previous_education_level: string
  continue_studies: string
  job_opportunities: string
  short: string
}

interface Program {
  id: number
  category_slug: string
  program: string
  qualification: string
  edu_type: string
  acquired_education_level: string
  content: string
  slug: string
  name: string
  types: ProgramType[]
}

export default function SpecialtyPage() {
  const { slug: educationLevel, category: programSlug } = useParams<{
    slug: string
    category: string
  }>()

  const [programCache, setProgramCache] = useState<Record<string, Program[]>>({})
  const [currentKey, setCurrentKey] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hydrated, setHydrated] = useState(false)

  const [contrast, setContrast] = useState(
    document.documentElement.getAttribute('data-contrast') || 'default'
  )

  useEffect(() => {
    const obs = new MutationObserver(() =>
      setContrast(document.documentElement.getAttribute('data-contrast') || 'default')
    )
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-contrast'],
    })
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    setHydrated(true)
  }, [])

  const styles: ContrastStyles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default
  const key = `${educationLevel}/${programSlug}`

  useEffect(() => {
    if (!educationLevel || !programSlug) return

    const cached = sessionStorage.getItem(`program-${key}`)
    if (cached) {
      const parsed = JSON.parse(cached)
      setProgramCache(prev => ({ ...prev, [key]: parsed }))
      setCurrentKey(key)
      return
    }

    setLoading(true)
    fetch(`${import.meta.env.VITE_API_URL}/programs`)
      .then(res => res.json())
      .then(payload => {
        const all: Program[] = payload.data
        const filtered = all.filter(
          p => p.slug === educationLevel && p.category_slug === programSlug
        )

        sessionStorage.setItem(`program-${key}`, JSON.stringify(filtered))
        setProgramCache(prev => ({ ...prev, [key]: filtered }))
        setCurrentKey(key)
        setError(null)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [key])

  const renderTypeBlock = (type: ProgramType, typeLabel: string, studyTypeSlug: string) => (
    <>
      <h1 className="font-bold text-center text-lg uppercase mt-8">{typeLabel}</h1>
      <table className="min-w-full mb-8 border mt-4">
        <tbody>
          <tr>
            <th className="border px-4 py-2 text-left">Studiju ilgums</th>
            <td className="border px-4 py-2">{type.duration_of_studies} gadi</td>
          </tr>
          <tr>
            <th className="border px-4 py-2 text-left">Nepieciešamā iepriekšējā izglītība</th>
            <td className="border px-4 py-2">{type.previous_education_level}</td>
          </tr>
          {typeLabel === 'NEKLĀTIENE' && (
            <tr>
              <th className="border px-4 py-2 text-left">Studiju maksa gadā</th>
              <td className="border px-4 py-2">{type.fee_per_year} EUR</td>
            </tr>
          )}
          <tr>
            <th className="border px-4 py-2 text-left">Studiju turpināšanas iespējas</th>
            <td className="border px-4 py-2">{type.continue_studies}</td>
          </tr>
          <tr>
            <th className="border px-4 py-2 text-left">Darba iespējas</th>
            <td className="border px-4 py-2">{type.job_opportunities}</td>
          </tr>
        </tbody>
      </table>

      <h2 className="font-bold text-center text-lg uppercase mt-8">
      Uzņemšana {getAcademicYear()} mācību gads
    </h2>

    <table className="min-w-full mb-4 text-lg border mt-8">
      <tbody>
        <tr>
          <th className="border px-4 py-2 text-left">Sākums</th>
          <td className="border px-4 py-2">{ 'Nav norādīts'}</td>
        </tr>
        <tr>
          <th className="border px-4 py-2 text-left">Beigas</th>
          <td className="border px-4 py-2">{'Nav norādīts'}</td>
        </tr>
        <tr>
          <th className="border px-4 py-2 text-left">Maksa par reģistrāciju</th>
          <td className="border px-4 py-2">{'0.00 EUR'}</td>
        </tr>
      </tbody>
    </table>

      <a
        href={`https://registracija.ljk.lv/${studyTypeSlug}/${educationLevel}/${programSlug}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 mb-18 py-2 rounded font-medium transition-colors duration-200 shadow text-center hover:opacity-90 mx-auto"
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
    </>
  )

  const content = () => {
    if (!hydrated || currentKey !== key) return null

    const currentPrograms = programCache[currentKey]

    if (error) {
      return (
        <div style={{ flex: 1 }}>
          <p className="text-center mt-10" style={{ color: styles.text }}>
            Kļūda: {error}
          </p>
        </div>
      )
    }

    if (!currentPrograms || currentPrograms.length === 0) {
      return (
        <div style={{ flex: 1 }}>
          <p className="text-center mt-10" style={{ color: styles.text }}>
            Nav atrasta informācija par šo programmu.
          </p>
        </div>
      )
    }

    const p = currentPrograms[0]
    const types = p.types
    const fullTime = types.find(t => t.study_type === 'full')
    const partTime = types.find(t => t.study_type === 'part')

    return (
      <>
        {loading && (
          <div className="text-center text-sm opacity-60 my-2">Ielādē datus...</div>
        )}

        <header
          style={{
            position: 'sticky',
            top: '80px',
            zIndex: 10,
            backgroundColor: styles.element ?? '',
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
              {p.name}
            </h1>
          </div>
        </header>

        <div className="mx-auto px-4 max-w-screen-md md:max-w-screen-lg xl:max-w-screen-xl">
          <table className="min-w-full mb-8 border mt-8">
            <tbody>
              <tr>
                <th className="border px-4 py-2 text-left">Studiju programma</th>
                <td className="border px-4 py-2 font-bold opacity-80">{p.program}</td>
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

          {fullTime && renderTypeBlock(fullTime, 'PILNA LAIKA', 'pilna_laika')}
          {partTime && renderTypeBlock(partTime, 'NEKLĀTIENE', 'neklatiene')}

          <div
            className="prose mb-10 mt-10"
            style={{ color: styles.text }}
            dangerouslySetInnerHTML={{ __html: p.content }}
          />
        </div>
      </>
    )
  }

  return (
    <section
      style={{
        background: styles.bg,
        color: styles.text,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {content()}
    </section>
  )
}
