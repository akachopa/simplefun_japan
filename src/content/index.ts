import type { Mission, QuizQuestion } from "./types";
import { stage1Missions } from "./missions/stage1";
import { stage2Missions } from "./missions/stage2";
import { stage3Missions } from "./missions/stage3";
import { missionSteps } from "./helpers";

export { vocabulary, vocabById } from "./vocabulary";
export { patterns, patternById } from "./patterns";
export { stages, characters, achievements, quests, levels, goals } from "./meta";
export { placementTest, stageTests } from "./tests";
export type * from "./types";

export const missions: Mission[] = [...stage1Missions, ...stage2Missions, ...stage3Missions].map((m) => ({
  ...m,
  skills: m.skills.filter((s) =>
    ["speaking", "listening", "vocabulary", "reading", "pronunciation", "grammar", "kanji"].includes(s)
  ) as Mission["skills"],
  steps: m.steps.length ? m.steps : missionSteps(m),
}));

export const missionById = Object.fromEntries(missions.map((m) => [m.id, m]));

export function missionsByStage(stageId: string) {
  return missions.filter((m) => m.stageId === stageId);
}

export function quizFor(mission: Mission): QuizQuestion[] {
  return mission.quiz;
}
