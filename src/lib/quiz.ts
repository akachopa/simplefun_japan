import type { QuizQuestion } from "@/content/types";

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function isCorrect(q: QuizQuestion, value: string | string[]): boolean {
  if (q.type === "match" && q.pairs) {
    const expected = q.pairs.map((p) => `${p.left}::${p.right}`).sort().join("|");
    const got = [...(value as string[])].sort().join("|");
    return expected === got;
  }
  if (Array.isArray(q.answer)) {
    const a = q.answer.join("|");
    const b = (value as string[]).join("|");
    return a === b;
  }
  return String(value).trim() === String(q.answer).trim();
}

export function percent(correct: number, total: number) {
  if (!total) return 0;
  return Math.round((correct / total) * 100);
}
