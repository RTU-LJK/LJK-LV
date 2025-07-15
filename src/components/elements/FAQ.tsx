import React from "react";

export function FAQ({ title = "Biežāk uzdotie jautājumi", children }: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="px-8 py-12 max-w-2xl mx-auto mb-10">
      <h3 className="text-2xl font-semibold mb-6 text-center">{title}</h3>
      <div className="space-y-4">
        {children}
      </div>
    </section>
  );
}
