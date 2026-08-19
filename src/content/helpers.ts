import type { LessonStep, Mission, QuizQuestion, RoleplayScenario } from "./types";

export function missionSteps(mission: Mission): LessonStep[] {
  const steps: LessonStep[] = [{ type: "intro", title: mission.titleId, body: mission.description }];
  mission.phrases.forEach((_, i) => {
    steps.push({ type: "phrase", phraseIndex: i });
    steps.push({ type: "listen", phraseIndex: i });
    steps.push({ type: "speak", phraseIndex: i });
  });
  const play = mission.quiz.find((q) => q.type === "match" || q.type === "arrange");
  if (play) steps.push({ type: play.type === "match" ? "match" : "arrange", question: play });
  if (mission.cultureTip) steps.push({ type: "culture" });
  if (mission.patternIds[0]) steps.push({ type: "pattern", patternId: mission.patternIds[0] });
  if (mission.roleplay) steps.push({ type: "roleplay" });
  steps.push({ type: "quiz" });
  steps.push({ type: "reward" });
  return steps;
}

export function mcq(id: string, prompt: string, options: string[], answer: string, explanation?: string): QuizQuestion {
  return { id, type: "mcq", prompt, options, answer, explanation };
}

export function listen(id: string, audioText: string, options: string[], answer: string, explanation?: string): QuizQuestion {
  return { id, type: "listen", prompt: "Dengarkan, lalu pilih arti yang tepat.", audioText, options, answer, explanation };
}

export function arrange(id: string, prompt: string, tokens: string[], answer: string[], explanation?: string): QuizQuestion {
  return { id, type: "arrange", prompt, tokens, answer, explanation };
}

export function fill(id: string, prompt: string, promptJp: string, options: string[], answer: string, explanation?: string): QuizQuestion {
  return { id, type: "fill", prompt, promptJp, options, answer, explanation };
}

export function tf(id: string, prompt: string, answer: "Benar" | "Salah", explanation?: string): QuizQuestion {
  return { id, type: "truefalse", prompt, options: ["Benar", "Salah"], answer, explanation };
}

export function translate(id: string, prompt: string, options: string[], answer: string, explanation?: string): QuizQuestion {
  return { id, type: "translate", prompt, options, answer, explanation };
}

export function match(id: string, prompt: string, pairs: { left: string; right: string }[]): QuizQuestion {
  return { id, type: "match", prompt, pairs, answer: pairs.map((p) => p.right) };
}

export function rp(partial: RoleplayScenario): RoleplayScenario {
  return partial;
}
