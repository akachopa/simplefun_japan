"use client";

import Link from "next/link";
import { missions, stages } from "@/content";
import { useStore } from "@/lib/store";

export default function JourneyReadyPage() {
  const { user } = useStore();
  const start = user.experience === "serious" || user.placementScore >= 70 ? 7 : 1;
  const first = missions[start - 1];
  return (
    <main className="min-h-dvh px-5 py-8">
      <p className="japanese text-2xl">日本語の冒険、スタート。</p>
      <h1 className="mt-3 text-3xl font-semibold">Japanese Adventure kamu dimulai.</h1>
      <p className="mt-2 text-[var(--muted)]">Halo {user.name || "teman"}. Target: Tokyo Travel Ready.</p>
      <p className="mt-1 text-sm">Placement: {user.placementScore}. {user.placementScore >= 70 ? "Kamu mulai lebih dekat ke survival missions." : "Kita mulai dari sapaan."}</p>
      <ol className="mt-6 space-y-3">
        {stages.map((s) => (
          <li key={s.id} className="rounded-2xl bg-white p-4">
            <p className="text-xs text-[var(--accent)]">Stage {s.number}</p>
            <p className="font-medium">{s.title}</p>
            <p className="text-sm text-[var(--muted)]">{s.titleId}</p>
          </li>
        ))}
      </ol>
      <Link href={`/mission/${first.id}`} className="mt-8 block rounded-2xl bg-[var(--accent)] py-4 text-center text-white">
        First Mission: {first.title}
      </Link>
    </main>
  );
}
