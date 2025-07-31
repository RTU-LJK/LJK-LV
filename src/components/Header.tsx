// src/components/Header.tsx
import { useState, useEffect, useRef } from "react"
import { Menu, X, Globe, PersonStanding } from "lucide-react"
import { Link, useLocation } from "react-router-dom"
import AccessibilityMenu from "./AccessibilityMenu"
import BottomNavMobile from "./BottomNavMobile"
import { CONTRAST_THEME } from "../theme/contrastTheme"
import headerConfig from "../data/header.json"
import bannerConfig from "../data/banner.json"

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
  // static data from JSON modules
  const navLinks: NavLink[] = headerConfig.navLinks
  const bannerData: BannerLeftData = bannerConfig.left

  const [menuOpen, setMenuOpen] = useState(false)
  const [accessibilityOpen, setAccessibilityOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" && window.innerWidth <= 898
  )

  const menuRef = useRef<HTMLDivElement>(null)
  const accessibilityRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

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
    const handleClickOutside = (e: MouseEvent) => {
      if (
        accessibilityRef.current &&
        !accessibilityRef.current.contains(e.target as Node) &&
        !menuRef.current?.contains(e.target as Node)
      ) {
        setAccessibilityOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

    useEffect(() => {
      setMenuOpen(false)
      setAccessibilityOpen(false)
    }, [location.pathname])

  if (!bannerData) return null

  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default
  const bgColor     = isMobile ? styles.linkBg   ?? styles.bg   : styles.bg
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
        className={`sticky top-0 z-50 shadow${menuOpen && isMobile ? " fixed w-full left-0 top-0" : ""}`}
        style={{
          backgroundColor: bgColor,
          borderBottom: `1px solid ${borderColor}`,
          height: "5rem",
        }}
      >
        <div
          className={`relative flex items-center justify-between px-4 py-3 max-w-screen-xl mx-auto z-50${
            menuOpen && isMobile ? " fixed w-full left-0 top-0" : ""
          }`}
          style={{ color: textColor }}
        >
          {/* Mobile banner + logo */}
          <div className="flex items-center gap-2 text-sm leading-tight min-[899px]:hidden">
            <div className="text-right">
              {bannerData.textLeft.map((t, i) => (
                <div key={i}>{t}</div>
              ))}
            </div>
            <Link to="/">
              <img src={logoUrl} alt="Logo" className="h-12 w-auto" />
            </Link>
            <div className="text-left">
              {bannerData.textRight.map((t, i) => (
                <div key={i}>{t}</div>
              ))}
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden min-[899px]:flex gap-10 text-sm sm:text-base">
            {navLinks.map((link, idx) => {
              const isActive =
                location.pathname === link.href ||
                (link.href !== "/" && location.pathname.startsWith(link.href))
              return (
                <Link
                  key={idx}
                  to={link.href}
                  className={`cursor-pointer transition-colors${isActive ? " font-bold" : ""}`}
                  style={{ color: textColor }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = textColor)}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Icons & toggles */}
          <div ref={menuRef} className="relative flex items-center gap-8 ml-auto">
            {!isMobile && (
              <>
              <div className="relative">
                <button title="Language" className="p-2">
                  <Globe className="w-[1.4em] h-[3em]" style={{ color: textColor }} />
                </button>
                <span
          className="absolute top-full left-1/2 -mt-5 -translate-x-1/2 text-xs whitespace-nowrap"
          style={{ color: textColor }}
        >
          Language
        </span>
              </div>

                <div className="relative">
                <button
                  title="Pieejamība"
                  className="p-2"
                  onClick={() => setAccessibilityOpen((o) => !o)}
                >
                  <PersonStanding
                    className="w-[1.7em] h-[3em] hover:scale-110 cursor-pointer"
                    style={{ color: textColor }}
                  />
                </button>
                <span
          className="absolute top-full left-1/2 -mt-5 -translate-x-1/2 text-xs whitespace-nowrap"
          style={{ color: textColor }}
        >
          Pieejamība
        </span>
        </div>
              </>
            )}
          


            <button
              className="block min-[899px]:hidden p-2"
              onClick={() => {
                setMenuOpen((o) => !o)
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
            <div
              className="fixed inset-x-0 bottom-0 z-40 transition-opacity"
              style={{
                backgroundColor: "rgba(0,0,0,0.5)",
               
              top: `calc(5rem + env(safe-area-inset-top))`                 
              }}
              onClick={() => setMenuOpen(false)}
            />
            <div className="px-4 pt-3 pb-4 z-40 relative" style={{ backgroundColor: bgColor }}>
              <nav className="flex flex-col gap-3 pt-3 border-t" style={{ borderColor }}>
                {navLinks.map((link, idx) => (
                  <Link
                    key={idx}
                    to={link.href}
                    className="block py-2 px-3 rounded transition-colors"
                    style={{ color: textColor }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
                    onMouseLeave={(e) => (e.currentTarget.style.color = textColor)}
                  >
                    {link.label}
                  </Link>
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
        <>
        <div
      className="fixed inset-x-0 bottom-0 z-40 transition-opacity"
      style={{
        backgroundColor: "rgba(0,0,0,0.5)",
        top: `calc(5rem + env(safe-area-inset-top))`  
      }}
      onClick={() => setAccessibilityOpen(false)}
    />

    <div
      ref={accessibilityRef}
      className="fixed bottom-[54px] left-0 w-full z-50"
    >
      <AccessibilityMenu
        initialContrast={contrast}
        onSelectContrast={onContrastChange}
        maskEnabled={false}
        toggleMask={() => {}}
        onClose={() => setAccessibilityOpen(false)}
      />
    </div>
  </>
  )}

      {/* Bottom nav */}
      <BottomNavMobile
        onToggleAccessibility={() => {
          setMenuOpen(false)
          setAccessibilityOpen((o) => !o)
        }}
      />
    </>
  )
}
