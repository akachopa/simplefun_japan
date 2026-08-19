"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { DailyMinutes, ExperienceLevel, GoalId, TargetDays } from "@/content/types";
import { missions } from "@/content";
import { mysteryRewards, todayKey, unlockAchievements, yesterdayKey } from "./gamification";

export type VocabStatus = "new" | "learning" | "familiar" | "mastered";

export interface UserState {
  name: string;
  onboarded: boolean;
  goals: GoalId[];
  targetDays: TargetDays;
  dailyMinutes: DailyMinutes;
  experience: ExperienceLevel;
  placementScore: number;
  xp: number;
  coins: number;
  streak: number;
  lastActiveDate: string;
  streakFreeze: number;
  completedMissions: string[];
  missionScores: Record<string, number>;
  vocab: Record<string, { status: VocabStatus; correct: number; seen: number }>;
  achievements: string[];
  speakingSeconds: number;
  roleplays: number;
  icans: string[];
  isPlus: boolean;
  dailyMissionDate: string;
  dailySpeaks: number;
  dailyRoleplay: number;
  lastMystery?: string;
}

const defaultState: UserState = {
  name: "",
  onboarded: false,
  goals: [],
  targetDays: 90,
  dailyMinutes: 10,
  experience: "new",
  placementScore: 0,
  xp: 0,
  coins: 0,
  streak: 0,
  lastActiveDate: "",
  streakFreeze: 1,
  completedMissions: [],
  missionScores: {},
  vocab: {},
  achievements: [],
  speakingSeconds: 0,
  roleplays: 0,
  icans: [],
  isPlus: false,
  dailyMissionDate: "",
  dailySpeaks: 0,
  dailyRoleplay: 0,
};

const KEY = "sfj-user-v1";

function load(): UserState {
  if (typeof window === "undefined") return defaultState;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultState;
    return { ...defaultState, ...JSON.parse(raw) };
  } catch {
    return defaultState;
  }
}

type Store = {
  user: UserState;
  ready: boolean;
  save: (patch: Partial<UserState>) => void;
  completeMission: (id: string, score: number, spoke: boolean) => string[];
  addVocab: (ids: string[], correct?: boolean) => void;
  markActive: () => void;
  reset: () => void;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserState>(defaultState);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const loaded = load();
    if (loaded.lastActiveDate && loaded.lastActiveDate !== todayKey() && loaded.lastActiveDate !== yesterdayKey()) {
      if (loaded.streakFreeze > 0) {
        loaded.streakFreeze -= 1;
      } else {
        loaded.streak = 0;
      }
    }
    if (loaded.dailyMissionDate !== todayKey()) {
      loaded.dailySpeaks = 0;
      loaded.dailyRoleplay = 0;
    }
    setUser(loaded);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(KEY, JSON.stringify(user));
  }, [user, ready]);

  const save = (patch: Partial<UserState>) => setUser((u) => ({ ...u, ...patch }));

  const markActive = () =>
    setUser((u) => {
      const today = todayKey();
      if (u.lastActiveDate === today) return u;
      const streak = u.lastActiveDate === yesterdayKey() || !u.lastActiveDate ? u.streak + 1 : u.streak || 1;
      return { ...u, lastActiveDate: today, streak: Math.max(1, streak) };
    });

  const addVocab = (ids: string[], correct = true) =>
    setUser((u) => {
      const vocab = { ...u.vocab };
      ids.forEach((id) => {
        const cur = vocab[id] ?? { status: "new" as VocabStatus, correct: 0, seen: 0 };
        const seen = cur.seen + 1;
        const ok = cur.correct + (correct ? 1 : 0);
        let status: VocabStatus = "learning";
        if (ok >= 5) status = "mastered";
        else if (ok >= 3) status = "familiar";
        else if (seen <= 1) status = "new";
        vocab[id] = { status, correct: ok, seen };
      });
      return { ...u, vocab };
    });

  const completeMission = (id: string, score: number, spoke: boolean) => {
    let unlocked: string[] = [];
    setUser((u) => {
      const mission = missions.find((m) => m.id === id);
      if (!mission) return u;
      const first = !u.completedMissions.includes(id);
      const completedMissions = first ? [...u.completedMissions, id] : u.completedMissions;
      const xpGain = first ? mission.xp : Math.round(mission.xp * 0.3);
      const coinGain = first ? mission.coins : 5;
      const mystery = mysteryRewards[Math.floor(Math.random() * mysteryRewards.length)];
      const icans = u.icans.includes(mission.ican) ? u.icans : [...u.icans, mission.ican];
      const vocabCount = Object.keys(u.vocab).length + mission.vocabIds.length;
      const nextAch = unlockAchievements({
        completedMissions,
        xp: u.xp + xpGain,
        streak: u.streak,
        vocabCount,
        speakingSeconds: u.speakingSeconds,
        roleplays: u.roleplays + (mission.roleplay ? 1 : 0),
        lastQuiz: score,
        spoke: spoke || u.speakingSeconds > 0,
        placementDone: u.placementScore > 0,
      });
      unlocked = nextAch.filter((a) => !u.achievements.includes(a));
      return {
        ...u,
        xp: u.xp + xpGain + (mystery.type === "xp" ? mystery.value : 0),
        coins: u.coins + coinGain + (mystery.type === "coins" ? mystery.value : 0),
        streakFreeze: u.streakFreeze + (mystery.type === "freeze" ? 1 : 0),
        completedMissions,
        missionScores: { ...u.missionScores, [id]: Math.max(score, u.missionScores[id] ?? 0) },
        icans,
        achievements: Array.from(new Set([...u.achievements, ...nextAch])),
        roleplays: u.roleplays + (mission.roleplay ? 1 : 0),
        dailyMissionDate: todayKey(),
        lastMystery: mystery.label,
      };
    });
    return unlocked;
  };

  const reset = () => {
    localStorage.removeItem(KEY);
    setUser(defaultState);
  };

  const value = useMemo(
    () => ({ user, ready, save, completeMission, addVocab, markActive, reset }),
    [user, ready]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("Store missing");
  return ctx;
}
