import React from "react";
import { Info } from "lucide-react";
import { useContrast } from "../../hooks/useContrast";
import { formatMoney, formatVat } from "../../utils/cenradis";
import type { ItemNode } from "../../hooks/usePaymentItems";

interface Props {
  node: ItemNode;
  level: number;
  makeRowId: (id: string) => string;
  onShowTip: (el: HTMLElement, text: string) => void;
  onHideTip: () => void;
}

const SCROLL_MARGIN_TOP = 120;

const PaymentRow: React.FC<Props> = ({
  node,
  level,
  makeRowId,
  onShowTip,
  onHideTip,
}) => {
  const { styles } = useContrast();

  const isMainTitle = level === 1;
  const looksLikeHeader =
    node.children.length > 0 || (node.price === 0 && node.vat === 0 && !node.unit);
  const isSubTitle = level >= 2 && looksLikeHeader;
  const isTitle = isMainTitle || isSubTitle;

  const rowBg = isMainTitle
    ? styles.ListMainTitle ?? styles.element
    : isSubTitle
    ? styles.ListSubTitle ?? styles.info ?? styles.element
    : undefined;

  const rowColor = isTitle ? styles.text : undefined;
  const indentRem = (level - 1) * 1.5;

  const vatCell = node.vat === 0 ? "" : formatVat(node.vat);
  const priceCell = node.price === 0 ? "" : formatMoney(node.price);
  const maybeRowId = isMainTitle ? makeRowId(node.index) : undefined;
  const hasDescription = !!node.description && node.description.trim() !== "";

  return (
    <tr
      id={maybeRowId}
      style={{
        backgroundColor: rowBg,
        color: rowColor,
        scrollMarginTop: `${SCROLL_MARGIN_TOP}px`,
      }}
    >
      <td className="py-2 px-4" style={{ whiteSpace: "nowrap" }}>
        <span style={{ paddingLeft: `${indentRem}rem`, fontWeight: isTitle ? 600 : 400 }}>
          {node.index}
        </span>
      </td>

      <td
        className="py-2 px-4"
        style={{
          fontWeight: isTitle ? 600 : 400,
          whiteSpace: "normal",
          overflowWrap: "anywhere",
          wordBreak: "break-word",
          hyphens: "auto",
          lineHeight: 1.35,
        }}
      >
        {node.name}
      </td>

      <td className="py-2 px-4" style={{ whiteSpace: "nowrap" }}>{node.unit}</td>
      <td className="py-2 px-4" style={{ whiteSpace: "nowrap" }}>{vatCell}</td>

      <td className="py-2 px-4 text-right" style={{ whiteSpace: "nowrap" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: ".4rem",
            minWidth: "12ch",
          }}
        >
          <span>{priceCell}</span>
          {hasDescription && (
            <button
              type="button"
              aria-label="Rādīt aprakstu"
              onMouseEnter={(e) => onShowTip(e.currentTarget, node.description!)}
              onMouseLeave={onHideTip}
              style={{
                display: "inline-flex",
                alignItems: "center",
                background: "transparent",
                border: "none",
                padding: 0,
                cursor: "help",
                color: rowColor ?? styles.text,
                opacity: 0.8,
              }}
            >
              <Info size={16} />
            </button>
          )}
        </div>
      </td>
    </tr>
  );
};

export default PaymentRow;
