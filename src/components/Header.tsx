// src/components/Header.tsx
import { useState, useEffect, useRef } from "react"
import { Menu, X, Globe, PersonStanding } from "lucide-react"
import { Link, useLocation } from "react-router-dom"
import AccessibilityMenu from "./AccessibilityMenu"
import BottomNavMobile from "./BottomNavMobile"
import { CONTRAST_THEME } from "../theme/contrastTheme"

interface NavLink {
  label: string
  href: string
}

interface BannerLeftData {
  textLeft: string[]
  textRight: string[]
  logo: Record<string, string> | string
}

interface HeaderProps {
  contrast: string
  onContrastChange: (mode: string) => void
}

export default function Header({ contrast, onContrastChange }: HeaderProps) {
  const [navLinks, setNavLinks] = useState<NavLink[]>([])
  const [bannerData, setBannerData] = useState<BannerLeftData | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [accessibilityOpen, setAccessibilityOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" && window.innerWidth <= 898
  )

  const menuRef = useRef<HTMLDivElement>(null)
  const accessibilityRef = useRef<HTMLDivElement>(null)
  const location = useLocation();

  // fetch navLinks + banner
  useEffect(() => {
    fetch("/data/header.json")
      .then((r) => r.json())
      .then((j) => setNavLinks(j.navLinks))
      .catch(console.error)

    fetch("/data/banner.json")
      .then((r) => r.json())
      .then((j) => setBannerData(j.left))
      .catch(console.error)
  }, [])

  // track mobile vs desktop
  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth <= 898
      setIsMobile(mobile)
      if (!mobile) setMenuOpen(false)
    }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  // close accessibility menu on outside click
  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        accessibilityRef.current &&
        !accessibilityRef.current.contains(e.target as Node) &&
        !menuRef.current?.contains(e.target as Node)
      ) {
        setAccessibilityOpen(false)
      }
    }
    document.addEventListener("mousedown", onClickOutside)
    return () => document.removeEventListener("mousedown", onClickOutside)
  }, [])

  if (!bannerData) return null

  // grab current styles
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default
  const bgColor     = isMobile ? styles.linkBg   ?? styles.bg : styles.bg
  const textColor   = isMobile ? styles.buttonText ?? styles.text : styles.text
  const borderColor = styles.buttonText
  const hoverColor  = styles.linkHover ?? styles.text

  // resolve logo URL
  const logoUrl =
    typeof bannerData.logo === "string"
      ? bannerData.logo
      : bannerData.logo[contrast] || bannerData.logo.default

  return (
    <>
      <header
        className={`sticky top-0 z-50 shadow${menuOpen && isMobile ? ' fixed w-full left-0 top-0' : ''}`}
        style={{
          backgroundColor: bgColor,
          borderBottom: `1px solid ${borderColor}`,
          height: "5rem",
        }}
      >
        <div
          className={`relative flex items-center justify-between px-4 py-3 max-w-screen-xl mx-auto z-50${menuOpen && isMobile ? ' fixed w-full left-0 top-0' : ''}`}
          style={{ color: textColor }}
        >
          {/* Mobile banner + logo */}
          <div className="flex items-center gap-2 text-sm leading-tight min-[899px]:hidden">
            <div className="text-right">
              {bannerData.textLeft.map((l, i) => <div key={i}>{l}</div>)}
                </div>

                <Link to="/">
                  <img src={logoUrl} alt="Logo" className="h-12 w-auto" />
                </Link>

                <div className="text-left">
                  {bannerData.textRight.map((l, i) => <div key={i}>{l}</div>)}
                </div>
            </div>

          {/* Desktop nav */}
          <nav className="hidden min-[899px]:flex gap-10 text-sm sm:text-base">
            {navLinks.map((link, i) => {
              const isActive = location.pathname === link.href || (link.href !== '/' && location.pathname.startsWith(link.href));
              return (
                <a
                  key={i}
                  href={link.href}
                  className={`cursor-pointer transition-colors${isActive ? ' font-bold' : ''}`}
                  style={{ color: textColor }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = textColor)}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Icons & toggles */}
          <div ref={menuRef} className="relative flex items-center gap-3 ml-auto">
            {!isMobile && (
              <>
                <div className="flex flex-col items-center text-[12px]">
                  <button title="Language" className="p-2">
                    <Globe className="w-[1.9em] h-[1.9em]" style={{ color: textColor }} />
                  </button>
                  <span style={{ color: textColor }}>Language</span>
                </div>
                <div className="flex flex-col items-center text-[12px]">
                  <button
                    title="Pieejamība"
                    className="p-2"
                    onClick={() => setAccessibilityOpen((p) => !p)}
                  >
                    <PersonStanding
                      className="w-[2em] h-[2em] hover:scale-110 cursor-pointer"
                      style={{ color: textColor }}
                    />
                  </button>
                  <span style={{ color: textColor }}>Pieejamība</span>
                </div>
              </>
            )}
            <button
              className="block min-[899px]:hidden p-2"
              onClick={() => {
                setMenuOpen((p) => !p)
                setAccessibilityOpen(false)
              }}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <X className="w-[1.4em] h-[1.4em]" style={{ color: textColor }} />
              ) : (
                <Menu className="w-[1.4em] h-[1.4em]" style={{ color: textColor }} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile slide-out */}
        {menuOpen && isMobile && (
          <>
            {/* Overlay: semi-transparent, always below header */}
            <div
              className="fixed inset-0 z-40 transition-opacity"
              style={{ backgroundColor: "rgba(0,0,0,0.5)", pointerEvents: 'auto' }}
              onClick={() => setMenuOpen(false)}
            />
            {/* Mobile menu: above overlay, below header */}
            <div className="px-4 pt-3 pb-4 z-50 relative" style={{ backgroundColor: bgColor }}>
              <nav className="flex flex-col gap-3 pt-3 border-t" style={{ borderColor }}>
                {navLinks.map((link, i) => (
                  <a
                    key={i}
                    href={link.href}
                    className="block py-2 px-3 rounded transition-colors"
                    style={{ color: textColor }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = hoverColor)
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = textColor)
                    }
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          </>
        )}

        {/* Desktop Accessibility menu */}
        {!isMobile && accessibilityOpen && (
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
              onClose={() => setAccessibilityOpen(false)}
            />
          </div>
        )}
      </header>

      {/* Mobile Accessibility menu */}
      {isMobile && accessibilityOpen && (
        <div ref={accessibilityRef} className="fixed bottom-[54px] left-0 w-full z-50">
          <AccessibilityMenu
            initialContrast={contrast}
            onSelectContrast={onContrastChange}
            maskEnabled={false}
            toggleMask={() => {}}
            onClose={() => setAccessibilityOpen(false)}
          />
        </div>
      )}

      {/* Bottom nav */}
      <BottomNavMobile
        onToggleAccessibility={() => {
          setMenuOpen(false);                   
          setAccessibilityOpen(p => !p);        
        }}
      />

    </>
  )
}
