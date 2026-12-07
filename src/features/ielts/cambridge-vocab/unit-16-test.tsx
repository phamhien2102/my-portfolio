"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U16 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { McqExercise } from "./mcq-exercise";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_16_CLASSIFY,
  UNIT_16_CLASSIFY_OPTIONS,
  UNIT_16_READING_PASSAGE,
  UNIT_16_TEST_MCQ,
  UNIT_16_YNNG,
  UNIT_16_YNNG_CHOICES,
} from "./unit-16-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

const ABC = ["A", "B", "C"] as const;

function LetterClassify({
  letter,
  start,
  options,
  items,
}: {
  letter: string;
  start: number;
  options: readonly { id: string; label: string }[];
  items: readonly { prompt: string; answers: readonly string[] }[];
}) {
  const [answers, setAnswers] = useCvPersistedState<Record<number, string>>(
    "unit-16-test:classify",
    {},
  );
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  return (
    <div className="cv-exercise">
      <ol className="cv-list" start={start}>
        {items.map((item, index) => {
          const n = start + index;
          const value = answers[n] ?? "";
          const ok = matches(value, item.answers);
          return (
            <li key={`${letter}-${n}`}>
              <span className="cv-body">
                {item.prompt}{" "}
                <ChoiceGap
                  aria-label={`Question ${n}`}
                  value={value}
                  choices={ABC}
                  result={checked ? (ok ? "correct" : "wrong") : undefined}
                  onChange={(next) => {
                    setChecked(false);
                    setAnswers((current) => ({ ...current, [n]: next }));
                  }}
                />
              </span>
              {show && (
                <p className="cv-feedback" data-tone="ok">
                  Answer: {item.answers[0]} — {options.find((o) => o.id === item.answers[0])?.label}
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

function YnngQuestions() {
  const [answers, setAnswers] = useCvPersistedState<Record<number, string>>(
    "unit-16-test:ynng",
    {},
  );
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  return (
    <div className="cv-exercise">
      <ol className="cv-list" start={6}>
        {UNIT_16_YNNG.map((item, index) => {
          const n = 6 + index;
          const value = answers[n] ?? "";
          const ok = matches(value, item.answers);
          return (
            <li key={`ynng-${n}`}>
              <span className="cv-body">
                {item.prompt}{" "}
                <ChoiceGap
                  aria-label={`Question ${n}`}
                  value={value}
                  choices={UNIT_16_YNNG_CHOICES}
                  result={checked ? (ok ? "correct" : "wrong") : undefined}
                  onChange={(next) => {
                    setChecked(false);
                    setAnswers((current) => ({ ...current, [n]: next }));
                  }}
                />
              </span>
              {show && (
                <p className="cv-feedback" data-tone="ok">
                  Answer: {item.answers[0]}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <ExerciseActions
        letter="6–12"
        checked={checked}
        show={show}
        onToggleCheck={() => setChecked((value) => !value)}
        onToggleShow={() => setShow((value) => !value)}
      />
    </div>
  );
}

/** Unit 16 · Test practice — Academic Reading (book pp. 87–89). */
export function Unit16Test() {
  return (
    <section id={CV_U16.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">Academic Reading</h2>
      <p className="cv-exam-rubric">Read the following passage and answer questions 1–13.</p>

      <article className="cv-reading cv-u16-passage">
        {UNIT_16_READING_PASSAGE.split("\n\n").map((block, index) => (
          <p key={`p-${index}`} className="cv-body cv-reading-p">
            {block}
          </p>
        ))}
      </article>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <h3 className="cv-exam-qs">Questions 1–5</h3>
          <p className="cv-exam-rubric">Classify the following characteristics as belonging to</p>
          <ul className="cv-list cv-classify-opts">
            {UNIT_16_CLASSIFY_OPTIONS.map((option) => (
              <li key={option.id}>
                <span className="cv-body">
                  <strong>{option.id}</strong> {option.label}
                </span>
              </li>
            ))}
          </ul>
          <p className="cv-exam-rubric">
            Write the correct answers <strong>A–C</strong> next to questions 1–5.
          </p>
          <LetterClassify
            letter="1–5"
            start={1}
            options={UNIT_16_CLASSIFY_OPTIONS}
            items={UNIT_16_CLASSIFY}
          />
        </div>
        <aside className="cv-spread-margin" aria-label="Classification tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">
              For <em>classification</em> items, locate the part of the text which refers to the
              three options you are given. Read this part of the text carefully and look for ideas
              that match the ideas in the questions. Remember, the wording will not be the same as
              in the question!
            </p>
          </div>
        </aside>
      </div>

      <h3 className="cv-exam-qs">Questions 6–12</h3>
      <p className="cv-exam-rubric">
        Do the following statements agree with the claims of the writer in the reading passage?
        <br />
        Next to questions 6–12 write
      </p>
      <dl className="cv-tfng-key">
        <div>
          <dt>Yes</dt>
          <dd>if the statement agrees with the claims of the writer</dd>
        </div>
        <div>
          <dt>No</dt>
          <dd>if the statement contradicts the claims of the writer</dd>
        </div>
        <div>
          <dt>Not given</dt>
          <dd>if it is impossible to say what the writer thinks about this</dd>
        </div>
      </dl>
      <YnngQuestions />

      <h3 className="cv-exam-qs">Question 13</h3>
      <p className="cv-exam-rubric">Choose the correct answer A, B, C or D.</p>
      <McqExercise
        letter="13"
        instruction="Choose the correct letter."
        hideHeader
        start={13}
        items={UNIT_16_TEST_MCQ}
        persistKey="unit-16-test:q13"
      />
    </section>
  );
}
