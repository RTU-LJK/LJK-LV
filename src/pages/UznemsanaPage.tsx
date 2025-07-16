import { Link } from "react-router-dom";
import { CONTRAST_THEME } from "../theme/contrastTheme";
import { FAQ } from "../components/elements/FAQ";
import { FAQItem } from "../components/elements/FAQItem";
import LocationMap from "../components/elements/LocationMap";
import ContactForm from "../components/elements/ContactForm";

interface Card {
  to: string;
  title: string;
  img: string;
}

// Top row cards
const topCards: Card[] = [
  { to: "/uznemsana/pec-pamatskolas", title: "Vēlos mācīties Jūrskolā pēc 9. klases", img: "/images/kartinas/pec-pamatskolas.png" },
  { to: "/studentiem/konsultacijas",       title: "Pēc 12. klases",                                img: "/images/konsultacijas.jpg" },
  { to: "/studentiem/nodarbibu-grafiki",   title: "Pēc jūrskolas",                                 img: "/images/grafiki.jpg" },
];

// Bottom row cards
const bottomCards: Card[] = [
  { to: "/uznemsana/uznemsanas-noteikumi", title: "Noteikumi",         img: "/images/dokumenti.jpg" },
  { to: "/studentiem/aptaujas",            title: "Medicīniskā komisija", img: "/images/aptaujas.jpg" },
  { to: "/uznemsana/rezultati",            title: "Rezultāti",           img: "/images/aptaujas.jpg" },
  { to: "/studentiem/aptaujas",            title: "Dokumenti",           img: "/images/kartinas/dokumenti.jpg" },
];

export default function UznemsanaPage() {
  const contrast = document.documentElement.getAttribute("data-contrast") || "default";
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default; // :contentReference[oaicite:0]{index=0} :contentReference[oaicite:1]{index=1}

  const renderCards = (cards: Card[], colsClass: string) => (
    <div className={`grid grid-cols-1 ${colsClass} gap-8`}>
      {cards.map(({ to, title, img }) => (
        <Link
          key={to + title}
          to={to}
          className="block overflow-hidden shadow hover:shadow-lg transition-shadow duration-200"
          style={{
            backgroundColor: "transparent",            // initial background
            transition: "background-color 0.2s",    // smooth transition
          }}
          onMouseEnter={e => {
            e.currentTarget.style.backgroundColor = styles.cardHover!;
          }}
          onMouseLeave={e => {
            e.currentTarget.style.backgroundColor = "transparent"!;
          }}
        >
          <div className="h-69 w-full overflow-hidden border">
            <img src={img} alt={title} className="w-full h-full object-cover" />
          </div>
          <div className="p-4 text-center" style={{ backgroundColor: styles.bg }}>
            <h2 className="text-lg font-semibold" style={{ color: styles.text }}>
              {title}
            </h2>
          </div>
        </Link>
      ))}
    </div>
  );

  return (
    
    <section style={{ background: styles.UznemsanaBg, color: styles.buttonText }}>
      <div className="px-8 py-12 max-w-screen-xl mx-auto pb-20 ">
        <h1 className="text-4xl font-bold mb-4 text-center mt-8">
          RTU Liepājas Jūrniecības koledžas Uzņemšana
        </h1>
        <h2 className="text-xl text-center mb-12">
          Esi gaidīts, ja Tevi saista jūra un jūrnieka profesija!
        </h2>

        {renderCards(topCards, "sm:grid-cols-3")}

        <div className="my-14" />

        {renderCards(bottomCards, "sm:grid-cols-4")}
      </div>
      <div style={{ backgroundColor: styles.bg, color: styles.text }}>
      <FAQ>
        <FAQItem question="Jautājums 1" answer="Atbilde 1" />
        <FAQItem
          question="Jautājums 2"
          answer={
            <ul className="list-disc list-inside text-gray-700">
              <li>1</li>
              <li>2</li>
              <li>3</li>
            </ul>
          }
        />
        <FAQItem question="Jautājums 3" answer="Atbilde 3" />
      </FAQ>
       <LocationMap />
       <ContactForm/>
      </div>

    </section>
  );
}
