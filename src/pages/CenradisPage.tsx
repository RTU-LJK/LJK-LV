import { useMemo, useState } from "react";
import StickyHeader from "../components/global/StickyHeader";
import { usePaymentItems, type ItemNode } from "../hooks/usePaymentItems";
import { useContrast } from "../hooks/useContrast";
import { flattenTree, normalizeIndex } from "../utils/cenradis";
import SectionsFilter from "../components/cenradisPage/SectionsFilter";
import PaymentRow from "../components/cenradisPage/PaymentRow";
import InfoTooltip from "../components/cenradisPage/InfoTooltip";
import StudijuMaksaTable from "../components/cenradisPage/StudijuMaksaTable";

type TipState = { x: number; y: number; text: string; visible: boolean };

export default function CenradisPage() {
  const { styles } = useContrast();
  const { data: tree = [], isLoading: loading, error } = usePaymentItems();

  const [tip, setTip] = useState<TipState>({ x: 0, y: 0, text: "", visible: false });

  const flatRows = useMemo(() => flattenTree<ItemNode>(tree), [tree]);

  const makeRowId = (idx: string) =>
    "row-" + normalizeIndex(idx).noDot.replace(/\./g, "-");

  const mainSections = useMemo(
    () =>
      tree
        .filter((n) => n.children.length > 0)
        .map((n) => ({ id: makeRowId(n.index), label: `${n.index} ${n.name}`.trim() })),
    [tree]
  );

  const scrollToSection = (rowId: string) => {
    const el = document.getElementById(rowId);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const showTip = (el: HTMLElement, text: string) => {
    if (!text) return;
    const rect = el.getBoundingClientRect();
    setTip({ x: rect.right + 10, y: rect.top + rect.height / 2, text, visible: true });
  };

  const hideTip = () => setTip((t) => ({ ...t, visible: false }));

  return (
    <div style={{ backgroundColor: styles.bg, color: styles.text, minHeight: "80vh", paddingBottom: "2rem" }}>
      <StickyHeader>Cenrādis</StickyHeader>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "1rem" }}>
        <p className="font-bold text-lg mb-2">
          Rīgas Tehniskās universitātes aģentūras "Rīgas Tehniskās universitātes Liepājas Jūrniecības koledžas" maksas pakalpojumu cenrādis 2025./2026. studiju gadā.
        </p>

        {!!error && (
          <p className="text-red-600" style={{ marginBottom: ".5rem" }}>
            Error: {(error as any)?.message ?? String(error)}
          </p>
        )}

        {/* Always render shell to avoid flicker */}
        <div className="overflow-x-auto" style={{ scrollbarGutter: "stable both-edges" }}>
          {/* Toolbar (right-aligned) — always visible */}
          <div className="mb-2" style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}>
            <SectionsFilter sections={mainSections} onPick={scrollToSection} />
          </div>

          <table
            className="w-full table-fixed border-collapse"
            style={{ borderSpacing: 0, tableLayout: "fixed", fontVariantNumeric: "tabular-nums" }}
            aria-busy={loading ? "true" : "false"}
          >
            <colgroup>
              <col style={{ width: "12%" }} /> {/* Indekss */}
              <col style={{ width: "48%" }} /> {/* Pakalpojums */}
              <col style={{ width: "18%" }} /> {/* Vienība (was 12% +6%) */}
              <col style={{ width: "22%" }} /> {/* Cena (€) (was 16% +6%) */}
            </colgroup>

            <thead>
              <tr
                style={{
                  backgroundColor: styles.element,
                  color: styles.buttonText ?? styles.text,
                  position: "sticky",
                  top: 0,
                  zIndex: 5,
                }}
              >
                <th className="py-2 px-4 text-left" style={{ whiteSpace: "nowrap" }}>Indekss</th>
                <th className="py-2 px-4 text-left">Pakalpojums</th>
                <th className="py-2 px-4 text-left" style={{ whiteSpace: "nowrap" }}>Vienība</th>
                {/* PVN removed */}
                <th className="py-2 px-4 text-right" style={{ whiteSpace: "nowrap" }}>Cena (€)</th>
              </tr>
            </thead>

            <tbody>
              {!loading && !error && flatRows.map(({ node, level }) => (
                <PaymentRow
                  key={node.id}
                  node={node}
                  level={level}
                  makeRowId={makeRowId}
                  onShowTip={showTip}
                  onHideTip={hideTip}
                />
              ))}
            </tbody>
          </table>
        </div>
        <StudijuMaksaTable className="mt-12" />
      </div>

      <InfoTooltip tip={tip} />
    </div>
    
  );
}
