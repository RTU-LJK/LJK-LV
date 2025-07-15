// src/pages/StudentsPage.tsx
import { useNavigate, Link } from "react-router-dom"
import { CONTRAST_THEME } from "../theme/contrastTheme"

interface Card {
  to: string
  title: string
  img: string
}

const topCards: Card[] = [
  { to: "/studentiem/nodarbibu-grafiki", title: "Nodarbību grafiki", img: "/images/kartinas/nodarbibu-grafiki.png" },
  { to: "/studentiem/konsultaciju-laiki", title: "Konsultācijas", img: "/images/kartinas/konsultacijas.png" },
]

const bottomCards: Card[] = [
  { to: "/studentiem/programmas", title: "Programmas", img: "/images/kartinas/programmas.jpg" },
  { to: "/studentiem/dokumenti", title: "Dokumenti", img: "/images/kartinas/dokumenti.jpg" },
  { to: "/studentiem/aptaujas", title: "Aptaujas", img: "/images/kartinas/aptaujas.jpeg" },
]

export default function StudentsPage() {
  const contrast = document.documentElement.getAttribute("data-contrast") || "default"
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default
  const navigate = useNavigate()
  const API = import.meta.env.VITE_API_URL

  // 1) Prefetch helper: returns a Promise that always resolves after
  //    storing JSON into localStorage.pageCache
  function prefetchPage(path: string): Promise<void> {
    const slug = path.split("/").pop()!
    return new Promise((resolve) => {
      let cache: Record<string, any> = {}
      try {
        cache = JSON.parse(localStorage.getItem("pageCache") || "{}")
      } catch {}
      if (cache[slug]) {
        // already cached
        resolve()
        return
      }
      fetch(`${API}/frontend-pages/${encodeURIComponent(slug)}`)
        .then(res => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`)
          return res.json()
        })
        .then(json => {
          const d = json.data ?? json
          cache[slug] = {
            slug: d.slug,
            title: d.title,
            content: d.content,
          }
          localStorage.setItem("pageCache", JSON.stringify(cache))
        })
        .catch(console.error)
        .finally(resolve)
    })
  }

  // 2) Render grid, attaching both hover & click handlers
  const renderGrid = (cards: Card[], colsClass: string) => (
    <div className={`grid grid-cols-1 ${colsClass} gap-8`}>
      {cards.map(({ to, title, img }) => (
        <Link
          key={to}
          to={to}
          className="block overflow-hidden shadow hover:shadow-lg transition-shadow duration-200"
          style={{ backgroundColor: styles.bg2 }}
          onMouseEnter={() => prefetchPage(to)}
          onClick={e => {
            e.preventDefault()
            prefetchPage(to).then(() => navigate(to))
          }}
        >
          <div className="h-40 w-full overflow-hidden">
            <img src={img} alt={title} className="w-full h-full object-cover" />
          </div>
          <div className="p-4 text-center" style={{ backgroundColor: styles.element }}>
            <h2 className="text-lg font-semibold" style={{ color: styles.buttonText }}>
              {title}
            </h2>
          </div>
        </Link>
      ))}
    </div>
  )

  return (
    <section style={{ background: styles.bg, color: styles.text }}>
      <div className="px-8 py-12 max-w-[1100px] mx-auto pb-20">
        <h1 className="text-3xl font-bold mb-16 text-center">Studentiem</h1>
        {renderGrid(topCards, "sm:grid-cols-2")}
        <div className="my-12" />
        {renderGrid(bottomCards, "sm:grid-cols-3 lg:grid-cols-3")}
      </div>
    </section>
  )
}
