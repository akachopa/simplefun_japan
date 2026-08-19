"use client";

import { AppShell } from "@/components/Shell";
import { patterns } from "@/content";
import { SpeakButton } from "@/components/SpeakButton";

export default function PatternsPage() {
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold">Grammar Pattern</h1>
      <p className="text-sm text-[var(--muted)]">Pola, bukan teori panjang. Dipakai di misi nyata.</p>
      <ul className="mt-4 space-y-3">
        {patterns.map((p) => (
          <li key={p.id} className="rounded-2xl bg-white p-4">
            <p className="text-xs text-[var(--accent)]">{p.id.toUpperCase()}</p>
            <h2 className="font-medium">{p.title}</h2>
            <p className="japanese mt-1 text-lg">{p.pattern}</p>
            <p className="mt-1 text-sm">{p.meaning}</p>
            <p className="text-xs text-[var(--muted)]">{p.when}</p>
            {p.examples[0] && (
              <div className="mt-2">
                <p className="japanese">{p.examples[0].jp}</p>
                <SpeakButton text={p.examples[0].jp} compact />
              </div>
            )}
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
