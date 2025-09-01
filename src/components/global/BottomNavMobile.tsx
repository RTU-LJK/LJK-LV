// src/components/BottomNavMobile.tsx
import { ArrowUp, Globe, PersonStanding } from "lucide-react";
import { useContrast } from "../../hooks/useContrast";


interface Props {
  onToggleAccessibility: () => void;
}

export default function BottomNavMobile({ onToggleAccessibility }: Props) {
  const { styles } = useContrast();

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
