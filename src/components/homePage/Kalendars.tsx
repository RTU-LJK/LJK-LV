// src/components/homePage/Kalendars.tsx
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useFrontendArticles } from "../../queries/frontendArticles";
import type { Article } from "../../api/frontendArticles";
import { useContrast } from "../../hooks/useContrast";

/** "YYYY-MM-DD" builder */
function ymd(y: number, mZero: number, d: number) {
  const yyyy = String(y);
  const mm = String(mZero + 1).padStart(2, "0");
  const dd = String(d).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

/** Stable date key without timezone drift. */
function dateKey(s?: string | null): string | null {
  if (!s) return null;
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  const d = new Date(s);
  if (Number.isNaN(d.getTime())) return null;
  return ymd(d.getFullYear(), d.getMonth(), d.getDate());
}

export default function Kalendars({
  onDateSelect,
}: {
  /** Called with YYYY-MM-DD when user clicks a day that has posts */
  onDateSelect: (date: string) => void;
}) {
  const { styles } = useContrast();
  const [viewDate, setViewDate] = useState(new Date()); // month being viewed

  const y = viewDate.getFullYear();
  const m = viewDate.getMonth();
  const from = ymd(y, m, 1);
  const to = ymd(y, m, new Date(y, m + 1, 0).getDate());

  // Try to fetch only the visible month (backend may ignore from/to; that's fine)
  const { data } = useFrontendArticles(
    { from, to, limit: 200 },
    { staleTime: 5 * 60_000 }
  );
  const monthArticles = Array.isArray(data) ? (data as Article[]) : [];

  // Build a set of exact YYYY-MM-DD that have posts
  const datesSet = useMemo(() => {
    const s = new Set<string>();
    for (const a of monthArticles) {
      const dk = dateKey(a.published_from);
      if (dk) s.add(dk);
    }
    return s;
  }, [monthArticles]);

  const buttonBorder = styles.buttonBorder ?? "#D1D5DB";
  const linkBg = styles.element ?? "#F8F9FA";
  const linkText = styles.buttonText ?? "#111827";
  const disabledColor = `${linkText}66`;

  const today = new Date();
  const firstDay = new Date(y, m, 1).getDay(); // 0=Sun..6=Sat
  const startOffset = firstDay === 0 ? 6 : firstDay - 1; // Monday-first
  const daysInCurrentMonth = new Date(y, m + 1, 0).getDate();
  const daysInPrevMonth = new Date(y, m, 0).getDate();
  const totalBoxes = Math.ceil((startOffset + daysInCurrentMonth) / 7) * 7;

  const calendarDays = Array.from({ length: totalBoxes }, (_, i) => {
    const dayIndex = i - startOffset;
    if (dayIndex < 0) return { day: daysInPrevMonth + dayIndex + 1, type: "prev" as const };
    if (dayIndex >= daysInCurrentMonth) return { day: dayIndex - daysInCurrentMonth + 1, type: "next" as const };
    return { day: dayIndex + 1, type: "current" as const };
  });

  const isToday = (d: number) =>
    d === today.getDate() && m === today.getMonth() && y === today.getFullYear();

  const formatDate = (d: number) => ymd(y, m, d);
  const hasPost = (d: number) => datesSet.has(formatDate(d));

  const handleClick = (d: number, type: "prev" | "current" | "next") => {
    if (type !== "current") return;
    const date = formatDate(d);
    if (datesSet.has(date)) onDateSelect(date);
  };

  const changeMonth = (offset: number) => {
    const nd = new Date(y, m + offset, 1);
    setViewDate(nd);
  };

  const monthNames = [
    "JANVĀRIS", "FEBRUĀRIS", "MARTS", "APRĪLIS",
    "MAIJS", "JŪNIJS", "JŪLIJS", "AUGUSTS",
    "SEPTEMBRIS", "OKTOBRIS", "NOVEMBRIS", "DECEMBRIS",
  ];
  const dayLabels = ["P", "O", "T", "C", "Pk", "S", "Sv"];

  return (
    <div
      style={{
        width: "100%",
        padding: "1rem",
        borderRadius: "0.5rem",
        border: `1px solid ${buttonBorder}`,
        backgroundColor: linkBg,
        color: linkText,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <button onClick={() => changeMonth(-1)} aria-label="Iepriekšējais mēnesis">
          <ChevronLeft className="cursor-pointer hover:scale-110" size={20} style={{ color: linkText }} />
        </button>
        <div style={{ fontWeight: 600 }}>
          {monthNames[m]} {y}
        </div>
        <button onClick={() => changeMonth(1)} aria-label="Nākamais mēnesis">
          <ChevronRight className="cursor-pointer hover:scale-110" size={20} style={{ color: linkText }} />
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4, fontSize: 14 }}>
        {dayLabels.map((d, i) => (
          <div key={i} style={{ textAlign: "center", fontWeight: "bold" }}>{d}</div>
        ))}

        {calendarDays.map((c, i) => {
  const isCurrent = c.type === "current";
  const showCircle = isCurrent && hasPost(c.day);
  const highlight = isCurrent && isToday(c.day);

  return (
    <div
      key={i}
      onClick={() => handleClick(c.day, c.type)}
      style={{
        aspectRatio: "1",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "50%",
        cursor: showCircle ? "pointer" : "default",
        border: showCircle ? `2px solid ${linkText}` : undefined,
        backgroundColor: highlight ? styles.bg2 : undefined,
        color: highlight ? styles.text : isCurrent ? linkText : disabledColor,
        fontWeight: highlight ? 700 : showCircle ? 600 : undefined,
        userSelect: "none",
      }}
      title={isCurrent ? formatDate(c.day) : undefined}
      aria-label={isCurrent ? formatDate(c.day) : undefined}
    >
      {c.day}
    </div>
  );
})}

      </div>
    </div>
  );
}
