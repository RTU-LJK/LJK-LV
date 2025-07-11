import { Link } from "react-router-dom";
import { CONTRAST_THEME } from "../theme/contrastTheme";

interface Card {
  to: string;
  title: string;
  img: string;
}

// Top row cards: Pēc 9. klases, Pēc 12. klases, Pēc jūrskolas
const topCards: Card[] = [
  { to: "/studentiem/programmas",        title: "Pēc 9. klases",    img: "/images/programmas.jpg" },
  { to: "/studentiem/konsultacijas",     title: "Pēc 12. klases",   img: "/images/konsultacijas.jpg" },
  { to: "/studentiem/nodarbibu-grafiki", title: "Pēc jūrskolas",    img: "/images/grafiki.jpg" },
];

// Bottom row cards: Noteikumi, Medicīniskā komisija, Rezultāti, Dokumenti
const bottomCards: Card[] = [
  { to: "/studentiem/dokumenti", title: "Noteikumi",            img: "/images/dokumenti.jpg" },
  { to: "/studentiem/aptaujas", title: "Medicīniskā komisija",  img: "/images/aptaujas.jpg" },
  { to: "/studentiem/aptaujas", title: "Rezultāti",             img: "/images/aptaujas.jpg" },
  { to: "/studentiem/aptaujas", title: "Dokumenti",             img: "/images/kartinas/dokumenti.jpg" },
];

export default function UznemsanaPage() {
  const contrast = document.documentElement.getAttribute("data-contrast") || "default";
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  const renderCards = (cards: Card[], colsClass: string) => (
    <div className={`grid grid-cols-1 ${colsClass} gap-8`}>
      {cards.map(({ to, title, img }) => (
        <Link
          key={to + title}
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

        {/* Top row: 3 wider cards */}
        {renderCards(topCards, "sm:grid-cols-3")}

        {/* Spacing between sections */}
        <div className="my-12" />

        {/* Bottom row: 4 smaller cards in one row */}
        {renderCards(bottomCards, "sm:grid-cols-4")}
      </div>
    </section>
  );
}