"use client";

import { useState } from "react";
import { AppShell } from "@/components/Shell";
import { missions } from "@/content";
import { useStore } from "@/lib/store";
import { Roleplay } from "@/components/Roleplay";
import { createRecognizer, detectSpeech, scoreSpeech, speakJapanese } from "@/lib/speech";

const starters = [
  { jp: "こんにちは", romaji: "Konnichiwa", id: "Halo" },
  { jp: "ありがとうございます", romaji: "Arigatou gozaimasu", id: "Terima kasih" },
  { jp: "すみません", romaji: "Sumimasen", id: "Permisi" },
  { jp: "水をください", romaji: "Mizu o kudasai", id: "Tolong air" },
];

export default function SpeakPage() {
  const { user, save } = useStore();
  const [mode, setMode] = useState<"quick" | "roleplay">("quick");
  const [i, setI] = useState(0);
  const [heard, setHeard] = useState("");
  const p = starters[i];
  const support = detectSpeech();
  const scenario = missions.find((m) => m.roleplay && !user.completedMissions.includes(m.id))?.roleplay
    ?? missions.find((m) => m.roleplay)?.roleplay;

  const listen = () => {
    const rec = createRecognizer();
    if (!rec) return;
    rec.onresult = (ev) => {
      const t = ev.results[0][0].transcript;
      setHeard(t);
      save({ speakingSeconds: user.speakingSeconds + 6, dailySpeaks: user.dailySpeaks + 1 });
    };
    rec.start();
  };

  return (
    <AppShell>
      <h1 className="text-2xl font-semibold">Speak</h1>
      <p className="text-sm text-[var(--muted)]">Microphone hanya diminta saat kamu mulai latihan.</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button onClick={() => setMode("quick")} className={`rounded-2xl py-2 ${mode === "quick" ? "bg-[var(--accent)] text-white" : "bg-white"}`}>
          Quick phrase
        </button>
        <button onClick={() => setMode("roleplay")} className={`rounded-2xl py-2 ${mode === "roleplay" ? "bg-[var(--accent)] text-white" : "bg-white"}`}>
          AI Roleplay
        </button>
      </div>

      {mode === "quick" && (
        <div className="mt-6 rounded-3xl bg-white p-5 text-center">
          <p className="japanese text-3xl">{p.jp}</p>
          <p className="mt-2 text-[var(--muted)]">{p.romaji}</p>
          <p>{p.id}</p>
          <button className="mt-4 rounded-full bg-[var(--accent)] px-4 py-2 text-white" onClick={() => speakJapanese(p.jp)}>
            🔊 Speak
          </button>
          {support.stt ? (
            <button className="mx-auto mt-6 flex h-20 w-20 items-center justify-center rounded-full bg-[var(--ink)] text-2xl text-white" onClick={listen}>
              🎤
            </button>
          ) : (
            <p className="mt-4 text-sm text-[var(--muted)]">Ketik frase ini jika mikrofon tidak tersedia.</p>
          )}
          {heard && <p className="mt-3 text-sm">Terdengar: {heard} · skor {scoreSpeech(heard, [p.jp], p.jp)}</p>}
          <button className="mt-4 text-sm text-[var(--accent)]" onClick={() => setI((n) => (n + 1) % starters.length)}>
            Frase berikutnya
          </button>
        </div>
      )}

      {mode === "roleplay" && scenario && (
        <div className="mt-4">
          {!user.isPlus && user.dailyRoleplay >= 1 ? (
            <div className="rounded-2xl bg-white p-4">
              <p>Kuota roleplay gratis hari ini sudah terpakai.</p>
              <p className="mt-1 text-sm text-[var(--muted)]">Kamu masih bisa latihan frase dan review kosakata.</p>
              <a href="/plus" className="mt-3 inline-block text-[var(--accent)]">Upgrade Simple Plus</a>
            </div>
          ) : (
            <Roleplay scenario={scenario} onDone={() => save({ dailyRoleplay: user.dailyRoleplay + 1, roleplays: user.roleplays + 1 })} />
          )}
        </div>
      )}
    </AppShell>
  );
}
