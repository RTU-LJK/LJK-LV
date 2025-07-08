import { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface KalendarsProps {
  aktualitates: string[];              // ["2025-07-07", ...]
  onDateSelect: (date: string) => void;
  contrastStyles: {
    buttonBorder?: string;
    linkBg?: string;
    linkText?: string;
  };
}

export default function Kalendars({
  aktualitates,
  onDateSelect,
  contrastStyles,
}: KalendarsProps) {
  const [viewDate, setViewDate] = useState(new Date());

  const buttonBorder = contrastStyles.buttonBorder ?? "#D1D5DB";
  const linkBg      = contrastStyles.linkBg      ?? "#F8F9FA";
  const linkText    = contrastStyles.linkText    ?? "#111827";
  const disabledColor = `${linkText}66`;

  // Fast lookup of all "YYYY-MM-DD" strings
  const datesSet = useMemo(
    () => new Set(aktualitates.map((d) => d.trim())),
    [aktualitates]
  );

  const year  = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const today = new Date();

  const firstDay          = new Date(year, month, 1).getDay();
  const daysInCurrentMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth    = new Date(year, month, 0).getDate();
  const startOffset        = firstDay === 0 ? 6 : firstDay - 1;
  const totalBoxes         = Math.ceil((startOffset + daysInCurrentMonth) / 7) * 7;

  const calendarDays = Array.from({ length: totalBoxes }, (_, i) => {
    const dayIndex = i - startOffset;
    if (dayIndex < 0)                         return { day: daysInPrevMonth + dayIndex + 1, type: "prev" };
    if (dayIndex >= daysInCurrentMonth)       return { day: dayIndex - daysInCurrentMonth + 1, type: "next" };
                                              return { day: dayIndex + 1, type: "current" };
  });

  const isToday = (d: number) =>
    d === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear();

  const formatDate = (d: number) => {
    const dd = String(d).padStart(2, "0");
    const mm = String(month + 1).padStart(2, "0");
    return `${year}-${mm}-${dd}`;
  };

  const hasAktualitate = (d: number) => datesSet.has(formatDate(d));

  const handleClick = (d: number, type: string) => {
    if (type !== "current") return;
    const date = formatDate(d);
    if (datesSet.has(date)) {
      onDateSelect(date);
    }
  };

  const changeMonth = (offset: number) => {
    const nd = new Date(viewDate);
    nd.setMonth(nd.getMonth() + offset);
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
        <button onClick={() => changeMonth(-1)}>
          <ChevronLeft className="cursor-pointer hover:scale-120" size={20} style={{ color: linkText }} />
        </button>
        <div style={{ fontWeight: 600 }}>
          {monthNames[month]} {year}
        </div>
        <button onClick={() => changeMonth(1)}>
          <ChevronRight className="cursor-pointer hover:scale-120" size={20} style={{ color: linkText }} />
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4, fontSize: 14 }}>
        {dayLabels.map((d, i) => (
          <div key={i} style={{ textAlign: "center", fontWeight: "bold" }}>{d}</div>
        ))}

        {calendarDays.map((c, i) => {
          const isCurrent = c.type === "current";
          const showDot   = isCurrent && hasAktualitate(c.day);
          const highlight = isCurrent && isToday(c.day);

          return (
            <div
              key={i}
              onClick={() => handleClick(c.day, c.type)}
              style={{
                aspectRatio: "1",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                cursor: showDot ? "pointer" : "default",
                border: showDot ? `2px solid ${linkText}` : undefined,
                backgroundColor: highlight ? linkText : undefined,
                color: highlight ? linkBg : isCurrent ? linkText : disabledColor,
                fontWeight: highlight ? 700 : showDot ? 600 : undefined,
              }}
            >
              <span>{c.day}</span>
              {showDot && (
                <span style={{
                  width: 6,
                  height: 6,
                  marginTop: -2,
                  borderRadius: "50%",
                  backgroundColor: linkText,
                }} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
