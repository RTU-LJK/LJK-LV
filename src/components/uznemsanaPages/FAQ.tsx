import React from "react";
import { useContrast } from "../../hooks/useContrast";

export function FAQ({ title = "Biežāk uzdotie jautājumi", children }: {
  title?: string;
  children: React.ReactNode;
}) {
  const { styles } = useContrast();
  return (
    <section className="px-8 py-12 max-w-3xl mx-auto mb-6 rounded-lg"
    style={{ backgroundColor: styles.bg2}}>
      <h3 className="text-2xl font-semibold mb-6 text-center">{title}</h3>
      <div className="space-y-4">
        {children}
      </div>
    </section>
  );
}
