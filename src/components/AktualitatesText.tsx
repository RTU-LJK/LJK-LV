import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { CONTRAST_THEME } from "../theme/contrastTheme";

export default function AktualitatesText() {
  const [contrast, setContrast] = useState(
    document.documentElement.getAttribute("data-contrast") || "default"
  );
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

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

  return (
    <section
      style={{ backgroundColor: styles.bg2, color: styles.text }}
      className="py-16 px-4"
    >
      <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <h2 className="text-4xl md:text-5xl font-bold">
          Pēdējie <span style={{ color: styles.highlight }}>Jaunumi.</span> <br/> Nekad nepalaid garām!
        </h2>
        <div className="text-lg">
          <p className="mb-4">
            Lai vienmēr uzzinātu jaunāko un nozīmīgāko no Liepājas Jūrniecības koledžas, spied uz pogas zemāk!
          </p>
          <a
            href="/par-koledzu/aktualitates"
            className="relative inline-flex items-center font-medium group"
            style={{ color: styles.highlight }}
            >
            {/* Link text and arrow */}
            <span className="flex items-center">
                Aplūko visas aktualitātes šeit
                <ArrowRight className="ml-1 transition-transform duration-300 group-hover:translate-x-1" />
            </span>

            <span
                className="
                absolute left-0 bottom-0
                h-0.5 w-full
                bg-current
                origin-left
                scale-x-0
                group-hover:scale-x-100
                transition-transform
                duration-300
                "
            />
            </a>

        </div>
      </div>
    </section>
  );
}
