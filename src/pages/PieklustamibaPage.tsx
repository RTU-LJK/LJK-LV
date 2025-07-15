import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { CONTRAST_THEME } from '../theme/contrastTheme';
import { useEffect, useState } from 'react';

export default function PieklustamibaPage() {
  const [contrast, setContrast] = useState(
    document.documentElement.getAttribute('data-contrast') || 'default'
  );
  useEffect(() => {
    const obs = new MutationObserver(() =>
      setContrast(document.documentElement.getAttribute('data-contrast') || 'default')
    );
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-contrast'],
    });
    return () => obs.disconnect();
  }, []);
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  return (
    <div className="max-w-6xl mx-auto p-4" style={{ backgroundColor: styles.bg, color: styles.text }}>
      <h1 className="text-3xl font-bold mb-6 mt-12">Piekļūstamība</h1>
      <p className="mb-4">
        Šī lapa satur informāciju par vietnes piekļūstamības iespējām, kontrasta režīmiem un citiem rīkiem, kas palīdz padarīt saturu pieejamāku visiem lietotājiem.
      </p>
      <ul className="list-disc pl-6 mb-6">
        <li>Kontrasta režīmu pārslēgšana</li>
        <li>Fonta izmēra palielināšana</li>
        <li>Vienkārša navigācija ar tastatūru</li>
        <li>Responsīvs dizains mobilajām ierīcēm</li>
      </ul>
      <p className="mb-4"> Rīgas Tehniskās universitātes Liepājas Jūrniecības koledža saskaņā ar Ministru kabineta 2020. gada 14. jūlija noteikumiem Nr.445 «Kārtība, kādā iestādes ievieto informāciju internetā» (turpmāk - noteikumi Nr. 445) apņemas veidot savu tīmekļvietni piekļūstamu. <br/>
      ...
      </p>
      <h1 className='font-bold'>Atsauksmes</h1>
      <p>Mēs nepārtraukti cenšamies uzlabot šīs tīmekļvietnes piekļūstamību.</p>
      <p className="mb-4">
        Ja Jūs konstatējat kādas problēmas vai nepilnības saistībā ar piekļūstamību, vai ja Jums ir ieteikumi vai nepieciešama papildu palīdzība, lūdzu, <br/>
        <a href="/kontakti" className="underline" style={{ color: styles.highlight }}>sazinieties ar mums</a>.
      </p>
      <div className="flex items-center gap-2 mb-2">
        <Mail className="w-5 h-5" style={{ color: styles.text }} />
        <span>admin@ljk.lv</span>
      </div>
      <Link
        to="/"
        className="inline-block mb-12 mt-16 px-4 py-2 rounded hover:opacity-80"
        style={{ backgroundColor: styles.element, color: styles.buttonText }}
      >
        Atpakaļ uz sākumu
      </Link>
    </div>
  );
}
