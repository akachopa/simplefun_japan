"use client";

import Link from "next/link";
import { AppShell } from "@/components/Shell";
import { achievements, missions } from "@/content";
import { useStore } from "@/lib/store";
import { levelFromXp } from "@/lib/gamification";

export default function ProfilePage() {
  const { user, reset } = useStore();
  const lv = levelFromXp(user.xp);
  const words = Object.keys(user.vocab).length;
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold">{user.name || "Traveler"}</h1>
      <p className="text-sm text-[var(--muted)]">
        {lv.title} · Level {lv.level}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Card label="XP" value={user.xp} />
        <Card label="Streak" value={user.streak} />
        <Card label="Misi" value={user.completedMissions.length} />
        <Card label="Kata" value={words} />
        <Card label="Speaking menit" value={Math.round(user.speakingSeconds / 60)} />
        <Card label="Roleplay" value={user.roleplays} />
      </div>
      <section className="mt-5">
        <h2 className="font-medium">I Can</h2>
        <ul className="mt-2 text-sm">
          {missions.map((m) => (
            <li key={m.id} className={user.icans.includes(m.ican) ? "" : "text-[var(--muted)]"}>
              {user.icans.includes(m.ican) ? "✓" : "○"} {m.ican}
            </li>
          ))}
        </ul>
      </section>
      <Link href="/achievements" className="mt-4 block rounded-2xl bg-white px-4 py-3">
        Achievements {user.achievements.length}/{achievements.length}
      </Link>
      <Link href="/plus" className="mt-2 block rounded-2xl bg-white px-4 py-3">
        {user.isPlus ? "Simple Plus aktif" : "Upgrade Simple Plus"}
      </Link>
      <Link href="/patterns" className="mt-2 block rounded-2xl bg-white px-4 py-3 text-sm">
        Grammar Pattern Library
      </Link>
      <Link href="/admin" className="mt-2 block rounded-2xl bg-white px-4 py-3 text-sm">
        Lihat bank materi & soal (CMS)
      </Link>
      <button className="mt-6 text-sm text-[var(--muted)]" onClick={reset}>
        Reset progress
      </button>
    </AppShell>
  );
}

function Card({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl bg-white p-3">
      <p className="text-xs text-[var(--muted)]">{label}</p>
      <p className="text-xl font-semibold">{value}</p>
    </div>
  );
}
