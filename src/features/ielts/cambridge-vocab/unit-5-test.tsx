"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U5 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_5_ENDING_OPTIONS,
  UNIT_5_READING,
  UNIT_5_READING_TITLE,
  UNIT_5_SENTENCE_ENDINGS,
  UNIT_5_SUMMARY,
} from "./unit-5-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

/** Book: NO MORE THAN TWO WORDS AND/OR A NUMBER. */
function withinWordLimit(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return true;
  return trimmed.split(/\s+/).filter(Boolean).length <= 2;
}

function SummaryGap({
  n,
  value,
  result,
  width = "md",
  onChange,
}: {
  n: string;
  value: string;
  result?: "correct" | "wrong" | "over";
  width?: "sm" | "md" | "lg";
  onChange: (next: string) => void;
}) {
  return (
    <span className="cv-exam-slot">
      <span className="cv-exam-num">({n})</span>
      <input
        className={`cv-exam-gap cv-exam-gap-${width}`}
        value={value}
        data-result={result}
        autoComplete="off"
        spellCheck={false}
        aria-label={`Question ${n}`}
        onChange={(event) => onChange(event.target.value)}
      />
    </span>
  );
}

const ENDING_LETTERS = UNIT_5_ENDING_OPTIONS.map((option) => option.id);

/** Unit 5 · Test practice — GT Reading Section 2 (book p. 29). */
export function Unit5Test() {
  const [endings, setEndings] = useCvPersistedState<Record<string, string>>("unit-5-test:endings", {});
  const [endingsChecked, setEndingsChecked] = useState(false);
  const [endingsShow, setEndingsShow] = useState(false);
  const [summary, setSummary] = useCvPersistedState<Record<string, string>>("unit-5-test:summary", {});
  const [summaryChecked, setSummaryChecked] = useState(false);
  const [summaryShow, setSummaryShow] = useState(false);

  const setEnding = (id: string, value: string) => {
    setEndingsChecked(false);
    setEndings((current) => ({ ...current, [id]: value }));
  };

  const setSummaryGap = (id: string, value: string) => {
    setSummaryChecked(false);
    setSummary((current) => ({ ...current, [id]: value }));
  };

  const summaryResult = (id: string) => {
    if (!summaryChecked) return undefined;
    const item = UNIT_5_SUMMARY.find((entry) => entry.id === id);
    if (!item) return undefined;
    const value = summary[id] ?? "";
    if (!withinWordLimit(value)) return "over";
    return matches(value, item.answers) ? "correct" : "wrong";
  };

  const gap = (id: string, width: "sm" | "md" | "lg" = "md") => (
    <SummaryGap
      n={id}
      width={width}
      value={summary[id] ?? ""}
      result={summaryResult(id)}
      onChange={(value) => setSummaryGap(id, value)}
    />
  );

  return (
    <section id={CV_U5.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">General Training Reading Section 2</h2>

      <article className="cv-reading cv-reading-gt">
        <h3 className="cv-reading-title">{UNIT_5_READING_TITLE}</h3>
        {UNIT_5_READING.split("\n\n").map((paragraph) => (
          <p key={paragraph.slice(0, 48)} className="cv-body cv-reading-p">
            {paragraph}
          </p>
        ))}
      </article>

      {/* Book: stems left with short blanks, A–E endings box right. */}
      <div className="cv-exercise">
        <h3 className="cv-exam-qs">Questions 1–3</h3>
        <p className="cv-exam-rubric">
          Complete the sentence with the correct ending <strong>A–E</strong>.
          <br />
          Write the correct letter, <strong>A–E</strong>, next to questions 1–3.
        </p>

        <div className="cv-word-pair cv-u5-endings">
          <ol className="cv-list cv-ending-stems">
            {UNIT_5_SENTENCE_ENDINGS.map((item, index) => {
              const id = String(index + 1);
              const value = endings[id] ?? "";
              const ok = matches(value, item.answers);
              return (
                <li key={id}>
                  <span className="cv-body cv-ending-stem">
                    {item.prompt}{" "}
                    <ChoiceGap
                      aria-label={`Question ${id}`}
                      value={value}
                      choices={ENDING_LETTERS}
                      result={endingsChecked ? (ok ? "correct" : "wrong") : undefined}
                      onChange={(next) => setEnding(id, next)}
                    />
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="cv-ending-box" role="list" aria-label="Sentence endings A to E">
            {UNIT_5_ENDING_OPTIONS.map((option) => (
              <p key={option.id} className="cv-ending-opt" role="listitem">
                <strong>{option.id}</strong> {option.label}
              </p>
            ))}
          </div>
        </div>

        {endingsShow && (
          <ol className="cv-exam-key">
            {UNIT_5_SENTENCE_ENDINGS.map((item, index) => (
              <li key={item.prompt}>
                {index + 1} {item.answers[0]}
              </li>
            ))}
          </ol>
        )}

        <ExerciseActions
          letter="1–3"
          checked={endingsChecked}
          show={endingsShow}
          onToggleCheck={() => setEndingsChecked((value) => !value)}
          onToggleShow={() => setEndingsShow((value) => !value)}
        />
      </div>

      {/* Book: Questions 4–8 heading full-width; summary + Test tip side by side. */}
      <div className="cv-exercise">
        <h3 className="cv-exam-qs">Questions 4–8</h3>
        <p className="cv-exam-rubric">
          Complete the summary below.
          <br />
          Choose <strong>NO MORE THAN TWO WORDS AND / OR A NUMBER</strong> from the text for each
          answer.
        </p>

        <div className="cv-spread cv-spread-note cv-u5-summary">
          <div className="cv-spread-main">
            <p className="cv-body cv-summary">
              To take part in the work experience program, first you need to apply to the{" "}
              {gap("4", "lg")}. Your {gap("5")} will tell you what qualifications you need. The
              internship program allows undergraduates to gain work experience in their {gap("6")}.
              The maximum length of an internship assignment is {gap("7")}. This is decided by the{" "}
              {gap("8", "lg")}.
            </p>

            {summaryShow && (
              <ol className="cv-exam-key" start={4}>
                {UNIT_5_SUMMARY.map((item) => (
                  <li key={item.id}>
                    {item.answers[0]}
                    {item.answers.length > 1 ? (
                      <span className="cv-exam-alt">
                        {" "}
                        (also: {item.answers.slice(1).join(", ")})
                      </span>
                    ) : null}
                  </li>
                ))}
              </ol>
            )}

            <ExerciseActions
              letter="4–8"
              checked={summaryChecked}
              show={summaryShow}
              onToggleCheck={() => setSummaryChecked((value) => !value)}
              onToggleShow={() => setSummaryShow((value) => !value)}
            />
          </div>
          <aside className="cv-spread-margin" aria-label="Test tip">
            <div className="cv-note" data-kind="tip">
              <p className="cv-note-title">Test tip</p>
              <p className="cv-body">
                The information in the summary may not be in the same order as in the reading text.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
