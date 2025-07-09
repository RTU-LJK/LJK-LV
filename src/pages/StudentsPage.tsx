import { Link } from "react-router-dom";
import { CONTRAST_THEME } from "../theme/contrastTheme";

interface Card {
  to: string;
  title: string;
  img: string;
}

// define separately so we can render in two groups
const topCards: Card[] = [
  { to: "/studentiem/nodarbibu-grafiki", title: "Nodarbību grafiki", img: "/images/grafiki.jpg" },
  { to: "/studentiem/konsultacijas",    title: "Konsultācijas",     img: "/images/konsultacijas.jpg" },
];

const bottomCards: Card[] = [
  { to: "/studentiem/programmas", title: "Programmas", img: "/images/programmas.jpg" },
  { to: "/studentiem/dokumenti",  title: "Dokumenti",  img: "/images/dokumenti.jpg" },
  { to: "/studentiem/aptaujas",   title: "Aptaujas",   img: "/images/aptaujas.jpg" },
];

export default function StudentsPage() {
  const contrast = document.documentElement.getAttribute("data-contrast") || "default";
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  const renderGrid = (cards: Card[], colsClass: string) => (
    <div className={`grid grid-cols-1 ${colsClass} gap-8`}>
      {cards.map(({ to, title, img }) => (
        <Link
          key={to}
          to={to}
          className="block overflow-hidden shadow hover:shadow-lg transition-shadow duration-200"
          style={{ backgroundColor: styles.element }}
        >
          <div className="h-40 w-full overflow-hidden">
            <img src={img} alt={title} className="w-full h-full object-cover" />
          </div>
          <div className="p-4 text-center" style={{ backgroundColor: styles.bg2 }}>
            <h2 className="text-lg font-semibold" style={{ color: styles.text }}>
              {title}
            </h2>
          </div>
        </Link>
      ))}
    </div>
  );

  return (
    <section style={{ background: styles.bg, color: styles.text }}>
      <div className="px-8 py-12 max-w-[1100px] mx-auto pb-20">
        <h1 className="text-3xl font-bold mb-16 text-center">Uzņemšana</h1>

        {/* Top row: 2 wider cards */}
        {renderGrid(topCards, "sm:grid-cols-2")}

        {/* Some spacing between rows */}
        <div className="my-12" />

        {/* Bottom row: 3 cards */}
        {renderGrid(bottomCards, "sm:grid-cols-3 lg:grid-cols-3")}
      </div>
    </section>
  );
}
