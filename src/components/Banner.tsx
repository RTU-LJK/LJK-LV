import { useEffect, useState } from "react";

interface BannerData {
  left: {
    textLeft: string[];
    textRight: string[];
    logo: Record<string, string> | string;
  };
  center: {
    main: string;
    quote: string;
    author: string;
  };
  right: {
    icon: Record<string, string> | string;
    style?: Record<string, { bg: string; border: string }>;
    link?: string;
  };
  bannerStyle?: Record<string, { bg: string; text: string; border: string }>;
  centerTextColor?: Record<string, string>;
  enabled: boolean;
}

export default function Banner() {
  const [data, setData] = useState<BannerData | null>(null);

  const getContrastFromCookie = () => {
    const match = document.cookie.match(/(^|;) ?contrastMode=([^;]*)(;|$)/);
    return match ? match[2] : "default";
  };

  const [contrast, setContrast] = useState<string>(() => {
    const saved = getContrastFromCookie();
    if (saved !== "default") {
      document.documentElement.setAttribute("data-contrast", saved);
    }
    return saved;
  });

  useEffect(() => {
    fetch("/data/banner.json")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.error("Neizdevās ielādēt banneri:", err));
  }, []);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const newContrast =
        document.documentElement.getAttribute("data-contrast") || "default";
      setContrast(newContrast);
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-contrast"],
    });

    return () => observer.disconnect();
  }, []);

  if (!data || !data.enabled) return null;

  // Ikonas un logotipa izvēle
  const iconUrl =
    typeof data.right.icon === "string"
      ? data.right.icon
      : data.right.icon[contrast] || data.right.icon["default"];

  const style =
    data.right.style?.[contrast] || data.right.style?.default || {
      bg: "#256250",
      border: "#256250",
    };

  const logoUrl =
    typeof data.left.logo === "string"
      ? data.left.logo
      : data.left.logo[contrast] || data.left.logo["default"];

  // Kopējais banner wrapper stils
  const bannerStyle =
    data.bannerStyle?.[contrast] || data.bannerStyle?.default || {
      bg: "#1B6250",
      text: "#ffffff",
      border: "#1B6250",
    };


  const centerTextColor =
    data.centerTextColor?.[contrast] || data.centerTextColor?.default || bannerStyle.text;

  return (
    <div
      className="banner w-full py-4 border-b hidden min-[899px]:block"
      style={{
        backgroundColor: bannerStyle.bg,
        color: bannerStyle.text,
        borderBottom: `1px solid ${bannerStyle.border}`,
      }}
    >
      <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-center justify-between px-4">
        {/* Kreisā daļa */}
        <div className="flex items-center gap-4 mb-4 md:mb-0">
          <div className="text-xl text-right leading-tight hidden sm:block">
            {data.left.textLeft.map((line, i) => (
              <div key={`left-${i}`}>{line}</div>
            ))}
          </div>
          <img
            src={logoUrl}
            alt="RTU ģerbonis"
            className="h-20 sm:h-24"
          />
          <div className="text-xl text-left leading-tight hidden sm:block">
            {data.left.textRight.map((line, i) => (
              <div key={`right-${i}`}>{line}</div>
            ))}
          </div>
        </div>

        {/* Centra daļa */}
         <div className="text-lg text-right leading-tight hidden sm:block">
          <div
            className="font-semibold text-left leading-snug"
            style={{ color: "#174A90" }}
          >
            {data.center.main}
          </div>
          <div
            className="italic text-xs text-center opacity-80"
            style={{ color: centerTextColor }}
          >
            /{data.center.author}/
          </div>
          <div
            className="italic text-sm mt-1 opacity-70"
            style={{ color: centerTextColor }}
          >
            {data.center.quote}
          </div>
        </div>

        {/* Labā daļa */}
        {iconUrl && (
          <div className="hidden sm:block">
            <a
              href={data.right.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div
                className="h-16 w-16 rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-105"
                style={{
                  backgroundColor: style.bg,
                  border: `2px solid ${style.border}`,
                }}
              >
                <img src={iconUrl} alt="Moodle" className="h-10 w-10" />
              </div>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
