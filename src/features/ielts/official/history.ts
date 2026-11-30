"use client";

import { useCallback } from "react";

import type { Highlight } from "../mock/run";
import { clock, usePersisted } from "../mock/store";
import type { Answers } from "./marking";
import type { OfficialSkill } from "./types";

/** `"full"` for an entire skill paper, or 0-based section index (Part 0..3, Passage 0..2, Task 0..1). */
export type PracticeScope = "full" | number;

interface BaseHistoryItem {
  id: string;
  paperSlug: string;
  paperTitle: string;
  scope: PracticeScope;
  scopeLabel: string;
  timed: boolean;
  startedAt: number;
  finishedAt: number;
  highlights?: Highlight[];
}

export interface ScoredHistoryItem extends BaseHistoryItem {
  skill: "listening" | "reading";
  answers: Answers;
  raw: number;
  total: number;
  /** Official 40-question band for full runs; `null` for single-part practice runs. */
  band: number | null;
}

export interface WritingHistoryItem extends BaseHistoryItem {
  skill: "writing";
  t1: string;
  t2: string;
  words: number;
}

export type OfficialHistoryItem = ScoredHistoryItem | WritingHistoryItem;

const EMPTY_HISTORY: OfficialHistoryItem[] = [];
const EMPTY_REVIEW_TARGET: { attemptId: string | null } = { attemptId: null };

export function makeAttemptId(
  paperSlug: string,
  skill: OfficialSkill,
  scope: PracticeScope,
  startedAt: number,
): string {
  return `${paperSlug}:${skill}:${scope}:${startedAt || Date.now()}`;
}

export function resolvePaperSlug(slug: string): string {
  const m = /^cam\d+-test(\d+)$/.exec(slug);
  return m ? `test-${m[1]}` : slug;
}

export function displayPaperTitle(item: OfficialHistoryItem): string {
  if (/^Academic Practice \d+/.test(item.paperTitle)) return item.paperTitle;
  const m = /(\d+)\s*$/.exec(item.paperTitle);
  return m ? `Academic Practice 1 · Test ${m[1]}` : item.paperTitle;
}

export function displayScopeLabel(item: OfficialHistoryItem): string {
  if (item.scope === "full") return "Full test";
  if (typeof item.scope === "number") {
    if (item.skill === "listening") return `Part ${item.scope + 1}`;
    if (item.skill === "reading") return `Passage ${item.scope + 1}`;
    if (item.skill === "writing") return `Task ${item.scope + 1}`;
  }
  return item.scopeLabel;
}

export function matchesHistorySearch(item: OfficialHistoryItem, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const haystack = [
    displayPaperTitle(item),
    item.skill,
    displayScopeLabel(item),
    formatAttemptScore(item),
    formatAttemptDuration(item),
    formatAttemptDate(item.finishedAt),
  ]
    .join(" ")
    .toLowerCase();
  return q.split(/\s+/).every((token) => haystack.includes(token));
}

export function formatAttemptScore(item: OfficialHistoryItem): string {
  if (item.skill === "writing") {
    return `${item.words} word${item.words === 1 ? "" : "s"}`;
  }
  if (item.band !== null) {
    return `${item.raw} / ${item.total} · Band ${item.band.toFixed(1)}`;
  }
  const pct = item.total > 0 ? Math.round((item.raw / item.total) * 100) : 0;
  return `${item.raw} / ${item.total} (${pct}%)`;
}

export function formatAttemptDate(ts: number): string {
  if (!ts) return "";
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(ts));
  } catch {
    return new Date(ts).toLocaleString();
  }
}

export function formatAttemptDuration(item: OfficialHistoryItem): string {
  const used = item.finishedAt && item.startedAt ? item.finishedAt - item.startedAt : 0;
  const mode = item.timed ? "Timed" : "Untimed";
  return used > 0 ? `${mode} · ${clock(used)}` : mode;
}

export function useOfficialHistory() {
  const [items, setItems] = usePersisted<OfficialHistoryItem[]>(
    "ielts.official.history",
    EMPTY_HISTORY,
  );

  const recordAttempt = useCallback(
    (entry: OfficialHistoryItem) => {
      setItems((prev) => {
        const next = [entry, ...prev.filter((x) => x.id !== entry.id)];
        next.sort((a, b) => b.finishedAt - a.finishedAt);
        return next;
      });
    },
    [setItems],
  );

  const deleteAttempt = useCallback(
    (id: string) => {
      setItems((prev) => prev.filter((x) => x.id !== id));
    },
    [setItems],
  );

  const updateAttemptHighlights = useCallback(
    (id: string, highlights: Highlight[]) => {
      setItems((prev) => prev.map((x) => (x.id === id ? { ...x, highlights } : x)));
    },
    [setItems],
  );

  return { items, recordAttempt, deleteAttempt, updateAttemptHighlights };
}

/** Shared pointer so clicking "View result" in any History list jumps straight to that attempt's review. */
export function useHistoryReviewTarget() {
  return usePersisted("ielts.official.reviewTarget", EMPTY_REVIEW_TARGET);
}
