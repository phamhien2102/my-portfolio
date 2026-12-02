"use client";

import { useMemo, useRef, useState } from "react";

import { cn } from "@/lib/cn";

import { newId, useFlashcards } from "../lib/study-store";
import { MarkableScope, MarkableText } from "../mock/highlights";
import type { Highlight } from "../mock/run";
import { useSpeechCoach } from "./practice-audio";
import { PracticeSpeedControl, VocabFlashcardList } from "./practice-ui";
import {
  buildClozeMask,
  buildSentenceMask,
  buildTurnCloze,
  diffSentence,
  isWordMatch,
  type ClozeDifficulty,
  type ClozeSegment,
  type DictationSubmode,
  type PracticeUnit,
  type SentenceDiffResult,
  type SentenceInputMode,
} from "./practice-utils";

export function DictationWorkspace({
  unit,
  activeTurn,
  onSelectTurn,
  submode,
  onChangeSubmode,
  difficulty,
  onChangeDifficulty,
  firstLetterHints,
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

  const [clozeTyped, setClozeTyped] = useState<Record<string, string>>({});
  const [clozeRevealed, setClozeRevealed] = useState<Record<string, boolean>>({});
  const [clozeChecked, setClozeChecked] = useState(false);
  const [sentenceInputs, setSentenceInputs] = useState<Record<number, string>>({});
  const [sentenceDiffs, setSentenceDiffs] = useState<Record<number, SentenceDiffResult>>({});
  const [answerReveal, setAnswerReveal] = useState({ turn: -1, open: false });
  const [dismissedHarvest, setDismissedHarvest] = useState<string[]>([]);

  const blankRefs = useRef<Map<string, HTMLInputElement>>(new Map());
  const sessionKey = `${unit.id}:${difficulty}`;
  const [boundKey, setBoundKey] = useState(sessionKey);
  const showAnswer = answerReveal.turn === activeTurn && answerReveal.open;

  if (boundKey !== sessionKey) {
    setBoundKey(sessionKey);
    setClozeTyped({});
    setClozeRevealed({});
    setClozeChecked(false);
    setSentenceInputs({});
    setSentenceDiffs({});
    setAnswerReveal({ turn: -1, open: false });
    setDismissedHarvest([]);
  }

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
    const missedWords: string[] = [];
    for (const b of allBlanks) {
      if (clozeRevealed[b.blankId]) missedWords.push(b.answer);
      else if (isWordMatch(clozeTyped[b.blankId] ?? "", b.answer)) solved++;
      else if (clozeChecked) missedWords.push(b.answer);
    }
    const total = allBlanks.length;
    const pct = total > 0 ? Math.round((solved / total) * 100) : 100;
    const dismissed = new Set(dismissedHarvest.map((w) => w.toLowerCase()));
    return {
      solved,
      total,
      pct,
      missedWords: Array.from(new Set(missedWords)).filter((w) => !dismissed.has(w.toLowerCase())),
    };
  }, [allBlanks, clozeChecked, clozeRevealed, clozeTyped, dismissedHarvest]);

  const focusNextBlank = (currentId: string) => {
    const idx = allBlanks.findIndex((b) => b.blankId === currentId);
    if (idx >= 0 && idx + 1 < allBlanks.length) {
      blankRefs.current.get(allBlanks[idx + 1].blankId)?.focus();
    }
  };

  const handleCheckCloze = () => {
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

  const turn = unit.turns[activeTurn] ?? unit.turns[0];
  const currentTyped = sentenceInputs[turn.index] ?? "";
  const currentDiff = sentenceDiffs[turn.index] ?? null;
  const isTurnDictated = dictatedTurns.includes(turn.index);

  const checkCurrentSentence = () => {
    const res = diffSentence(turn.text, currentTyped);
    setSentenceDiffs((prev) => ({ ...prev, [turn.index]: res }));
    if (res.accuracyPct === 100) onMarkDictated(turn.index, true);
    else if (isTurnDictated) onMarkDictated(turn.index, false);
  };

  const sentencePassed =
    currentDiff !== null && currentDiff.total > 0 && currentDiff.accuracyPct === 100;

  /** First incomplete turn from the start — later dots stay locked until this one is 100%. */
  const maxUnlockedTurn = useMemo(() => {
    let i = 0;
    while (i < unit.turns.length && dictatedTurns.includes(i)) i++;
    return Math.min(i, Math.max(0, unit.turns.length - 1));
  }, [dictatedTurns, unit.turns.length]);

  const sentenceCharGrades = useMemo(() => {
    if (!currentDiff) return null;
    const expected = turn.text;
    const typed = currentTyped;
    const len = Math.max(expected.length, typed.length);
    const grades: Array<"ok" | "bad" | "empty"> = [];
    for (let i = 0; i < len; i++) {
      if (i >= typed.length) {
        grades.push("empty");
        continue;
      }
      if (i >= expected.length) {
        grades.push("bad");
        continue;
      }
      const a = expected[i]!;
      const b = typed[i]!;
      if (a === b || a.toLowerCase() === b.toLowerCase()) grades.push("ok");
      else if (/\s/.test(a) && /\s/.test(b)) grades.push("ok");
      else grades.push("bad");
    }
    return grades;
  }, [currentDiff, currentTyped, turn.text]);

  const goNextSentence = () => {
    if (!sentencePassed || turn.index >= unit.turns.length - 1) return;
    const nextIdx = turn.index + 1;
    // Always start the next sentence with a blank field (and no leftover check state).
    setSentenceInputs((prev) => {
      const next = { ...prev };
      delete next[nextIdx];
      return next;
    });
    setSentenceDiffs((prev) => {
      const next = { ...prev };
      delete next[nextIdx];
      return next;
    });
    setAnswerReveal({ turn: -1, open: false });
    onSelectTurn(nextIdx);
  };

  return (
    <div className="pr-workspace pr-dictation-workspace">
      <div className="pr-simple-bar">
        <div className="pr-vis-row">
          <div className="pr-vis-steps" role="tablist" aria-label="Dictation mode">
            <button
              type="button"
              role="tab"
              aria-selected={submode === "cloze"}
              className={cn("pr-vis-step", submode === "cloze" && "is-active")}
              onClick={() => onChangeSubmode("cloze")}
            >
              Blanks
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={submode === "sentence"}
              className={cn("pr-vis-step", submode === "sentence" && "is-active")}
              onClick={() => onChangeSubmode("sentence")}
            >
              Sentence
            </button>
          </div>
          {submode === "cloze" ? (
            <div className="pr-vis-steps" role="radiogroup" aria-label="Difficulty">
              {(
                [
                  ["exam", "Easy"],
                  ["standard", "Standard"],
                  ["hard", "Hard"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={difficulty === id}
                  className={cn("pr-vis-step", difficulty === id && "is-active")}
                  onClick={() => onChangeDifficulty(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          ) : (
            <div className="pr-vis-steps" role="radiogroup" aria-label="Input look">
              {(
                [
                  ["plain", "Plain"],
                  ["underscore", "---"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={sentenceInputMode === id}
                  className={cn("pr-vis-step", sentenceInputMode === id && "is-active")}
                  onClick={() => onChangeSentenceInputMode(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
        <PracticeSpeedControl value={ttsRate} onChange={onChangeTtsRate} />
      </div>

      {submode === "cloze" ? (
        <>
          <div className="pr-simple-bar pr-cloze-actions-bar">
            <span className="pr-simple-progress">
              {clozeStats.solved}/{clozeStats.total}
              {clozeBestPct !== null ? ` · best ${clozeBestPct}%` : ""}
            </span>
            <div className="pr-stage-primary">
              <button
                type="button"
                className="pr-action-btn is-sky"
                onClick={() => {
                  const line = unit.turns[activeTurn] ?? unit.turns[0];
                  coach.speakTurn(line.index, line.text);
                }}
              >
                Play
              </button>
              <button type="button" className="pr-action-btn is-mint" onClick={handleCheckCloze}>
                Check
              </button>
            </div>
          </div>

          <section className="pr-script-card" aria-label="Cloze worksheet">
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
                          if (seg.kind === "text") return <span key={sIdx}>{seg.value}</span>;
                          const val = clozeTyped[seg.blankId] ?? "";
                          const slotLen = Math.max(1, seg.answer.length);
                          const matched = isWordMatch(val, seg.answer);
                          const revealed = Boolean(clozeRevealed[seg.blankId]);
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
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    saveWordToFlashcards(seg.answer);
                                  }}
                                >
                                  {seg.answer}
                                </button>
                              ) : (
                                <span className="pr-blank-box">
                                  {seg.isExamKey && (
                                    <span className="pr-blank-star" aria-hidden="true">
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
                                        aria-label={`Blank (${seg.answer.length} letters)`}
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
                                          if (
                                            isWordMatch(nextVal, seg.answer) &&
                                            nextVal.endsWith(" ")
                                          ) {
                                            setClozeTyped((prev) => ({
                                              ...prev,
                                              [seg.blankId]: nextVal.trim(),
                                            }));
                                            focusNextBlank(seg.blankId);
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
                                      aria-label="Reveal blank"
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
                        className="pr-line-play"
                        title="Play this line"
                        aria-label={`Play line ${line.index + 1}`}
                        onClick={() => {
                          onSelectTurn(line.index);
                          coach.speakTurn(line.index, line.text);
                        }}
                      >
                        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                          <path d="M4.2 2.8v10.4L13 8Z" fill="currentColor" />
                        </svg>
                      </button>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          <details className="pr-helper pr-helper-solo">
            <summary>Missed words ({clozeStats.missedWords.length})</summary>
            <div className="pr-more-row">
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
                Reset blanks
              </button>
            </div>
            {clozeStats.missedWords.length > 0 ? (
              <VocabFlashcardList
                words={clozeStats.missedWords}
                savedWords={savedWords}
                onAdd={saveWordToFlashcards}
                onRemove={removeWordFromFlashcards}
                onDismiss={(word) =>
                  setDismissedHarvest((prev) =>
                    prev.includes(word.toLowerCase()) ? prev : [...prev, word.toLowerCase()],
                  )
                }
              />
            ) : (
              <p className="pr-side-copy">Missed words show up here after Check or ?.</p>
            )}
          </details>
        </>
      ) : (
        <div className="pr-sentence-dictation">
          <div className="pr-turn-strip" role="navigation" aria-label="Turns">
            {unit.turns.map((t) => {
              const done = dictatedTurns.includes(t.index);
              const cur = t.index === turn.index;
              const locked = t.index > maxUnlockedTurn;
              return (
                <button
                  key={t.index}
                  type="button"
                  className={cn(
                    "pr-turn-dot",
                    cur && "is-current",
                    done && "is-done",
                    locked && "is-locked",
                  )}
                  disabled={locked}
                  title={
                    locked
                      ? "Finish the current sentence at 100% before unlocking this line"
                      : undefined
                  }
                  onClick={() => {
                    if (!locked) onSelectTurn(t.index);
                  }}
                >
                  {done ? "✓" : t.index + 1}
                </button>
              );
            })}
          </div>

          <section
            className={cn("pr-focus-stage", isTurnDictated && "is-mastered")}
            aria-label="Sentence dictation"
          >
            <div className="pr-stage-head">
              <div className="pr-stage-badges">
                <span className="pr-turn-pill">
                  {turn.index + 1} / {unit.turns.length}
                </span>
                {turn.speaker && <span className="pr-speaker-badge">{turn.speaker}</span>}
              </div>
              <button
                type="button"
                className={cn("pr-line-play", showAnswer && "is-on")}
                aria-label={showAnswer ? "Hide answer" : "Show answer"}
                title={showAnswer ? "Hide answer" : "Show answer"}
                onClick={() =>
                  setAnswerReveal((prev) => ({
                    turn: activeTurn,
                    open: !(prev.turn === activeTurn && prev.open),
                  }))
                }
              >
                <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                  {showAnswer ? (
                    <>
                      <path
                        d="M2 8s2.4-4.2 6-4.2S14 8 14 8s-2.4 4.2-6 4.2S2 8 2 8Z"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinejoin="round"
                      />
                      <circle cx="8" cy="8" r="1.7" fill="currentColor" />
                      <path
                        d="M3 13.2 13 2.8"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </>
                  ) : (
                    <>
                      <path
                        d="M2 8s2.4-4.2 6-4.2S14 8 14 8s-2.4 4.2-6 4.2S2 8 2 8Z"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinejoin="round"
                      />
                      <circle cx="8" cy="8" r="1.7" fill="currentColor" />
                    </>
                  )}
                </svg>
              </button>
            </div>

            <div className="pr-stage-primary">
              <button
                type="button"
                className="pr-action-btn is-sky is-primary"
                onClick={() => coach.speakTurn(turn.index, turn.text)}
              >
                Play
              </button>
            </div>

            {sentenceInputMode === "underscore" ? (
              <label className="pr-dictation-box-wrap">
                <span className="of-sr-only">Type what you hear</span>
                <span className="pr-sentence-mask-slot">
                  <span className="pr-sentence-mask" aria-hidden="true">
                    {buildSentenceMask(turn.text, currentTyped, false).map((cell, i) => {
                      const grade = sentenceCharGrades?.[i];
                      return (
                        <span
                          key={i}
                          className={cn(
                            "pr-sentence-mask-cell",
                            cell.kind === "typed" && "is-typed",
                            cell.kind === "slot" && "is-slot",
                            cell.kind === "hint" && "is-hint",
                            cell.kind === "fixed" && "is-fixed",
                            grade === "ok" && "is-ok",
                            grade === "bad" && "is-bad",
                          )}
                        >
                          {cell.ch}
                        </span>
                      );
                    })}
                  </span>
                  <textarea
                    key={`mask-${unit.id}-${turn.index}`}
                    rows={3}
                    className="pr-dictation-textarea pr-sentence-mask-input"
                    spellCheck={false}
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    value={currentTyped}
                    onChange={(e) => {
                      setSentenceInputs((prev) => ({
                        ...prev,
                        [turn.index]: e.target.value,
                      }));
                      setSentenceDiffs((prev) => {
                        if (!(turn.index in prev)) return prev;
                        const next = { ...prev };
                        delete next[turn.index];
                        return next;
                      });
                      setAnswerReveal({ turn: -1, open: false });
                    }}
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
                <span className="of-sr-only">Type what you hear</span>
                <textarea
                  key={`plain-${unit.id}-${turn.index}`}
                  rows={3}
                  className="pr-dictation-textarea"
                  placeholder="Type what you hear…"
                  value={currentTyped}
                  onChange={(e) => {
                    setSentenceInputs((prev) => ({ ...prev, [turn.index]: e.target.value }));
                    setSentenceDiffs((prev) => {
                      if (!(turn.index in prev)) return prev;
                      const next = { ...prev };
                      delete next[turn.index];
                      return next;
                    });
                    setAnswerReveal({ turn: -1, open: false });
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      checkCurrentSentence();
                    }
                  }}
                />
              </label>
            )}

            <div className="pr-stage-primary">
              <button
                type="button"
                className="pr-action-btn is-mint is-primary"
                onClick={checkCurrentSentence}
              >
                Check
              </button>
              <button
                type="button"
                className="pr-action-btn is-sky is-primary"
                disabled={!sentencePassed || turn.index >= unit.turns.length - 1}
                title={
                  sentencePassed ? "Go to the next sentence" : "Check and get 100% before moving on"
                }
                onClick={goNextSentence}
              >
                Next
              </button>
            </div>

            {currentDiff && (
              <div className="pr-diff-panel pr-diff-panel-slim" data-testid="pr-sentence-diff">
                <div className="pr-diff-head">
                  <b>
                    {currentDiff.accuracyPct}%
                    <span className="pr-diff-sub">
                      {" "}
                      · {currentDiff.matched}/{currentDiff.total} words
                    </span>
                  </b>
                  {!sentencePassed && (
                    <span className="pr-diff-hint">Fix the red parts, then Check again.</span>
                  )}
                </div>
                {sentenceInputMode === "plain" && sentenceCharGrades && (
                  <p className="pr-plain-grade" aria-label="Character feedback">
                    {sentenceCharGrades.map((grade, i) => {
                      const typedCh = currentTyped[i];
                      const display =
                        typedCh === undefined ? "·" : typedCh === " " ? "\u00a0" : typedCh;
                      return (
                        <span
                          key={i}
                          className={cn(
                            "pr-sentence-mask-cell",
                            grade === "ok" && "is-ok",
                            grade === "bad" && "is-bad",
                            grade === "empty" && "is-slot",
                          )}
                        >
                          {display}
                        </span>
                      );
                    })}
                  </p>
                )}
              </div>
            )}

            {showAnswer && (
              <MarkableScope
                chapterId={`Practice · ${unit.paperTitle} · Part ${unit.partNumber}`}
                highlights={highlights}
                onChange={onChangeHighlights}
              >
                <div className="pr-answer-box">
                  <span className="pr-skeleton-tag">Answer</span>
                  <p>
                    <MarkableText scope={`pr:${unit.id}:${turn.index}`} text={turn.text} />
                  </p>
                </div>
              </MarkableScope>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
