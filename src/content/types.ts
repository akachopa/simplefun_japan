export type Skill =
  | "speaking"
  | "listening"
  | "vocabulary"
  | "reading"
  | "pronunciation"
  | "grammar"
  | "kanji";

export type VocabCategory =
  | "expressions"
  | "people"
  | "numbers"
  | "time"
  | "travel"
  | "food"
  | "shopping"
  | "hotel"
  | "places"
  | "emergency"
  | "work"
  | "hobbies"
  | "verbs"
  | "adjectives"
  | "culture";

export type StepType =
  | "intro"
  | "phrase"
  | "listen"
  | "repeat"
  | "speak"
  | "mcq"
  | "arrange"
  | "match"
  | "fill"
  | "culture"
  | "pattern"
  | "roleplay"
  | "quiz"
  | "reward";

export type QuizType =
  | "mcq"
  | "listen"
  | "match"
  | "arrange"
  | "fill"
  | "truefalse"
  | "translate";

export interface Phrase {
  jp: string;
  romaji: string;
  id: string;
  note?: string;
}

export interface Vocabulary {
  id: string;
  jp: string;
  kana: string;
  romaji: string;
  meaning: string;
  category: VocabCategory;
  exampleJp?: string;
  exampleRomaji?: string;
  exampleId?: string;
}

export interface GrammarPattern {
  id: string;
  title: string;
  pattern: string;
  meaning: string;
  when: string;
  examples: Phrase[];
}

export interface QuizQuestion {
  id: string;
  type: QuizType;
  prompt: string;
  promptJp?: string;
  audioText?: string;
  options?: string[];
  pairs?: { left: string; right: string }[];
  tokens?: string[];
  answer: string | string[];
  explanation?: string;
}

export interface LessonStep {
  type: StepType;
  title?: string;
  body?: string;
  phraseIndex?: number;
  question?: QuizQuestion;
  patternId?: string;
}

export interface RoleplayTurn {
  speaker: "ai" | "user";
  jp: string;
  romaji: string;
  id: string;
  keywords?: string[];
  hints?: string[];
}

export interface RoleplayScenario {
  id: string;
  location: string;
  characterId: string;
  userRole: string;
  goal: string;
  turns: RoleplayTurn[];
}

export interface Mission {
  id: string;
  number: number;
  title: string;
  titleId: string;
  description: string;
  goal: string;
  stageId: string;
  minutes: number;
  xp: number;
  coins: number;
  difficulty: 1 | 2 | 3 | 4 | 5;
  skills: Skill[];
  ican: string;
  phrases: Phrase[];
  vocabIds: string[];
  patternIds: string[];
  cultureTip?: { title: string; body: string };
  steps: LessonStep[];
  quiz: QuizQuestion[];
  roleplay?: RoleplayScenario;
}

export interface Stage {
  id: string;
  number: number;
  title: string;
  titleId: string;
  goal: string;
  achievement: string;
  boss?: string;
}

export interface Character {
  id: string;
  name: string;
  role: string;
  personality: string;
  style: string;
  greeting: Phrase;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
}

export interface Quest {
  id: string;
  type: "daily" | "weekly" | "special";
  title: string;
  description: string;
  xp: number;
  coins: number;
  target: number;
  metric: string;
}

export type GoalId =
  | "traveling"
  | "anime"
  | "daily"
  | "work"
  | "business"
  | "jlpt"
  | "study"
  | "fun";

export type ExperienceLevel = "new" | "little" | "simple" | "serious";
export type DailyMinutes = 5 | 10 | 15 | 20;
export type TargetDays = 7 | 30 | 90 | 180;
