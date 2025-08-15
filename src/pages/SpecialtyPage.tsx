// src/pages/SpecialtyPage.tsx
import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { CONTRAST_THEME, type ContrastStyles } from '../theme/contrastTheme'
import { getAcademicYear } from '../utils/academicYear'
import { useApi } from '../hooks/useApi'

interface ProgramType {
  duration_of_studies: string
  order: number
  credit_points: number
  fee_per_year: number | null           // <-- allow null to match API
  financing: string
  budget_places: number
  study_type: 'full' | 'part' | string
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

type ProgramsApiResponse = { data: Program[] } | Program[]

// ---------- Page ----------
export default function SpecialtyPage() {
  const { slug: educationLevel, category: programSlug } = useParams<{ slug?: string; category?: string }>()
  const [contrast, setContrast] = useState(
    document.documentElement.getAttribute('data-contrast') || 'default'
  )

  // keep contrast in sync with <html data-contrast="...">
  useEffect(() => {
    const obs = new MutationObserver(() =>
      setContrast(document.documentElement.getAttribute('data-contrast') || 'default')
    )
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-contrast'] })
    return () => obs.disconnect()
  }, [])

  const styles: ContrastStyles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default

  // ---- Fetch once (cached/persisted) and filter client-side like before ----
  const { data: filtered = [], isLoading, isFetching, error } = useApi<ProgramsApiResponse, Program[]>(
    ['programs', { v: 1, educationLevel: educationLevel ?? '', category: programSlug ?? '' }],
    '/programs',
    {
      enabled: Boolean(educationLevel && programSlug),
      select: (raw): Program[] => {
        const list: Program[] = Array.isArray(raw) ? raw : (raw?.data ?? [])
        if (!educationLevel || !programSlug) return []
        return list.filter(
          p => String(p.slug) === String(educationLevel) && String(p.category_slug) === String(programSlug)
        )
      },
      staleTime: 5 * 60 * 1000,
      refetchOnMount: 'always',
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
    }
  )

  const currentProgram = filtered[0]
  const fullTime = useMemo(() => currentProgram?.types?.find(t => t.study_type === 'full'), [currentProgram])
  const partTime = useMemo(() => currentProgram?.types?.find(t => t.study_type === 'part'), [currentProgram])

  const formatEUR = (n: number | null | undefined) =>
    n == null ? null : `${Number(n).toLocaleString('lv-LV', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} EUR`

  const renderTypeBlock = (type: ProgramType, typeLabel: string, studyTypeSlug: string) => {
    const isFull = typeLabel === 'PILNA LAIKA'
    const isPart = typeLabel === 'NEKLĀTIENE'

    // For PILNA LAIKA: show “Studiju maksa gadā” row;
    // if fee_per_year is null → show financing (e.g., “Valsts budžeta līdzekļi”)
    const fullTimeFeeCell =
      type.fee_per_year == null ? (type.financing || '—') : (formatEUR(type.fee_per_year) as string)

    return (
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

            {isFull && (
              <tr>
                <th className="border px-4 py-2 text-left">Studiju maksa gadā</th>
                <td className="border px-4 py-2">{fullTimeFeeCell}</td>
              </tr>
            )}

            {isPart && (
              <tr>
                <th className="border px-4 py-2 text-left">Studiju maksa gadā</th>
                <td className="border px-4 py-2">{formatEUR(type.fee_per_year) ?? '—'}</td>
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
              <td className="border px-4 py-2">{'Nav norādīts'}</td>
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
  }

  // ---------- Render ----------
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
      {!educationLevel || !programSlug ? (
        <div className="text-center mt-10">Trūkst programmas parametri.</div>
      ) : error ? (
        <div style={{ flex: 1 }}>
          <p className="text-center mt-10" style={{ color: styles.text }}>
            Kļūda: {(error as any)?.message ?? 'Neizdevās ielādēt datus.'}
          </p>
        </div>
      ) : !currentProgram ? (
        <div style={{ flex: 1 }}>
          <p className="text-center mt-10" style={{ color: styles.text }}>
            {isLoading || isFetching ? '' : ''}
          </p>
        </div>
      ) : (
        <>
          {(isLoading || isFetching) && <div className=""></div>}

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
                {currentProgram.name}
              </h1>
            </div>
          </header>

          <div className="mx-auto px-4 max-w-screen-md md:max-w-screen-lg xl:max-w-screen-xl">
            <table className="min-w-full mb-8 border mt-8">
              <tbody>
                <tr>
                  <th className="border px-4 py-2 text-left">Studiju programma</th>
                  <td className="border px-4 py-2 font-bold opacity-80">{currentProgram.program}</td>
                </tr>
                <tr>
                  <th className="border px-4 py-2 text-left">Iegūstamās izglītības līmenis</th>
                  <td className="border px-4 py-2">{currentProgram.acquired_education_level}</td>
                </tr>
                <tr>
                  <th className="border px-4 py-2 text-left">Iegūstamā kvalifikācija</th>
                  <td className="border px-4 py-2">{currentProgram.qualification}</td>
                </tr>
              </tbody>
            </table>

            {fullTime && renderTypeBlock(fullTime, 'PILNA LAIKA', 'pilna_laika')}
            {partTime && renderTypeBlock(partTime, 'NEKLĀTIENE', 'neklatiene')}

            <div
              className="prose mb-10 mt-10"
              style={{ color: styles.text }}
              dangerouslySetInnerHTML={{ __html: currentProgram.content }}
            />
          </div>
        </>
      )}
    </section>
  )
}
