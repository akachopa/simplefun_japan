"use client";

import Link from "next/link";
import { AppShell } from "@/components/Shell";
import { missions, stages, stageTests } from "@/content";
import { useStore } from "@/lib/store";

export default function JourneyPage() {
  const { user } = useStore();
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold">Tokyo Adventure</h1>
      <p className="text-sm text-[var(--muted)]">Airport → Train → Hotel → Restaurant → Friend → Survivor</p>
      <div className="mt-5 space-y-6">
        {stages.map((stage) => {
          const list = missions.filter((m) => m.stageId === stage.id);
          const done = list.filter((m) => user.completedMissions.includes(m.id)).length;
          return (
            <section key={stage.id}>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs text-[var(--accent)]">Stage {stage.number}</p>
                  <h2 className="text-lg font-semibold">{stage.title}</h2>
                </div>
                <p className="text-xs text-[var(--muted)]">
                  {done}/{list.length}
                </p>
              </div>
              <ol className="mt-2 space-y-2">
                {list.map((m, idx) => {
                  const locked = idx > 0 && !user.completedMissions.includes(list[idx - 1].id) && !user.completedMissions.includes(m.id);
                  const complete = user.completedMissions.includes(m.id);
                  return (
                    <li key={m.id}>
                      <Link
                        href={locked ? "#" : `/mission/${m.id}`}
                        className={`block rounded-2xl px-4 py-3 ${locked ? "bg-[var(--line)] text-[var(--muted)]" : "bg-white"}`}
                      >
                        <p className="text-sm font-medium">
                          {complete ? "✓ " : locked ? "○ " : "▶ "}
                          {m.number}. {m.title}
                        </p>
                        <p className="text-xs text-[var(--muted)]">{m.titleId} · {m.minutes} min</p>
                      </Link>
                    </li>
                  );
                })}
              </ol>
              {done === list.length && stageTests[stage.id] && (
                <Link href={`/test/stage/${stage.id}`} className="mt-2 block rounded-2xl bg-[var(--ink)] py-3 text-center text-sm text-white">
                  Stage Test: {stage.titleId}
                </Link>
              )}
            </section>
          );
        })}
      </div>
    </AppShell>
  );
}
