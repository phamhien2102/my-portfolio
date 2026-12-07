"use client";

import {
  useCallback,
  useRef,
  useSyncExternalStore,
  type Dispatch,
  type SetStateAction,
} from "react";

const STORAGE_KEY = "cambridge-vocab-answers";
const EVENT = "cambridge-vocab-answers-change";

type Bag = Record<string, unknown>;

function readBag(): Bag {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? (parsed as Bag) : {};
  } catch {
    return {};
  }
}

function writeBag(next: Bag) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* quota / private mode */
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function resolveInitial<T>(initial: T | (() => T)): T {
  return typeof initial === "function" ? (initial as () => T)() : initial;
}

/**
 * Persisted exercise answers for Cambridge Vocab.
 * Same SetStateAction API as useState; server / first paint uses `initial`.
 */
export function useCvPersistedState<T>(
  key: string,
  initial: T | (() => T),
): [T, Dispatch<SetStateAction<T>>] {
  const initialRef = useRef(initial);
  initialRef.current = initial;

  const snapshot = useSyncExternalStore(
    subscribe,
    () => {
      const bag = readBag();
      return Object.prototype.hasOwnProperty.call(bag, key) ? JSON.stringify(bag[key]) : "";
    },
    () => "",
  );

  const value: T = snapshot ? (JSON.parse(snapshot) as T) : resolveInitial(initial);

  const setValue = useCallback(
    (update: SetStateAction<T>) => {
      const bag = readBag();
      const prev = Object.prototype.hasOwnProperty.call(bag, key)
        ? (bag[key] as T)
        : resolveInitial(initialRef.current);
      const next = typeof update === "function" ? (update as (current: T) => T)(prev) : update;
      writeBag({ ...bag, [key]: next });
    },
    [key],
  );

  return [value, setValue];
}

/** Wipe every saved Cambridge Vocab answer map. */
export function clearAllCvAnswers() {
  writeBag({});
}

/** True when a bag key belongs to Unit N (`unit-12-…`, `unit-1:…`, or auto `u12-…` ids). */
export function cvAnswerKeyBelongsToUnit(key: string, unit: number): boolean {
  const n = String(unit);
  if (key === `unit-${n}` || key.startsWith(`unit-${n}:`) || key.startsWith(`unit-${n}-`)) {
    return true;
  }
  // Auto gap/match/tf keys embed item ids like `u12-21-1` — avoid matching u1 inside u12/u11.
  return new RegExp(`(?:^|[^0-9])u${n}-`).test(key);
}

/** True when a bag key belongs to Progress Test N (`cv-t5:answers`, …). */
export function cvAnswerKeyBelongsToTest(key: string, test: number): boolean {
  const n = String(test);
  return (
    key === `cv-t${n}` ||
    key.startsWith(`cv-t${n}:`) ||
    key.startsWith(`test-${n}:`) ||
    key.startsWith(`test-${n}-`)
  );
}

function clearCvAnswersMatching(match: (key: string) => boolean) {
  const bag = readBag();
  const next: Bag = {};
  for (const [key, value] of Object.entries(bag)) {
    if (match(key)) continue;
    next[key] = value;
  }
  writeBag(next);
}

/** Clear saved answers for one unit (topics + that unit’s test practice). */
export function clearCvAnswersForUnit(unit: number) {
  clearCvAnswersMatching((key) => cvAnswerKeyBelongsToUnit(key, unit));
}

/** Clear saved answers for one progress test (Test One–Five). */
export function clearCvAnswersForTest(test: number) {
  clearCvAnswersMatching((key) => cvAnswerKeyBelongsToTest(key, test));
}

export function cvAnswersStorageKey() {
  return STORAGE_KEY;
}
