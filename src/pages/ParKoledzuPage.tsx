
import { Link } from "react-router-dom";
import { CONTRAST_THEME } from "../theme/contrastTheme";

interface Card {
  to: string;
  title: string;
  img: string;
}

const cards: Card[] = [
  { to: "/par-koledzu/prar-mums",       title: "Par mums",        img: "/images/kartinas/par-mums.jpg" },
  { to: "/par-koledzu/aktualitates",    title: "Aktualitātes",     img: "/images/kartinas/aktualitates.jpg" },
  { to: "/par-koledzu/dokumenti",title: "Dokumenti",  img: "/images/kartinas/dokumenti.jpg" },
  { to: "/studentiem/dokumenti",         title: "Erasmus +",         img: "/images/kartinas" },
  { to: "/studentiem/aptaujas",         title: "Konferences",          img: "/images/aptaujas.jpg" },
  { to: "/studentiem/aptaujas",         title: "Projekti",          img: "/images/aptaujas.jpg" },
  { to: "/studentiem/aptaujas",         title: "Privātuma politika",          img: "/images/aptaujas.jpg" },
  { to: "/studentiem/aptaujas",         title: "Sīkdatņu politika",          img: "/images/aptaujas.jpg" },
  { to: "/studentiem/aptaujas",         title: "Cenrādis",          img: "/images/aptaujas.jpg" },
];

export default function StudentsPage() {
  const contrast = document.documentElement.getAttribute("data-contrast") || "default";
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  return (
    <section style={{ background: styles.bg, color: styles.text }}>
      <div className="px-8 py-12 max-w-[1100px] mx-auto pb-20">
        <h1 className="text-3xl font-bold mb-16 text-center">Par Koledžu</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map(({ to, title, img }) => (
            <Link
              key={to}
              to={to}
              className="block overflow-hidden shadow hover:shadow-lg transition-shadow duration-200"
              style={{ backgroundColor: styles.element }}
            >
              {/* attēla daļa */}
              <div className="h-40 w-full overflow-hidden">
                <img
                  src={img}
                  alt={title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className="p-4 text-center"
                style={{ backgroundColor: styles.bg2 }}
              >
                <h2 className="text-lg font-semibold" style={{ color: styles.text }}>
                  {title}
                </h2>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
