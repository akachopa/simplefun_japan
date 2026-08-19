"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { speakJapanese } from "@/lib/speech";
import { useEffect } from "react";

export default function LandingPage() {
  const { user, ready } = useStore();
  const router = useRouter();
  useEffect(() => {
    if (ready && user.onboarded) router.replace("/home");
  }, [ready, user.onboarded, router]);

  return (
    <main className="min-h-dvh px-5 pb-10 pt-8">
      <p className="text-sm tracking-wide text-[var(--accent)]">Simple Fun · Japanese</p>
      <h1 className="mt-6 text-4xl font-semibold leading-tight">
        Speak Japanese.
        <br />
        Simple. Fun.
      </h1>
      <p className="mt-4 text-[var(--muted)]">
        Belajar Bahasa Jepang lewat percakapan nyata, misi singkat, dan roleplay. Bukan bab grammar yang panjang.
      </p>

      <div className="mt-8 rounded-3xl bg-white p-5">
        <p className="japanese text-3xl">こんにちは！</p>
        <p className="mt-1 text-sm text-[var(--muted)]">Konnichiwa · Halo</p>
        <button
          className="mt-4 rounded-full bg-[var(--accent)] px-4 py-2 text-sm text-white"
          onClick={() => speakJapanese("こんにちは")}
        >
          🔊 Coba Speaking
        </button>
      </div>

      <div className="mt-6 grid gap-3">
        {["Misi nyata 5–10 menit", "Dengar → Bicara → Roleplay", "Tes di setiap misi", "XP, streak, dan I Can progress"].map((t) => (
          <div key={t} className="rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm">
            {t}
          </div>
        ))}
      </div>

      <Link href="/onboarding" className="mt-8 block rounded-2xl bg-[var(--accent)] py-4 text-center font-medium text-white">
        Mulai Gratis
      </Link>
      <Link href="/demo" className="mt-3 block rounded-2xl border border-[var(--line)] py-4 text-center">
        Try Japanese Now
      </Link>
      <Link href="/login" className="mt-3 block text-center text-sm text-[var(--muted)]">
        Sudah punya akun? Masuk
      </Link>
      <p className="mt-6 text-center text-xs text-[var(--muted)]">japan.simplefun.id · Simple Free cukup untuk kebiasaan harian</p>
    </main>
  );
}
