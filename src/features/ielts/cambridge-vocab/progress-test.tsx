"use client";

import { useState, type ReactNode } from "react";
import { useCvPersistedState } from "./answers-store";

import { ExerciseActions } from "./exercise-actions";
import type { ProgressMcq } from "./test-1-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

function parseOption(option: string): { letter: string; text: string } {
  const match = option.match(/^([A-Za-z])\s*[.)]?\s*([\s\S]*)$/);
  if (!match) return { letter: option, text: option };
  return { letter: match[1]!.toUpperCase(), text: match[2]!.trim() };
}

/** Book uses a long dotted blank in the stem (………). */
function renderPrompt(prompt: string): ReactNode {
  const parts = prompt.split(/_{3,}/);
  if (parts.length === 1) return prompt;
  const nodes: ReactNode[] = [];
  parts.forEach((part, index) => {
    nodes.push(<span key={`t-${index}`}>{part}</span>);
    if (index < parts.length - 1) {
      nodes.push(<span key={`b-${index}`} className="cv-progress-blank" aria-hidden />);
    }
  });
  return nodes;
}

/** Shared UI for progress Tests 1–5 — book layout (pp. 30–31 for Test One). */
export function ProgressTest({
  sectionId,
  title,
  items,
}: {
  sectionId: string;
  title: string;
  /** Kept for callers; questions already encode the unit range. */
  range?: string;
  items: readonly ProgressMcq[];
}) {
  // Per-test key so Test One/Two/Three answers do not overwrite each other.
  const [answers, setAnswers] = useCvPersistedState<Record<number, string>>(
    `${sectionId}:answers`,
    {},
  );
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  return (
    <section id={sectionId} className="chapter">
      <p className="lead">
        <span className="cv-wash">{title}</span>
      </p>

      <p className="cv-exam-rubric cv-progress-rubric">
        Choose the correct letter <strong>A, B, C or D</strong>.
      </p>

      <div className="cv-exercise cv-progress-test">
        <ol className="cv-list cv-progress-list">
          {items.map((item, index) => {
            const n = index + 1;
            const value = answers[n] ?? "";
            const ok = matches(value, item.answers);
            const correct = item.answers[0] ?? "";

            return (
              <li key={`${sectionId}-${n}`} className="cv-progress-item">
                <p className="cv-body cv-progress-stem">{renderPrompt(item.prompt)}</p>
                <ul className="cv-progress-options" role="listbox" aria-label={`Question ${n}`}>
                  {item.options.map((option) => {
                    const { letter, text } = parseOption(option);
                    const selected = value === letter;
                    const isCorrect = matches(letter, item.answers);
                    let result: "correct" | "wrong" | undefined;
                    if (checked && selected) result = ok ? "correct" : "wrong";
                    else if (show && isCorrect) result = "correct";

                    return (
                      <li key={letter}>
                        <button
                          type="button"
                          className="cv-progress-option"
                          role="option"
                          aria-selected={selected}
                          aria-pressed={selected}
                          data-result={result}
                          onClick={() => {
                            setChecked(false);
                            setAnswers((current) => ({ ...current, [n]: letter }));
                          }}
                        >
                          <span className="cv-progress-letter">{letter}</span>
                          <span className="cv-progress-text">{text}</span>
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
                    Answer: {correct} (Unit {item.unit})
                  </p>
                )}
              </li>
            );
          })}
        </ol>

        <ExerciseActions
          letter="1–30"
          checked={checked}
          show={show}
          onToggleCheck={() => setChecked((value) => !value)}
          onToggleShow={() => setShow((value) => !value)}
        />
      </div>
    </section>
  );
}
