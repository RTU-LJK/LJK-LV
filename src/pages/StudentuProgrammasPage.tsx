import { Link } from "react-router-dom";
import { useContrast } from "../hooks/useContrast";

const CARDS = [
  {
    title: "Kuģu vadītājs",
    img: "/images/sture.png",
    to: "/studentiem/programmas/jurnieciba"
  },
  {
    title: "Kuģu mehāniķis",
    img: "/images/dzenskruve.png",
    to: "/studentiem/programmas/logistika"
  },
  {
    title: "Loģistikas speciālists",
    img: "/images/enkurs.png",
    to: "/studentiem/programmas/inzenierzinatnes"
  }
];

export default function StudentuProgrammasPage() {
  const { styles } = useContrast();

  return (
    <section style={{ background: styles.bg, color: styles.text }}>
    
      <div className="max-w-screen-lg mx-auto px-4 md:px-4 py-4 md:py-10 flex flex-col md:block h-[85svh] md:h-auto">
        <h1
          className="text-2xl md:text-4xl font-bold text-center mb-4 md:mb-16"
          style={{ color: styles.text }}
        >
          Studiju programmu apraksti
        </h1>

        <div className="grid grid-rows-3 md:grid-rows-1 grid-cols-1 md:grid-cols-3 md:gap-8 h-full md:h-auto">
          {CARDS.map((card) => (
            <Link
              to={card.to}
              key={card.to}
              className="group rounded-xl shadow-lg hover:shadow-2xl mt-4 transition-shadow duration-300 bg-white dark:bg-gray-900 border overflow-hidden h-[16vh] md:h-auto md:min-h-[400px] md:max-h-[420px] flex flex-row md:flex-col items-center md:items-center p-3 md:p-5 gap-3 md:gap-3"
              style={{
                background: styles.bg2,
                color: styles.text,
                border: `1px solid ${styles.buttonBorder}`
              }}
            >
              {/* Attēls: mobilajā mazs; desktopā fiksēts augstums, nevis h-full */}
              <img
                src={card.img}
                alt={card.title}
                className="w-24 h-24 md:w-full md:h-42 object-contain md:object-contain rounded md:rounded mb-0 md:mb-4 mr-2 md:mr-0 flex-shrink-0"
                style={{ background: styles.bg2 }}
              />

              <div className="flex-1 md:flex-none w-full md:w-auto flex items-center md:block min-w-0">
                <h2
                  className="text-lg md:text-2xl font-semibold text-left md:text-center leading-snug truncate"
                  style={{ color: styles.text }}
                >
                  {card.title}
                </h2>
                <p className="hidden md:block text-base text-center" style={{ color: styles.info }}></p>
              </div>

              <span
                className="ml-auto md:ml-0 inline-block px-3 py-1 md:px-5 md:py-2 rounded font-medium text-sm md:text-base transition-colors duration-200 md:mt-auto"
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
