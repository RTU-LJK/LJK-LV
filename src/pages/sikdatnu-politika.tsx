import { useEffect, useState } from "react";

interface Section {
  heading: string;
  content: string[];
}

interface PolicyData {
  title: string;
  updated: string;
  sections: Section[];
}

export default function SikdatnuPolitika() {
  const [data, setData] = useState<PolicyData | null>(null);

  useEffect(() => {
    fetch("/data/sikdatnu-politika.json")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.error("Neizdevās ielādēt politiku:", err));
  }, []);

  if (!data) return null;

  return (
    <main className="max-w-3xl mx-auto px-4 py-10 text-[var(--text-color)] bg-[var(--bg-color)]">
      <h1 className="text-2xl font-bold mb-4">{data.title}</h1>

      {data.sections.map((section, i) => (
        <div key={i} className="mb-6">
          <h2 className="text-xl font-semibold mb-2">{section.heading}</h2>
          <ul className="list-disc pl-5 space-y-1">
            {section.content.map((line, j) => (
              <li key={j}>{line}</li>
            ))}
          </ul>
        </div>
      ))}

      <p className="text-sm opacity-70">Pēdējo reizi atjaunināts: {data.updated}</p>
    </main>
  );
}
