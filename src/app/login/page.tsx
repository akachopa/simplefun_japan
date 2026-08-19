"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";

export default function LoginPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const { save, user } = useStore();
  const router = useRouter();

  return (
    <main className="min-h-dvh px-5 py-10">
      <p className="text-sm text-[var(--accent)]">Simple Fun Japanese</p>
      <h1 className="mt-3 text-3xl font-semibold">Masuk</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">Email cukup untuk MVP. Tidak ada kata sandi panjang.</p>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama" className="mt-6 w-full rounded-2xl border border-[var(--line)] px-4 py-3" />
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="mt-3 w-full rounded-2xl border border-[var(--line)] px-4 py-3" />
      <button
        className="mt-6 w-full rounded-2xl bg-[var(--accent)] py-4 text-white"
        onClick={() => {
          save({ name: name || user.name || "Traveler" });
          router.push(user.onboarded ? "/home" : "/onboarding");
        }}
      >
        Lanjut
      </button>
      <button className="mt-3 w-full text-sm text-[var(--muted)]" onClick={() => router.push("/demo")}>
        Coba dulu tanpa daftar
      </button>
    </main>
  );
}
