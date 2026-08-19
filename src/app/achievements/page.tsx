"use client";

import { AppShell } from "@/components/Shell";
import { achievements } from "@/content";
import { useStore } from "@/lib/store";

export default function AchievementsPage() {
  const { user } = useStore();
  const cats = Array.from(new Set(achievements.map((a) => a.category)));
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold">Achievement Gallery</h1>
      {cats.map((c) => (
        <section key={c} className="mt-4">
          <h2 className="text-sm uppercase tracking-wide text-[var(--muted)]">{c}</h2>
          <ul className="mt-2 grid grid-cols-2 gap-2">
            {achievements
              .filter((a) => a.category === c)
              .map((a) => {
                const on = user.achievements.includes(a.id);
                return (
                  <li key={a.id} className={`rounded-2xl p-3 ${on ? "bg-white" : "bg-[var(--line)] text-[var(--muted)]"}`}>
                    <p className="text-lg">{a.icon}</p>
                    <p className="text-sm font-medium">{a.title}</p>
                    <p className="text-xs">{a.description}</p>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}
    </AppShell>
  );
}
