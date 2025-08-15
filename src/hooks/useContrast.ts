import { useEffect, useState, useMemo } from "react";
import { CONTRAST_THEME } from "../theme/contrastTheme";

export function useContrast() {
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

  const styles = useMemo(
    () => CONTRAST_THEME[contrast] || CONTRAST_THEME.default,
    [contrast]
  );

  return { contrast, styles };
}
