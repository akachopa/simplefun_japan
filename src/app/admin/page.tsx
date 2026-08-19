"use client";

import { useMemo, useState } from "react";
import { missions, patterns, placementTest, stageTests, vocabulary } from "@/content";

export default function AdminPage() {
  const [tab, setTab] = useState<"missions" | "vocab" | "patterns" | "tests">("missions");
  const [q, setQ] = useState("");
  const tests = useMemo(() => {
    const missionQs = missions.flatMap((m) => m.quiz.map((x) => ({ ...x, source: m.title })));
    const stageQs = Object.entries(stageTests).flatMap(([k, arr]) => arr.map((x) => ({ ...x, source: `Stage ${k}` })));
    const place = placementTest.map((x) => ({ ...x, source: "Placement" }));
    return [...place, ...stageQs, ...missionQs];
  }, []);

  return (
    <main className="min-h-dvh px-4 py-6">
      <p className="text-xs text-[var(--accent)]">Content CMS</p>
      <h1 className="text-2xl font-semibold">Bank materi & soal</h1>
      <p className="text-sm text-[var(--muted)]">
        {missions.length} misi · {vocabulary.length} kosakata · {patterns.length} pola · {tests.length} soal tes
      </p>
      <div className="mt-4 flex gap-2 overflow-x-auto">
        {(["missions", "vocab", "patterns", "tests"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-full px-3 py-1 text-sm ${tab === t ? "bg-[var(--accent)] text-white" : "bg-white"}`}>
            {t}
          </button>
        ))}
      </div>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter..." className="mt-3 w-full rounded-2xl border border-[var(--line)] px-4 py-2" />

      {tab === "missions" && (
        <ul className="mt-4 space-y-3">
          {missions
            .filter((m) => m.title.toLowerCase().includes(q.toLowerCase()) || m.titleId.includes(q))
            .map((m) => (
              <li key={m.id} className="rounded-2xl bg-white p-4">
                <p className="font-medium">
                  {m.number}. {m.title} — {m.titleId}
                </p>
                <p className="text-sm text-[var(--muted)]">{m.phrases.length} frase · {m.quiz.length} soal · {m.roleplay ? "ada roleplay" : "tanpa roleplay"}</p>
                <ul className="mt-2 text-sm">
                  {m.phrases.map((p) => (
                    <li key={p.jp} className="japanese">
                      {p.jp} · {p.id}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
        </ul>
      )}

      {tab === "vocab" && (
        <ul className="mt-4 space-y-2">
          {vocabulary
            .filter((v) => v.jp.includes(q) || v.meaning.toLowerCase().includes(q.toLowerCase()) || v.romaji.includes(q.toLowerCase()))
            .map((v) => (
              <li key={v.id} className="flex justify-between rounded-2xl bg-white px-3 py-2 text-sm">
                <span className="japanese">{v.jp}</span>
                <span className="text-[var(--muted)]">{v.meaning}</span>
              </li>
            ))}
        </ul>
      )}

      {tab === "patterns" && (
        <ul className="mt-4 space-y-3">
          {patterns
            .filter((p) => p.title.toLowerCase().includes(q.toLowerCase()) || p.pattern.includes(q))
            .map((p) => (
              <li key={p.id} className="rounded-2xl bg-white p-4">
                <p className="font-medium">{p.title}</p>
                <p className="japanese">{p.pattern}</p>
                <p className="text-sm text-[var(--muted)]">{p.meaning}</p>
              </li>
            ))}
        </ul>
      )}

      {tab === "tests" && (
        <ul className="mt-4 space-y-2">
          {tests
            .filter((t) => t.prompt.toLowerCase().includes(q.toLowerCase()) || t.source.toLowerCase().includes(q.toLowerCase()))
            .map((t) => (
              <li key={t.id} className="rounded-2xl bg-white p-3 text-sm">
                <p className="text-xs text-[var(--accent)]">{t.source} · {t.type}</p>
                <p>{t.prompt}</p>
                <p className="text-[var(--muted)]">Jawaban: {Array.isArray(t.answer) ? t.answer.join(" ") : t.answer}</p>
              </li>
            ))}
        </ul>
      )}
    </main>
  );
}
