import React, { useEffect, useState } from 'react';
import { CONTRAST_THEME, type ContrastStyles} from '../../theme/contrastTheme';

const KapecPieMums: React.FC = () => {
  const [contrast, setContrast] = useState(
    document.documentElement.getAttribute('data-contrast') || 'default'
  );

  useEffect(() => {
    const obs = new MutationObserver(() => {
      setContrast(
        document.documentElement.getAttribute('data-contrast') || 'default'
      );
    });
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-contrast'],
    });
    return () => obs.disconnect();
  }, []);

  const styles: ContrastStyles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  return (
    <section style={{ background: styles.UznemsanaBg, width: '100%', padding: '3rem 0' }}>
      <div className="mx-auto px-4 max-w-screen-md md:max-w-screen-lg xl:max-w-screen-xl">
        <h2 className="text-2xl md:text-5xl font-bold text-center mb-18" style={{ color: styles.buttonText }}>
          Kāpēc mācīties tieši pie mums?
        </h2>

        {/* Row 1: Text left, image right */}
        <div className="flex flex-col md:flex-row items-center mb-14 gap-8">
          <div className="md:w-1/2 w-full text-4xl" style={{ color: styles.buttonText }}>
            Mūsu skolotāji – jūrniecības profesionāļi.
          </div>
          <div className="md:w-1/2 w-full flex justify-center">
            <div style={{ width: 624, background: styles.bg, borderRadius: 16, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src="/images/KMacities-1.jpg" alt="Kāpēc 1" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
            </div>
          </div>
        </div>

        {/* Row 2: Image left, text right */}
        <div className="flex flex-col md:flex-row items-center mb-14 gap-8">
          <div className="md:w-1/2 w-full flex justify-center order-2 md:order-1">
            <div style={{ width: 624, background: styles.bg, borderRadius: 16, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src="/images/KMacities-2.jpg" alt="Kāpēc 2" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
            </div>
          </div>
          <div className="md:w-1/2 w-full text-4xl order-1 md:order-2" style={{ color: styles.buttonText }}>
            Modernas mācību telpas un aprīkojums.
          </div>
        </div>

        {/* Row 3: Text left, image right */}
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/2 w-full text-4xl" style={{ color: styles.buttonText }}>
            Praktiskas apmācības uz vietas un uz kuģiem.
          </div>
          <div className="md:w-1/2 w-full flex justify-center">
            <div style={{ width: 624, background: styles.bg, borderRadius: 16, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src="/images/KMacities-3.jpg" alt="Kāpēc 3" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KapecPieMums;
