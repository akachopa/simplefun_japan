"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { speakJapanese } from "@/lib/speech";
import { createRecognizer, detectSpeech, scoreSpeech } from "@/lib/speech";

export default function DemoPage() {
  const [heard, setHeard] = useState("");
  const [done, setDone] = useState(false);
  const [score, setScore] = useState(0);
  const router = useRouter();
  const support = detectSpeech();

  const listen = () => {
    const rec = createRecognizer();
    if (!rec) return;
    rec.onresult = (ev) => {
      const t = ev.results[0][0].transcript;
      setHeard(t);
      const s = scoreSpeech(t, ["こんにちは", "konnichiwa"], "こんにちは");
      setScore(s);
      setDone(true);
    };
    rec.start();
  };

  return (
    <main className="min-h-dvh px-5 py-8 text-center">
      <p className="text-sm text-[var(--accent)]">Demo 30 detik</p>
      <p className="japanese mt-10 text-5xl">こんにちは！</p>
      <p className="mt-3 text-[var(--muted)]">Konnichiwa · Halo</p>
      <button className="mt-6 rounded-full bg-[var(--accent)] px-5 py-2 text-white" onClick={() => speakJapanese("こんにちは")}>
        Dengarkan
      </button>
      {support.stt ? (
        <button className="mx-auto mt-8 flex h-24 w-24 items-center justify-center rounded-full bg-[var(--ink)] text-3xl text-white" onClick={listen}>
          🎤
        </button>
      ) : (
        <p className="mt-8 text-sm text-[var(--muted)]">Ketik こんにちは lalu kirim.</p>
      )}
      <input
        className="mt-4 w-full rounded-2xl border border-[var(--line)] px-4 py-3"
        placeholder="Ketik こんにちは"
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            const v = (e.target as HTMLInputElement).value;
            setHeard(v);
            setScore(scoreSpeech(v, ["こんにちは"], "こんにちは"));
            setDone(true);
          }
        }}
      />
      {done && (
        <div className="mt-8 rounded-3xl bg-white p-5">
          <p className="text-xl font-semibold">Great! Kamu baru saja berbicara Bahasa Jepang.</p>
          <p className="mt-2 text-sm text-[var(--muted)]">Skor {score} · Terdengar: {heard || "—"}</p>
          <button className="mt-4 w-full rounded-2xl bg-[var(--accent)] py-3 text-white" onClick={() => router.push("/onboarding")}>
            Start Free Adventure
          </button>
        </div>
      )}
    </main>
  );
}
