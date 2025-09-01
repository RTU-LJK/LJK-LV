import { useNavigate } from "react-router-dom";
import { Compass } from "lucide-react";
import { useContrast } from "../../hooks/useContrast"; // ⬅️ same path style as your Loader

type Props = {
  /** If you want a custom action, pass a handler; otherwise we'll send users home */
  onPrimary?: () => void;
  /** Optional extra classes for outer card (spacing/layout tweaks) */
  className?: string;
  /** Show a smaller, inline version (no big min-height) */
  compact?: boolean;
};

export default function ErrorFallback({ onPrimary, className = "", compact = false }: Props) {
  const navigate = useNavigate();
  const { styles } = useContrast(); // <-- your attached hook

  const handleClick = () => {
    if (onPrimary) return onPrimary();
    navigate("/"); // default action
  };

  return (
    <div
      className={[
        "w-full",
        compact ? "" : "min-h-[60vh] flex items-center justify-center",
      ].join(" ")}
    >
      <div
        className={[
          "w-full max-w-xl rounded-2xl shadow-xl px-8 py-10 text-center",
          "border",
          className,
        ].join(" ")}
        style={{
          borderColor: styles.element,
        }}
        role="alert"
        aria-live="assertive"
      >
        <div className="mx-auto mb-4 inline-flex items-center justify-center">
          <Compass
            size={64}
            style={{ color: styles.highlight, filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.2))" }}
          />
        </div>

        <h1 style={{ color: styles.text}} className="text-2xl font-semibold mb-2">
          Pazudām viļņos!
        </h1>

        <p style={{ color: styles.text}} className="opacity-90 leading-relaxed">
          Izskatās, ka kompass nedaudz aizrāvies — saturs šobrīd nav pieejams.
          Lūdzu, mēģini vēlreiz vai dodies uz sākumlapu.
        </p>

        <div className="mt-6">
          <button
            onClick={handleClick}
            className="px-4 py-2 rounded-lg font-medium underline hover:cursor-pointer"
            style={{
              color: styles.highlight,
            }}
          >
            Atpakaļ uz sākumlapu
          </button>
        </div>
      </div>
    </div>
  );
}
