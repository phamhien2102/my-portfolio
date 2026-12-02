"use client";

import { useCallback } from "react";

import type { Highlight } from "../mock/run";
import { usePersisted } from "../mock/store";
import type {
  ClozeDifficulty,
  DictationSubmode,
  PracticeMode,
  SentenceInputMode,
  ShadowVisibility,
} from "./practice-utils";

export interface UnitPracticeProgress {
  /** Turn indices ticked as shadowed. */
  shadowedTurns: number[];
  /** Turn indices completed in Sentence Dictation (>= 80% accuracy or marked done). */
  dictatedTurns: number[];
  /** Best accuracy % achieved in Cloze Dictation on this part. */
  clozeBestPct: number | null;
  /** Optional user-pinned audio timestamps (seconds in MP3) per turn index. */
  lineCues: Record<number, number>;
  /** Saved highlights/notes made on this transcript inside /ielts-hub/practice. */
  highlights?: Highlight[];
  lastPracticedAt: number;
}

export type PracticeProgressMap = Record<string, UnitPracticeProgress>;

export interface PracticePrefs {
  paperSlug: string;
  partNumber: 1 | 2 | 3 | 4;
  mode: PracticeMode;
  dictationSubmode: DictationSubmode;
  /** Full-sentence typing UI: plain textarea or interactive `_` mask. */
  sentenceInputMode: SentenceInputMode;
  clozeDifficulty: ClozeDifficulty;
  firstLetterHints: boolean;
  shadowVisibility: ShadowVisibility;
  showProsody: boolean;
  /** Speech-coach / Speak Line playback rate (Web Speech API). */
  ttsRate: number;
}

export const EMPTY_UNIT_PROGRESS: UnitPracticeProgress = {
  shadowedTurns: [],
  dictatedTurns: [],
  clozeBestPct: null,
  lineCues: {},
  highlights: [],
  lastPracticedAt: 0,
};

export const DEFAULT_PRACTICE_PREFS: PracticePrefs = {
  paperSlug: "test-1",
  partNumber: 1,
  mode: "shadowing",
  dictationSubmode: "cloze",
  sentenceInputMode: "plain",
  clozeDifficulty: "exam",
  firstLetterHints: true,
  shadowVisibility: "full",
  showProsody: true,
  ttsRate: 0.92,
};

const EMPTY_PROGRESS_MAP: PracticeProgressMap = {};

export function usePracticePrefs() {
  return usePersisted<PracticePrefs>("ielts.practice.prefs.v1", DEFAULT_PRACTICE_PREFS);
}

export function usePracticeProgress() {
  const [map, setMap] = usePersisted<PracticeProgressMap>(
    "ielts.practice.progress.v1",
    EMPTY_PROGRESS_MAP,
  );

  const getUnit = useCallback(
    (unitId: string): UnitPracticeProgress => map[unitId] ?? EMPTY_UNIT_PROGRESS,
    [map],
  );

  const toggleShadowedTurn = useCallback(
    (unitId: string, turnIndex: number, forceDone?: boolean) => {
      const idx = Number(turnIndex);
      setMap((prev) => {
        const cur = prev[unitId] ?? EMPTY_UNIT_PROGRESS;
        const shadowed = cur.shadowedTurns.map(Number);
        const exists = shadowed.includes(idx);
        const shouldAdd = forceDone !== undefined ? forceDone : !exists;
        const shadowedTurns = shouldAdd
          ? exists
            ? shadowed
            : [...shadowed, idx].sort((a, b) => a - b)
          : shadowed.filter((x) => x !== idx);
        return {
          ...prev,
          [unitId]: {
            ...cur,
            shadowedTurns,
            lastPracticedAt: Date.now(),
          },
        };
      });
    },
    [setMap],
  );

  const markDictatedTurn = useCallback(
    (unitId: string, turnIndex: number, done = true) => {
      setMap((prev) => {
        const cur = prev[unitId] ?? EMPTY_UNIT_PROGRESS;
        const exists = cur.dictatedTurns.includes(turnIndex);
        const dictatedTurns = done
          ? exists
            ? cur.dictatedTurns
            : [...cur.dictatedTurns, turnIndex].sort((a, b) => a - b)
          : cur.dictatedTurns.filter((x) => x !== turnIndex);
        return {
          ...prev,
          [unitId]: {
            ...cur,
            dictatedTurns,
            lastPracticedAt: Date.now(),
          },
        };
      });
    },
    [setMap],
  );

  const recordClozeScore = useCallback(
    (unitId: string, pct: number) => {
      setMap((prev) => {
        const cur = prev[unitId] ?? EMPTY_UNIT_PROGRESS;
        const best = cur.clozeBestPct === null ? pct : Math.max(cur.clozeBestPct, pct);
        return {
          ...prev,
          [unitId]: {
            ...cur,
            clozeBestPct: best,
            lastPracticedAt: Date.now(),
          },
        };
      });
    },
    [setMap],
  );

  const pinLineCue = useCallback(
    (unitId: string, turnIndex: number, audioSec: number | null) => {
      setMap((prev) => {
        const cur = prev[unitId] ?? EMPTY_UNIT_PROGRESS;
        const nextCues = { ...cur.lineCues };
        if (audioSec === null) delete nextCues[turnIndex];
        else nextCues[turnIndex] = Math.max(0, Math.round(audioSec * 10) / 10);
        return {
          ...prev,
          [unitId]: {
            ...cur,
            lineCues: nextCues,
            lastPracticedAt: Date.now(),
          },
        };
      });
    },
    [setMap],
  );

  const setUnitHighlights = useCallback(
    (unitId: string, highlights: Highlight[]) => {
      setMap((prev) => {
        const cur = prev[unitId] ?? EMPTY_UNIT_PROGRESS;
        return {
          ...prev,
          [unitId]: {
            ...cur,
            highlights,
          },
        };
      });
    },
    [setMap],
  );

  const resetUnitProgress = useCallback(
    (unitId: string) => {
      setMap((prev) => {
        const cur = prev[unitId];
        if (!cur) return prev;
        return {
          ...prev,
          [unitId]: {
            ...EMPTY_UNIT_PROGRESS,
            lineCues: cur.lineCues,
            highlights: cur.highlights ?? [],
          },
        };
      });
    },
    [setMap],
  );

  return {
    map,
    getUnit,
    toggleShadowedTurn,
    markDictatedTurn,
    recordClozeScore,
    pinLineCue,
    setUnitHighlights,
    resetUnitProgress,
  };
}
