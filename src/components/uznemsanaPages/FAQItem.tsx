// components/FAQItem.tsx
import React, { useState } from "react";
import { useContrast } from "../../hooks/useContrast";

interface FAQItemProps {
  question: string;
  answer: React.ReactNode;
}

export function FAQItem({ question, answer }: FAQItemProps) {
  const [open, setOpen] = useState(false);
  const { styles } = useContrast();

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
        className="w-full text-left px-5 py-3 flex justify-between items-center cursor-pointer focus:outline-none"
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
