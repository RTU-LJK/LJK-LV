// src/components/BottomNavMobile.tsx
import { ArrowUp, Globe, PersonStanding } from "lucide-react";
import { useState, useEffect } from "react";
import { CONTRAST_THEME } from "../theme/contrastTheme";

interface Props {
  onToggleAccessibility: () => void;
}

export default function BottomNavMobile({ onToggleAccessibility }: Props) {
  // 1) Lasām kontrasta režīmu no html[data-contrast]
  const [contrast, setContrast] = useState(
    document.documentElement.getAttribute("data-contrast") || "default"
  );
  useEffect(() => {
    const obs = new MutationObserver(() =>
      setContrast(
        document.documentElement.getAttribute("data-contrast") || "default"
      )
    );
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-contrast"],
    });
    return () => obs.disconnect();
  }, []);
  // 2) Izvelkam pašreizējos stilus
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  return (
    <div
      className="fixed bottom-0 left-0 w-full z-50 min-[899px]:hidden"
      style={{
        backgroundColor: styles.element,            // galvenais fons
        borderTop: `1px solid ${styles.buttonText}`, // robeža virs footer
      }}
    >
      <div
        className="flex justify-around items-center py-2 text-[12px]"
        style={{ color: styles.buttonText }}         // teksts un ikonu krāsa
      >
        <div className="flex flex-col items-center">
          <button className="p-1" title="Language">
            <Globe className="w-[2em] h-[2em]" />
          </button>
          <span>Language</span>
        </div>

        <div className="flex flex-col items-center">
          <button
            className="p-1"
            title="Uz augšu"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <ArrowUp className="w-[2em] h-[2em]" />
          </button>
          <span>Uz augšu</span>
        </div>

        <div className="flex flex-col items-center">
          <button
            className="p-1"
            title="Piekļūstamība"
            onClick={onToggleAccessibility}
          >
            <PersonStanding className="w-[2em] h-[2em]" />
          </button>
          <span>Piekļūstamība</span>
        </div>
      </div>
    </div>
  );
}
