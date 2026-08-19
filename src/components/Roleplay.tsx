"use client";

import { useEffect, useState } from "react";
import type { RoleplayScenario } from "@/content/types";
import { characters } from "@/content";
import { createRecognizer, detectSpeech, scoreSpeech, speakJapanese } from "@/lib/speech";
import { SpeakButton } from "./SpeakButton";

export function Roleplay({
  scenario,
  onDone,
}: {
  scenario: RoleplayScenario;
  onDone: (score: number) => void;
}) {
  const [i, setI] = useState(0);
  const [hint, setHint] = useState(0);
  const [heard, setHeard] = useState("");
  const [typed, setTyped] = useState("");
  const [scores, setScores] = useState<number[]>([]);
  const [listening, setListening] = useState(false);
  const support = detectSpeech();
  const char = characters.find((c) => c.id === scenario.characterId);
  const turn = scenario.turns[i];

  useEffect(() => {
    if (turn?.speaker === "ai") speakJapanese(turn.jp);
  }, [i, turn?.jp, turn?.speaker]);

  if (!turn) return null;

  const submit = (text: string) => {
    if (turn.speaker !== "user") return;
    const s = scoreSpeech(text, turn.keywords, turn.jp);
    const next = [...scores, s];
    setScores(next);
    setHeard(text);
    setTimeout(() => {
      if (i + 1 >= scenario.turns.length) {
        onDone(Math.round(next.reduce((a, b) => a + b, 0) / next.length));
      } else {
        setI(i + 1);
        setHint(0);
        setHeard("");
        setTyped("");
      }
    }, 700);
  };

  const listen = () => {
    const rec = createRecognizer();
    if (!rec) return;
    setListening(true);
    rec.onresult = (ev) => {
      const t = ev.results[0][0].transcript;
      setListening(false);
      submit(t);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  };

  const skipAi = () => {
    if (i + 1 >= scenario.turns.length) onDone(scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 80);
    else setI(i + 1);
  };

  return (
    <div>
      <p className="text-xs uppercase tracking-widest text-[var(--muted)]">Roleplay · {scenario.location}</p>
      <h2 className="mt-1 text-xl font-semibold">{char?.name}</h2>
      <p className="text-sm text-[var(--muted)]">{char?.role} · Kamu: {scenario.userRole}</p>
      <p className="mt-1 text-sm">Tujuan: {scenario.goal}</p>

      <div className="mt-4 rounded-3xl bg-white p-5">
        {turn.speaker === "ai" ? (
          <>
            <p className="text-xs text-[var(--muted)]">{char?.name}</p>
            <p className="japanese mt-2 text-2xl leading-relaxed">{turn.jp}</p>
            <p className="mt-1 text-[var(--muted)]">{turn.romaji}</p>
            <p>{turn.id}</p>
            <SpeakButton text={turn.jp} />
            <button className="mt-4 w-full rounded-2xl bg-[var(--ink)] py-3 text-white" onClick={skipAi}>
              Lanjut
            </button>
          </>
        ) : (
          <>
            <p className="text-xs text-[var(--muted)]">Giliranmu bicara</p>
            <p className="mt-2 text-sm text-[var(--muted)]">Hint {hint}/4</p>
            {hint >= 1 && <p className="mt-1">Kata kunci: {turn.hints?.[0]}</p>}
            {hint >= 2 && <p className="japanese mt-1 text-lg">{turn.hints?.[1]}</p>}
            {hint >= 3 && <p className="text-[var(--muted)]">{turn.hints?.[2]}</p>}
            {hint >= 4 && <p className="japanese text-xl font-medium">{turn.hints?.[3] ?? turn.jp}</p>}
            <button className="mt-3 text-sm text-[var(--accent)]" onClick={() => setHint((h) => Math.min(4, h + 1))}>
              Minta hint
            </button>
            <div className="mt-5 flex flex-col items-center">
              {support.stt ? (
                <button
                  onClick={listen}
                  className={`flex h-20 w-20 items-center justify-center rounded-full bg-[var(--accent)] text-white ${listening ? "mic-pulse" : ""}`}
                >
                  {listening ? "…" : "🎤"}
                </button>
              ) : (
                <p className="text-center text-sm text-[var(--muted)]">Voice recognition belum tersedia di browser ini. Ketik jawaban Jepang atau romaji.</p>
              )}
              <input
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                placeholder="Ketik Jepang / romaji"
                className="mt-4 w-full rounded-2xl border border-[var(--line)] px-4 py-3"
              />
              <button className="mt-2 w-full rounded-2xl bg-[var(--ink)] py-3 text-white" onClick={() => submit(typed || heard)}>
                Kirim
              </button>
              {heard && <p className="mt-2 text-sm">Terdengar: {heard}</p>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
