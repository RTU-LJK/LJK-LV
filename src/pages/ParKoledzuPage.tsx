// src/pages/ParKoledzuPage.tsx
import { Link } from "react-router-dom";
import { useContrast } from "../hooks/useContrast";

// 1. Grab all files
const images = import.meta.glob<string>(
  "../assets/kartinasParMums/*.{jpg,png}",
  { eager: true, import: "default" }
);

// 2. Sort by filename (numeric prefixes will guide the order)
const sortedEntries = Object.entries(images).sort(([pathA], [pathB]) => {
  const nameA = pathA.split("/").pop()!; 
  const nameB = pathB.split("/").pop()!; 
  return nameA.localeCompare(nameB, undefined, { numeric: true });
});

// 3. Map into cards, stripping off the numeric prefix for the title
const cards = sortedEntries.map(([path, url]) => {
  const filename = path.split("/").pop()!;            // e.g. "01-par-mums.jpg"
  let rawName    = filename.replace(/\.(jpe?g|png)$/, ""); // "01-par-mums"
  rawName        = rawName.replace(/^\d+[-_]/, "");   // remove leading "01-": "par-mums"
  const title    = rawName
    .split(/[-_]/)
    .map(w => w[0].toUpperCase() + w.slice(1))
    .join(" ");                                       // "Par Mums"
  const to       = `/par-koledzu/${rawName}`;         // route slug
  return { to, title, img: url };
});

export default function ParKoledzuPage() {
  const { styles } = useContrast();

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
              style={{ backgroundColor: styles.bg2 }}
            >
              <div className="h-40 w-full overflow-hidden">
                <img
                  src={img}
                  alt={title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 text-center" style={{ backgroundColor: styles.element }}>
                <h2 className="text-lg font-semibold" style={{ color: styles.buttonText }}>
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
