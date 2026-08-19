"use client";

import { AppShell } from "@/components/Shell";
import { useStore } from "@/lib/store";

export default function PlusPage() {
  const { user, save } = useStore();
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold">Simple Plus</h1>
      <p className="mt-2 text-[var(--muted)]">Belajar lebih bebas. Harga hemat, bukan pay-to-win.</p>
      <div className="mt-5 rounded-3xl bg-white p-5">
        <p className="text-3xl font-semibold">Rp19.000<span className="text-base font-normal">/bulan</span></p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
          <li>Unlimited missions</li>
          <li>Lebih banyak AI roleplay</li>
          <li>Full adventure + boss</li>
          <li>Coach & mistake review</li>
        </ul>
        {user.isPlus ? (
          <p className="mt-4 font-medium text-emerald-700">Plus aktif.</p>
        ) : (
          <button className="mt-5 w-full rounded-2xl bg-[var(--accent)] py-3 text-white" onClick={() => save({ isPlus: true })}>
            Upgrade Simple Plus
          </button>
        )}
        <p className="mt-3 text-center text-xs text-[var(--muted)]">Lanjut gratis tetap bisa: review, listening, TTS.</p>
      </div>
    </AppShell>
  );
}
