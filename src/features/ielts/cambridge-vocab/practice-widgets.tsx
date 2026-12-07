"use client";

import { Fragment, useState, type DragEvent, type ReactNode } from "react";
import { useCvPersistedState } from "./answers-store";

import { ExerciseActions } from "./exercise-actions";
import { TrackAudio } from "./track-audio";

const BANK_CLOZE_MIME = "application/x-cv-bank-word";

export type GapItem = {
  id: string;
  before: string;
  after: string;
  answers: readonly string[];
  /** Book worked example — filled gap, not scored. */
  example?: boolean;
};

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

export function GapExercise({
  letter,
  instruction,
  items,
  bank,
  lead,
  track,
  start = 1,
  persistKey,
}: {
  letter: string;
  instruction: string;
  items: readonly GapItem[];
  /** Book-style shaded word box under the instruction. */
  bank?: readonly string[];
  /** Optional content between the instruction and the gap list (e.g. a reading). */
  lead?: ReactNode;
  /** Listening track id from the CD (e.g. `1c`) — shows a headphone play chip. */
  track?: string;
  /** `<ol>` start number when an example occupies earlier slots. */
  start?: number;
  persistKey?: string;
}) {
  const scope =
    persistKey ??
    `gap:${letter}:${items.map((item) => item.id).join("|")}:${items[0]?.before?.slice(0, 24) ?? ""}`;
  const [answers, setAnswers] = useCvPersistedState<Record<string, string>>(scope, {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  return (
    <div className="cv-exercise">
      <h2>
        <span className="cv-exercise-letter">{letter}</span>
        {track ? <TrackAudio track={track} /> : null}
        <span className="cv-instruction">{instruction}</span>
      </h2>
      {bank && bank.length > 0 ? (
        <div className="cv-word-box" role="list" aria-label="Word box">
          {bank.map((word) => (
            <span key={word} className="cv-word-box-item" role="listitem">
              {word}
            </span>
          ))}
        </div>
      ) : null}
      {lead}
      <ol className="cv-list" start={start}>
        {items.map((item, index) => {
          const value = answers[item.id] ?? "";
          const ok = matches(value, item.answers);
          const result = !checked || item.example ? undefined : ok ? "correct" : "wrong";
          return (
            <li key={item.id}>
              <span className="cv-body">
                {item.before}
                {item.example ? (
                  <span className="cv-exam-example">{item.answers[0]}</span>
                ) : (
                  <input
                    className="cv-gap"
                    aria-label={`Exercise ${letter}, question ${start + index}`}
                    value={value}
                    data-result={result}
                    onChange={(event) => {
                      setChecked(false);
                      setAnswers((current) => ({ ...current, [item.id]: event.target.value }));
                    }}
                  />
                )}
                {item.after}
              </span>
              {show && !item.example && (
                <p className="cv-feedback" data-tone="ok">
                  Answer: {item.answers[0]}
                  {item.answers.length > 1 ? ` (also: ${item.answers.slice(1).join(", ")})` : ""}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <ExerciseActions
        letter={letter}
        checked={checked}
        show={show}
        onToggleCheck={() => setChecked((value) => !value)}
        onToggleShow={() => setShow((value) => !value)}
      />
    </div>
  );
}

export type BankClozeItem = {
  id: string;
  answers: readonly string[];
  /** Book worked example — always filled, not scored. */
  example?: boolean;
};

/**
 * Book-style “words from the box” cloze: shaded bank + numbered gaps in a
 * paragraph. Drag (or tap-to-pick) a bank chip into a gap; used words strike
 * out in the bank unless `reuseBank`. Typing remains as a fallback (edit after
 * drop when the gap needs a different word form).
 */
export function BankClozeExercise({
  letter,
  instruction,
  bank,
  items,
  template,
  lead,
  persistKey,
  reuseBank = false,
}: {
  letter: string;
  instruction: string;
  bank: readonly string[];
  items: readonly BankClozeItem[];
  /** Passage with `{{id}}` markers for each gap. */
  template: string;
  lead?: ReactNode;
  persistKey?: string;
  /** Book says some words can be used more than once — keep chips available. */
  reuseBank?: boolean;
}) {
  const scope =
    persistKey ??
    `bank-cloze:${letter}:${items.map((item) => item.id).join("|")}:${template.slice(0, 40)}`;
  const [answers, setAnswers] = useCvPersistedState<Record<string, string>>(scope, {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);
  const [dragWord, setDragWord] = useState<string | null>(null);
  const [dropOver, setDropOver] = useState<string | null>(null);
  const [pickedWord, setPickedWord] = useState<string | null>(null);

  const answerById = new Map(items.map((item) => [item.id, item]));
  const scoredItems = items.filter((item) => !item.example);
  const keyWords = new Set(items.flatMap((item) => item.answers.map((answer) => norm(answer))));
  const usedWords = new Set(
    Object.values(answers)
      .map((value) => value.trim())
      .filter(Boolean)
      .map((value) => norm(value)),
  );
  // Fixed slot width from the longest bank word so Show answers never reflows.
  const gapCh =
    Math.max(
      8,
      ...bank.map((word) => word.length),
      ...items.flatMap((item) => item.answers.map((a) => a.length)),
    ) + 1;

  const placeWord = (gapId: string, word: string) => {
    if (answerById.get(gapId)?.example) return;
    setChecked(false);
    setPickedWord(null);
    setAnswers((current) => {
      const next = { ...current };
      next[gapId] = word;
      if (!reuseBank) {
        const displaced = current[gapId];
        let sourceId: string | null = null;
        for (const [id, value] of Object.entries(next)) {
          if (id === gapId) continue;
          if (norm(value) === norm(word)) {
            sourceId = id;
            break;
          }
        }
        if (sourceId) {
          // Moving between gaps swaps so a full board stays editable.
          if (displaced?.trim()) next[sourceId] = displaced;
          else delete next[sourceId];
        }
      }
      return next;
    });
  };

  const clearGap = (gapId: string) => {
    setChecked(false);
    setPickedWord(null);
    setAnswers((current) => {
      const next = { ...current };
      delete next[gapId];
      return next;
    });
  };

  const onChipDragStart = (event: DragEvent<HTMLButtonElement>, word: string) => {
    event.dataTransfer.setData(BANK_CLOZE_MIME, word);
    event.dataTransfer.setData("text/plain", word);
    event.dataTransfer.effectAllowed = "move";
    setDragWord(word);
    setPickedWord(null);
  };

  const onChipDragEnd = () => {
    setDragWord(null);
    setDropOver(null);
  };

  const allowDrop = (event: DragEvent, gapId: string) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    if (dropOver !== gapId) setDropOver(gapId);
  };

  const onGapDrop = (event: DragEvent, gapId: string) => {
    event.preventDefault();
    const word =
      event.dataTransfer.getData(BANK_CLOZE_MIME) || event.dataTransfer.getData("text/plain");
    setDropOver(null);
    setDragWord(null);
    if (!word.trim()) return;
    placeWord(gapId, word.trim());
  };

  const renderGapSlot = (id: string) => {
    const item = answerById.get(id);
    if (!item) return null;
    if (item.example) {
      return (
        <span key={`g-${id}`} className="cv-bank-slot" data-filled="true" data-show="true">
          <sup className="cv-bank-slot-num" aria-hidden="true">
            {id}
          </sup>
          <span className="cv-exam-example cv-bank-slot-input" style={{ width: `${gapCh}ch` }}>
            {item.answers[0]}
          </span>
        </span>
      );
    }
    const typed = answers[id] ?? "";
    const value = show ? item.answers[0] : typed;
    const ok = matches(typed, item.answers);
    const filled = Boolean(value.trim());
    const checkTone = checked && !show ? (ok ? "correct" : "wrong") : undefined;
    return (
      <span
        key={`g-${id}`}
        className="cv-bank-slot"
        data-over={dropOver === id ? "true" : undefined}
        data-filled={filled ? "true" : undefined}
        data-show={show ? "true" : undefined}
        data-picking={pickedWord && !show ? "true" : undefined}
        data-result={checkTone}
        onDragOver={(event) => allowDrop(event, id)}
        onDragLeave={() => setDropOver((current) => (current === id ? null : current))}
        onDrop={(event) => onGapDrop(event, id)}
        onClick={() => {
          if (show) return;
          if (pickedWord) placeWord(id, pickedWord);
        }}
      >
        <sup className="cv-bank-slot-num" aria-hidden="true">
          {id}
        </sup>
        {/* Always the same fixed-width input so Show answers does not reflow the passage. */}
        <input
          className="cv-gap cv-bank-slot-input"
          style={{ width: `${gapCh}ch`, minWidth: `${gapCh}ch` }}
          aria-label={`Gap ${id}`}
          title={show ? undefined : typed.trim() ? "Double-click to clear" : undefined}
          value={value}
          placeholder="········"
          readOnly={show}
          data-result={show ? "correct" : checkTone}
          onChange={(event) => {
            if (show) return;
            setChecked(false);
            const next = event.target.value;
            setAnswers((current) => {
              const copy = { ...current };
              if (!next.trim()) delete copy[id];
              else copy[id] = next;
              return copy;
            });
          }}
          onClick={(event) => {
            if (show) return;
            if (pickedWord) {
              event.preventDefault();
              event.stopPropagation();
              placeWord(id, pickedWord);
            }
          }}
          onDoubleClick={() => {
            if (show || !typed.trim()) return;
            clearGap(id);
          }}
        />
      </span>
    );
  };

  const renderChunk = (chunk: string, keyPrefix: string) =>
    chunk.split(/(\{\{\d+\}\}|\*\*[^*]+\*\*|__[^_]+__)/g).map((part, index) => {
      const bold = /^\*\*([^*]+)\*\*$/.exec(part);
      if (bold) return <strong key={`${keyPrefix}-b${index}`}>{bold[1]}</strong>;
      const under = /^__([^_]+)__$/.exec(part);
      if (under) return <u key={`${keyPrefix}-u${index}`}>{under[1]}</u>;
      const match = /^\{\{(\d+)\}\}$/.exec(part);
      if (!match) return <Fragment key={`${keyPrefix}-t${index}`}>{part}</Fragment>;
      return <Fragment key={`${keyPrefix}-g${match[1]}`}>{renderGapSlot(match[1]!)}</Fragment>;
    });

  const paragraphs = template.split(/\n\n+/);

  return (
    <div className="cv-exercise cv-bank-cloze">
      <h2>
        <span className="cv-exercise-letter">{letter}</span>
        <span className="cv-instruction">{instruction}</span>
      </h2>
      <div
        className="cv-word-box cv-bank-cloze-box"
        role="list"
        aria-label="Word box"
        data-picking={pickedWord ? "true" : undefined}
      >
        {bank.map((word) => {
          const taken = !reuseBank && usedWords.has(norm(word));
          const inKey = keyWords.has(norm(word));
          // Show-answers locks the key; otherwise struck chips stay movable.
          const locked = show && inKey;
          const struck = reuseBank ? false : show ? inKey : taken;
          return (
            <button
              key={word}
              type="button"
              role="listitem"
              className="cv-bank-chip"
              draggable={!locked}
              disabled={locked}
              data-used={struck ? "true" : undefined}
              data-dragging={dragWord === word ? "true" : undefined}
              data-picked={pickedWord === word ? "true" : undefined}
              aria-label={
                locked
                  ? `${word}, answer revealed`
                  : taken
                    ? `${word}, placed — drag or click to move`
                    : `${word}. Drag to a gap, or click to pick up`
              }
              onDragStart={(event) => onChipDragStart(event, word)}
              onDragEnd={onChipDragEnd}
              onClick={() => {
                if (locked) return;
                setPickedWord((current) => (current === word ? null : word));
              }}
            >
              {struck ? <s className="cv-strike">{word}</s> : word}
            </button>
          );
        })}
      </div>
      {lead}
      <div className="cv-body cv-bank-cloze-text">
        {paragraphs.length > 1
          ? paragraphs.map((paragraph, pIndex) => (
              <p key={`p-${pIndex}`}>{renderChunk(paragraph, `p${pIndex}`)}</p>
            ))
          : renderChunk(template, "t")}
      </div>
      {pickedWord && !show ? (
        <p className="cv-muted-hint">
          Selected: {pickedWord} — tap a gap to place
          {!reuseBank && usedWords.has(norm(pickedWord)) ? " (moves from its current gap)" : ""}
          {reuseBank ? ". Edit the gap if you need a different word form" : ""}
        </p>
      ) : !show && scoredItems.every((item) => Boolean(answers[item.id]?.trim())) ? (
        <p className="cv-muted-hint">
          {reuseBank
            ? "Double-click a gap to clear. Edit after dropping if the form changes."
            : "Drag a struck word to move it, or double-click a gap to clear"}
        </p>
      ) : null}
      <ExerciseActions
        letter={letter}
        checked={checked}
        show={show}
        onToggleCheck={() => setChecked((value) => !value)}
        onToggleShow={() => setShow((value) => !value)}
      />
    </div>
  );
}
