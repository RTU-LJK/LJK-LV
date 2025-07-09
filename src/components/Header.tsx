import { useEffect, useRef, useState } from "react";
import { Menu, X, Globe, PersonStanding } from "lucide-react";
import AccessibilityMenu from "./AccessibilityMenu";
import BottomNavMobile from "./BottomNavMobile";

interface NavLink {
  label: string;
  href: string;
}

interface HeaderData {
  navLinks: NavLink[];
  rightLinks: {
    label: string;
    icon: string;
    href: string;
    sizeClass?: string;
  }[];
  headerStyle?: Record<
    string,
    { bg: string; text: string; border: string; hover: string }
  >;
}

interface BannerLeftData {
  textLeft: string[];
  textRight: string[];
  logo: Record<string, string> | string;
}

interface HeaderProps {
  contrast: string;
  onContrastChange: (mode: string) => void;
}

export default function Header({ contrast, onContrastChange }: HeaderProps) {
  const [data, setData] = useState<HeaderData | null>(null);
  const [bannerData, setBannerData] = useState<BannerLeftData | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [accessibilityMenuOpen, setAccessibilityMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" && window.innerWidth <= 898
  );

  const menuRef = useRef<HTMLDivElement>(null);
  const accessibilityRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/data/header.json")
      .then((res) => res.json())
      .then(setData)
      .catch(console.error);

    fetch("/data/banner.json")
      .then((res) => res.json())
      .then((json) => setBannerData(json.left))
      .catch(console.error);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const isNowMobile = window.innerWidth <= 898;
      setIsMobile(isNowMobile);
      if (!isNowMobile) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        accessibilityRef.current &&
        !accessibilityRef.current.contains(e.target as Node) &&
        !menuRef.current?.contains(e.target as Node)
      ) {
        setAccessibilityMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!data || !bannerData) return null;

  // 1️⃣ - Kontrasta stili no header.json
  const headerStyle =
    data.headerStyle?.[contrast] ||
    data.headerStyle?.default || {
      bg: "var(--bg-color)",
      text: "var(--text-color)",
      border: "var(--border-color)",
      hover: "var(--hover-color)",
    };

  const logoUrl =
    typeof bannerData.logo === "string"
      ? bannerData.logo
      : bannerData.logo[contrast] || bannerData.logo["default"];

  return (
    <>
      <header
        className="sticky top-0 z-50 shadow"
        style={{
          backgroundColor: headerStyle.bg,
          borderBottom: `1px solid ${headerStyle.border}`,
          height: "5rem",
        }}
      >
        <div
          className="relative flex items-center justify-between px-4 py-3 max-w-screen-xl mx-auto"
          style={{ color: headerStyle.text }}
        >
          {/* Left (Mobile): Logo and Texts */}
          <div className="flex items-center gap-2 text-sm leading-tight min-[899px]:hidden">
            <div className="text-right">
              {bannerData.textLeft.map((line, i) => (
                <div key={`l-${i}`}>{line}</div>
              ))}
            </div>
            <img src={logoUrl} alt="Logo" className="h-12 w-auto" />
            <div className="text-left">
              {bannerData.textRight.map((line, i) => (
                <div key={`r-${i}`}>{line}</div>
              ))}
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden min-[899px]:flex gap-10 text-sm sm:text-base font-sm">
            {data.navLinks.map((link, i) => (
              <a
                key={i}
                href={link.href}
                className="cursor-pointer transition-colors"
                style={{
                  color: headerStyle.text,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = headerStyle.hover)}
                onMouseLeave={(e) => (e.currentTarget.style.color = headerStyle.text)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div ref={menuRef} className="relative flex items-center gap-3 md:gap-4 ml-auto">
            <div className="hidden min-[899px]:flex flex-col items-center text-[12px] leading-tight">
              <button className="p-2" title="Language">
                <Globe className="w-[1.9em] h-[1.9em]" style={{ color: headerStyle.text }} />
              </button>
              <span style={{ color: headerStyle.text }}>Language</span>
            </div>

            <div className="hidden min-[899px]:flex flex-col items-center text-[12px] leading-tight">
              <button
                className="p-2 cursor-pointer"
                title="Piekļūstamība"
                onClick={() => {
                  if (menuOpen) setMenuOpen(false);
                  setAccessibilityMenuOpen((prev) => !prev);
                }}
              >
                <PersonStanding className="w-[2.1em] h-[2.1em] hover:scale-110" style={{ color: headerStyle.text }} />
              </button>
              <span style={{ color: headerStyle.text }}>Piekļūstamība</span>
            </div>

            <button
              className="block min-[899px]:hidden p-2"
              onClick={() => {
                setMenuOpen((prev) => {
                  if (!prev) setAccessibilityMenuOpen(false);
                  return !prev;
                });
              }}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <X className="w-[1.4em] h-[1.4em]" style={{ color: headerStyle.text }} />
              ) : (
                <Menu className="w-[1.4em] h-[1.4em]" style={{ color: headerStyle.text }} />
              )}
            </button>
          </div>
        </div>

        {/* Drawer menu */}
        {menuOpen && (
          <div
            className="block min-[899px]:hidden px-4 pb-4 pt-3"
            style={{ backgroundColor: headerStyle.bg }}
          >
            <nav
              className="flex flex-col gap-3 pt-3 border-t"
              style={{ borderColor: headerStyle.border }}
            >
              {data.navLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  className="block py-2 px-3 rounded transition-colors"
                  style={{
                    color: headerStyle.text,
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = headerStyle.hover)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = headerStyle.text)}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        )}

        {/* AccessibilityMenu (desktop) */}
        {!isMobile && accessibilityMenuOpen && (
          <div
            ref={accessibilityRef}
            className="absolute z-50"
            style={{ top: "100%", right: "1rem" }}
          >
            <AccessibilityMenu
              initialContrast={contrast}
              onSelectContrast={onContrastChange}
              maskEnabled={false}
              toggleMask={() => {}}
              onClose={() => setAccessibilityMenuOpen(false)}
            />
          </div>
        )}
      </header>

      {/* AccessibilityMenu (mobile) */}
      {isMobile && accessibilityMenuOpen && (
        <div ref={accessibilityRef} className="fixed bottom-[54px] left-0 w-full z-50">
          <AccessibilityMenu
            initialContrast={contrast}
            onSelectContrast={onContrastChange}
            maskEnabled={false}
            toggleMask={() => {}}
            onClose={() => setAccessibilityMenuOpen(false)}
          />
        </div>
      )}

      <BottomNavMobile
        onToggleAccessibility={() => {
          if (menuOpen) setMenuOpen(false);
          setAccessibilityMenuOpen((prev) => !prev);
        }}
      />
    </>
  );
}
