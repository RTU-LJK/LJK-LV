// src/components/homePage/AktualitatesWithCalendar.tsx
import { useState } from "react";
import Aktualitates from "./Aktualitates";
import Kalendars from "./Kalendars";
import { useContrast } from "../../hooks/useContrast";
import LjkButton from "../global/LjkButton";

export default function AktualitatesWithCalendar() {
  const [selectedDate, setSelectedDate] = useState<string | undefined>(undefined);
  const { styles } = useContrast();

  return (
    <section style={{ background: styles.bg, color: styles.text, padding: "4rem 1rem" }}>
      <div className="mx-auto" style={{ maxWidth: 1200 }}>
        <h2 className="text-center font-bold text-[30px] mb-7">
          AKTUALITĀTES
          {selectedDate
            ? ` – ${new Intl.DateTimeFormat("lv-LV", {
                year: "numeric",
                month: "long",
                day: "numeric",
              }).format(new Date(selectedDate))}`
            : ""}
        </h2>

        {/* Horizontal row layout */}
        <div className="flex flex-wrap gap-4 items-start">
          {/* Article cards */}
          <div
            className="flex-1 min-w-[600px]"
            style={{
              maxWidth: "calc(100% - 336px)", // leave room for the 320px calendar + ~16px gap
            }}
          >
            <Aktualitates filterDate={selectedDate} variant="embedded" minCardWidth={240} />
          </div>

          {/* Calendar on the same row */}
          <div className="w-[320px] flex-shrink-0 flex flex-col items-center">
            <Kalendars onDateSelect={setSelectedDate} />

            {/* Reset link, centered & theme-aware */}
            {selectedDate && (
              <button
                onClick={() => setSelectedDate(undefined)}
                className="mt-6 text-sm underline transition hover:opacity-80 hover:cursor-pointer"
                style={{
                  color: styles.buttonBorder,
                  textUnderlineOffset: "3px",
                }}
              >
                Skatīt jaunākās aktualitātes
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Buttons row */}
      <div className="mx-auto mt-20 w-full max-w-[1200px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <LjkButton
            label="UZŅEMŠANAS NOTEIKUMI"
            href="/uznemsanas-noteikumi"
            size="lg"
            className="w-full px-8 py-4 text-lg"
          />
          <LjkButton
            label="UZŅEMŠANAS ANKETA"
            href="https://registracija.ljk.lv/"
            size="lg"
            className="w-full px-8 py-4 text-lg"
          />
          <LjkButton
            label="SAZINIES AR MUMS"
            href="/kontakti"
            size="lg"
            className="w-full px-8 py-4 text-lg"
          />
        </div>
      </div>
    </section>
  );
}
