import { useEffect, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Handshake, Leaf, Award, Anchor, RefreshCcw, Network } from "lucide-react";
import { CONTRAST_THEME } from "../theme/contrastTheme";

interface ValueItem {
  Icon: LucideIcon;
  title: string;
  description: string;
}

const VALUES: ValueItem[] = [
  {
    Icon: Leaf,
    title: "Ilgtspējīga attīstība",
    description:
      "Ekoloģiskās, sociālās un ekonomiskās attīstības līdzsvars, samērīgi izmantojot pieejamos resursus.",
  },
  {
    Icon: Award,
    title: "Kvalitāte",
    description:
      "Augstas kvalitātes rezultātu nodrošināšana visos koledžas īstenotajos procesos, tiecoties uz izcilību - proaktīva rīcība kā dzinējspēks.",
  },
  {
    Icon: Network,
    title: "Atvērtība un sadarbība",
    description:
      "Atvērtība jaunām zināšanām, pārmaiņām un izaicinājumiem; sadarbība starp dažādām iesaistītajām pusēm.",
  },
  {
    Icon: Handshake,
    title: "Darbs komandā",
    description:
      "Cieša sadarbība ar nozari un jūrniecības izglītības iestādēm; sadarbība ar Liepājas un Dienvidkurzemes izglītības iestādēm, popularizējot izglītības iespējas jūrniecībā.",
  },
  {
    Icon: Anchor,
    title: "Tradīcijas",
    description:
      "Jūrniecības tradīciju uzturēšana un popularizēšana."
  },
  {
    Icon: RefreshCcw,
    title: "Pārmaiņu vadībā",
    description:
      "Būt atvērtam jaunām iespējām un izaicinājumiem - spēja mainīt pieeju un darba stilu, pielāgojot to mainīgajiem apstākļiem, un pieņemt jaunas un atšķirīgas idejas."
  },
];


export default function Vertibas() {
  const [contrast, setContrast] = useState(
    document.documentElement.getAttribute("data-contrast") || "default"
  );

  useEffect(() => {
    const obs = new MutationObserver(() => {
      setContrast(
        document.documentElement.getAttribute("data-contrast") || "default"
      );
    });
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-contrast"],
    });
    return () => obs.disconnect();
  }, []);

  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;
  // generate a semi-transparent version of the highlight color (20% opacity)
  const iconBg = `${styles.highlight}33`;
  const iconColor = styles.highlight;
  const iconBorder = styles.highlight;

  return (
    <section 
      style={{
        backgroundColor: styles.bg2,
        color: styles.text,
        padding: "3rem 0",
      }}
    >
      <div className="max-w-screen-xl mx-auto px-4">
        <h2
          className="text-2xl font-bold text-lfet mb-12"
          style={{ color: styles.text }}
        >
          MŪSU VĒRTĪBAS
        </h2>

        <div className="flex flex-col space-y-8">
          {VALUES.map(({ Icon, title, description }, idx) => (
            <div key={idx} className="flex items-start">
              <div
                className="flex-shrink-0 p-3 rounded-full mt-1"
                style={{
                  backgroundColor: iconBg,
                  border: `2px solid ${iconBorder}`,
                }}
              >
                <Icon size={24} style={{ color: iconColor }} />
              </div>
              <div className="ml-4">
                <h3
                  className="text-2xl font-semibold mb-1"
                  style={{ color: styles.text }}
                >
                  {title}
                </h3>
                <p className="text-base" style={{ color: styles.text }}>
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
