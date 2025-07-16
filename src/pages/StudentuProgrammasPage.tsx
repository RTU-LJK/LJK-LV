import { useEffect, useState } from "react";
import { CONTRAST_THEME } from "../theme/contrastTheme";
import { Link } from "react-router-dom";

const CARDS = [
  {
    title: "Kuģu vadītājs",
    description: "Īss apraksts ...",
    img: "/images/sture.png",
    to: "/studentiem/programmas/jurnieciba"
  },
  {
    title: "Kuģu mehāniķis",
    description: "Īss apraksts ...",
    img: "/images/dzenskruve.png",
    to: "/studentiem/programmas/logistika"
  },
  {
    title: "Loģistikas speciālists",
    description: "Īss apraksts ...",
    img: "/images/enkurs.png",
    to: "/studentiem/programmas/inzenierzinatnes"
  }
];

export default function StudentuProgrammasPage() {
  const [contrast, setContrast] = useState(
    document.documentElement.getAttribute("data-contrast") || "default"
  );
  useEffect(() => {
    const obs = new MutationObserver(() => {
      setContrast(document.documentElement.getAttribute("data-contrast") || "default");
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-contrast"] });
    return () => obs.disconnect();
  }, []);
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  return (
    <section style={{ background: styles.bg, color: styles.text, minHeight: "80vh" }}>
      <div className="max-w-screen-lg mx-auto px-4 py-16">
        <h1 className="text-3xl md:text-4xl font-bold text-center mt-12 mb-16" style={{ color: styles.text }}>
          Studiju programmu apraksti
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {CARDS.map(card => (
            <Link
              to={card.to}
              key={card.to}
              className="group rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-white dark:bg-gray-900 flex flex-col items-center p-6 border"
              style={{
                background: styles.bg2,
                color: styles.text,
                border: `2px solid ${styles.buttonBorder}`,
                minHeight: 420
              }}
            >
              <img
                src={card.img}
                alt={card.title}
                className="w-full h-full object-cover rounded mb-6"
                style={{background: styles.bg2 }}
              />
              <h2 className="text-xl font-semibold mb-2 text-center" style={{ color: styles.text }}>{card.title}</h2>
              <p className="text-base text-center mb-6" style={{ color: styles.info }}>{card.description}</p>
              <span
                className="mt-auto inline-block px-6 py-2 rounded font-medium transition-colors duration-200"
                style={{
                  background: styles.element,
                  color: styles.buttonText,
                  border: `1px solid ${styles.buttonBorder}`
                }}
              >
                Apskatīt
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
