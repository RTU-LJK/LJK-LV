import React, { useMemo } from "react";
import { useApi } from "../../hooks/useApi";
import { getAcademicYear } from "../../utils/academicYear";
import { useContrast } from "../../hooks/useContrast";

type StudyType = "full" | "part" | string;

interface ProgramType {
  duration_of_studies?: string | number | null;
  order?: number | null;
  credit_points?: number | null;
  fee_per_year?: number | null;       // null => financed by budget
  financing?: string | null;          // e.g. "Valsts budžeta līdzekļi"
  study_type?: StudyType;             // "full" | "part"
  previous_education_level?: string | null; // contains "profesionālās" / "vispārējās"
}

interface Program {
  id: number;
  program: string;
  qualification?: string | null;
  program_code?: string | number | null;
  edu_type?: string | null;
  acquired_education_level?: string | null;
  category_slug?: string | null;
  slug?: string | null;
  name?: string | null;
  types?: ProgramType[];
}

type ProgramsApiResponse = { data: Program[] } | Program[];

// ---------- helpers ----------
function eur(n: number | null | undefined) {
  if (n == null || !isFinite(n)) return null;
  return (
    Number(n).toLocaleString("lv-LV", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + " EUR"
  );
}

function asNum(val: string | number | null | undefined): number | null {
  if (val == null) return null;
  const n =
    typeof val === "number" ? val : Number(String(val).replace(",", "."));
  return Number.isFinite(n) ? n : null;
}

function pickType(
  list: ProgramType[] | undefined,
  study: "full" | "part",
  group: "PROF" | "GEN"
): ProgramType | null {
  if (!list?.length) return null;
  const gOf = (s: string | null | undefined) => {
    const t = (s ?? "").toLowerCase();
    // be lenient on accents/variants
    if (t.includes("profesion")) return "PROF";
    if (t.includes("vispārēj") || t.includes("visparej")) return "GEN";
    return null;
  };
  return (
    list.find(
      (t) => t.study_type === study && gOf(t.previous_education_level) === group
    ) ?? null
  );
}

function total(feePerYear: number | null, years: number | null) {
  if (feePerYear == null || years == null) return null;
  return feePerYear * years;
}

function perCredit(totalProgram: number | null, creditPoints: number | null) {
  if (totalProgram == null || !creditPoints) return null;
  return totalProgram / creditPoints;
}

/** Heuristic for “4.2” (fallback to all programs if nothing matches). */
function belongsTo42(p: Program) {
  const txt = [
    p.acquired_education_level,
    p.edu_type,
    p.category_slug,
    p.slug,
    p.name,
  ]
    .join(" ")
    .toLowerCase();

  return (
    txt.includes("koled") ||
    txt.includes("pirmā līmeņa") ||
    txt.includes("1. līmeņa")
  );
}

type Row = {
  id: number; // program.id
  programName: string;
  qualification?: string | null;
  programCode?: string | number | null;
  creditPoints: number | null;
  fullYears: number | null;
  partYears: number | null;
  fullFeeYear: number | null;
  partFeeYear: number | null;
  fullTotal: number | null;
  partTotal: number | null;
  fullPerCredit: number | null;
  partPerCredit: number | null;
  fullFinancing?: string | null;
  partFinancing?: string | null;
};

export default function StudijuMaksaTable({ className }: { className?: string }) {
  const { styles } = useContrast();
  const { data: raw = [] } = useApi<ProgramsApiResponse, Program[]>(
    ["programs-42"],
    "/programs",
    {
      select: (r) => (Array.isArray(r) ? r : r?.data ?? []),
      staleTime: 5 * 60 * 1000,
    }
  );

  // Filter to 4.2 programs; if none match, fallback to all programs.
  const programs = useMemo(() => {
    const all = (raw as Program[]) || [];
    const filtered = all.filter(belongsTo42);
    const list = filtered.length ? filtered : all;

    return list.sort((a, b) => {
      const ao = Math.min(...(a.types?.map((t) => t.order ?? 9999) ?? [9999]));
      const bo = Math.min(...(b.types?.map((t) => t.order ?? 9999) ?? [9999]));
      const byOrder = ao - bo;
      if (byOrder !== 0) return byOrder;
      return (a.program ?? "").localeCompare(b.program ?? "", "lv");
    });
  }, [raw]);

  // Build rows for both groups
  const rowsPROF: Row[] = [];
  const rowsGEN: Row[] = [];

  for (const p of programs) {
    // PROF
    const fullPROF = pickType(p.types, "full", "PROF");
    const partPROF = pickType(p.types, "part", "PROF");
    const cpPROF = fullPROF?.credit_points ?? partPROF?.credit_points ?? null;

    if (fullPROF || partPROF) {
      const fullYears = asNum(fullPROF?.duration_of_studies);
      const partYears = asNum(partPROF?.duration_of_studies);
      const fullFeeYear = fullPROF?.fee_per_year ?? null;
      const partFeeYear = partPROF?.fee_per_year ?? null;
      const fullTotalVal = total(fullFeeYear, fullYears);
      const partTotalVal = total(partFeeYear, partYears);

      rowsPROF.push({
        id: p.id,
        programName: p.program,
        qualification: p.qualification,
        programCode: p.program_code ?? null,
        creditPoints: cpPROF ?? null,
        fullYears,
        partYears,
        fullFeeYear,
        partFeeYear,
        fullTotal: fullTotalVal,
        partTotal: partTotalVal,
        fullPerCredit: perCredit(fullTotalVal, cpPROF ?? null),
        partPerCredit: perCredit(partTotalVal, cpPROF ?? null),
        fullFinancing:
          fullPROF?.fee_per_year == null ? fullPROF?.financing ?? null : null,
        partFinancing:
          partPROF?.fee_per_year == null ? partPROF?.financing ?? null : null,
      });
    }

    // GEN
    const fullGEN = pickType(p.types, "full", "GEN");
    const partGEN = pickType(p.types, "part", "GEN");
    const cpGEN = fullGEN?.credit_points ?? partGEN?.credit_points ?? null;

    if (fullGEN || partGEN) {
      const fullYears = asNum(fullGEN?.duration_of_studies);
      const partYears = asNum(partGEN?.duration_of_studies);
      const fullFeeYear = fullGEN?.fee_per_year ?? null;
      const partFeeYear = partGEN?.fee_per_year ?? null;
      const fullTotalVal = total(fullFeeYear, fullYears);
      const partTotalVal = total(partFeeYear, partYears);

      rowsGEN.push({
        id: p.id,
        programName: p.program,
        qualification: p.qualification,
        programCode: p.program_code ?? null,
        creditPoints: cpGEN ?? null,
        fullYears,
        partYears,
        fullFeeYear,
        partFeeYear,
        fullTotal: fullTotalVal,
        partTotal: partTotalVal,
        fullPerCredit: perCredit(fullTotalVal, cpGEN ?? null),
        partPerCredit: perCredit(partTotalVal, cpGEN ?? null),
        fullFinancing:
          fullGEN?.fee_per_year == null ? fullGEN?.financing ?? null : null,
        partFinancing:
          partGEN?.fee_per_year == null ? partGEN?.financing ?? null : null,
      });
    }
  }

  const AY = getAcademicYear();

  // Two-column grid: left = program, right = params (wider)
  const gridCols = "minmax(240px, 0.85fr) minmax(520px, 1.15fr)";

  // ---------- tiny UI atoms ----------
  const Label = ({ children }: { children: React.ReactNode }) => (
    <span className="uppercase tracking-wide text-[11px] font-semibold">
      {children}
    </span>
  );

  const ChipStack = ({ label, value }: { label: string; value: React.ReactNode }) => (
    <div className="flex flex-col gap-0.5">
      <Label>{label}</Label>
      <span className="text-sm font-medium">{value ?? "—"}</span>
    </div>
  );

  const VerticalPair = ({
    label,
    full,
    part,
  }: {
    label: string;
    full: React.ReactNode;
    part: React.ReactNode;
  }) => (
    <div className="flex flex-col gap-0.5">
      <Label>{label}</Label>
      <span className="text-sm">Pilna laika: <b>{full ?? "—"}</b></span>
      <span className="text-sm">Nepilna laika: <b>{part ?? "—"}</b></span>
    </div>
  );

  return (
    <section className={["mx-auto px-4 max-w-[1100px]", className ?? "mt-12"].join(" ")}>
      {/* Title */}
      <div className="font-bold text-lg mb-2">
        4.2. Studiju mācību maksa {AY}. m.g.
      </div>

      {/* Green header bar (same theme as main table) */}
      <div
        className="rounded-t-md text-sm"
        style={{
          backgroundColor: styles.element,
          color: styles.buttonText ?? styles.text,
        }}
      >
        <div
          className="grid gap-3 px-4 py-2"
          style={{ gridTemplateColumns: gridCols }}
        >
          <div className="font-semibold">Studiju programma / kvalifikācija</div>
          <div className="font-semibold">Parametri</div>
        </div>
      </div>

      {/* Body */}
      <div className="rounded-b-md border border-t-0">
        {/* Group: PROF with ListSubTitle background */}
        {rowsPROF.length > 0 && (
          <div
            className="px-4 py-2 text-center font-semibold"
            style={{
              backgroundColor: styles.ListSubTitle,
              color: styles.text,
            }}
          >
            Pēc profesionālās vidējās izglītības
          </div>
        )}

        {rowsPROF.map((r) => (
          <div
            key={r.id}
            className="grid gap-3 px-4 py-3 border-b last:border-b-0"
            style={{ gridTemplateColumns: gridCols }}
          >
            {/* Program */}
            <div className="min-w-0">
              <div className="text-sm font-medium">{r.programName}</div>
              {r.qualification && (
                <div className="text-sm opacity-80">{r.qualification}</div>
              )}
              {r.programCode && (
                <div className="text-xs opacity-60 mt-1">
                  Programmas kods: {r.programCode}
                </div>
              )}
            </div>

            {/* Params: now stacked blocks, 2 columns inside */}
            <div className="min-w-0">
              <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                <ChipStack label="KP" value={r.creditPoints ?? "—"} />
                <VerticalPair label="Ilgums (GADI)" full={r.fullYears} part={r.partYears} />
                <VerticalPair
                  label="Maksa GADĀ"
                  full={r.fullFinancing ? r.fullFinancing : eur(r.fullFeeYear)}
                  part={r.partFinancing ? r.partFinancing : eur(r.partFeeYear)}
                />
                <VerticalPair label="Kopējā maksa" full={eur(r.fullTotal)} part={eur(r.partTotal)} />
                <VerticalPair label="1 KP" full={eur(r.fullPerCredit)} part={eur(r.partPerCredit)} />
              </div>
            </div>
          </div>
        ))}

        {/* Group: GEN with ListSubTitle background */}
        {rowsGEN.length > 0 && (
          <div
            className="px-4 py-2 text-center font-semibold"
            style={{
              backgroundColor: styles.ListSubTitle,
              color: styles.text,
            }}
          >
            Pēc vispārējās vidējās izglītības
          </div>
        )}

        {rowsGEN.map((r) => (
          <div
            key={r.id}
            className="grid gap-3 px-4 py-3 border-b last:border-b-0"
            style={{ gridTemplateColumns: gridCols }}
          >
            <div className="min-w-0">
              <div className="text-sm font-medium">{r.programName}</div>
              {r.qualification && (
                <div className="text-sm opacity-80">{r.qualification}</div>
              )}
              {r.programCode && (
                <div className="text-xs opacity-60 mt-1">
                  Programmas kods: {r.programCode}
                </div>
              )}
            </div>

            <div className="min-w-0">
              <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                <ChipStack label="KP" value={r.creditPoints ?? "—"} />
                <VerticalPair label="Ilgums (GADI)" full={r.fullYears} part={r.partYears} />
                <VerticalPair
                  label="Maksa GADĀ"
                  full={r.fullFinancing ? r.fullFinancing : eur(r.fullFeeYear)}
                  part={r.partFinancing ? r.partFinancing : eur(r.partFeeYear)}
                />
                <VerticalPair label="Kopējā maksa" full={eur(r.fullTotal)} part={eur(r.partTotal)} />
                <VerticalPair label="1 KP" full={eur(r.fullPerCredit)} part={eur(r.partPerCredit)} />
              </div>
            </div>
          </div>
        ))}

        {/* Empty state */}
        {rowsPROF.length === 0 && rowsGEN.length === 0 && (
          <div className="px-4 py-4 text-sm opacity-70">Nav atbilstošu programmu.</div>
        )}
      </div>
    </section>
  );
}
