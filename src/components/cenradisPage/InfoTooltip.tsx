import React from "react";
import { useContrast } from "../../hooks/useContrast";

type TipState = { x: number; y: number; text: string; visible: boolean };

interface Props {
  tip: TipState;
}

const InfoTooltip: React.FC<Props> = ({ tip }) => {
  const { styles } = useContrast();
  if (!tip.visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: tip.y,
        left: tip.x,
        transform: "translateY(-50%)",
        zIndex: 1000,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          maxWidth: 420,
          background: styles.bg,
          color: styles.text,
          border: `1px solid ${styles.element}`,
          boxShadow: "0 8px 24px rgba(0,0,0,.15)",
          padding: ".65rem .75rem",
          borderRadius: ".5rem",
          lineHeight: 1.35,
          fontSize: ".95rem",
          whiteSpace: "pre-wrap",
        }}
      >
        {tip.text}
      </div>
    </div>
  );
};

export default InfoTooltip;
