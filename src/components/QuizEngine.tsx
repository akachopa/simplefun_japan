"use client";

import { useMemo, useState } from "react";
import type { QuizQuestion } from "@/content/types";
import { isCorrect, shuffle } from "@/lib/quiz";
import { SpeakButton } from "./SpeakButton";

export function QuizEngine({
  questions,
  title = "Tes",
  onDone,
}: {
  questions: QuizQuestion[];
  title?: string;
  onDone: (score: number, correct: number) => void;
}) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | string[] | null>(null);
  const [locked, setLocked] = useState(false);
  const [ok, setOk] = useState(0);
  const [arrange, setArrange] = useState<string[]>([]);
  const [matchSel, setMatchSel] = useState<string | null>(null);
  const [matches, setMatches] = useState<string[]>([]);
  const q = questions[i];
  const options = useMemo(() => (q.options ? shuffle(q.options) : []), [q]);
  const tokens = useMemo(() => (q.tokens ? shuffle(q.tokens) : []), [q]);
  const rights = useMemo(() => (q.pairs ? shuffle(q.pairs.map((p) => p.right)) : []), [q]);

  if (!q) return null;

  const finishAnswer = (value: string | string[]) => {
    if (locked) return;
    const good = isCorrect(q, value);
    setPicked(value);
    setLocked(true);
    if (good) setOk((n) => n + 1);
  };

  const next = () => {
    const nextOk = locked && picked !== null && isCorrect(q, picked) ? ok : ok;
    setLocked(false);
    setPicked(null);
    setArrange([]);
    setMatchSel(null);
    setMatches([]);
    if (i + 1 >= questions.length) {
      const correct = nextOk;
      onDone(Math.round((correct / questions.length) * 100), correct);
    } else {
      setI(i + 1);
    }
  };

  return (
    <div className="animate-rise">
      <p className="text-xs uppercase tracking-widest text-[var(--muted)]">
        {title} · {i + 1}/{questions.length}
      </p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--line)]">
        <div className="h-full bg-[var(--accent)] progress-fill" style={{ width: `${((i + 1) / questions.length) * 100}%` }} />
      </div>
      <h2 className="mt-4 text-lg font-semibold">{q.prompt}</h2>
      {q.promptJp && <p className="japanese mt-2 text-2xl">{q.promptJp}</p>}
      {q.audioText && <SpeakButton text={q.audioText} />}

      {q.type === "arrange" && (
        <div className="mt-4">
          <div className="min-h-14 rounded-2xl border border-dashed border-[var(--line)] bg-white p-3">
            <div className="flex flex-wrap gap-2">
              {arrange.map((t, idx) => (
                <button key={idx} className="rounded-xl bg-[var(--accent)] px-3 py-2 text-white" onClick={() => !locked && setArrange(arrange.filter((_, n) => n !== idx))}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {tokens.map((t, idx) => (
              <button
                key={`${t}-${idx}`}
                disabled={locked || arrange.includes(t) && arrange.filter((x) => x === t).length >= tokens.filter((x) => x === t).length}
                className="rounded-xl border border-[var(--line)] bg-white px-3 py-2"
                onClick={() => setArrange([...arrange, t])}
              >
                {t}
              </button>
            ))}
          </div>
          {!locked && (
            <button className="mt-4 w-full rounded-2xl bg-[var(--ink)] py-3 text-white" onClick={() => finishAnswer(arrange)}>
              Cek
            </button>
          )}
        </div>
      )}

      {q.type === "match" && q.pairs && (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="space-y-2">
            {q.pairs.map((p) => (
              <button
                key={p.left}
                disabled={locked || matches.some((m) => m.startsWith(p.left + "::"))}
                onClick={() => setMatchSel(p.left)}
                className={`w-full rounded-xl border px-3 py-3 text-left ${matchSel === p.left ? "border-[var(--accent)] bg-red-50" : "border-[var(--line)] bg-white"}`}
              >
                {p.left}
              </button>
            ))}
          </div>
          <div className="space-y-2">
            {rights.map((r) => (
              <button
                key={r}
                disabled={locked || matches.some((m) => m.endsWith("::" + r))}
                className="w-full rounded-xl border border-[var(--line)] bg-white px-3 py-3 text-left"
                onClick={() => {
                  if (!matchSel) return;
                  const nextMatches = [...matches, `${matchSel}::${r}`];
                  setMatches(nextMatches);
                  setMatchSel(null);
                  if (nextMatches.length === q.pairs!.length) finishAnswer(nextMatches);
                }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      )}

      {q.options && q.type !== "arrange" && q.type !== "match" && (
        <div className="mt-4 space-y-2">
          {options.map((opt) => {
            const selected = picked === opt;
            const show = locked && selected;
            const good = locked && opt === q.answer;
            return (
              <button
                key={opt}
                disabled={locked}
                onClick={() => finishAnswer(opt)}
                className={`w-full rounded-2xl border px-4 py-3 text-left ${
                  good ? "border-emerald-600 bg-emerald-50" : show ? "border-red-500 bg-red-50" : "border-[var(--line)] bg-white"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      )}

      {locked && (
        <div className="mt-4 rounded-2xl bg-white p-4">
          <p className="font-medium">{picked !== null && isCorrect(q, picked) ? "Tepat." : "Belum tepat."}</p>
          {q.explanation && <p className="mt-1 text-sm text-[var(--muted)]">{q.explanation}</p>}
          <p className="mt-1 text-sm text-[var(--muted)]">Jawaban: {Array.isArray(q.answer) ? q.answer.join(" ") : q.answer}</p>
          <button className="mt-3 w-full rounded-2xl bg-[var(--accent)] py-3 text-white" onClick={next}>
            {i + 1 >= questions.length ? "Lihat hasil" : "Lanjut"}
          </button>
        </div>
      )}
    </div>
  );
}
