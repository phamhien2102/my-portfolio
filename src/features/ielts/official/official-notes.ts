"use client";

import { useEffect, useRef } from "react";

import { useNotes, type Note } from "../lib/study-store";
import type { Highlight } from "../mock/run";
import { OFFICIAL_PAPERS } from "./data";
import { resolvePaperSlug, useOfficialHistory } from "./history";
import type { OfficialSkill } from "./types";

const SKILL_NAMES: readonly { id: OfficialSkill; label: string }[] = [
  { id: "listening", label: "Listening" },
  { id: "reading", label: "Reading" },
  { id: "writing", label: "Writing" },
  { id: "speaking", label: "Speaking" },
];

export const OFFICIAL_NOTE_ORDER: string[] = OFFICIAL_PAPERS.flatMap((paper) =>
  SKILL_NAMES.map((s) => `${paper.title} · ${s.label}`),
);

export const OFFICIAL_NOTE_LABELS: Record<string, string> = (() => {
  const out: Record<string, string> = {};
  for (const paper of OFFICIAL_PAPERS) {
    for (const s of SKILL_NAMES) {
      const canonical = `${paper.title} · ${s.label}`;
      out[canonical] = canonical;
    }
    out[`Speaking · ${paper.slug}`] = `${paper.title} · Speaking`;
    if (paper.book === "Academic Practice 1") {
      for (const s of SKILL_NAMES) {
        out[`Test ${paper.testNumber} · ${s.label}`] = `${paper.title} · ${s.label}`;
      }
    }
  }
  return out;
})();

/** Resolves a note's `chapterId` back to an Official paper slug + skill when it came from `/ielts-hub/official`. */
export function parseOfficialNoteChapter(
  chapterId: string,
): { slug: string; skill: OfficialSkill } | null {
  if (chapterId.startsWith("Speaking · ")) {
    const rawSlug = chapterId.slice("Speaking · ".length).trim();
    const resolved = resolvePaperSlug(rawSlug);
    const found = OFFICIAL_PAPERS.find((p) => p.slug === resolved);
    return found ? { slug: found.slug, skill: "speaking" } : null;
  }

  for (const s of SKILL_NAMES) {
    const suffix = ` · ${s.label}`;
    if (!chapterId.endsWith(suffix)) continue;
    const prefix = chapterId.slice(0, -suffix.length).trim();
    const byTitle = OFFICIAL_PAPERS.find((p) => p.title === prefix);
    if (byTitle) return { slug: byTitle.slug, skill: s.id };
    const legacyMatch = /^Test\s+([1-4])$/i.exec(prefix);
    if (legacyMatch) {
      const num = Number(legacyMatch[1]);
      const ap1 = OFFICIAL_PAPERS.find(
        (p) => p.book === "Academic Practice 1" && p.testNumber === num,
      );
      if (ap1) return { slug: ap1.slug, skill: s.id };
    }
  }

  return null;
}

/** Only Course Reader chapters have a direct "Open" jump; Official & Mock exam notes show Edit + Delete only. */
export function canOpenNote(note: Pick<Note, "chapterId">): boolean {
  return (
    parseOfficialNoteChapter(note.chapterId) === null &&
    !note.chapterId.startsWith("Reading · Passage ")
  );
}

const MIGRATION_KEY = "ielts.official.notes-migrated.v1";

function collectInlineNotesFromHighlights(
  list: unknown,
  chapterId: string,
  into: Map<string, Note>,
) {
  if (!Array.isArray(list)) return;
  for (const raw of list) {
    if (!raw || typeof raw !== "object") continue;
    const h = raw as Partial<Highlight>;
    if (typeof h.id !== "string" || typeof h.note !== "string" || !h.note.trim()) continue;
    if (into.has(h.id)) continue;
    into.set(h.id, {
      id: h.id,
      chapterId,
      start: typeof h.start === "number" ? h.start : 0,
      end: typeof h.end === "number" ? h.end : 0,
      quote: typeof h.quote === "string" && h.quote ? h.quote : "Selected text",
      text: h.note,
      createdAt: typeof h.createdAt === "number" ? h.createdAt : Date.now(),
      ...(typeof h.updatedAt === "number" ? { updatedAt: h.updatedAt } : {}),
    });
  }
}

/**
 * 1) One-time backfill of any pre-existing inline exam notes from `localStorage` into `useNotes()`.
 * 2) Syncs edits/deletions made inside `<NotesPanel />` back to saved `OfficialHistoryItem` highlights.
 */
export function useSyncOfficialNotes() {
  const notes = useNotes();
  const { items: historyItems, updateAttemptHighlights } = useOfficialHistory();
  const historyRef = useRef(historyItems);
  const updateHistoryRef = useRef(updateAttemptHighlights);

  useEffect(() => {
    historyRef.current = historyItems;
    updateHistoryRef.current = updateAttemptHighlights;
  });

  useEffect(() => {
    try {
      if (window.localStorage.getItem(MIGRATION_KEY) === "1") return;
      const found = new Map<string, Note>();

      for (const paper of OFFICIAL_PAPERS) {
        for (const s of ["listening", "reading", "writing"] as const) {
          const label = s[0].toUpperCase() + s.slice(1);
          const raw = window.localStorage.getItem(`ielts.official.${s}.${paper.slug}`);
          if (!raw) continue;
          const parsed = JSON.parse(raw) as { highlights?: unknown };
          collectInlineNotesFromHighlights(parsed?.highlights, `${paper.title} · ${label}`, found);
        }
        const rawSpk = window.localStorage.getItem(`ielts.official.speaking.${paper.slug}.hl`);
        if (rawSpk) {
          collectInlineNotesFromHighlights(JSON.parse(rawSpk), `${paper.title} · Speaking`, found);
        }
      }

      const rawHist = window.localStorage.getItem("ielts.official.history");
      if (rawHist) {
        const histList = JSON.parse(rawHist) as unknown;
        if (Array.isArray(histList)) {
          for (const entry of histList) {
            if (!entry || typeof entry !== "object") continue;
            const e = entry as {
              paperSlug?: string;
              paperTitle?: string;
              skill?: string;
              highlights?: unknown;
            };
            const slug = typeof e.paperSlug === "string" ? resolvePaperSlug(e.paperSlug) : "";
            const paper = OFFICIAL_PAPERS.find((p) => p.slug === slug);
            const title = paper?.title ?? e.paperTitle ?? "Academic Practice";
            const skillLabel =
              typeof e.skill === "string" && e.skill
                ? e.skill[0].toUpperCase() + e.skill.slice(1)
                : "Reading";
            collectInlineNotesFromHighlights(e.highlights, `${title} · ${skillLabel}`, found);
          }
        }
      }

      if (found.size > 0) {
        notes.update((all) => {
          const existing = new Set(all.map((n) => n.id));
          const additions = [...found.values()].filter((n) => !existing.has(n.id));
          return additions.length > 0 ? [...all, ...additions] : all;
        });
      }
      window.localStorage.setItem(MIGRATION_KEY, "1");
    } catch {
      // Ignore malformed or blocked storage.
    }
  }, [notes]);

  const prevMapRef = useRef<Map<string, string> | null>(null);
  useEffect(() => {
    const cur = new Map(notes.items.map((n) => [n.id, n.text]));
    const prev = prevMapRef.current;
    prevMapRef.current = cur;
    if (!prev) return;

    const deleted = new Set<string>();
    const edited = new Map<string, string>();
    for (const [id, oldText] of prev) {
      const nextText = cur.get(id);
      if (nextText === undefined) deleted.add(id);
      else if (nextText !== oldText) edited.set(id, nextText);
    }
    if (deleted.size === 0 && edited.size === 0) return;

    for (const attempt of historyRef.current) {
      if (!attempt.highlights?.length) continue;
      const touched = attempt.highlights.some((h) => deleted.has(h.id) || edited.has(h.id));
      if (!touched) continue;
      const nextHighlights = attempt.highlights.flatMap((h) => {
        if (deleted.has(h.id)) {
          return (h.color ?? "yellow") === "none" ? [] : [{ ...h, note: "" }];
        }
        const nextText = edited.get(h.id);
        if (nextText !== undefined && h.note !== nextText) {
          return [{ ...h, note: nextText, updatedAt: Date.now() }];
        }
        return [h];
      });
      updateHistoryRef.current(attempt.id, nextHighlights);
    }
  }, [notes.items]);
}
