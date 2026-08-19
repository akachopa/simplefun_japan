import { achievements, levels, missions } from "@/content";

export function levelFromXp(xp: number) {
  let current = levels[0];
  let next = levels[1] ?? levels[0];
  for (let i = 0; i < levels.length; i++) {
    if (xp >= levels[i].xp) {
      current = levels[i];
      next = levels[i + 1] ?? levels[i];
    }
  }
  const span = Math.max(1, next.xp - current.xp);
  const into = Math.min(span, Math.max(0, xp - current.xp));
  return { ...current, nextXp: next.xp, progress: into / span, nextTitle: next.title };
}

export function todayKey(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

export function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return todayKey(d);
}

export function unlockAchievements(state: {
  completedMissions: string[];
  xp: number;
  streak: number;
  vocabCount: number;
  speakingSeconds: number;
  roleplays: number;
  lastQuiz: number;
  spoke: boolean;
  placementDone: boolean;
}) {
  const have: string[] = [];
  const ids = new Set(state.completedMissions);
  if (state.spoke) have.push("first-word", "first-voice", "i-spoke");
  if (state.completedMissions.length >= 1) have.push("first-mission");
  if (state.roleplays >= 1) have.push("first-conversation");
  if (state.completedMissions.length >= 5) have.push("missions-5");
  if (state.completedMissions.length >= 10) have.push("missions-10");
  if (state.completedMissions.length >= 30) have.push("missions-30");
  if (state.streak >= 3) have.push("streak-3");
  if (state.streak >= 7) have.push("streak-7");
  if (state.streak >= 30) have.push("streak-30");
  if (state.vocabCount >= 50) have.push("words-50");
  if (state.vocabCount >= 100) have.push("words-100");
  if (state.vocabCount >= 300) have.push("words-300");
  if (ids.has("order-ramen")) have.push("restaurant-hero");
  if (ids.has("buy-train-ticket") || ids.has("find-train")) have.push("train-master");
  if (ids.has("tokyo-survivor")) have.push("tokyo-survivor");
  if (state.lastQuiz >= 90) have.push("pronunciation-star");
  if (state.speakingSeconds >= 300) have.push("speaker-5");
  if (state.speakingSeconds >= 600) have.push("speaker-10");
  if (state.lastQuiz === 100) have.push("quiz-ace");
  if (state.placementDone) have.push("placement-done");
  if (missions.filter((m) => m.stageId === "say-something").every((m) => ids.has(m.id))) have.push("stage-1");
  if (missions.filter((m) => m.stageId === "survive").every((m) => ids.has(m.id))) have.push("stage-2");
  if (missions.filter((m) => m.stageId === "connect").every((m) => ids.has(m.id))) have.push("stage-3");
  if (ids.has("order-coffee")) have.push("coffee-order");
  if (ids.has("check-into-hotel")) have.push("hotel-checkin");
  if (ids.has("emergency")) have.push("emergency-ready");
  if (ids.has("make-friend")) have.push("friend-maker");
  return achievements.filter((a) => have.includes(a.id)).map((a) => a.id);
}

export const mysteryRewards = [
  { type: "coins", value: 10, label: "+10 Fun Coins" },
  { type: "xp", value: 15, label: "+15 XP" },
  { type: "coins", value: 25, label: "+25 Fun Coins" },
  { type: "phrase", value: 0, label: "Frase spesial: がんばって" },
  { type: "freeze", value: 1, label: "Streak Freeze" },
];
