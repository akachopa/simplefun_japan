"use client";

import Link from "next/link";
import { useMemo } from "react";
import { AppShell } from "@/components/Shell";
import { missions, quests } from "@/content";
import { useStore } from "@/lib/store";
import { levelFromXp } from "@/lib/gamification";

export default function HomePage() {
  const { user } = useStore();
  const lv = levelFromXp(user.xp);
  const nextMission = missions.find((m) => !user.completedMissions.includes(m.id)) ?? missions[0];
  const daily = quests.filter((q) => q.type === "daily");

  const greeting = useMemo(() => {
    const h = new Date().getHours();
    if (h < 11) return "おはようございます";
    if (h < 18) return "こんにちは";
    return "こんばんは";
  }, []);

  return (
    <AppShell>
      <header className="flex items-start justify-between">
        <div>
          <p className="japanese text-sm text-[var(--accent)]">{greeting}</p>
          <h1 className="text-2xl font-semibold">{user.name || "Traveler"}</h1>
        </div>
        <Link href="/profile" className="rounded-full bg-white px-3 py-1 text-sm">
          Lv {lv.level}
        </Link>
      </header>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <Mini label="Streak" value={`🔥 ${user.streak}`} />
        <Mini label="XP" value={`${user.xp}`} />
        <Mini label="Coins" value={`${user.coins}`} />
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--line)]">
        <div className="h-full bg-[var(--accent)]" style={{ width: `${lv.progress * 100}%` }} />
      </div>
      <p className="mt-1 text-xs text-[var(--muted)]">
        {lv.title} · {user.xp}/{lv.nextXp} XP
      </p>

      <section className="mt-5 rounded-3xl bg-[var(--accent)] p-5 text-white">
        <p className="text-xs uppercase tracking-widest text-white/70">Today&apos;s Mission</p>
        <h2 className="mt-1 text-2xl font-semibold">{nextMission.title}</h2>
        <p className="text-sm text-white/80">{nextMission.titleId}</p>
        <p className="mt-2 text-sm">
          {nextMission.minutes} min · +{nextMission.xp} XP · +{nextMission.coins} coins
        </p>
        <Link href={`/mission/${nextMission.id}`} className="mt-4 block rounded-2xl bg-white py-3 text-center font-medium text-[var(--accent)]">
          Start Mission
        </Link>
      </section>

      <Link href="/speak" className="mt-3 block rounded-2xl border border-[var(--line)] bg-white py-4 text-center font-medium">
        Speak Japanese Now
      </Link>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <Link href="/quick" className="rounded-2xl bg-white p-4">
          <p className="font-medium">2-Minute Japanese</p>
          <p className="text-xs text-[var(--muted)]">Micro session</p>
        </Link>
        <Link href="/backpack" className="rounded-2xl bg-white p-4">
          <p className="font-medium">Review 5 Words</p>
          <p className="text-xs text-[var(--muted)]">{Object.keys(user.vocab).length} di backpack</p>
        </Link>
      </div>

      <section className="mt-5">
        <h3 className="font-medium">Daily Quest</h3>
        <ul className="mt-2 space-y-2">
          {daily.map((q) => (
            <li key={q.id} className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm">
              <span>{q.title}</span>
              <span className="text-[var(--muted)]">+{q.xp} XP</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-5">
        <h3 className="font-medium">You can now</h3>
        <ul className="mt-2 space-y-1 text-sm">
          {user.icans.length === 0 && <li className="text-[var(--muted)]">Selesaikan misi pertama untuk membuka skill.</li>}
          {user.icans.map((s) => (
            <li key={s}>✓ {s}</li>
          ))}
        </ul>
      </section>
    </AppShell>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white p-3">
      <p className="text-[10px] uppercase tracking-wide text-[var(--muted)]">{label}</p>
      <p className="font-semibold">{value}</p>
    </div>
  );
}
