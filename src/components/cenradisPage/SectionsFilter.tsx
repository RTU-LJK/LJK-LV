import React, { useEffect, useRef, useState } from "react";
import { Filter } from "lucide-react";
import { useContrast } from "../../hooks/useContrast";

interface Section {
  id: string;
  label: string;
}

interface Props {
  sections: Section[];
  onPick: (id: string) => void;
}

const SectionsFilter: React.FC<Props> = ({ sections, onPick }) => {
  const { styles } = useContrast();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (wrapRef.current && e.target instanceof Node && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const closeOnScroll = () => setOpen(false);

    document.addEventListener("mousedown", onClickOutside);
    window.addEventListener("scroll", closeOnScroll, { passive: true });
    window.addEventListener("wheel", closeOnScroll, { passive: true });
    window.addEventListener("touchmove", closeOnScroll, { passive: true });

    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      window.removeEventListener("scroll", closeOnScroll);
      window.removeEventListener("wheel", closeOnScroll);
      window.removeEventListener("touchmove", closeOnScroll);
    };
  }, []);

  return (
    <div ref={wrapRef} style={{ position: "relative" }}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Filter by main section"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: ".5rem",
          padding: ".4rem .6rem",
          borderRadius: ".375rem",
          background: styles.element ?? "transparent",
          color: styles.buttonText ?? styles.text,
          cursor: "pointer",
        }}
      >
        <Filter size={18} />
        <span style={{ fontSize: ".9rem" }}>Sadaļas</span>
      </button>

      {open && (
        <div
          role="menu"
          style={{
            position: "absolute",
            top: "120%",
            right: 16,
            minWidth: "260px",
            background: styles.bg,
            color: styles.text,
            border: `1px solid ${styles.element}`,
            boxShadow: "0 6px 18px rgba(0,0,0,.12)",
            zIndex: 20,
            overflow: "hidden",
          }}
        >
          <ul style={{ listStyle: "none", margin: 0, padding: ".25rem 0" }}>
            {sections.length === 0 && (
              <li style={{ padding: ".5rem .75rem", opacity: 0.7 }}>Nav sadaļu</li>
            )}
            {sections.map((s) => (
              <li key={s.id}>
                <button
                  onClick={() => {
                    onPick(s.id);
                    setOpen(false);
                  }}
                  role="menuitem"
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: ".6rem .75rem",
                    background: "transparent",
                    color: styles.text,
                    border: "none",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = styles.bg2 ?? "#00000010")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "transparent")
                  }
                >
                  {s.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SectionsFilter;
