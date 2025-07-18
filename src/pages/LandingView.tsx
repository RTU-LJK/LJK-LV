import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CONTRAST_THEME } from '../theme/contrastTheme';
import ContactForm from '../components/elements/ContactForm';
import KapecPieMums from '../components/elements/KapecPieMums';

interface ImageItem {
  src: string;
  title: string;
  titleSlug: string;
  midImg?: string;
  description: string;
  link: string;
}

const IMAGES: ImageItem[] = [
  {
    src: '/images/Elina.png',
    title: 'Kuģu vadītājs',
    titleSlug: 'kugu-vaditajs',
    midImg: '/images/sture.png',
    description:
      'Šeit jūs iegūsiet zināšanas un attīstīsiet savas praktiskās prasmes, kas nepieciešamas kuģu vadītāja specialitātē. Lai gan pabeidzot mācības Rīgas Tehniskās universitātes Liepājas Jūrniecības koledžā, protams, nevar uzreiz iegūt kapteiņa kvalifikāciju, taču mācības tajā ieliek nopietnu pamatu profesionālajā ceļā uz šo sapni. Tālākais jau ir jūsu pašu – absolventu rokās, ar kādu neatlaidību jūs virzīsieties uz mērķi un turpināsiet mācīties, lai kļūtu par kapteini.',
    link: 'https://registracija.ljk.lv/pilna_laika/pec-pamatskolas/kugu-vaditajs',
  },
  {
    src: '/images/Davids.png',
    title: 'Kuģu mehāniķis',
    titleSlug: 'kugu-mehanikis',
    midImg: '/images/dzenskruve.png',
    description:
      'Kuģa mehāniķis ir profesija, kas piemērota tehniski domājošiem cilvēkiem. Viņš nodrošina dažādu kuģa iekārtu un mehānismu, to skaitā dzinēja, kas ir kuģa sirds, nepārtrauktu darbību un rūpējas par to uzturēšanu tehniskā kārtībā. Ja rodas kuģa tehniskā aprīkojuma darbības traucējumi, kuģa mehāniķa uzdevums ir noskaidrot bojājuma cēloni un veikt nepieciešamo remontu. Šis darbs prasa izpratni par kuģa iekārtu un mehānismu tehniskajiem procesiem un to savstarpējo mijiedarbību.',
    link: 'https://registracija.ljk.lv/pilna_laika/pec-pamatskolas/kugu-mehanikis',
  },
];

const LandingView: React.FC = () => {
  const [contrast, setContrast] = useState(
    document.documentElement.getAttribute('data-contrast') || 'default'
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setContrast(
        document.documentElement.getAttribute('data-contrast') || 'default'
      );
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-contrast'],
    });
    return () => observer.disconnect();
  }, []);

  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  return (
    <>
      <style>
        {`
        .mid-img-float {
          animation: float 3s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .info-text {
          text-decoration: underline;
          cursor: pointer;
          transition: background-color 0.2s, color 0.2s;
        }
        .info-text:hover {
          background-color: ${styles.element};
          color: ${styles.buttonText};
        }
      `}
      </style>
      <div className="mx-auto px-4 max-w-screen-md md:max-w-screen-lg xl:max-w-screen-xl">
        <h1
          className="mt-6 text-2xl md:text-4xl font-bold text-center mb-12"
          style={{ color: styles.text }}
        >
          Studiju programmas pēc pamatizglītības
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-22 gap-y-8 mb-10 w-full">
          {IMAGES.map((img) => (
            <div key={img.title} className="flex flex-col items-center">
              <img
                src={img.src}
                alt={img.title}
                className="w-60 h-80 object-cover rounded mb-3"
                style={{ background: styles.bg }}
              />
              <div
                className="text-3xl font-semibold text-center"
                style={{ color: styles.text }}
              >
                {img.title}
              </div>

              <div
                className="text-center mt-2 w-full"
                style={{ color: styles.text }}
              >
                <p>{img.description}</p>
              </div>

            <Link
                to={`/uznemsana/pec-pamatskolas/${img.titleSlug}`}
                className="info-text font-bold italic mb-4 px-2 py-1 rounded mt-6"
              >
                Plašāka informācija par programmu
              </Link>

              {img.midImg && (
                <img
                  src={img.midImg}
                  alt={`${img.title} ikona`}
                  className="h-24 my-2 object-contain mid-img-float mt-4"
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
  );
};

export default LandingView;
