"use client";

import { useState, type ReactNode } from "react";
import { useCvPersistedState } from "./answers-store";

import { ExerciseActions } from "./exercise-actions";
import { TrackAudio } from "./track-audio";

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
