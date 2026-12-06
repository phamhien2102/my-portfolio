"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U6 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { McqExercise } from "./mcq-exercise";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_6_MATCH,
  UNIT_6_MCQ,
  UNIT_6_PEOPLE,
  UNIT_6_READING,
  UNIT_6_READING_LEAD,
  UNIT_6_READING_TITLE,
} from "./unit-6-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

const PEOPLE_LETTERS = UNIT_6_PEOPLE.map((person) => person.id);

/** Book pp. 35–37 — statements 6–14 with A–E gaps + List of people box. */
function PeopleMatch() {
  const [answers, setAnswers] = useCvPersistedState<Record<number, string>>("unit-6-test:answers", {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  return (
    <div className="cv-exercise">
      <ol className="cv-list cv-ending-stems" start={6}>
        {UNIT_6_MATCH.map((item, index) => {
          const n = 6 + index;
          const value = answers[n] ?? "";
          const ok = matches(value, item.answers);
          return (
            <li key={item.prompt}>
              <span className="cv-body cv-ending-stem">
                {item.prompt}{" "}
                <ChoiceGap
                  aria-label={`Question ${n}`}
                  value={value}
                  choices={PEOPLE_LETTERS}
                  result={checked ? (ok ? "correct" : "wrong") : undefined}
                  onChange={(next) => {
                    setChecked(false);
                    setAnswers((current) => ({ ...current, [n]: next }));
                  }}
                />
              </span>
              {show && (
                <p className="cv-feedback" data-tone="ok">
                  Answer: {item.answers[0]} —{" "}
                  {UNIT_6_PEOPLE.find((person) => person.id === item.answers[0])?.label}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      <div className="cv-ending-box cv-u6-people" role="list" aria-label="List of people A to E">
        <p className="cv-match-heading">List of people</p>
        {UNIT_6_PEOPLE.map((person) => (
          <p key={person.id} className="cv-ending-opt" role="listitem">
            <strong>{person.id}</strong> {person.label}
          </p>
        ))}
      </div>

      <ExerciseActions
        letter="6–14"
        checked={checked}
        show={show}
        onToggleCheck={() => setChecked((value) => !value)}
        onToggleShow={() => setShow((value) => !value)}
      />
    </div>
  );
}

/** Unit 6 · Test practice — Academic Reading (book pp. 35–37). */
export function Unit6Test() {
  return (
    <section id={CV_U6.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">Academic Reading</h2>

      <article className="cv-reading cv-reading-gt">
        <h3 className="cv-reading-title">{UNIT_6_READING_TITLE}</h3>
        <p className="cv-reading-dek">{UNIT_6_READING_LEAD}</p>
        {UNIT_6_READING.split("\n\n").map((paragraph) => (
          <p key={paragraph.slice(0, 48)} className="cv-body cv-reading-p">
            {paragraph}
          </p>
        ))}
      </article>

      <h3 className="cv-exam-qs">Questions 1–5</h3>
      <p className="cv-exam-rubric">Choose the correct answer A, B, C or D.</p>
      <McqExercise
        letter="1–5"
        instruction="Choose the correct letter."
        hideHeader
        items={UNIT_6_MCQ.map((item, index) => ({
          id: `u6-mcq-${index + 1}`,
          prompt: item.prompt,
          options: item.options,
          answers: item.answers,
        }))}
      />

      {/* Book p. 37: Test tip above the matching task. */}
      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <h3 className="cv-exam-qs">Questions 6–14</h3>
          <p className="cv-exam-rubric">
            Look at the following statements (questions 6–14) below and the list of people.
            <br />
            Match each statement with the correct person or people, <strong>(A–E)</strong>.
            <br />
            Write the correct letter, <strong>A–E</strong>, next to questions 6–14.
            <br />
            <strong>NB</strong> You may use any letter more than once.
          </p>
          <PeopleMatch />
        </div>
        <aside className="cv-spread-margin" aria-label="Test tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">
              For matching items, first locate all the people listed in the text. Read all the views
              they express and then find the statement which matches this.{" "}
              <strong>NB</strong> The ideas or statements in the questions will not be expressed in
              exactly the same words as in the text and they will not be in the same order as in the
              text. You may not need to use all of the people in the list.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
