"use client";

import { useMemo, useState } from "react";

import { cn } from "@/lib/cn";

import { MAX_MEANING, useFlashcards, type Flashcard } from "../lib/study-store";

export const PRACTICE_SPEEDS = [0.6, 0.75, 0.85, 0.92, 1, 1.15, 1.25] as const;

export function PracticeSpeedControl({
  value,
  onChange,
}: {
  value: number;
  onChange: (rate: number) => void;
}) {
  const selected = PRACTICE_SPEEDS.includes(value as (typeof PRACTICE_SPEEDS)[number])
    ? value
    : PRACTICE_SPEEDS.reduce((best, speed) =>
        Math.abs(speed - value) < Math.abs(best - value) ? speed : best,
      );

  return (
    <label className="pr-inline-select pr-speed-select" title="Playback speed">
      <span>Speed</span>
      <select
        aria-label="Playback speed"
        value={selected}
        onChange={(e) => onChange(Number(e.target.value))}
      >
        {PRACTICE_SPEEDS.map((speed) => (
          <option key={speed} value={speed}>
            {speed}×
          </option>
        ))}
      </select>
    </label>
  );
}

export function resolveTtsRate(value: number | undefined): number {
  if (typeof value === "number" && Number.isFinite(value) && value > 0) return value;
  return 0.92;
}

export function NotesBrushIcon() {
  return (
    <svg className="notes-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 20h4L19 9l-4-4L4 16v4Z"
        fill="#fef08a"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m13.5 6.5 4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const VOCAB_PAGE_SIZE = 6;

function VocabDismissIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
      <path
        d="M3.2 4.2h9.6M6.1 4.2V3.1c0-.4.3-.7.7-.7h2.4c.4 0 .7.3.7.7v1.1M5.1 6.1l.4 6.2c0 .4.4.7.8.7h3.4c.4 0 .7-.3.8-.7l.4-6.2M6.8 7.4v4.1M9.2 7.4v4.1"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Sidebar word list with add/unsave Flashcard toggle, inline meaning edit, and paging. */
export function VocabFlashcardList({
  words,
  savedWords,
  onAdd,
  onRemove,
  onDismiss,
}: {
  words: readonly string[];
  savedWords: Set<string>;
  onAdd: (word: string) => void;
  onRemove: (word: string) => void;
  /** Optional harvest dismiss — removes the row without touching Flashcards. */
  onDismiss?: (word: string) => void;
}) {
  const flashcards = useFlashcards();
  const [page, setPage] = useState(0);
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const totalPages = Math.max(1, Math.ceil(words.length / VOCAB_PAGE_SIZE));

  const cardsByWord = useMemo(() => {
    const map = new Map<string, Flashcard>();
    for (const card of flashcards.items) {
      map.set(card.word.toLowerCase(), card);
    }
    return map;
  }, [flashcards.items]);

  if (words.length === 0) return null;

  const safePage = Math.min(page, totalPages - 1);
  const start = safePage * VOCAB_PAGE_SIZE;
  const visible = words.slice(start, start + VOCAB_PAGE_SIZE);
  const activeEditingKey = editingKey && savedWords.has(editingKey) ? editingKey : null;

  const startEdit = (word: string, meaning: string) => {
    setEditingKey(word.toLowerCase());
    setDraft(meaning);
  };

  const cancelEdit = () => {
    setEditingKey(null);
    setDraft("");
  };

  const saveEdit = (word: string) => {
    const meaning = draft.trim().slice(0, MAX_MEANING);
    if (!meaning) return;
    const key = word.toLowerCase();
    flashcards.update((all) =>
      all.map((c) => (c.word.toLowerCase() === key ? { ...c, meaning } : c)),
    );
    cancelEdit();
  };

  return (
    <div className="pr-vocab-list-wrap">
      <ul className="pr-key-vocab-list">
        {visible.map((word) => {
          const key = word.toLowerCase();
          const saved = savedWords.has(key);
          const card = cardsByWord.get(key);
          const editing = activeEditingKey === key;
          return (
            <li key={word} className={cn("pr-key-vocab-item", saved && card && "has-meaning")}>
              <div className="pr-key-vocab-row">
                <b>{word}</b>
                <div className="pr-key-vocab-actions">
                  <button
                    type="button"
                    className={cn("pr-card-add-btn", saved && "is-saved")}
                    aria-pressed={saved}
                    title={
                      saved ? `Remove “${word}” from Flashcards` : `Save “${word}” to Flashcards`
                    }
                    onClick={() => (saved ? onRemove(word) : onAdd(word))}
                  >
                    {saved ? "✓ Saved" : "+ Flashcard"}
                  </button>
                  {onDismiss ? (
                    <button
                      type="button"
                      className="pr-vocab-dismiss"
                      aria-label={`Remove “${word}” from harvest`}
                      title={`Remove “${word}” from harvest`}
                      onClick={() => onDismiss(word)}
                    >
                      <VocabDismissIcon />
                    </button>
                  ) : null}
                </div>
              </div>
              {saved &&
                card &&
                (editing ? (
                  <div className="pr-vocab-meaning-edit">
                    <textarea
                      autoFocus
                      rows={2}
                      value={draft}
                      maxLength={MAX_MEANING}
                      aria-label={`Meaning for ${word}`}
                      onChange={(e) => setDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Escape") {
                          e.preventDefault();
                          cancelEdit();
                        } else if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                          e.preventDefault();
                          saveEdit(word);
                        }
                      }}
                    />
                    <div className="pr-vocab-meaning-actions">
                      <button
                        type="button"
                        className="pr-mini-btn"
                        disabled={!draft.trim()}
                        onClick={() => saveEdit(word)}
                      >
                        Save
                      </button>
                      <button type="button" className="pr-mini-btn" onClick={cancelEdit}>
                        Cancel
                      </button>
                      <small>
                        {draft.length}/{MAX_MEANING}
                      </small>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="pr-vocab-meaning"
                    title="Edit meaning"
                    onClick={() => startEdit(word, card.meaning)}
                  >
                    <span>{card.meaning}</span>
                    <small>Edit</small>
                  </button>
                ))}
            </li>
          );
        })}
      </ul>

      {totalPages > 1 && (
        <div className="pr-vocab-pager" role="navigation" aria-label="Vocabulary list pages">
          <button
            type="button"
            className="pr-mini-btn"
            disabled={safePage <= 0}
            onClick={() => setPage((p) => Math.max(0, Math.min(p, totalPages - 1) - 1))}
          >
            ← Prev
          </button>
          <span className="pr-vocab-page-label">
            {safePage + 1} / {totalPages}
            <small>
              · {start + 1}–{Math.min(start + VOCAB_PAGE_SIZE, words.length)} of {words.length}
            </small>
          </span>
          <button
            type="button"
            className="pr-mini-btn"
            disabled={safePage >= totalPages - 1}
            onClick={() =>
              setPage((p) => Math.min(totalPages - 1, Math.min(p, totalPages - 1) + 1))
            }
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
