"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Mission } from "@/content/types";
import { patternById, vocabById } from "@/content";
import { useStore } from "@/lib/store";
import { createRecognizer, detectSpeech, scoreSpeech } from "@/lib/speech";
import { SpeakButton } from "./SpeakButton";
import { QuizEngine } from "./QuizEngine";
import { Roleplay } from "./Roleplay";

export function MissionPlayer({ mission }: { mission: Mission }) {
  const steps = mission.steps;
  const [i, setI] = useState(0);
  const [spoke, setSpoke] = useState(false);
  const [speakScore, setSpeakScore] = useState(0);
  const [roleScore, setRoleScore] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [unlocked, setUnlocked] = useState<string[]>([]);
  const { completeMission, addVocab, markActive, save, user } = useStore();
  const router = useRouter();
  const step = steps[i];

  const next = () => setI((n) => Math.min(n + 1, steps.length - 1));

  if (!step) return null;

  return (
    <div className="min-h-dvh px-4 pb-8 pt-4">
      <button className="text-sm text-[var(--muted)]" onClick={() => router.push("/home")}>
        ← Keluar
      </button>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--line)]">
        <div className="h-full bg-[var(--accent)]" style={{ width: `${((i + 1) / steps.length) * 100}%` }} />
      </div>

      {step.type === "intro" && (
        <section className="animate-rise mt-6">
          <p className="text-xs uppercase tracking-widest text-[var(--accent)]">Misi {mission.number}</p>
          <h1 className="mt-2 text-3xl font-semibold">{mission.title}</h1>
          <p className="mt-1 text-[var(--muted)]">{mission.titleId}</p>
          <p className="mt-4 leading-relaxed">{mission.description}</p>
          <p className="mt-3 text-sm">Tujuan: {mission.goal}</p>
          <p className="mt-1 text-sm text-[var(--muted)]">{mission.minutes} menit · +{mission.xp} XP · +{mission.coins} coins</p>
          <button className="mt-8 w-full rounded-2xl bg-[var(--accent)] py-4 text-white" onClick={next}>
            Mulai
          </button>
        </section>
      )}

      {(step.type === "phrase" || step.type === "listen") && step.phraseIndex !== undefined && (
        <PhraseStep
          mission={mission}
          index={step.phraseIndex}
          mode={step.type}
          onNext={() => {
            addVocab(mission.vocabIds);
            next();
          }}
        />
      )}

      {step.type === "speak" && step.phraseIndex !== undefined && (
        <SpeakStep
          mission={mission}
          index={step.phraseIndex}
          onNext={(s) => {
            setSpoke(true);
            setSpeakScore((n) => Math.max(n, s));
            save({ speakingSeconds: user.speakingSeconds + 8, dailySpeaks: user.dailySpeaks + 1 });
            next();
          }}
        />
      )}

      {step.type === "culture" && mission.cultureTip && (
        <section className="mt-6">
          <p className="text-xs uppercase tracking-widest text-[var(--accent)]">Culture tip</p>
          <h2 className="mt-2 text-2xl font-semibold">{mission.cultureTip.title}</h2>
          <p className="mt-3 leading-relaxed">{mission.cultureTip.body}</p>
          <button className="mt-8 w-full rounded-2xl bg-[var(--ink)] py-4 text-white" onClick={next}>
            Lanjut
          </button>
        </section>
      )}

      {step.type === "pattern" && (
        <PatternStep id={step.patternId || mission.patternIds[0]} onNext={next} />
      )}

      {(step.type === "match" || step.type === "arrange") && step.question && (
        <QuizEngine questions={[step.question]} title="Mini game" onDone={() => next()} />
      )}

      {step.type === "roleplay" && mission.roleplay && (
        <Roleplay
          scenario={mission.roleplay}
          onDone={(s) => {
            setRoleScore(s);
            save({ dailyRoleplay: user.dailyRoleplay + 1 });
            next();
          }}
        />
      )}

      {step.type === "quiz" && (
        <QuizEngine
          questions={mission.quiz}
          title="Tes misi"
          onDone={(score) => {
            setQuizScore(score);
            const ids = completeMission(mission.id, score, spoke);
            setUnlocked(ids);
            markActive();
            next();
          }}
        />
      )}

      {step.type === "reward" && (
        <section className="mt-6 text-center">
          <p className="text-5xl">🌸</p>
          <h2 className="mt-3 text-3xl font-semibold">Mission Complete</h2>
          <p className="mt-1 text-[var(--muted)]">{mission.title}</p>
          <div className="mt-6 grid grid-cols-3 gap-2 text-sm">
            <Stat label="Speaking" value={speakScore || 70} />
            <Stat label="Roleplay" value={roleScore || 75} />
            <Stat label="Tes" value={quizScore} />
          </div>
          <div className="mt-4 rounded-2xl bg-white p-4 text-left">
            <p>Skill baru: ✓ {mission.ican}</p>
            <p className="mt-1">+{mission.xp} XP · +{mission.coins} Fun Coins</p>
            {user.lastMystery && <p className="mt-1 text-sm">Mystery: {user.lastMystery}</p>}
            {unlocked.length > 0 && <p className="mt-2 text-sm">Badge: {unlocked.join(", ")}</p>}
          </div>
          <button className="mt-6 w-full rounded-2xl bg-[var(--accent)] py-4 text-white" onClick={() => router.push("/home")}>
            Kembali ke Home
          </button>
        </section>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl bg-white p-3">
      <p className="text-xs text-[var(--muted)]">{label}</p>
      <p className="text-xl font-semibold">{value}</p>
    </div>
  );
}

function PhraseStep({
  mission,
  index,
  mode,
  onNext,
}: {
  mission: Mission;
  index: number;
  mode: "phrase" | "listen";
  onNext: () => void;
}) {
  const p = mission.phrases[index];
  return (
    <section className="mt-8 text-center">
      <p className="text-xs uppercase tracking-widest text-[var(--muted)]">{mode === "listen" ? "Hear" : "See"}</p>
      <p className="japanese mt-6 text-4xl leading-relaxed">{p.jp}</p>
      <p className="mt-3 text-lg text-[var(--muted)]">{p.romaji}</p>
      <p className="mt-1">{p.id}</p>
      <div className="flex justify-center">
        <SpeakButton text={p.jp} />
      </div>
      <button className="mt-10 w-full rounded-2xl bg-[var(--accent)] py-4 text-white" onClick={onNext}>
        Lanjut
      </button>
    </section>
  );
}

function SpeakStep({
  mission,
  index,
  onNext,
}: {
  mission: Mission;
  index: number;
  onNext: (score: number) => void;
}) {
  const p = mission.phrases[index];
  const [heard, setHeard] = useState("");
  const [typed, setTyped] = useState("");
  const [listening, setListening] = useState(false);
  const support = detectSpeech();

  const listen = () => {
    const rec = createRecognizer();
    if (!rec) return;
    setListening(true);
    rec.onresult = (ev) => {
      const t = ev.results[0][0].transcript;
      setHeard(t);
      setListening(false);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  };

  return (
    <section className="mt-6 text-center">
      <p className="text-xs uppercase tracking-widest text-[var(--muted)]">Speak</p>
      <p className="japanese mt-4 text-3xl">{p.jp}</p>
      <p className="text-[var(--muted)]">{p.romaji}</p>
      <SpeakButton text={p.jp} />
      <div className="mt-8 flex flex-col items-center">
        {support.stt ? (
          <button onClick={listen} className={`flex h-24 w-24 items-center justify-center rounded-full bg-[var(--accent)] text-3xl text-white ${listening ? "mic-pulse" : ""}`}>
            🎤
          </button>
        ) : (
          <p className="text-sm text-[var(--muted)]">Voice recognition belum tersedia. Ketik frase ini.</p>
        )}
        <input value={typed} onChange={(e) => setTyped(e.target.value)} className="mt-4 w-full rounded-2xl border border-[var(--line)] px-4 py-3" placeholder="Ketik jika perlu" />
        <button
          className="mt-3 w-full rounded-2xl bg-[var(--ink)] py-3 text-white"
          onClick={() => onNext(scoreSpeech(typed || heard, [p.jp, p.romaji], p.jp))}
        >
          Kirim
        </button>
        {heard && <p className="mt-2 text-sm">Terdengar: {heard}</p>}
      </div>
    </section>
  );
}

function PatternStep({ id, onNext }: { id: string; onNext: () => void }) {
  const p = patternById[id];
  if (!p) return <button onClick={onNext}>Lanjut</button>;
  return (
    <section className="mt-6">
      <p className="text-xs uppercase tracking-widest text-[var(--accent)]">Pattern</p>
      <h2 className="mt-2 text-2xl font-semibold">{p.title}</h2>
      <p className="japanese mt-2 text-xl">{p.pattern}</p>
      <p className="mt-2">{p.meaning}</p>
      <p className="mt-1 text-sm text-[var(--muted)]">{p.when}</p>
      <div className="mt-4 space-y-3">
        {p.examples.map((e) => (
          <div key={e.jp} className="rounded-2xl bg-white p-4">
            <p className="japanese text-lg">{e.jp}</p>
            <p className="text-sm text-[var(--muted)]">{e.romaji}</p>
            <p className="text-sm">{e.id}</p>
            <SpeakButton text={e.jp} compact />
          </div>
        ))}
      </div>
      <button className="mt-6 w-full rounded-2xl bg-[var(--ink)] py-4 text-white" onClick={onNext}>
        Lanjut
      </button>
    </section>
  );
}

export function VocabPreview({ ids }: { ids: string[] }) {
  const items = useMemo(() => ids.map((id) => vocabById[id]).filter(Boolean), [ids]);
  return (
    <ul className="space-y-2">
      {items.map((v) => (
        <li key={v.id} className="flex items-center justify-between rounded-2xl bg-white px-3 py-2">
          <span className="japanese">{v.jp}</span>
          <span className="text-sm text-[var(--muted)]">{v.meaning}</span>
        </li>
      ))}
    </ul>
  );
}
