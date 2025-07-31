// src/components/Banner.tsx
import { useEffect, useState } from "react"
import bannerConfig from "../data/banner.json"
import { CONTRAST_THEME } from "../theme/contrastTheme"
import { Link } from "react-router-dom"

interface BannerData {
  left: {
    textLeft: string[]
    textRight: string[]
    logo: Record<string, string>
  }
  center: {
    main: string
    quote: string
    author: string
  }
  right: {
    icon: Record<string, string>
    style: Record<string, { bg: string; border: string }>
    link: string
  }
  bannerStyle: Record<string, { bg: string; text: string; border: string }>
  enabled: boolean
}

export default function Banner() {
  // static data
  const data: BannerData = bannerConfig

  // read contrast from cookie & react to changes
  const [contrast, setContrast] = useState<string>(() => {
    const match = document.cookie.match(/(?:^|; )contrastMode=([^;]+)/)
    const c = match ? decodeURIComponent(match[1]) : "default"
    document.documentElement.setAttribute("data-contrast", c)
    return c
  })

  useEffect(() => {
    const obs = new MutationObserver(() => {
      const c = document.documentElement.getAttribute("data-contrast") || "default"
      setContrast(c)
    })
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-contrast"] })
    return () => obs.disconnect()
  }, [])

  if (!data.enabled) return null

  const logoUrl = data.left.logo[contrast] || data.left.logo.default
  const iconUrl = data.right.icon[contrast] || data.right.icon.default
  const rightStyle = data.right.style[contrast] || data.right.style.default
  const bannerStyle = data.bannerStyle[contrast] || data.bannerStyle.default
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default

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
        <Link to="/" className="flex items-center gap-4 mb-4 md:mb-0">
          <div className="text-xl text-right leading-tight hidden sm:block">
            {data.left.textLeft.map((l, i) => <div key={i}>{l}</div>)}
          </div>
          <img src={logoUrl} alt="Logo" className="h-20 sm:h-24" />
          <div className="text-xl text-left leading-tight hidden sm:block">
            {data.left.textRight.map((l, i) => <div key={i}>{l}</div>)}
          </div>
        </Link>

        <div className="text-lg text-center mb-4 md:mb-0">
          <div className="font-semibold" style={{ color: contrast === "default" ? "#174A90" : styles.text }}>
            {data.center.main}
          </div>
          <div className="italic text-xs opacity-80" style={{ color: styles.info }}>
            / {data.center.author} /
          </div>
          <div className="italic text-sm mt-1 opacity-70" style={{ color: styles.info }}>
            {data.center.quote}
          </div>
        </div>

        <a href={data.right.link} target="_blank" rel="noopener noreferrer" className="hidden sm:block">
          <div
            className="h-16 w-16 rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-105"
            style={{ backgroundColor: rightStyle.bg, border: `2px solid ${rightStyle.border}` }}
          >
            <img src={iconUrl} alt="Icon" className="h-10 w-10" />
          </div>
        </a>
      </div>
    </div>
  )
}
