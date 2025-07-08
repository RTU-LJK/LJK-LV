import { ArrowUp, Globe, PersonStanding } from "lucide-react";

interface Props {
  onToggleAccessibility: () => void;
}

export default function BottomNavMobile({ onToggleAccessibility }: Props) {
  return (
    <div className="fixed bottom-0 left-0 w-full z-50 bg-[var(--bg-color)] border-t border-[var(--border-color)] min-[899px]:hidden">
      <div className="flex justify-around items-center py-2 text-[11px] text-[var(--text-color)]">
        <div className="flex flex-col items-center">
          <button className="p-1" title="Language">
            <Globe className="w-[2em] h-[2em] text-[var(--text-color)]" />
          </button>
          <span>Language</span>
        </div>

        <div className="flex flex-col items-center">
          <button
            className="p-1"
            title="Uz augšu"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <ArrowUp className="w-[2em] h-[2em] text-[var(--text-color)]" />
          </button>
          <span>Uz augšu</span>
        </div>

        <div className="flex flex-col items-center">
          <button
            className="p-1"
            title="Piekļūstamība"
            onClick={onToggleAccessibility}
          >
            <PersonStanding className="w-[2em] h-[2em] text-[var(--text-color)]" />
          </button>
          <span>Piekļūstamība</span>
        </div>
      </div>
    </div>
  );
}
