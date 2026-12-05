"use client";

import { useState } from "react";

import { ExerciseActions } from "./exercise-actions";
import { TrackAudio } from "./track-audio";

export type GapItem = {
  id: string;
  before: string;
  after: string;
  answers: readonly string[];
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
  track,
  start = 1,
}: {
  letter: string;
  instruction: string;
  items: readonly GapItem[];
  /** Listening track id from the CD (e.g. `1c`) — shows a headphone play chip. */
  track?: string;
  /** `<ol>` start number when an example occupies earlier slots. */
  start?: number;
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  return (
    <div className="cv-exercise">
      <h2>
        <span className="cv-exercise-letter">{letter}</span>
        {track ? <TrackAudio track={track} /> : null}
        <span className="cv-instruction">{instruction}</span>
      </h2>
      <ol className="cv-list" start={start}>
        {items.map((item, index) => {
          const value = answers[item.id] ?? "";
          const ok = matches(value, item.answers);
          const result = !checked ? undefined : ok ? "correct" : "wrong";
          return (
            <li key={item.id}>
              <span className="cv-body">
                {item.before}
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
                {item.after}
              </span>
              {show && (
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
