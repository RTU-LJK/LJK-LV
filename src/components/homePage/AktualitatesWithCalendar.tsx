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
        <h2 className="text-center font-bold text-[28px] md:text-[30px] mb-6 md:mb-7">
          AKTUALITĀTES
          {selectedDate
            ? ` – ${new Intl.DateTimeFormat("lv-LV", {
                year: "numeric",
                month: "long",
                day: "numeric",
              }).format(new Date(selectedDate))}`
            : ""}
        </h2>

        {/* MOBILE: 3 jaunākie raksti kā slidable rinda, kalendāru nerādām */}
        <div className="md:hidden">
  <Aktualitates variant="hscroll" minCardWidth={260} limit={3} />
</div>


        {/* DESKTOP/TABLET: rindā ar kalendāru labajā pusē */}
        <div className="hidden md:flex md:flex-wrap md:gap-4 md:items-start">
          {/* Rakstu kolonna */}
          <div
            className="flex-1 min-w-[600px]"
            style={{
              maxWidth: "calc(100% - 336px)", // atstājam vietu 320px kalendāram + ~16px atstarpei
            }}
          >
            <Aktualitates filterDate={selectedDate} variant="embedded" minCardWidth={240} />
          </div>

          {/* Kalendārs (slēpts mobilajā) */}
          <div className="w-[320px] flex-shrink-0 flex-col items-center hidden md:flex">
            <Kalendars onDateSelect={setSelectedDate} />

            {/* Atiestatīt datuma filtru */}
            {selectedDate && (
              <button
                onClick={() => setSelectedDate(undefined)}
                className="mt-6 text-sm underline transition hover:opacity-80 hover:cursor-pointer"
                style={{ color: styles.buttonBorder, textUnderlineOffset: "3px" }}
              >
                Skatīt jaunākās aktualitātes
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Pogu rinda zem aktualitātēm – mobilajā kompaktākas, ne stieptas pa visu ekrānu */}
      <div className="mx-auto mt-12 md:mt-20 w-full max-w-[1200px]">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 place-items-center md:place-items-stretch">
    <LjkButton
      label="UZŅEMŠANAS NOTEIKUMI"
      href="/uznemsanas-noteikumi"
      size="lg"
      className="w-[300px] md:w-[320px] px-6 md:px-8 py-3 md:py-4 text-base md:text-lg"
    />
    <LjkButton
      label="UZŅEMŠANAS ANKETA"
      href="https://registracija.ljk.lv/"
      size="lg"
      className="w-[300px] md:w-[320px] px-6 md:px-8 py-3 md:py-4 text-base md:text-lg"
    />
    <LjkButton
      label="SAZINIES AR MUMS"
      href="/kontakti"
      size="lg"
      className="w-[300px] md:w-[320px] px-6 md:px-8 py-3 md:py-4 text-base md:text-lg"
    />
  </div>
</div>
    </section>
  );
}
