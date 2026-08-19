"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { stageTests, stages } from "@/content";
import { QuizEngine } from "@/components/QuizEngine";
import { useStore } from "@/lib/store";

export default function StageTestPage({ params }: { params: Promise<{ stageId: string }> }) {
  const { stageId } = use(params);
  const qs = stageTests[stageId];
  const stage = stages.find((s) => s.id === stageId);
  const { save, user } = useStore();
  const router = useRouter();
  if (!qs) return <p className="p-6">Tes tidak ada.</p>;
  return (
    <main className="min-h-dvh px-5 py-8">
      <h1 className="mb-1 text-2xl font-semibold">Stage Test</h1>
      <p className="mb-5 text-sm text-[var(--muted)]">{stage?.title}</p>
      <QuizEngine
        title="Stage test"
        questions={qs}
        onDone={(score) => {
          save({ xp: user.xp + Math.round(score / 2), coins: user.coins + 20 });
          router.push("/journey");
        }}
      />
    </main>
  );
}
