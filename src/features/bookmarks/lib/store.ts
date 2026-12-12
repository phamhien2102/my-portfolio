"use client";

import { useSyncExternalStore } from "react";

import { EMPTY_STATE, SEED_STATE } from "../data";
import type { Bookmark, BookmarkView, BookmarksState, Collection } from "../types";

const STORAGE_KEY = "portfolio.bookmarks";
const EVENT = "portfolio-bookmarks";

let current: BookmarksState = EMPTY_STATE;
let loaded = false;
const listeners = new Set<() => void>();

function isBookmark(value: unknown): value is Bookmark {
  return Boolean(value && typeof value === "object" && typeof (value as Bookmark).url === "string");
}

function load(): BookmarksState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      // First visit — seed a few samples so the dashboard is not empty.
      return {
        bookmarks: SEED_STATE.bookmarks.map((b) => ({ ...b, tags: [...b.tags] })),
        collections: SEED_STATE.collections.map((c) => ({ ...c })),
        view: "grid",
      };
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return EMPTY_STATE;
    const data = parsed as Partial<BookmarksState>;
    const bookmarks = Array.isArray(data.bookmarks) ? data.bookmarks.filter(isBookmark) : [];
    const collections = Array.isArray(data.collections)
      ? (data.collections as Collection[]).filter((c) => c && typeof c.name === "string")
      : EMPTY_STATE.collections;
    return {
      bookmarks,
      collections: collections.length
        ? collections
        : EMPTY_STATE.collections.map((c) => ({ ...c })),
      view: data.view === "list" ? "list" : "grid",
    };
  } catch {
    return EMPTY_STATE;
  }
}

function persist(next: BookmarksState) {
  current = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // private mode — still update memory
  }
  window.dispatchEvent(new Event(EVENT));
  listeners.forEach((l) => l());
}

function emitFromStorage() {
  current = load();
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) emitFromStorage();
  };
  const onLocal = () => emitFromStorage();
  window.addEventListener("storage", onStorage);
  window.addEventListener(EVENT, onLocal);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(EVENT, onLocal);
  };
}

function getSnapshot(): BookmarksState {
  if (!loaded) {
    current = load();
    loaded = true;
    // Persist seed on first client load so export/import stays consistent.
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === null) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
      }
    } catch {
      // ignore
    }
  }
  return current;
}

function getServerSnapshot(): BookmarksState {
  return EMPTY_STATE;
}

export function useBookmarksState(): BookmarksState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

function patch(updater: (prev: BookmarksState) => BookmarksState) {
  persist(updater(getSnapshot()));
}

export function setView(view: BookmarkView) {
  patch((s) => ({ ...s, view }));
}

export function addBookmark(bookmark: Bookmark) {
  patch((s) => ({
    ...s,
    bookmarks: [bookmark, ...s.bookmarks.filter((b) => b.url !== bookmark.url)],
  }));
}

export function updateBookmark(id: string, partial: Partial<Bookmark>) {
  const now = Date.now();
  patch((s) => ({
    ...s,
    bookmarks: s.bookmarks.map((b) => (b.id === id ? { ...b, ...partial, updatedAt: now } : b)),
  }));
}

export function removeBookmark(id: string) {
  patch((s) => ({ ...s, bookmarks: s.bookmarks.filter((b) => b.id !== id) }));
}

export function addCollection(collection: Collection) {
  patch((s) => ({ ...s, collections: [...s.collections, collection] }));
}

export function renameCollection(id: string, name: string) {
  patch((s) => ({
    ...s,
    collections: s.collections.map((c) => (c.id === id ? { ...c, name } : c)),
  }));
}

export function removeCollection(id: string) {
  patch((s) => ({
    ...s,
    collections: s.collections.filter((c) => c.id !== id),
    bookmarks: s.bookmarks.map((b) =>
      b.collectionId === id ? { ...b, collectionId: null, updatedAt: Date.now() } : b,
    ),
  }));
}

export function replaceState(next: BookmarksState) {
  persist(next);
}

export function mergeBookmarks(incoming: Bookmark[]) {
  patch((s) => {
    const byUrl = new Map(s.bookmarks.map((b) => [b.url, b]));
    for (const b of incoming) {
      byUrl.set(
        b.url,
        byUrl.get(b.url) ? { ...byUrl.get(b.url)!, ...b, id: byUrl.get(b.url)!.id } : b,
      );
    }
    return { ...s, bookmarks: [...byUrl.values()].sort((a, b) => b.createdAt - a.createdAt) };
  });
}

export function replaceBookmarks(bookmarks: Bookmark[]) {
  patch((s) => ({ ...s, bookmarks }));
}
