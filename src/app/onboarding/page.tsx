"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { goals } from "@/content";
import type { DailyMinutes, ExperienceLevel, GoalId, TargetDays } from "@/content/types";
import { useStore } from "@/lib/store";

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("Ria");
  const [selected, setSelected] = useState<GoalId[]>(["traveling"]);
  const [target, setTarget] = useState<TargetDays>(90);
  const [mins, setMins] = useState<DailyMinutes>(10);
  const [exp, setExp] = useState<ExperienceLevel>("new");
  const { save } = useStore();
  const router = useRouter();

  const toggle = (id: GoalId) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const finishProfile = () => {
    save({ name, goals: selected, targetDays: target, dailyMinutes: mins, experience: exp });
    router.push("/placement");
  };

  return (
    <main className="min-h-dvh px-5 py-8">
      <p className="text-xs uppercase tracking-widest text-[var(--muted)]">Onboarding {step + 1}/5</p>
      {step === 0 && (
        <>
          <h1 className="mt-4 text-3xl font-semibold">Siapa namamu?</h1>
          <input value={name} onChange={(e) => setName(e.target.value)} className="mt-6 w-full rounded-2xl border border-[var(--line)] px-4 py-3" />
        </>
      )}
      {step === 1 && (
        <>
          <h1 className="mt-4 text-3xl font-semibold">Mau bisa Bahasa Jepang untuk apa?</h1>
          <div className="mt-5 grid grid-cols-2 gap-2">
            {goals.map((g) => (
              <button
                key={g.id}
                onClick={() => toggle(g.id)}
                className={`rounded-2xl border p-3 text-left ${selected.includes(g.id) ? "border-[var(--accent)] bg-red-50" : "border-[var(--line)] bg-white"}`}
              >
                <p className="font-medium">{g.label}</p>
                <p className="text-xs text-[var(--muted)]">{g.desc}</p>
              </button>
            ))}
          </div>
        </>
      )}
      {step === 2 && (
        <>
          <h1 className="mt-4 text-3xl font-semibold">Targetmu?</h1>
          <div className="mt-5 space-y-2">
            {([7, 30, 90, 180] as TargetDays[]).map((d) => (
              <button key={d} onClick={() => setTarget(d)} className={`w-full rounded-2xl border px-4 py-3 text-left ${target === d ? "border-[var(--accent)] bg-red-50" : "border-[var(--line)] bg-white"}`}>
                {d === 180 ? "6 bulan" : `${d} hari`}
              </button>
            ))}
          </div>
        </>
      )}
      {step === 3 && (
        <>
          <h1 className="mt-4 text-3xl font-semibold">Komitmen harian</h1>
          <p className="text-sm text-[var(--muted)]">Rekomendasi: 10 menit.</p>
          <div className="mt-5 grid grid-cols-2 gap-2">
            {([5, 10, 15, 20] as DailyMinutes[]).map((m) => (
              <button key={m} onClick={() => setMins(m)} className={`rounded-2xl border py-4 ${mins === m ? "border-[var(--accent)] bg-red-50" : "border-[var(--line)] bg-white"}`}>
                {m} menit
              </button>
            ))}
          </div>
        </>
      )}
      {step === 4 && (
        <>
          <h1 className="mt-4 text-3xl font-semibold">Pengalaman Jepang</h1>
          <div className="mt-5 space-y-2">
            {(
              [
                ["new", "Saya benar-benar baru"],
                ["little", "Sedikit tahu"],
                ["simple", "Bisa percakapan sederhana"],
                ["serious", "Pernah belajar serius"],
              ] as [ExperienceLevel, string][]
            ).map(([id, label]) => (
              <button key={id} onClick={() => setExp(id)} className={`w-full rounded-2xl border px-4 py-3 text-left ${exp === id ? "border-[var(--accent)] bg-red-50" : "border-[var(--line)] bg-white"}`}>
                {label}
              </button>
            ))}
          </div>
        </>
      )}
      <button
        className="mt-8 w-full rounded-2xl bg-[var(--accent)] py-4 text-white"
        onClick={() => (step < 4 ? setStep(step + 1) : finishProfile())}
      >
        Lanjut
      </button>
    </main>
  );
}
