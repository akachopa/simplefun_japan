"use client";

import { useMemo, useState } from "react";
import { vocabulary } from "@/content";
import { useStore } from "@/lib/store";
import { speakJapanese } from "@/lib/speech";
import { useRouter } from "next/navigation";

export default function QuickPage() {
  const { user, addVocab, save, markActive } = useStore();
  const ids = Object.keys(user.vocab);
  const pack = useMemo(() => {
    const pool = ids.length ? vocabulary.filter((v) => ids.includes(v.id)) : vocabulary.slice(0, 30);
    return pool.slice(0, 3);
  }, [ids]);
  const [i, setI] = useState(0);
  const v = pack[i];
  const router = useRouter();

  if (!v) return null;
  return (
    <main className="min-h-dvh px-5 py-8 text-center">
      <p className="text-xs uppercase tracking-widest text-[var(--accent)]">2-Minute Japanese</p>
      <p className="mt-2 text-sm text-[var(--muted)]">{i + 1}/3</p>
      <p className="japanese mt-10 text-4xl">{v.jp}</p>
      <p className="mt-2">{v.romaji}</p>
      <p>{v.meaning}</p>
      <button className="mt-6 rounded-full bg-[var(--accent)] px-4 py-2 text-white" onClick={() => speakJapanese(v.jp)}>
        🔊
      </button>
      <button
        className="mt-10 w-full rounded-2xl bg-[var(--ink)] py-4 text-white"
        onClick={() => {
          addVocab([v.id], true);
          if (i + 1 >= pack.length) {
            save({ xp: user.xp + 12, coins: user.coins + 5 });
            markActive();
            router.push("/home");
          } else setI(i + 1);
        }}
      >
        Sudah ingat
      </button>
    </main>
  );
}
