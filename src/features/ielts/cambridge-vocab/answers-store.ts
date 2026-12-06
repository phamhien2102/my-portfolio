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
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as Bag)
      : {};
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

export function cvAnswersStorageKey() {
  return STORAGE_KEY;
}
