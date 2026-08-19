"use client";

import { useMemo, useState } from "react";
import { AppShell } from "@/components/Shell";
import { vocabulary } from "@/content";
import { useStore } from "@/lib/store";
import { SpeakButton } from "@/components/SpeakButton";
import type { VocabCategory } from "@/content/types";

const cats: { id: VocabCategory | "all"; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "expressions", label: "Ungkapan" },
  { id: "travel", label: "Travel" },
  { id: "food", label: "Makanan" },
  { id: "people", label: "Orang" },
  { id: "work", label: "Kerja" },
  { id: "verbs", label: "Verba" },
];

export default function BackpackPage() {
  const { user, addVocab } = useStore();
  const [cat, setCat] = useState<(typeof cats)[number]["id"]>("all");
  const [q, setQ] = useState("");
  const learned = Object.keys(user.vocab);
  const items = useMemo(() => {
    const base = learned.length ? vocabulary.filter((v) => learned.includes(v.id)) : vocabulary.slice(0, 40);
    return base.filter((v) => (cat === "all" || v.category === cat) && (v.jp.includes(q) || v.romaji.includes(q.toLowerCase()) || v.meaning.toLowerCase().includes(q.toLowerCase())));
  }, [learned, cat, q]);

  return (
    <AppShell>
      <h1 className="text-2xl font-semibold">My Japanese Backpack</h1>
      <p className="text-sm text-[var(--muted)]">{learned.length} kata masuk koleksi · {vocabulary.length} di kamus</p>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari kata..." className="mt-3 w-full rounded-2xl border border-[var(--line)] px-4 py-2" />
      <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
        {cats.map((c) => (
          <button key={c.id} onClick={() => setCat(c.id)} className={`shrink-0 rounded-full px-3 py-1 text-sm ${cat === c.id ? "bg-[var(--accent)] text-white" : "bg-white"}`}>
            {c.label}
          </button>
        ))}
      </div>
      <ul className="mt-3 space-y-2">
        {items.map((v) => (
          <li key={v.id} className="rounded-2xl bg-white p-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="japanese text-xl">{v.jp}</p>
                <p className="text-xs text-[var(--muted)]">{v.romaji}</p>
                <p className="text-sm">{v.meaning}</p>
              </div>
              <span className="text-[10px] uppercase text-[var(--muted)]">{user.vocab[v.id]?.status ?? "new"}</span>
            </div>
            <SpeakButton text={v.jp} compact />
            <button className="mt-2 text-xs text-[var(--accent)]" onClick={() => addVocab([v.id], true)}>
              Tandai reviewed
            </button>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
