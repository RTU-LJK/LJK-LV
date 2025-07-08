import { useEffect, useState } from "react";
import { useConsent } from "../../state/ConsentContext";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function CookieConsentModal() {
  const { open, setOpen } = useConsent();
  const [expanded, setExpanded] = useState(false);
  const [contrast, setContrast] = useState("default");

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setContrast(document.documentElement.getAttribute("data-contrast") || "default");
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-contrast"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const consent = document.cookie.match(/(^|;) ?cookieConsent=([^;]*)(;|$)/);
    if (!consent) setOpen(true);
  }, []);

  const setCookie = (value: string) => {
    document.cookie = `cookieConsent=${value}; path=/; max-age=31536000`;
  };

  const acceptAll = () => {
    setCookie("essential,analytics,marketing");
    setOpen(false);
  };

  const acceptOnlyEssential = () => {
    setCookie("essential");
    setOpen(false);
  };

  const isDefault = contrast === "default";
  const btnClass = isDefault
    ? "bg-[#1B6250] text-white hover:bg-[#15543F]"
    : "bg-[var(--text-color)] text-[var(--bg-color)] hover:opacity-90";

  if (!open) return null;

  return (
    <div className="fixed bottom-20 left-4 z-50 max-w-xs w-full text-sm">
      <div className="p-4 rounded-md border shadow-lg bg-[var(--bg-color)] text-[var(--text-color)] border-[var(--border-color)]">
        <h2 className="text-base font-semibold mb-2">Mēs izmantojam sīkdatnes</h2>
        <p className="mb-4 text-sm">
          Šī vietne izmanto sīkdatnes, lai uzlabotu kopējo lietotāja pieredzi.
        </p>

        <div className="flex flex-col gap-2 mb-3">
          <button
            onClick={acceptOnlyEssential}
            className={`w-full px-4 py-2 cursor-pointer rounded font-medium ${btnClass}`}
          >
            Tikai būtiskās
          </button>
          <button
            onClick={acceptAll}
            className={`w-full px-4 py-2 cursor-pointer rounded font-medium ${btnClass}`}
          >
            Pieņemt visu
          </button>
        </div>

        {/* Toggle */}
        <div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center cursor-pointer justify-between w-full text-sm font-medium mt-1 focus:outline-none"
            aria-expanded={expanded}
          >
            Pielāgot
            {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>

        {/* Expanded settings */}
        {expanded && (
          <div className="mt-3 border-t pt-3 border-[var(--border-color)] text-sm space-y-3">
            <div>
             <div className="flex justify-between items-center">
  <span className="font-medium">Būtiskās sīkdatnes</span>
  <div
    className="relative inline-block w-10 h-6 rounded-full bg-green-600 opacity-70 cursor-not-allowed"
    title="Obligāti aktīvas"
  >
    <div className="absolute left-5 top-0.5 w-5 h-5 bg-white rounded-full shadow transition" />
  </div>
</div>

              <p className="text-xs mt-1">
                Ir dažas sīkdatnes, kuras mums ir jāiekļauj, lai noteiktas tīmekļa lapas varētu darboties. Tāpēc tās neprasa jūsu piekrišanu.
              </p>
              <a
                href="/sikdatnu-politika"
                className="text-xs text-green-700 underline mt-1 inline-block"
              >
                Vairāk informācijas
              </a>
            </div>
            <div className="pt-2">
              <button
                onClick={acceptOnlyEssential}
                className={`w-full px-4 py-2 cursor-pointer rounded font-medium ${btnClass}`}
              >
                Saglabāt iestatījumus
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
