"use client";

import { useRouter } from "next/navigation";
import { placementTest } from "@/content";
import { QuizEngine } from "@/components/QuizEngine";
import { useStore } from "@/lib/store";

export default function PlacementPage() {
  const { save } = useStore();
  const router = useRouter();
  return (
    <main className="min-h-dvh px-5 py-8">
      <h1 className="mb-2 text-2xl font-semibold">Quick Placement</h1>
      <p className="mb-6 text-sm text-[var(--muted)]">Maksimal 10 soal. Listening, kosakata, dan kalimat dasar.</p>
      <QuizEngine
        title="Placement"
        questions={placementTest}
        onDone={(score) => {
          save({ placementScore: score, onboarded: true });
          router.push("/journey-ready");
        }}
      />
    </main>
  );
}
