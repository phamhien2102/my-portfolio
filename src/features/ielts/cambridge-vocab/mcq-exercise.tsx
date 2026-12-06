"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { ExerciseActions } from "./exercise-actions";

export type McqOption = string | { id: string; label: string };

export type McqItem = {
  id: string;
  prompt: string;
  options: readonly McqOption[];
  answers: readonly string[];
  /** Optional note shown with the answer key (e.g. source unit). */
  hint?: string;
};

function parseOption(option: McqOption): { letter: string; text: string } {
  if (typeof option !== "string") {
    return { letter: option.id, text: option.label };
  }
  const match = option.match(/^([A-Za-z])\s*[.)]?\s*([\s\S]*)$/);
  if (!match) return { letter: option, text: option };
  return { letter: match[1]!.toUpperCase(), text: match[2]!.trim() };
}

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Multiple-choice with pressable A/B/C/D (or A–C) options. */
export function McqExercise({
  letter,
  instruction,
  items,
  start = 1,
  hideHeader = false,
  persistKey,
}: {
  letter: string;
  instruction: string;
  items: readonly McqItem[];
  start?: number;
  /** When the parent already prints Questions N–M + rubric (exam pages). */
  hideHeader?: boolean;
  persistKey?: string;
}) {
  const scope =
    persistKey ??
    `mcq:${letter}:${items.map((item) => item.id).join("|")}:${items[0]?.prompt?.slice(0, 24) ?? ""}`;
  const [answers, setAnswers] = useCvPersistedState<Record<string, string>>(scope, {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  return (
    <div className="cv-exercise">
      {!hideHeader ? (
        <h2>
          <span className="cv-exercise-letter">{letter}</span>
          <span className="cv-instruction">{instruction}</span>
        </h2>
      ) : null}
      <ol className="cv-list" start={start}>
        {items.map((item, index) => {
          const value = answers[item.id] ?? "";
          const ok = matches(value, item.answers);
          const correct = item.answers[0] ?? "";
          return (
            <li key={item.id}>
              <p className="cv-body">{item.prompt}</p>
              <ul
                className="cv-mcq-options"
                role="listbox"
                aria-label={`Question ${start + index}`}
              >
                {item.options.map((option) => {
                  const { letter: optLetter, text } = parseOption(option);
                  const selected = value === optLetter;
                  const isCorrect = matches(optLetter, item.answers);
                  let result: "correct" | "wrong" | undefined;
                  if (checked && selected) result = ok ? "correct" : "wrong";
                  else if (show && isCorrect) result = "correct";
                  return (
                    <li key={optLetter}>
                      <button
                        type="button"
                        className="cv-mcq-option"
                        role="option"
                        aria-selected={selected}
                        aria-pressed={selected}
                        data-result={result}
                        onClick={() => {
                          setChecked(false);
                          setAnswers((current) => ({ ...current, [item.id]: optLetter }));
                        }}
                      >
                        <span className="cv-mcq-letter">{optLetter}</span>
                        <span className="cv-mcq-text">{text}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {checked && (
                <p className="cv-feedback" data-tone={ok ? "ok" : "bad"}>
                  {ok ? "Correct" : "Not quite — try again or show the answer."}
                </p>
              )}
              {show && (
                <p className="cv-feedback" data-tone="ok">
                  Answer: {correct}
                  {item.hint ? ` (${item.hint})` : ""}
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
