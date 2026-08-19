"use client";

export type SpeechSupport = {
  tts: boolean;
  stt: boolean;
};

export function detectSpeech(): SpeechSupport {
  if (typeof window === "undefined") return { tts: false, stt: false };
  const tts = "speechSynthesis" in window;
  const stt = "SpeechRecognition" in window || "webkitSpeechRecognition" in window;
  return { tts, stt };
}

export function speakJapanese(text: string, rate = 1) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ja-JP";
  u.rate = rate;
  const voices = window.speechSynthesis.getVoices();
  const ja = voices.find((v) => v.lang.toLowerCase().startsWith("ja"));
  if (ja) u.voice = ja;
  window.speechSynthesis.speak(u);
}

export function stopSpeak() {
  if (typeof window === "undefined") return;
  window.speechSynthesis?.cancel();
}

type Recog = {
  start: () => void;
  stop: () => void;
  abort: () => void;
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((ev: { results: { [i: number]: { [j: number]: { transcript: string } } } }) => void) | null;
  onerror: ((ev: { error: string }) => void) | null;
  onend: (() => void) | null;
};

export function createRecognizer(): Recog | null {
  if (typeof window === "undefined") return null;
  const Ctor =
    (window as Window & { SpeechRecognition?: new () => Recog; webkitSpeechRecognition?: new () => Recog })
      .SpeechRecognition ||
    (window as Window & { webkitSpeechRecognition?: new () => Recog }).webkitSpeechRecognition;
  if (!Ctor) return null;
  const rec = new Ctor();
  rec.lang = "ja-JP";
  rec.interimResults = false;
  rec.continuous = false;
  return rec;
}

export function normalizeJa(text: string) {
  return text
    .toLowerCase()
    .replace(/[。、！？!?,.\s]/g, "")
    .replace(/ー/g, "");
}

export function scoreSpeech(heard: string, keywords: string[] = [], expected = "") {
  const n = normalizeJa(heard);
  const exp = normalizeJa(expected);
  if (!n) return 0;
  if (exp && (n.includes(exp) || exp.includes(n))) return 95;
  const hits = keywords.filter((k) => n.includes(normalizeJa(k))).length;
  if (keywords.length && hits === keywords.length) return 88;
  if (hits > 0) return Math.min(80, 40 + hits * 20);
  if (n.length >= 2) return 45;
  return 20;
}
