import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { CONTRAST_THEME } from "../theme/contrastTheme";

interface Programma {
  title: string;
  description: string;
  image: string;
  href: string;
}

export default function Programmas() {
  const [programmas, setProgrammas] = useState<Programma[]>([]);
  const [contrast, setContrast] = useState<string>(
    document.documentElement.getAttribute("data-contrast") || "default"
  );
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  // Listen for contrast attribute changes
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setContrast(
        document.documentElement.getAttribute("data-contrast") || "default"
      );
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-contrast"],
    });
    return () => observer.disconnect();
  }, []);

  // Fetch programmas data
  useEffect(() => {
    fetch("/data/programmas.json")
      .then((res) => res.json())
      .then(setProgrammas)
      .catch((err) => console.error("Neizdevās ielādēt programmas:", err));
  }, []);

  return (
    <section
      style={{ backgroundColor: styles.bg, color: styles.text }}
      className="py-16 px-4 pt-15 pb-25"
    >
      <h2 className="text-4xl font-bold text-center mb-15">
        MŪSU PROGRAMMAS
      </h2>
      <div className="max-w-screen-xl mx-auto flex flex-col gap-16">
        {programmas.map((p, i) => (
          <div
            key={i}
            className={`flex flex-col lg:flex-row items-center gap-8 ${
              i % 2 === 1 ? "lg:flex-row-reverse" : ""
            }`}
          >
            <img
              src={p.image}
              alt={p.title}
              className="w-full lg:w-1/2 h-[350px] object-contain rounded"
            />
            <div className="flex-1 text-center lg:text-left">
              <h3 className="text-3xl font-semibold mb-4">{p.title}</h3>
              <p className="mb-6 max-w-prose mx-auto lg:mx-0">
                {p.description}
              </p>
              <a
                href={p.href}
                className="group inline-flex items-center gap-2 px-6 py-2 rounded font-medium transition-transform duration-200 hover:scale-105"
                style={{
                  backgroundColor: styles.linkBg,
                  color: styles.linkText,
                  border: `1px solid ${styles.buttonBorder}`,
                }}
              >
                Uzzināt vairāk
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:scale-x-110"
                  style={{ color: "inherit" }}
                />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
