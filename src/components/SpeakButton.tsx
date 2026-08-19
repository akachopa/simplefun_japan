"use client";

import { useState } from "react";
import { speakJapanese, stopSpeak } from "@/lib/speech";

export function SpeakButton({ text, compact }: { text: string; compact?: boolean }) {
  const [slow, setSlow] = useState(false);
  return (
    <div className={`flex items-center gap-2 ${compact ? "" : "mt-3"}`}>
      <button
        type="button"
        onClick={() => speakJapanese(text, slow ? 0.65 : 1)}
        className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white"
      >
        🔊 Speak
      </button>
      <button
        type="button"
        onClick={() => {
          setSlow((s) => !s);
          speakJapanese(text, !slow ? 0.65 : 1);
        }}
        className="rounded-full border border-[var(--line)] px-3 py-2 text-xs text-[var(--muted)]"
      >
        {slow ? "Slow" : "Normal"}
      </button>
      <button type="button" onClick={stopSpeak} className="text-xs text-[var(--muted)]">
        Stop
      </button>
    </div>
  );
}
