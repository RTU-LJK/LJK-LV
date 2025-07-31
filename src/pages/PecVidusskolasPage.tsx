// src/pages/uznemsana/PecVidusskolasPage.tsx
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CONTRAST_THEME } from '../theme/contrastTheme'
import KapecPieMums from '../components/elements/KapecPieMums'
import ContactForm from '../components/elements/ContactForm'

interface ImageItem {
  src: string
  title: string
  titleSlug: string
  midImg?: string
  description: string
  link: string
}

const IMAGES: ImageItem[] = [
  {
    src: '/images/Elina.png',
    title: 'Kuģu vadītājs',
    titleSlug: 'kugu-vaditajs',
    midImg: '/images/sture.png',
    description:
      'Šeit jūs iegūsiet zināšanas un attīstīsiet savas praktiskās prasmes, kas nepieciešamas kuģu vadītāja specialitātē. Lai gan pabeidzot mācības Rīgas Tehniskās universitātes Liepājas Jūrniecības koledžā, protams, nevar uzreiz iegūt kapteiņa kvalifikāciju, taču mācības tajā ieliek nopietnu pamatu profesionālajā ceļā uz šo sapni. Tālākais jau ir jūsu pašu – absolventu rokās, ar kādu neatlaidību jūs virzīsieties uz mērķi un turpināsiet mācīties, lai kļūtu par kapteini.',
    link: 'https://registracija.ljk.lv/pilna_laika/pec-vidusskolas/kugu-vaditajs',
  },
  {
    src: '/images/Davids.png',
    title: 'Kuģu mehāniķis',
    titleSlug: 'kugu-mehanikis',
    midImg: '/images/dzenskruve.png',
    description:
      'Kuģa mehāniķis ir profesija, kas piemērota tehniski domājošiem cilvēkiem. Viņš nodrošina dažādu kuģa iekārtu un mehānismu, to skaitā dzinēja, kas ir kuģa sirds, nepārtrauktu darbību un rūpējas par to uzturēšanu tehniskā kārtībā. Ja rodas kuģa tehniskā aprīkojuma darbības traucējumi, kuģa mehāniķa uzdevums ir noskaidrot bojājuma cēloni un veikt nepieciešamo remontu. Šis darbs prasa izpratni par kuģa iekārtu un mehānismu tehniskajiem procesiem un to savstarpējo mijiedarbību.',
    link: 'https://registracija.ljk.lv/pilna_laika/pec-vidusskolas/kugu-mehanikis',
  },
  {
    src: '/images/Logistika.png',
    title: 'Loģistikas speciālists',
    titleSlug: 'logistikas-specialists',
    midImg: '/images/enkurs.png',
    description:
      'Mūsdienu loģistikas speciālists ir menedžeris, mārketinga speciālists un ekonomists vienā personā. Loģistikas speciālists var strādāt gandrīz jebkurā tautsaimniecības nozarē. Tie ir nepieciešami transporta jomā, ražošanas uzņēmumos, kravu un pasažieru pārvadājumu plānošanā, vairumtirdzniecības un mazumtirdzniecības uzņēmumos.',
    link: 'https://registracija.ljk.lv/pilna_laika/pec-vidusskolas/logistikas-specialists',
  },
]

export default function PecVidusskolasPage() {
  const [contrast, setContrast] = useState(
    document.documentElement.getAttribute('data-contrast') || 'default'
  )
  useEffect(() => {
    const obs = new MutationObserver(() =>
      setContrast(document.documentElement.getAttribute('data-contrast') || 'default')
    )
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-contrast'] })
    return () => obs.disconnect()
  }, [])
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default

  return (
    <>
      <style>{`
        .mid-img-float { animation: float 3s ease-in-out infinite; }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        .info-text {
          text-decoration: underline;
          cursor: pointer;
          transition: background-color .2s, color .2s;
          color: ${styles.text};
        }
        .info-text:hover {
          background-color: ${styles.element};
          color: ${styles.buttonText};
        }
      `}</style>
      <div className="mx-auto px-4 max-w-screen-md md:max-w-screen-lg xl:max-w-screen-xl">
        <h1 className="mt-6 md:mt-18 text-4xl font-bold text-center mb-12" style={{ color: styles.text }}>
          Studiju programmas pēc vidusskolas
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10 mb-10">
          {IMAGES.map((img) => (
            <div key={img.title} className="flex flex-col items-center">
              <img
                src={img.src}
                alt={img.title}
                className="w-60 h-80 object-cover rounded mb-3"
                style={{ background: styles.bg }}
              />
              <div className="text-2xl font-bold text-center" style={{ color: styles.text }}>
                {img.title.toUpperCase()}
              </div>
              <p className="text-center mt-2 italic" style={{ color: styles.text }}>
                Pilna un nepilna laika studijas
              </p>
              <p className="text-center mt-2 text-sm" style={{ color: styles.text }}>
                {img.description}
              </p>
              <Link
                to={`/uznemsana/pec-vidusskolas/${img.titleSlug}`}
                className="info-text font-bold italic mt-4 mb-2 px-2 py-1 rounded"
              >
                Plašāka informācija par programmu
              </Link>
              {img.midImg && (
                <img
                  src={img.midImg}
                  alt={`${img.title} ikona`}
                  className="h-20 my-2 object-contain mid-img-float mt-2"
                />
              )}
              <a
                href={img.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 mb-6 px-6 py-2 rounded font-medium transition-colors duration-200 shadow text-center hover:opacity-90 hover:scale-105"
                style={{
                  background: styles.element,
                  color: styles.buttonText,
                  border: `1px solid ${styles.buttonBorder}`,
                  display: 'block',
                  width: '60%',
                }}
              >
                Esmu gatavs pieteikties
              </a>
            </div>
          ))}
        </div>
      </div>
      <KapecPieMums />
      <ContactForm />
    </>
  )
}
