// components/FAQItem.tsx
import React, { useState, useEffect } from "react";
import { CONTRAST_THEME } from "../../theme/contrastTheme";

interface FAQItemProps {
  question: string;
  answer: React.ReactNode;
}

export function FAQItem({ question, answer }: FAQItemProps) {
  const [open, setOpen] = useState(false);
  const [contrast, setContrast] = useState<string>(
    document.documentElement.getAttribute("data-contrast") || "default"
  );

  // Listen for contrast scheme changes
  useEffect(() => {
    const observer = new MutationObserver(() => {
      const mode = document.documentElement.getAttribute("data-contrast") || "default";
      setContrast(mode);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-contrast"],
    });
    return () => observer.disconnect();
  }, []);

  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  return (
    <div
      className="rounded-lg overflow-hidden"
      style={{
        border: `1px solid ${styles.buttonBorder}`,
        backgroundColor: styles.bg,
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-4 py-3 flex justify-between items-center cursor-pointer focus:outline-none"
        style={{
          backgroundColor: styles.element,
          color: styles.buttonText,
        }}
      >
        <span className="font-medium">{question}</span>
        <span
          className="transform transition-transform duration-200"
          style={{
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            color: styles.buttonText,
          }}
        >
          ▼
        </span>
      </button>
      {open && (
        <div
          className="px-4 py-3"
          style={{
            backgroundColor: styles.bg,
            color: styles.text,
          }}
        >
          {answer}
        </div>
      )}
    </div>
  );
}
