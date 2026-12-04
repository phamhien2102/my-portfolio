"use client";

import { useSyncExternalStore } from "react";
import type { RefEntry } from "./reference-parse";

const KEY = "destination-c1-c2:reference-learned";
const EVENT = "destination-c1-c2:reference-learned-change";

export type ReferenceBank = "topic" | "phrasal" | "phrases" | "idioms" | "word-formation";

export function referenceEntryId(bank: ReferenceBank, entry: RefEntry) {
  return `${bank}::${entry.word}::${entry.pos ?? ""}::${entry.def}`;
}

function read(): string {
  try {
    return window.localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function parse(raw: string): string[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function write(next: readonly string[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    return;
  }
  window.dispatchEvent(new Event(EVENT));
}

/**
 * Reference entries marked as learned in this browser. Server render stays empty so
 * hydration matches; stars fill in on the client.
 */
export function useReferenceLearned() {
  const learned = parse(useSyncExternalStore(subscribe, read, () => "[]"));
  const set = new Set(learned);

  return {
    isLearned: (id: string) => set.has(id),
    count: learned.length,
    countOf: (ids: readonly string[]) => ids.filter((id) => set.has(id)).length,
    toggle: (id: string) =>
      write(set.has(id) ? learned.filter((item) => item !== id) : [...learned, id]),
  };
}
