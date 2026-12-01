"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/cn";

import { FlashcardsPanel } from "../components/flashcards-panel";
import { NotesPanel } from "../components/notes-panel";
import { ChevronsIcon } from "../components/side-float";
import {
  MAX_MEANING,
  newId,
  useFlashcards,
  useNotes,
  type Flashcard,
  type Note,
} from "../lib/study-store";
import { MarkableScope, MarkableText } from "../mock/highlights";
import type { Highlight } from "../mock/run";
import {
  BookVolumeIcon,
  CourseBookIcon,
  FlashcardsStackIcon,
  LearnerDeskIllustration,
  ListeningSkillIcon,
  SpeakingSkillIcon,
  SketchCheckBoxIcon,
  SketchSparkleIcon,
  StudyBotMascot,
  WritingSkillIcon,
} from "../official/official-icons";
import {
  OFFICIAL_NOTE_LABELS,
  OFFICIAL_NOTE_ORDER,
  canOpenNote,
  useSyncOfficialNotes,
} from "../official/official-notes";
import { ShadowMicRecorder, useSpeechCoach } from "./practice-audio";
import { usePracticePrefs, usePracticeProgress } from "./practice-store";
import {
  PRACTICE_UNITS,
  buildClozeMask,
  buildSentenceMask,
  buildShadowTokens,
  buildTurnCloze,
  diffSentence,
  findPracticeUnit,
  isWordMatch,
  toInitialsHint,
  type ClozeDifficulty,
  type ClozeSegment,
  type DictationSubmode,
  type PracticeMode,
  type PracticeTurn,
  type PracticeUnit,
  type SentenceDiffResult,
  type SentenceInputMode,
  type ShadowVisibility,
} from "./practice-utils";

const PRACTICE_NOTE_LABELS: Record<string, string> = (() => {
  const out: Record<string, string> = { ...OFFICIAL_NOTE_LABELS };
  for (const u of PRACTICE_UNITS) {
    const key = `Practice · ${u.paperTitle} · Part ${u.partNumber}`;
    out[key] = `${u.paperTitle} · Part ${u.partNumber} (Drill)`;
  }
  return out;
})();

const PRACTICE_NOTE_ORDER: string[] = [
  ...PRACTICE_UNITS.map((u) => `Practice · ${u.paperTitle} · Part ${u.partNumber}`),
  ...OFFICIAL_NOTE_ORDER,
];

function canOpenPracticeNote(note: Pick<Note, "chapterId">): boolean {
  if (note.chapterId.startsWith("Practice · ")) return false;
  return canOpenNote(note);
}

function NotesBrushIcon() {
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

const PRACTICE_SPEEDS = [0.6, 0.75, 0.85, 0.92, 1, 1.15, 1.25] as const;

function PracticeSpeedControl({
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
    <label className="pr-inline-select pr-speed-select" title="Playback speed for Speak Line">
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

function resolveTtsRate(value: number | undefined): number {
  if (typeof value === "number" && Number.isFinite(value) && value > 0) return value;
  return 0.92;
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
function VocabFlashcardList({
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

  useEffect(() => {
    setPage((prev) => Math.min(prev, totalPages - 1));
  }, [totalPages, words.length]);

  useEffect(() => {
    if (editingKey && !savedWords.has(editingKey)) {
      setEditingKey(null);
      setDraft("");
    }
  }, [editingKey, savedWords]);

  if (words.length === 0) return null;

  const start = page * VOCAB_PAGE_SIZE;
  const visible = words.slice(start, start + VOCAB_PAGE_SIZE);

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
          const editing = editingKey === key;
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
              {saved && card && (
                editing ? (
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
                )
              )}
            </li>
          );
        })}
      </ul>

      {totalPages > 1 && (
        <div className="pr-vocab-pager" role="navigation" aria-label="Vocabulary list pages">
          <button
            type="button"
            className="pr-mini-btn"
            disabled={page <= 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
          >
            ← Prev
          </button>
          <span className="pr-vocab-page-label">
            {page + 1} / {totalPages}
            <small>
              · {start + 1}–{Math.min(start + VOCAB_PAGE_SIZE, words.length)} of {words.length}
            </small>
          </span>
          <button
            type="button"
            className="pr-mini-btn"
            disabled={page >= totalPages - 1}
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}

/* ---- Shadowing Workspace ---------------------------------------------------------- */

function ShadowingWorkspace({
  unit,
  activeTurn,
  onSelectTurn,
  visibility,
  onChangeVisibility,
  showProsody,
  onToggleProsody,
  shadowedTurns,
  onToggleShadowed,
  ttsRate,
  onChangeTtsRate,
  highlights,
  onChangeHighlights,
}: {
  unit: PracticeUnit;
  activeTurn: number;
  onSelectTurn: (idx: number) => void;
  visibility: ShadowVisibility;
  onChangeVisibility: (v: ShadowVisibility) => void;
  showProsody: boolean;
  onToggleProsody: () => void;
  shadowedTurns: number[];
  onToggleShadowed: (idx: number, forceDone?: boolean) => void;
  ttsRate: number;
  onChangeTtsRate: (rate: number) => void;
  highlights: Highlight[];
  onChangeHighlights: (next: Highlight[]) => void;
}) {
  const coach = useSpeechCoach(ttsRate);
  const flashcards = useFlashcards();
  const [autoAdvance, setAutoAdvance] = useState(false);
  const [peekingTurn, setPeekingTurn] = useState<number | null>(null);
  const [showExamKeys, setShowExamKeys] = useState(false);
  const autoAdvanceRef = useRef(autoAdvance);
  useEffect(() => {
    autoAdvanceRef.current = autoAdvance;
  }, [autoAdvance]);

  const turn: PracticeTurn = unit.turns[activeTurn] ?? unit.turns[0];
  const isTurnShadowed = shadowedTurns.includes(turn.index);

  const runGuidedDrill = useCallback(
    (idx: number) => {
      const target = unit.turns[idx];
      if (!target) return;
      onSelectTurn(idx);
      coach.speakTurn(idx, target.text, {
        shadowPause: true,
        onFinishedCycle: () => {
          onToggleShadowed(idx, true);
          if (autoAdvanceRef.current && idx + 1 < unit.turns.length) {
            runGuidedDrill(idx + 1);
          } else {
            setAutoAdvance(false);
          }
        },
      });
    },
    [coach, onSelectTurn, onToggleShadowed, unit.turns],
  );

  const stopAutoDrill = () => {
    setAutoAdvance(false);
    coach.stopSpeech();
  };

  const focusTokens = useMemo(
    () =>
      buildShadowTokens(unit, turn, peekingTurn === turn.index ? "full" : visibility, showProsody),
    [peekingTurn, showProsody, turn, unit, visibility],
  );

  const savedWords = useMemo(
    () => new Set(flashcards.items.map((c) => c.word.toLowerCase())),
    [flashcards.items],
  );

  const quickAddFlashcard = (word: string) => {
    const key = word.trim().toLowerCase();
    if (!key || savedWords.has(key)) return;
    flashcards.update((items) => [
      ...items,
      {
        id: newId(),
        word: word.trim(),
        meaning: `From ${unit.paperTitle} · Part ${unit.partNumber} (${unit.partTitle})`,
        chapterId: `Practice · ${unit.paperTitle} · Part ${unit.partNumber}`,
        createdAt: Date.now(),
      },
    ]);
  };

  const quickRemoveFlashcard = (word: string) => {
    const key = word.trim().toLowerCase();
    if (!key) return;
    flashcards.update((items) => items.filter((c) => c.word.toLowerCase() !== key));
  };

  const progressPct =
    unit.turns.length > 0 ? Math.round((shadowedTurns.length / unit.turns.length) * 100) : 0;
  const autoRunning = autoAdvance && coach.phase !== "idle";
  const showCadence =
    coach.shadowDrill && coach.speakingTurn === turn.index && coach.phase !== "idle";

  return (
    <div className="pr-workspace">
      {/* Shadowing Controls Bar */}
      <div className="pr-toolbar-card">
        <div className="pr-toolbar-group">
          <span className="pr-toolbar-label">Script visibility:</span>
          <div className="pr-seg-pills" role="tablist" aria-label="Shadowing script visibility">
            {(
              [
                ["full", "1. Full Script"],
                ["keywords", "2. Key Words"],
                ["initials", "3. First Letters"],
                ["blind", "4. Blind Ear"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={visibility === id}
                className={cn("pr-seg-pill", visibility === id && "is-active")}
                onClick={() => onChangeVisibility(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="pr-toolbar-group">
          <button
            type="button"
            className={cn("pr-toggle-chip", showProsody && "is-on")}
            onClick={onToggleProsody}
            title="Show thought-group pauses (/ and //) and bold content-word stress"
          >
            <span>{showProsody ? "✓" : "○"} Rhythm &amp; Stress (/ · //)</span>
          </button>

          <PracticeSpeedControl value={ttsRate} onChange={onChangeTtsRate} />

          <button
            type="button"
            className={cn("pr-action-btn pr-auto-shadow-btn", autoRunning ? "is-stop" : "is-mint")}
            onClick={() => {
              if (autoRunning) stopAutoDrill();
              else {
                setAutoAdvance(true);
                runGuidedDrill(turn.index);
              }
            }}
            title="Automatically plays each turn, pauses while you shadow out loud, ticks it off, and moves to the next turn"
          >
            {autoRunning ? "⏹ Stop Auto-Shadow" : "▶ Auto-Shadow Flow"}
          </button>
        </div>
      </div>

      {/* Focused Shadow Stage */}
      <section
        className={cn("pr-focus-stage", isTurnShadowed && "is-mastered")}
        aria-label="Active shadowing line"
      >
        <div className="pr-stage-head">
          <div className="pr-stage-badges">
            <span className="pr-turn-pill">
              Turn {turn.index + 1} / {unit.turns.length}
            </span>
            {turn.speaker && <span className="pr-speaker-badge">{turn.speaker}</span>}
            <span className="pr-meta-chip">{turn.wordCount} words</span>
            {turn.examKeys.length > 0 && (
              <span className="pr-exam-key-pill" title="Contains official IELTS test answer words">
                ★ {turn.examKeys.length} Exam {turn.examKeys.length === 1 ? "Key" : "Keys"}
              </span>
            )}
          </div>
        </div>

        {/* Reserved slot keeps layout stable; banner sits above the sentence (never covers it). */}
        <div className="pr-cadence-slot" aria-hidden={!showCadence}>
          <div
            className={cn(
              "pr-cadence-banner",
              showCadence ? `is-${coach.phase}` : "is-idle",
              coach.phase === "speaking" && coach.speakWindowMs > 0 && "has-timer",
            )}
          >
            {coach.phase === "speaking" ? (
              <>
                <span>🗣️ Shadow out loud now</span>
                <div className="pr-cadence-bar" aria-hidden="true">
                  <div
                    key={coach.speakWindowMs}
                    className="pr-cadence-fill"
                    style={{ animationDuration: `${coach.speakWindowMs}ms` }}
                  />
                </div>
              </>
            ) : (
              <span>🎧 Listen closely to rhythm, linking &amp; stress…</span>
            )}
          </div>
        </div>

        <div
          className={cn(
            "pr-stage-sentence",
            visibility === "blind" && peekingTurn !== turn.index && "is-blind",
          )}
          onMouseEnter={() => visibility !== "full" && setPeekingTurn(turn.index)}
          onMouseLeave={() => setPeekingTurn(null)}
          onClick={() =>
            visibility !== "full" &&
            setPeekingTurn((prev) => (prev === turn.index ? null : turn.index))
          }
        >
          {focusTokens.map((tok, i) => (
            <span key={i} className="pr-tok-wrap">
              <span
                className={cn(
                  "pr-tok",
                  showProsody && tok.isContent && "is-stressed",
                  tok.isExamKey && "is-exam-word",
                  tok.masked && peekingTurn !== turn.index && "is-masked",
                )}
              >
                {tok.display}
              </span>
              {tok.pauseAfter === "short" && (
                <span className="pr-pause-mark" aria-hidden="true">
                  /
                </span>
              )}
              {tok.pauseAfter === "long" && (
                <span className="pr-pause-mark is-long" aria-hidden="true">
                  //
                </span>
              )}{" "}
            </span>
          ))}
        </div>

        {visibility !== "full" && (
          <p className="pr-peek-hint">
            Tip: Hover or tap the sentence anytime to peek at the full wording.
          </p>
        )}

        <div className="pr-stage-actions">
          <div className="pr-stage-left-btns">
            <button
              type="button"
              className="pr-action-btn is-sky"
              onClick={() => {
                setAutoAdvance(false);
                coach.speakTurn(turn.index, turn.text);
              }}
            >
              🔊 Speak Line
            </button>
            <button
              type="button"
              className="pr-action-btn is-yellow"
              onClick={() => {
                setAutoAdvance(false);
                runGuidedDrill(turn.index);
              }}
            >
              ⏱ Listen + Shadow Pause
            </button>
          </div>

          <button
            type="button"
            className={cn("pr-master-btn", isTurnShadowed && "is-done")}
            onClick={() => onToggleShadowed(turn.index)}
          >
            {isTurnShadowed ? "✓ Shadowed (Undo)" : "Mark Turn Shadowed ✓"}
          </button>
        </div>

        <ShadowMicRecorder
          key={`${unit.id}:turn:${turn.index}`}
          label={`${unit.paperSlug}-p${unit.partNumber}-turn-${turn.index + 1}`}
        />

        <div
          className="pr-stage-nav is-footer"
          role="navigation"
          aria-label="Shadowing turn navigation"
        >
          <button
            type="button"
            className="pr-mini-btn"
            disabled={turn.index === 0}
            onClick={() => onSelectTurn(Math.max(0, turn.index - 1))}
          >
            ← Prev
          </button>
          <span className="pr-stage-nav-label">
            Turn {turn.index + 1} / {unit.turns.length}
          </span>
          <button
            type="button"
            className="pr-mini-btn"
            disabled={turn.index >= unit.turns.length - 1}
            onClick={() => onSelectTurn(Math.min(unit.turns.length - 1, turn.index + 1))}
          >
            Next →
          </button>
        </div>
      </section>

      {/* Full Script + Exam Key Sidebar Layout */}
      <div className="pr-two-col">
        <MarkableScope
          chapterId={`Practice · ${unit.paperTitle} · Part ${unit.partNumber}`}
          highlights={highlights}
          onChange={onChangeHighlights}
        >
          <section className="pr-script-card" aria-label="Full dialogue script">
            <div className="pr-card-head">
              <div>
                <span className="mx-eyebrow">
                  Interactive Audioscript · Select text to Highlight / Note / Flashcard
                </span>
                <h3>
                  Part {unit.partNumber} · {unit.partTitle}
                </h3>
              </div>
              <span className="pr-progress-pill">
                {shadowedTurns.length}/{unit.turns.length} shadowed ({progressPct}%)
              </span>
            </div>

            <ol className="pr-turn-list">
              {unit.turns.map((line) => {
                const done = shadowedTurns.includes(line.index);
                const active = line.index === turn.index;
                const speakingThis = coach.speakingTurn === line.index;
                const maskedMode = visibility !== "full" && !active;

                return (
                  <li
                    key={line.index}
                    className={cn(
                      "pr-turn-row",
                      active && "is-active",
                      done && "is-done",
                      speakingThis && "is-speaking",
                    )}
                    onClick={() => onSelectTurn(line.index)}
                  >
                    <button
                      type="button"
                      className={cn("pr-check-circle", done && "is-done")}
                      aria-label={
                        done
                          ? `Unmark turn ${line.index + 1}`
                          : `Mark turn ${line.index + 1} shadowed`
                      }
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleShadowed(line.index);
                      }}
                    >
                      {done ? "✓" : line.index + 1}
                    </button>

                    <div className="pr-turn-body">
                      <div className="pr-turn-meta">
                        {line.speaker && <span className="pr-speaker-tag">{line.speaker}</span>}
                        {line.examKeys.map((k) => (
                          <span key={k} className="pr-inline-key-tag">
                            ★ {k}
                          </span>
                        ))}
                      </div>

                      <p className={cn("pr-turn-text", maskedMode && `mask-${visibility}`)}>
                        {visibility === "full" ? (
                          <MarkableText scope={`pr:${unit.id}:${line.index}`} text={line.text} />
                        ) : visibility === "initials" ? (
                          toInitialsHint(line.text)
                        ) : (
                          line.text
                        )}
                      </p>
                    </div>

                    <div className="pr-turn-row-actions" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        className="pr-icon-pill"
                        title="Speak this line"
                        onClick={() => {
                          onSelectTurn(line.index);
                          coach.speakTurn(line.index, line.text);
                        }}
                      >
                        🔊
                      </button>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        </MarkableScope>

        {/* Side Coach Card: Exam Key Vocabulary & Shadowing Guide */}
        <aside className="pr-side-stack">
          <section className="pr-side-card is-yellow">
            <div className="pr-side-head">
              <h3>★ Tested Exam Vocabulary ({unit.examAnswers.length})</h3>
              <button
                type="button"
                className="pr-mini-btn"
                onClick={() => setShowExamKeys((v) => !v)}
              >
                {showExamKeys ? "Hide" : "Reveal"}
              </button>
            </div>
            <p className="pr-side-copy">
              Official gap-fill answers tested in{" "}
              <b>
                {unit.paperTitle} · Part {unit.partNumber}
              </b>
              . Keep hidden if you plan to sit the exam cold first!
            </p>
            {showExamKeys ? (
              unit.examAnswers.length > 0 ? (
                <VocabFlashcardList
                  words={unit.examAnswers}
                  savedWords={savedWords}
                  onAdd={quickAddFlashcard}
                  onRemove={quickRemoveFlashcard}
                />
              ) : (
                <p className="pr-side-copy">
                  This part uses multiple-choice / matching items (no single-word gap answers).
                </p>
              )
            ) : (
              <div className="pr-spoiler-shield">
                <span>
                  Spoilers hidden · Click &ldquo;Reveal&rdquo; to inspect &amp; save to Flashcards
                </span>
              </div>
            )}
          </section>

          <section className="pr-side-card is-mint">
            <h3>4-Step IELTS Shadowing Loop</h3>
            <ol className="pr-guide-steps">
              <li>
                <b>1. Warm Ear (`Blind`):</b> Play each line with Speak Line (or Auto-Shadow) once
                without reading to catch the gist and speaker tone.
              </li>
              <li>
                <b>2. Mark &amp; Chunk (`Full Script`):</b> Turn on <code>Rhythm (/ · //)</code>,
                shadow 0.3s behind the speaker, and highlight new collocations.
              </li>
              <li>
                <b>3. Recall Drill (`Key Words` → `First Letters`):</b> Reconstruct grammar &amp;
                linking from memory cues.
              </li>
              <li>
                <b>4. Record &amp; Compare:</b> Record your take on tricky lines and compare
                intonation side-by-side.
              </li>
            </ol>
          </section>
        </aside>
      </div>
    </div>
  );
}

/* ---- Dictation Workspace ---------------------------------------------------------- */

function DictationWorkspace({
  unit,
  activeTurn,
  onSelectTurn,
  submode,
  onChangeSubmode,
  difficulty,
  onChangeDifficulty,
  firstLetterHints,
  onToggleHints,
  sentenceInputMode,
  onChangeSentenceInputMode,
  dictatedTurns,
  onMarkDictated,
  clozeBestPct,
  onRecordClozeScore,
  ttsRate,
  onChangeTtsRate,
  highlights,
  onChangeHighlights,
}: {
  unit: PracticeUnit;
  activeTurn: number;
  onSelectTurn: (idx: number) => void;
  submode: DictationSubmode;
  onChangeSubmode: (m: DictationSubmode) => void;
  difficulty: ClozeDifficulty;
  onChangeDifficulty: (d: ClozeDifficulty) => void;
  firstLetterHints: boolean;
  onToggleHints: () => void;
  sentenceInputMode: SentenceInputMode;
  onChangeSentenceInputMode: (mode: SentenceInputMode) => void;
  dictatedTurns: number[];
  onMarkDictated: (idx: number, done?: boolean) => void;
  clozeBestPct: number | null;
  onRecordClozeScore: (pct: number) => void;
  ttsRate: number;
  onChangeTtsRate: (rate: number) => void;
  highlights: Highlight[];
  onChangeHighlights: (next: Highlight[]) => void;
}) {
  const coach = useSpeechCoach(ttsRate);
  const flashcards = useFlashcards();

  // Cloze state (scoped cleanly per unit + difficulty via state reset effect)
  const [clozeTyped, setClozeTyped] = useState<Record<string, string>>({});
  const [clozeRevealed, setClozeRevealed] = useState<Record<string, boolean>>({});
  const [clozeChecked, setClozeChecked] = useState(false);

  // Sentence dictation state
  const [sentenceInputs, setSentenceInputs] = useState<Record<number, string>>({});
  const [sentenceDiffs, setSentenceDiffs] = useState<Record<number, SentenceDiffResult>>({});
  const [showInitialsSkeleton, setShowInitialsSkeleton] = useState(false);
  const [peekSentence, setPeekSentence] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsPortalReady, setSettingsPortalReady] = useState(false);
  const [dismissedHarvest, setDismissedHarvest] = useState<string[]>([]);

  const blankRefs = useRef<Map<string, HTMLInputElement>>(new Map());

  useEffect(() => {
    setClozeTyped({});
    setClozeRevealed({});
    setClozeChecked(false);
    setSentenceInputs({});
    setSentenceDiffs({});
    setPeekSentence(false);
    setDismissedHarvest([]);
  }, [unit.id, difficulty]);

  useEffect(() => {
    setPeekSentence(false);
  }, [activeTurn]);

  useEffect(() => {
    setSettingsPortalReady(true);
  }, []);

  useEffect(() => {
    if (!settingsOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSettingsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [settingsOpen]);

  const clozeByTurn = useMemo(
    () => unit.turns.map((t) => buildTurnCloze(unit, t, difficulty)),
    [difficulty, unit],
  );

  const allBlanks = useMemo(
    () =>
      clozeByTurn.flatMap((segs) =>
        segs.filter((s): s is Extract<ClozeSegment, { kind: "blank" }> => s.kind === "blank"),
      ),
    [clozeByTurn],
  );

  const clozeStats = useMemo(() => {
    let solved = 0;
    let revealedCount = 0;
    const missedWords: string[] = [];
    for (const b of allBlanks) {
      if (clozeRevealed[b.blankId]) {
        revealedCount++;
        missedWords.push(b.answer);
      } else if (isWordMatch(clozeTyped[b.blankId] ?? "", b.answer)) {
        solved++;
      } else if (clozeChecked) {
        missedWords.push(b.answer);
      }
    }
    const total = allBlanks.length;
    const pct = total > 0 ? Math.round((solved / total) * 100) : 100;
    const dismissed = new Set(dismissedHarvest.map((w) => w.toLowerCase()));
    const uniqueMissed = Array.from(new Set(missedWords)).filter(
      (w) => !dismissed.has(w.toLowerCase()),
    );
    return { solved, revealedCount, total, pct, missedWords: uniqueMissed };
  }, [allBlanks, clozeChecked, clozeRevealed, clozeTyped, dismissedHarvest]);

  const focusNextBlank = (currentId: string) => {
    const idx = allBlanks.findIndex((b) => b.blankId === currentId);
    if (idx >= 0 && idx + 1 < allBlanks.length) {
      const nextId = allBlanks[idx + 1].blankId;
      blankRefs.current.get(nextId)?.focus();
    }
  };

  const handleCheckCloze = () => {
    setClozeChecked(true);
    onRecordClozeScore(clozeStats.pct);
  };

  const handleRevealAllCloze = () => {
    const nextRev: Record<string, boolean> = {};
    for (const b of allBlanks) {
      if (!isWordMatch(clozeTyped[b.blankId] ?? "", b.answer)) {
        nextRev[b.blankId] = true;
      }
    }
    setClozeRevealed(nextRev);
    setClozeChecked(true);
    onRecordClozeScore(clozeStats.pct);
  };

  const savedWords = useMemo(
    () => new Set(flashcards.items.map((c) => c.word.toLowerCase())),
    [flashcards.items],
  );

  const saveWordToFlashcards = (word: string) => {
    const clean = word.trim();
    const key = clean.toLowerCase();
    if (!clean || savedWords.has(key)) return;
    flashcards.update((items) => [
      ...items,
      {
        id: newId(),
        word: clean,
        meaning: `Dictation key from ${unit.paperTitle} · Part ${unit.partNumber}`,
        chapterId: `Practice · ${unit.paperTitle} · Part ${unit.partNumber}`,
        createdAt: Date.now(),
      },
    ]);
  };

  const removeWordFromFlashcards = (word: string) => {
    const key = word.trim().toLowerCase();
    if (!key) return;
    flashcards.update((items) => items.filter((c) => c.word.toLowerCase() !== key));
  };

  // Sentence mode helpers
  const turn = unit.turns[activeTurn] ?? unit.turns[0];
  const currentTyped = sentenceInputs[turn.index] ?? "";
  const currentDiff = sentenceDiffs[turn.index] ?? null;
  const isTurnDictated = dictatedTurns.includes(turn.index);

  const checkCurrentSentence = () => {
    const res = diffSentence(turn.text, currentTyped);
    setSentenceDiffs((prev) => ({ ...prev, [turn.index]: res }));
    if (res.accuracyPct >= 80) {
      onMarkDictated(turn.index, true);
    }
  };

  const settingsOverlay =
    settingsPortalReady &&
    createPortal(
      <div className="mx-app pr-settings-portal" data-page-theme="light">
        {/*
          Fixed tab (same language as /ielts `.side-float`) — kept outside the drawer shell so
          Chrome cannot clip it when the panel is translated off-screen. Open state uses the same
          translate duration/easing as the drawer so they still ride together.
        */}
        <button
          type="button"
          className={cn("pr-settings-fab", settingsOpen && "is-open")}
          aria-expanded={settingsOpen}
          aria-controls="pr-dictation-settings"
          aria-label={settingsOpen ? "Close dictation settings" : "Open dictation settings"}
          title={settingsOpen ? "Close settings" : "Dictation settings"}
          onClick={() => setSettingsOpen((open) => !open)}
        >
          <ChevronsIcon flipped={!settingsOpen} />
        </button>

        <aside
          id="pr-dictation-settings"
          className={cn("pr-settings-drawer", settingsOpen && "is-open")}
          role="dialog"
          aria-modal={false}
          aria-hidden={!settingsOpen}
          aria-label="Dictation settings"
          inert={!settingsOpen ? true : undefined}
        >
          <div className="pr-settings-drawer-head">
            <h3>Settings</h3>
            <p className="pr-settings-drawer-sub">Applies to this Dictation Lab session.</p>
          </div>

          <div className="pr-settings-drawer-body">
            <section className="pr-settings-block">
              <h4 className="pr-settings-kicker">Mode</h4>
              <div className="pr-settings-cards" role="radiogroup" aria-label="Dictation mode">
                <button
                  type="button"
                  role="radio"
                  aria-checked={submode === "cloze"}
                  className={cn("pr-settings-card", submode === "cloze" && "is-active")}
                  onClick={() => onChangeSubmode("cloze")}
                >
                  <strong>Fill the blanks</strong>
                  <span>Hide key words and type into the gaps.</span>
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={submode === "sentence"}
                  className={cn("pr-settings-card", submode === "sentence" && "is-active")}
                  onClick={() => onChangeSubmode("sentence")}
                >
                  <strong>Type the sentence</strong>
                  <span>Hear the line, then type the whole sentence.</span>
                </button>
              </div>
            </section>

            {submode === "cloze" ? (
              <>
                <section className="pr-settings-block">
                  <h4 className="pr-settings-kicker">How many blanks</h4>
                  <div className="pr-settings-options" role="radiogroup" aria-label="Blank density">
                    {(
                      [
                        ["exam", "Easy", "Exam keys only · ~18%"],
                        ["standard", "Standard", "About 1 in 3 words"],
                        ["hard", "Hard", "About half the words"],
                      ] as const
                    ).map(([id, title, hint]) => (
                      <button
                        key={id}
                        type="button"
                        role="radio"
                        aria-checked={difficulty === id}
                        className={cn("pr-settings-option", difficulty === id && "is-active")}
                        onClick={() => onChangeDifficulty(id)}
                      >
                        <strong>{title}</strong>
                        <span>{hint}</span>
                      </button>
                    ))}
                  </div>
                </section>

                <section className="pr-settings-block">
                  <div className="pr-settings-switch-row">
                    <div className="pr-settings-switch-copy">
                      <strong>First-letter hints</strong>
                      <span>Show the first letter of each blank.</span>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={firstLetterHints}
                      aria-label={
                        firstLetterHints ? "First-letter hints on" : "First-letter hints off"
                      }
                      className={cn("pr-settings-switch", firstLetterHints && "is-on")}
                      onClick={onToggleHints}
                    >
                      <span className="pr-settings-switch-track" aria-hidden="true">
                        <span className="pr-settings-switch-knob" />
                      </span>
                    </button>
                  </div>
                </section>

                <section className="pr-settings-block">
                  <h4 className="pr-settings-kicker">Playback speed</h4>
                  <div className="pr-settings-row">
                    <PracticeSpeedControl value={ttsRate} onChange={onChangeTtsRate} />
                  </div>
                </section>
              </>
            ) : (
              <>
                <section className="pr-settings-block">
                  <h4 className="pr-settings-kicker">Input look</h4>
                  <div className="pr-settings-options" role="radiogroup" aria-label="Sentence input look">
                    {(
                      [
                        ["plain", "Plain", "Empty field — type freely"],
                        ["underscore", "Underscore", "Dashes mark each missing letter"],
                      ] as const
                    ).map(([id, title, hint]) => (
                      <button
                        key={id}
                        type="button"
                        role="radio"
                        aria-checked={sentenceInputMode === id}
                        className={cn("pr-settings-option", sentenceInputMode === id && "is-active")}
                        onClick={() => onChangeSentenceInputMode(id)}
                      >
                        <strong>{title}</strong>
                        <span>{hint}</span>
                      </button>
                    ))}
                  </div>
                </section>

                <section className="pr-settings-block">
                  <div className="pr-settings-switch-row">
                    <div className="pr-settings-switch-copy">
                      <strong>Show initials skeleton</strong>
                      <span>Reveal first letters as a typing guide.</span>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={showInitialsSkeleton}
                      aria-label={
                        showInitialsSkeleton
                          ? "Initials skeleton on"
                          : "Initials skeleton off"
                      }
                      className={cn("pr-settings-switch", showInitialsSkeleton && "is-on")}
                      onClick={() => setShowInitialsSkeleton((v) => !v)}
                    >
                      <span className="pr-settings-switch-track" aria-hidden="true">
                        <span className="pr-settings-switch-knob" />
                      </span>
                    </button>
                  </div>
                </section>

                <section className="pr-settings-block">
                  <h4 className="pr-settings-kicker">Playback speed</h4>
                  <div className="pr-settings-row">
                    <PracticeSpeedControl value={ttsRate} onChange={onChangeTtsRate} />
                  </div>
                </section>
              </>
            )}
          </div>

          {submode === "sentence" && (
            <div className="pr-settings-drawer-foot">
              <span>
                {dictatedTurns.length}/{unit.turns.length} lines mastered
              </span>
            </div>
          )}
        </aside>
      </div>,
      document.body,
    );

  return (
    <div className="pr-workspace">
      {settingsOverlay}

      {submode === "cloze" ? (
        <>
          {/* Cloze Scoreboard Strip */}
          <div className="pr-cloze-banner">
            <div className="pr-cloze-metrics">
              <div className="pr-metric">
                <small>Solved blanks</small>
                <b>
                  {clozeStats.solved} / {clozeStats.total}
                </b>
              </div>
              <div className="pr-metric">
                <small>Live accuracy</small>
                <b>{clozeStats.pct}%</b>
              </div>
              <div className="pr-metric">
                <small>Best saved</small>
                <b>{clozeBestPct !== null ? `${clozeBestPct}%` : "—"}</b>
              </div>
            </div>

            <div className="pr-cloze-actions">
              <button type="button" className="pr-action-btn is-mint" onClick={handleCheckCloze}>
                ✓ Check &amp; Save Score
              </button>
              <button
                type="button"
                className="pr-action-btn is-yellow"
                onClick={handleRevealAllCloze}
              >
                💡 Reveal Remaining
              </button>
              <button
                type="button"
                className="pr-mini-btn"
                onClick={() => {
                  setClozeTyped({});
                  setClozeRevealed({});
                  setClozeChecked(false);
                  setDismissedHarvest([]);
                }}
              >
                ↺ Reset
              </button>
            </div>
          </div>

          <div className="pr-two-col">
            <section className="pr-script-card" aria-label="Cloze dictation worksheet">
              <div className="pr-card-head">
                <div>
                  <span className="mx-eyebrow">
                    Type missing words while listening · Green ✓ lights up on match · Press Enter
                    for next blank
                  </span>
                  <h3>
                    Part {unit.partNumber} · {unit.partTitle}
                  </h3>
                </div>
              </div>

              <ol className="pr-turn-list is-cloze">
                {unit.turns.map((line, tIdx) => {
                  const segs = clozeByTurn[tIdx];
                  const active = tIdx === activeTurn;
                  return (
                    <li
                      key={line.index}
                      className={cn("pr-turn-row", active && "is-active")}
                      onClick={() => onSelectTurn(line.index)}
                    >
                      <span className="pr-line-num">{line.index + 1}</span>

                      <div className="pr-turn-body">
                        {line.speaker && (
                          <div className="pr-turn-meta">
                            <span className="pr-speaker-tag">{line.speaker}</span>
                          </div>
                        )}
                        <div className="pr-cloze-line">
                          {segs.map((seg, sIdx) => {
                            if (seg.kind === "text") {
                              return <span key={sIdx}>{seg.value}</span>;
                            }
                            const val = clozeTyped[seg.blankId] ?? "";
                            const slotLen = Math.max(1, seg.answer.length);
                            const matched = isWordMatch(val, seg.answer);
                            const revealed = Boolean(clozeRevealed[seg.blankId]);
                            // Live red once the blank is fully filled (or after Check)
                            const filled = val.trim().length >= slotLen;
                            const wrong = !matched && !revealed && (clozeChecked || filled);
                            const mask = buildClozeMask(val, seg.answer, firstLetterHints);
                            const entryCh = Math.max(5, Math.min(18, slotLen + 2.5));

                            return (
                              <span key={seg.blankId} className="pr-blank-cluster">
                                {seg.prefix && <span>{seg.prefix}</span>}
                                {revealed ? (
                                  <button
                                    type="button"
                                    className="pr-revealed-chip"
                                    title="Click to save to Flashcards"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      saveWordToFlashcards(seg.answer);
                                    }}
                                  >
                                    {seg.answer} <small>+card</small>
                                  </button>
                                ) : (
                                  <span className="pr-blank-box">
                                    {seg.isExamKey && (
                                      <span
                                        className="pr-blank-star"
                                        title="Official IELTS Exam Answer Word"
                                        aria-hidden="true"
                                      >
                                        ★
                                      </span>
                                    )}
                                    <span
                                      className={cn(
                                        "pr-blank-slot",
                                        matched && "is-correct",
                                        wrong && "is-wrong",
                                        seg.isExamKey && "is-exam",
                                      )}
                                      style={{ width: `${entryCh}ch` }}
                                    >
                                      <span className="pr-blank-entry">
                                        <span className="pr-blank-mask" aria-hidden="true">
                                          {mask.map((cell, i) => (
                                            <span
                                              key={i}
                                              className={cn(
                                                "pr-blank-cell",
                                                cell.kind === "typed" && "is-typed",
                                                cell.kind === "slot" && "is-slot",
                                                cell.kind === "hint" && "is-hint",
                                              )}
                                            >
                                              {cell.ch}
                                            </span>
                                          ))}
                                        </span>
                                        <input
                                          ref={(el) => {
                                            if (el) blankRefs.current.set(seg.blankId, el);
                                            else blankRefs.current.delete(seg.blankId);
                                          }}
                                          type="text"
                                          value={val}
                                          maxLength={slotLen + 1}
                                          aria-label={`Blank for ${seg.isExamKey ? "exam key " : ""}word (${seg.answer.length} letters)`}
                                          className="pr-cloze-input"
                                          spellCheck={false}
                                          autoComplete="off"
                                          autoCorrect="off"
                                          autoCapitalize="off"
                                          onFocus={() => onSelectTurn(line.index)}
                                          onChange={(e) => {
                                            const nextVal = e.target.value.slice(0, slotLen + 1);
                                            setClozeTyped((prev) => ({
                                              ...prev,
                                              [seg.blankId]: nextVal,
                                            }));
                                            if (isWordMatch(nextVal, seg.answer)) {
                                              // Smooth auto-advance when user finishes typing exact length or presses space
                                              if (nextVal.endsWith(" ")) {
                                                setClozeTyped((prev) => ({
                                                  ...prev,
                                                  [seg.blankId]: nextVal.trim(),
                                                }));
                                                focusNextBlank(seg.blankId);
                                              }
                                            }
                                          }}
                                          onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                              e.preventDefault();
                                              focusNextBlank(seg.blankId);
                                            } else if (e.key === "?" && e.shiftKey) {
                                              e.preventDefault();
                                              setClozeRevealed((prev) => ({
                                                ...prev,
                                                [seg.blankId]: true,
                                              }));
                                              focusNextBlank(seg.blankId);
                                            }
                                          }}
                                        />
                                      </span>
                                    </span>
                                    {!matched && (
                                      <button
                                        type="button"
                                        className="pr-peek-dot"
                                        title="Reveal this word (Shift+?)"
                                        aria-label="Reveal this blank"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setClozeRevealed((prev) => ({
                                            ...prev,
                                            [seg.blankId]: true,
                                          }));
                                        }}
                                      >
                                        ?
                                      </button>
                                    )}
                                  </span>
                                )}
                                {seg.suffix && <span>{seg.suffix}</span>}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      <div className="pr-turn-row-actions" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          className="pr-icon-pill"
                          title="Speak this line cleanly"
                          onClick={() => {
                            onSelectTurn(line.index);
                            coach.speakTurn(line.index, line.text);
                          }}
                        >
                          🔊
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>

            {/* Right Sidebar: Missed / Revealed Vocabulary Harvest */}
            <aside className="pr-side-stack">
              <section className="pr-side-card is-lavender">
                <h3>Vocabulary Harvest ({clozeStats.missedWords.length})</h3>
                <p className="pr-side-copy">
                  Words you peeked at or missed on check appear here so you can turn listening blind
                  spots directly into Flashcards.
                </p>
                {clozeStats.missedWords.length === 0 ? (
                  <p className="pr-empty-hint">
                    Click <b>?</b> on any tricky blank or press <b>Check &amp; Save Score</b> to
                    collect words to review.
                  </p>
                ) : (
                  <VocabFlashcardList
                    words={clozeStats.missedWords}
                    savedWords={savedWords}
                    onAdd={saveWordToFlashcards}
                    onRemove={removeWordFromFlashcards}
                    onDismiss={(word) =>
                      setDismissedHarvest((prev) =>
                        prev.includes(word.toLowerCase())
                          ? prev
                          : [...prev, word.toLowerCase()],
                      )
                    }
                  />
                )}
              </section>

              <section className="pr-side-card is-sky">
                <h3>Fast Keyboard Flow</h3>
                <ul className="pr-guide-steps">
                  <li>
                    <b>★ Starred blanks</b> are genuine IELTS test answers from this Part.
                  </li>
                  <li>
                    Press <b>Space</b> or <b>Enter</b> after a correct word to hop straight to the
                    next blank.
                  </li>
                  <li>
                    Press <b>Shift + ?</b> inside any blank to reveal it and jump forward.
                  </li>
                  <li>
                    Use the <b>🔊</b> button on any line to replay that sentence before typing.
                  </li>
                </ul>
              </section>
            </aside>
          </div>
        </>
      ) : (
        /* Submode 2B: Full Sentence / Turn Dictation */
        <div className="pr-sentence-dictation">
          {/* Turn Number Strip */}
          <div className="pr-turn-strip" role="navigation" aria-label="Transcript turns">
            {unit.turns.map((t) => {
              const done = dictatedTurns.includes(t.index);
              const cur = t.index === turn.index;
              return (
                <button
                  key={t.index}
                  type="button"
                  className={cn("pr-turn-dot", cur && "is-current", done && "is-done")}
                  onClick={() => onSelectTurn(t.index)}
                  title={`Turn ${t.index + 1}${t.speaker ? ` (${t.speaker})` : ""}`}
                >
                  {done ? "✓" : t.index + 1}
                </button>
              );
            })}
          </div>

          <section className="pr-focus-stage">
            <div className="pr-stage-head">
              <div className="pr-stage-badges">
                <span className="pr-turn-pill">
                  Line {turn.index + 1} of {unit.turns.length}
                </span>
                {turn.speaker && <span className="pr-speaker-badge">{turn.speaker}</span>}
                <span className="pr-meta-chip">{turn.wordCount} words</span>
                {turn.examKeys.length > 0 && (
                  <span className="pr-exam-key-pill">
                    ★ Contains {turn.examKeys.length} Exam{" "}
                    {turn.examKeys.length === 1 ? "Key" : "Keys"}
                  </span>
                )}
              </div>

              <div className="pr-stage-nav">
                <button
                  type="button"
                  className="pr-mini-btn"
                  disabled={turn.index === 0}
                  onClick={() => onSelectTurn(Math.max(0, turn.index - 1))}
                >
                  ← Prev Line
                </button>
                <button
                  type="button"
                  className="pr-mini-btn"
                  disabled={turn.index >= unit.turns.length - 1}
                  onClick={() => onSelectTurn(Math.min(unit.turns.length - 1, turn.index + 1))}
                >
                  Next Line →
                </button>
              </div>
            </div>

            <div className="pr-sentence-audio-row">
              <button
                type="button"
                className="pr-action-btn is-sky"
                onClick={() => coach.speakTurn(turn.index, turn.text)}
              >
                🔊 Play Line
              </button>
              <PracticeSpeedControl value={ttsRate} onChange={onChangeTtsRate} />
              <button
                type="button"
                className="pr-mini-btn"
                onClick={() => setPeekSentence((v) => !v)}
              >
                {peekSentence ? "Hide Official Script" : "👁 Peek Script"}
              </button>
            </div>

            {showInitialsSkeleton && sentenceInputMode === "plain" && (
              <div className="pr-skeleton-box">
                <span className="pr-skeleton-tag">Initials hint:</span>
                <p>{toInitialsHint(turn.text)}</p>
              </div>
            )}

            {peekSentence && (
              <div className="pr-skeleton-box is-peek">
                <span className="pr-skeleton-tag">Official transcript:</span>
                <p>{turn.text}</p>
              </div>
            )}

            {sentenceInputMode === "underscore" ? (
              <label className="pr-dictation-box-wrap">
                <span className="of-sr-only">Type what you hear for line {turn.index + 1}</span>
                <span className="pr-sentence-mask-slot">
                  <span className="pr-sentence-mask" aria-hidden="true">
                    {buildSentenceMask(turn.text, currentTyped, showInitialsSkeleton).map(
                      (cell, i) => (
                        <span
                          key={i}
                          className={cn(
                            "pr-sentence-mask-cell",
                            cell.kind === "typed" && "is-typed",
                            cell.kind === "slot" && "is-slot",
                            cell.kind === "hint" && "is-hint",
                            cell.kind === "fixed" && "is-fixed",
                          )}
                        >
                          {cell.ch}
                        </span>
                      ),
                    )}
                  </span>
                  <textarea
                    rows={3}
                    className="pr-dictation-textarea pr-sentence-mask-input"
                    spellCheck={false}
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    value={currentTyped}
                    onChange={(e) =>
                      setSentenceInputs((prev) => ({
                        ...prev,
                        [turn.index]: e.target.value,
                      }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        checkCurrentSentence();
                      }
                    }}
                  />
                </span>
              </label>
            ) : (
              <label className="pr-dictation-box-wrap">
                <span className="of-sr-only">Type what you hear for line {turn.index + 1}</span>
                <textarea
                  rows={3}
                  className="pr-dictation-textarea"
                  placeholder="Listen and type the full sentence here… (Press Enter to check word-by-word)"
                  value={currentTyped}
                  onChange={(e) =>
                    setSentenceInputs((prev) => ({ ...prev, [turn.index]: e.target.value }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      checkCurrentSentence();
                    }
                  }}
                />
              </label>
            )}

            <div className="pr-stage-actions">
              <div className="pr-stage-left-btns">
                <button
                  type="button"
                  className="pr-action-btn is-mint"
                  onClick={checkCurrentSentence}
                >
                  ✓ Check Sentence (Enter)
                </button>
                <button
                  type="button"
                  className="pr-mini-btn"
                  onClick={() => {
                    setSentenceInputs((prev) => ({ ...prev, [turn.index]: "" }));
                    setSentenceDiffs((prev) => {
                      const next = { ...prev };
                      delete next[turn.index];
                      return next;
                    });
                  }}
                >
                  Clear
                </button>
              </div>

              <div className="pr-stage-left-btns">
                <button
                  type="button"
                  className={cn("pr-master-btn", isTurnDictated && "is-done")}
                  onClick={() => onMarkDictated(turn.index, !isTurnDictated)}
                >
                  {isTurnDictated ? "✓ Mastered" : "Mark Mastered ✓"}
                </button>
                {turn.index + 1 < unit.turns.length && (
                  <button
                    type="button"
                    className="pr-action-btn is-sky"
                    onClick={() => onSelectTurn(turn.index + 1)}
                  >
                    Next Line →
                  </button>
                )}
              </div>
            </div>

            {currentDiff && (
              <div className="pr-diff-panel" data-testid="pr-sentence-diff">
                <div className="pr-diff-head">
                  <b>
                    Accuracy: {currentDiff.accuracyPct}% ({currentDiff.matched} /{" "}
                    {currentDiff.total} words)
                  </b>
                  <span className="pr-diff-legend">
                    <i className="is-match">✓ Matched</i>
                    <i className="is-missing">Missed word (click to +Flashcard)</i>
                    <i className="is-extra">Extra / typo</i>
                  </span>
                </div>

                <div className="pr-diff-tokens">
                  {currentDiff.tokens.map((tok, idx) => {
                    if (tok.kind === "match") {
                      return (
                        <span key={idx} className="pr-diff-chip is-match">
                          {tok.expected}
                        </span>
                      );
                    }
                    if (tok.kind === "missing") {
                      const saved = savedWords.has(tok.expected.toLowerCase());
                      return (
                        <button
                          key={idx}
                          type="button"
                          className={cn("pr-diff-chip is-missing", saved && "is-saved")}
                          title={
                            saved
                              ? `Remove “${tok.expected}” from Flashcards`
                              : `Add “${tok.expected}” to Flashcards`
                          }
                          onClick={() =>
                            saved
                              ? removeWordFromFlashcards(tok.expected)
                              : saveWordToFlashcards(tok.expected)
                          }
                        >
                          {tok.expected} {saved ? "✓" : "+"}
                        </button>
                      );
                    }
                    return (
                      <span key={idx} className="pr-diff-chip is-extra">
                        {tok.typed}
                      </span>
                    );
                  })}
                </div>

                <MarkableScope
                  chapterId={`Practice · ${unit.paperTitle} · Part ${unit.partNumber}`}
                  highlights={highlights}
                  onChange={onChangeHighlights}
                >
                  <p className="pr-official-script-reveal">
                    <span className="pr-official-tag">Official script:</span>{" "}
                    <MarkableText scope={`pr:${unit.id}:${turn.index}`} text={turn.text} />
                  </p>
                </MarkableScope>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

/* ---- Main /ielts/practice Studio App ---------------------------------------------- */

export function PracticeStudioApp({ fontClassName }: { fontClassName: string }) {
  const router = useRouter();
  const [prefs, setPrefs] = usePracticePrefs();
  const {
    map: progressMap,
    getUnit,
    toggleShadowedTurn,
    markDictatedTurn,
    recordClozeScore,
    setUnitHighlights,
    resetUnitProgress,
  } = usePracticeProgress();
  const notes = useNotes();
  const flashcards = useFlashcards();
  useSyncOfficialNotes();

  const [notesOpen, setNotesOpen] = useState(false);
  const [cardsOpen, setCardsOpen] = useState(false);
  const [browserOpen, setBrowserOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [bookFilter, setBookFilter] = useState<string>("all");
  const [partFilter, setPartFilter] = useState<number | "all">("all");
  const [activeTurn, setActiveTurn] = useState(0);

  // Support deep links like /ielts/practice?paper=ap4-test-1&part=2&mode=dictation cleanly after mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qPaper = params.get("paper");
    const qPart = Number(params.get("part"));
    const qMode = params.get("mode");

    if (!qPaper && !qPart && !qMode) return;
    setPrefs((prev) => {
      const validUnit = qPaper
        ? PRACTICE_UNITS.find(
            (u) =>
              u.paperSlug === qPaper && (qPart >= 1 && qPart <= 4 ? u.partNumber === qPart : true),
          )
        : undefined;
      return {
        ...prev,
        ...(validUnit
          ? { paperSlug: validUnit.paperSlug, partNumber: validUnit.partNumber }
          : qPart >= 1 && qPart <= 4
            ? { partNumber: qPart as 1 | 2 | 3 | 4 }
            : {}),
        ...(qMode === "shadowing" || qMode === "dictation" ? { mode: qMode } : {}),
      };
    });
  }, [setPrefs]);

  const unit = useMemo(
    () => findPracticeUnit(prefs.paperSlug, prefs.partNumber),
    [prefs.paperSlug, prefs.partNumber],
  );

  useEffect(() => {
    setActiveTurn(0);
  }, [unit.id]);

  const unitProg = getUnit(unit.id);
  const ttsRate = resolveTtsRate(prefs.ttsRate);
  const setTtsRate = (rate: number) => setPrefs((prev) => ({ ...prev, ttsRate: rate }));

  const selectUnit = (paperSlug: string, partNumber: 1 | 2 | 3 | 4) => {
    setPrefs((prev) => ({ ...prev, paperSlug, partNumber }));
    setBrowserOpen(false);
  };

  const setMode = (mode: PracticeMode) => setPrefs((prev) => ({ ...prev, mode }));

  const globalStats = useMemo(() => {
    let unitsTouched = 0;
    let totalShadowed = 0;
    let totalDictated = 0;
    let clozeCount = 0;
    let clozeSum = 0;
    for (const u of Object.values(progressMap)) {
      if (u.shadowedTurns.length > 0 || u.dictatedTurns.length > 0 || u.clozeBestPct !== null) {
        unitsTouched++;
      }
      totalShadowed += u.shadowedTurns.length;
      totalDictated += u.dictatedTurns.length;
      if (u.clozeBestPct !== null) {
        clozeCount++;
        clozeSum += u.clozeBestPct;
      }
    }
    return {
      unitsTouched,
      totalShadowed,
      totalDictated,
      avgCloze: clozeCount > 0 ? `${Math.round(clozeSum / clozeCount)}%` : "—",
    };
  }, [progressMap]);

  const books = useMemo(() => Array.from(new Set(PRACTICE_UNITS.map((u) => u.book))), []);

  const papersInCurrentBook = useMemo(() => {
    const seen = new Set<string>();
    return PRACTICE_UNITS.filter((u) => {
      if (u.book !== unit.book || seen.has(u.paperSlug)) return false;
      seen.add(u.paperSlug);
      return true;
    });
  }, [unit.book]);

  const filteredUnits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRACTICE_UNITS.filter((u) => {
      if (bookFilter !== "all" && u.book !== bookFilter) return false;
      if (partFilter !== "all" && u.partNumber !== partFilter) return false;
      if (!q) return true;
      return (
        u.partTitle.toLowerCase().includes(q) ||
        u.paperTitle.toLowerCase().includes(q) ||
        u.partKind.toLowerCase().includes(q)
      );
    });
  }, [bookFilter, partFilter, searchQuery]);

  const openNoteFromPractice = useCallback(
    (note: Note) => {
      setNotesOpen(false);
      router.push(`/ielts#${encodeURIComponent(note.chapterId)}`);
    },
    [router],
  );

  return (
    <div data-page-theme="light" className={`ielts-app mx-app pr-app-shell ${fontClassName}`}>
      <header className="topbar of-topbar pr-topbar">
        <div className="topbar-left pr-topbar-left">
          <Link className="brand of-brand" href="/ielts">
            <ListeningSkillIcon size={22} />
            <span className="brand-name">
              <span>IELTS Practice Lab</span>
            </span>
          </Link>
        </div>

        <div className="topbar-right of-topbar-actions">
          <Link className="cards-btn of-top-btn is-yellow" href="/ielts/official">
            <BookVolumeIcon fill="#fef08a" size={18} />
            <span>Official Tests</span>
          </Link>
          <button
            type="button"
            className="cards-btn notes-btn of-top-btn is-mint"
            onClick={() => setNotesOpen(true)}
          >
            <NotesBrushIcon />
            <b className="btn-label">Notes</b>
            {notes.items.length > 0 && <span className="of-top-count">{notes.items.length}</span>}
          </button>
          <button
            type="button"
            className="cards-btn of-top-btn is-lavender"
            onClick={() => setCardsOpen(true)}
          >
            <FlashcardsStackIcon />
            <span>Flashcards</span>
            {flashcards.items.length > 0 && (
              <span className="of-top-count">{flashcards.items.length}</span>
            )}
          </button>
          <Link className="cards-btn of-top-btn is-sky" href="/ielts">
            <CourseBookIcon />
            <span>Course reader</span>
          </Link>
        </div>
      </header>

      <main className="mx-main pr-main">
        {/* Sketchnote Hero + Mode Cards */}
        <section className="of-sketch-hero pr-hero" aria-label="Shadowing and Dictation Studio">
          <div className="of-hero-top pr-hero-top">
            <div className="of-hero-mascot pr-hide-mobile">
              <LearnerDeskIllustration className="of-learner-svg" />
            </div>

            <div className="of-hero-headline-wrap">
              <p className="mx-eyebrow of-hero-eyebrow">
                Official IELTS Audioscripts · {PRACTICE_UNITS.length} Parts · 4 Books
              </p>
              <h1 className="of-hero-title pr-hero-title">
                <span className="of-brush-line is-sky">
                  <span>Shadow the Rhythm</span>
                </span>
                <span className="of-brush-line is-yellow">
                  <span>Dictate Every Key Word</span>
                </span>
              </h1>
              <p className="of-hero-ribbon">
                Active ear-and-voice drills built directly from{" "}
                <mark>16 Official IELTS Listening transcripts</mark>.
              </p>
            </div>

            <div className="of-hero-mascot pr-hide-mobile">
              <StudyBotMascot variant="hero" />
            </div>
          </div>

          {/* Giant 2-Mode Switcher */}
          <div className="pr-mode-cards" role="tablist" aria-label="Practice mode">
            <button
              type="button"
              role="tab"
              aria-selected={prefs.mode === "shadowing"}
              data-testid="pr-mode-shadowing"
              className={cn("pr-mode-card is-sky", prefs.mode === "shadowing" && "is-selected")}
              onClick={() => setMode("shadowing")}
            >
              <div className="pr-mode-icon">
                <SpeakingSkillIcon size={34} />
              </div>
              <div className="pr-mode-copy">
                <div className="pr-mode-title-row">
                  <span>Shadowing Studio</span>
                  {prefs.mode === "shadowing" && <span className="pr-active-pill">Active</span>}
                </div>
                <p>
                  4-step visibility (Full → Key Words → Initials → Blind), `/` rhythm chunking,
                  Auto-Shadow pause timer &amp; Mic voice recorder.
                </p>
              </div>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={prefs.mode === "dictation"}
              data-testid="pr-mode-dictation"
              className={cn("pr-mode-card is-yellow", prefs.mode === "dictation" && "is-selected")}
              onClick={() => setMode("dictation")}
            >
              <div className="pr-mode-icon">
                <WritingSkillIcon size={34} />
              </div>
              <div className="pr-mode-copy">
                <div className="pr-mode-title-row">
                  <span>Dictation Lab</span>
                  {prefs.mode === "dictation" && <span className="pr-active-pill">Active</span>}
                </div>
                <p>
                  Smart Cloze blanks starring Official Exam Answers (`★`) + Full-Sentence typing
                  with instant word-by-word diff &amp; Flashcard harvest.
                </p>
              </div>
            </button>
          </div>

          <ul className="of-pillars-row pr-stats-strip">
            <li>
              <SketchCheckBoxIcon size={20} />
              <span className="of-pillar-text">
                Scripts practiced: {globalStats.unitsTouched} / {PRACTICE_UNITS.length}
              </span>
            </li>
            <li className="of-pillar-sep" aria-hidden="true">
              /
            </li>
            <li>
              <SketchCheckBoxIcon size={20} />
              <span className="of-pillar-text">Turns shadowed: {globalStats.totalShadowed}</span>
            </li>
            <li className="of-pillar-sep" aria-hidden="true">
              /
            </li>
            <li>
              <SketchCheckBoxIcon size={20} />
              <span className="of-pillar-text">
                Lines dictated: {globalStats.totalDictated} · Avg Cloze: {globalStats.avgCloze}
              </span>
            </li>
          </ul>
        </section>

        {/* Quick Script Picker Bar + 64-Script Browser Drawer */}
        <section className="pr-selector-card" aria-label="Choose official IELTS transcript">
          <div className="pr-selector-top">
            <div className="pr-picker-controls">
              <label className="pr-select-field">
                <span>Collection</span>
                <select
                  value={unit.book}
                  onChange={(e) => {
                    const firstInBook = PRACTICE_UNITS.find((u) => u.book === e.target.value);
                    if (firstInBook) selectUnit(firstInBook.paperSlug, unit.partNumber);
                  }}
                >
                  {books.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </label>

              <label className="pr-select-field">
                <span>Paper</span>
                <select
                  value={unit.paperSlug}
                  onChange={(e) => selectUnit(e.target.value, unit.partNumber)}
                >
                  {papersInCurrentBook.map((p) => (
                    <option key={p.paperSlug} value={p.paperSlug}>
                      Test {p.testNumber}
                    </option>
                  ))}
                </select>
              </label>

              <div className="pr-part-tabs" role="tablist" aria-label="Listening Part">
                {([1, 2, 3, 4] as const).map((pt) => {
                  const ptUnit = findPracticeUnit(unit.paperSlug, pt);
                  const ptProg = getUnit(ptUnit.id);
                  const touched =
                    ptProg.shadowedTurns.length > 0 ||
                    ptProg.dictatedTurns.length > 0 ||
                    ptProg.clozeBestPct !== null;
                  return (
                    <button
                      key={pt}
                      type="button"
                      role="tab"
                      aria-selected={unit.partNumber === pt}
                      className={cn(
                        "pr-part-tab",
                        unit.partNumber === pt && "is-active",
                        touched && "is-touched",
                      )}
                      onClick={() => selectUnit(unit.paperSlug, pt)}
                    >
                      <span>Part {pt}</span>
                      {touched && <i aria-hidden="true">✓</i>}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pr-selector-right">
              <button
                type="button"
                className={cn("pr-browse-btn", browserOpen && "is-open")}
                onClick={() => setBrowserOpen((v) => !v)}
              >
                <SketchSparkleIcon size={16} fill="#fef08a" />
                <span>
                  {browserOpen
                    ? "Close Library ▲"
                    : `Browse All ${PRACTICE_UNITS.length} Scripts ▼`}
                </span>
              </button>
              <Link
                href={`/ielts/official/${unit.paperSlug}`}
                className="pr-exam-jump-link"
                title="Open the full 4-skill IELTS exam for this paper"
              >
                Take Test {unit.testNumber} →
              </Link>
            </div>
          </div>

          <div className="pr-unit-summary">
            <div className="pr-unit-title-group">
              <span className="pr-kind-badge">{unit.partKind}</span>
              <h2>{unit.partTitle}</h2>
              <span className="pr-unit-stats">
                {unit.turns.length} turns · {unit.totalWords} words
                {unit.examAnswers.length > 0 && ` · ★ ${unit.examAnswers.length} exam keys`}
              </span>
            </div>

            {(unitProg.shadowedTurns.length > 0 ||
              unitProg.dictatedTurns.length > 0 ||
              unitProg.clozeBestPct !== null) && (
              <button
                type="button"
                className="pr-reset-link"
                onClick={() => resetUnitProgress(unit.id)}
              >
                Reset Part progress
              </button>
            )}
          </div>

          {browserOpen && (
            <div className="pr-library-drawer">
              <div className="pr-library-filters">
                <input
                  type="search"
                  className="pr-library-search"
                  placeholder="Search 64 topics (e.g. Sailing, Pottery, Museum, Climate, Volunteer)…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="pr-seg-pills">
                  <button
                    type="button"
                    className={cn("pr-seg-pill", bookFilter === "all" && "is-active")}
                    onClick={() => setBookFilter("all")}
                  >
                    All Books
                  </button>
                  {books.map((b, idx) => (
                    <button
                      key={b}
                      type="button"
                      className={cn("pr-seg-pill", bookFilter === b && "is-active")}
                      onClick={() => setBookFilter(b)}
                    >
                      AP {idx + 1}
                    </button>
                  ))}
                </div>
                <div className="pr-seg-pills">
                  <button
                    type="button"
                    className={cn("pr-seg-pill", partFilter === "all" && "is-active")}
                    onClick={() => setPartFilter("all")}
                  >
                    All Parts
                  </button>
                  {([1, 2, 3, 4] as const).map((pt) => (
                    <button
                      key={pt}
                      type="button"
                      className={cn("pr-seg-pill", partFilter === pt && "is-active")}
                      onClick={() => setPartFilter(pt)}
                    >
                      P{pt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pr-library-grid">
                {filteredUnits.map((item) => {
                  const prog = getUnit(item.id);
                  const selected = item.id === unit.id;
                  const doneCount = prog.shadowedTurns.length + prog.dictatedTurns.length;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={cn(
                        "pr-library-card",
                        selected && "is-selected",
                        doneCount > 0 && "is-started",
                      )}
                      onClick={() => selectUnit(item.paperSlug, item.partNumber)}
                    >
                      <div className="pr-lib-card-top">
                        <span className="pr-lib-tag">
                          {item.bookShort} · T{item.testNumber} · Part {item.partNumber}
                        </span>
                        {prog.clozeBestPct !== null && (
                          <span className="pr-lib-score">{prog.clozeBestPct}%</span>
                        )}
                      </div>
                      <strong>{item.partTitle}</strong>
                      <small>
                        {item.partKind} · {item.turns.length} turns · {item.totalWords}w
                      </small>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* Active Practice Mode */}
        {prefs.mode === "shadowing" ? (
          <ShadowingWorkspace
            unit={unit}
            activeTurn={activeTurn}
            onSelectTurn={setActiveTurn}
            visibility={prefs.shadowVisibility}
            onChangeVisibility={(shadowVisibility) =>
              setPrefs((prev) => ({ ...prev, shadowVisibility }))
            }
            showProsody={prefs.showProsody}
            onToggleProsody={() =>
              setPrefs((prev) => ({ ...prev, showProsody: !prev.showProsody }))
            }
            shadowedTurns={unitProg.shadowedTurns}
            onToggleShadowed={(idx, force) => toggleShadowedTurn(unit.id, idx, force)}
            ttsRate={ttsRate}
            onChangeTtsRate={setTtsRate}
            highlights={unitProg.highlights ?? []}
            onChangeHighlights={(hl) => setUnitHighlights(unit.id, hl)}
          />
        ) : (
          <DictationWorkspace
            unit={unit}
            activeTurn={activeTurn}
            onSelectTurn={setActiveTurn}
            submode={prefs.dictationSubmode}
            onChangeSubmode={(dictationSubmode) =>
              setPrefs((prev) => ({ ...prev, dictationSubmode }))
            }
            difficulty={prefs.clozeDifficulty}
            onChangeDifficulty={(clozeDifficulty) =>
              setPrefs((prev) => ({ ...prev, clozeDifficulty }))
            }
            firstLetterHints={prefs.firstLetterHints}
            onToggleHints={() =>
              setPrefs((prev) => ({ ...prev, firstLetterHints: !prev.firstLetterHints }))
            }
            sentenceInputMode={prefs.sentenceInputMode ?? "plain"}
            onChangeSentenceInputMode={(sentenceInputMode) =>
              setPrefs((prev) => ({ ...prev, sentenceInputMode }))
            }
            dictatedTurns={unitProg.dictatedTurns}
            onMarkDictated={(idx, done) => markDictatedTurn(unit.id, idx, done)}
            clozeBestPct={unitProg.clozeBestPct}
            onRecordClozeScore={(pct) => recordClozeScore(unit.id, pct)}
            ttsRate={ttsRate}
            onChangeTtsRate={setTtsRate}
            highlights={unitProg.highlights ?? []}
            onChangeHighlights={(hl) => setUnitHighlights(unit.id, hl)}
          />
        )}
      </main>

      {notesOpen && (
        <NotesPanel
          labels={PRACTICE_NOTE_LABELS}
          order={PRACTICE_NOTE_ORDER}
          onOpen={openNoteFromPractice}
          canOpen={canOpenPracticeNote}
          onClose={() => setNotesOpen(false)}
        />
      )}
      {cardsOpen && <FlashcardsPanel onClose={() => setCardsOpen(false)} />}
    </div>
  );
}
