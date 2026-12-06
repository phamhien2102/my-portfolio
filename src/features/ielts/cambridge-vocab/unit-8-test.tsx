"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U8 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { TrackAudio } from "./track-audio";
import { UNIT_8_NOTES } from "./unit-8-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 8 · Test practice — Listening Section 4 (book p. 45). */
export function Unit8Test() {
  const [answers, setAnswers] = useCvPersistedState<Record<number, string>>("unit-8-test:answers", {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  const setAnswer = (id: number, value: string) => {
    setChecked(false);
    setAnswers((current) => ({ ...current, [id]: value }));
  };

  const resultFor = (id: number) => {
    if (!checked) return undefined;
    const item = UNIT_8_NOTES.find((entry) => entry.id === id);
    if (!item) return undefined;
    return matches(answers[id] ?? "", item.answers) ? "correct" : "wrong";
  };

  const gap = (id: number, size: "sm" | "md" | "lg" = "md") => (
    <span className="cv-exam-slot">
      <span className="cv-exam-num">({id})</span>
      <input
        className={`cv-exam-gap cv-exam-gap-${size}`}
        aria-label={`Question ${id}`}
        value={answers[id] ?? ""}
        data-result={resultFor(id)}
        autoComplete="off"
        spellCheck={false}
        onChange={(event) => setAnswer(id, event.target.value)}
      />
    </span>
  );

  const score = checked
    ? UNIT_8_NOTES.filter((item) => matches(answers[item.id] ?? "", item.answers)).length
    : null;

  return (
    <section id={CV_U8.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <aside className="cv-note" data-kind="tip">
        <p className="cv-note-title">Test tip</p>
        <p className="cv-body">
          Listen for any plural words and be sure to add an <em>s</em> at the end if you need to.
          Make sure you check your spelling at the end of the test.
        </p>
      </aside>

      <h2 className="cv-exam-head">Listening Section 4</h2>
      <div className="cv-exam-track-row">
        <TrackAudio track="8b" />
        <h3 className="cv-exam-qs">Questions 1–10</h3>
      </div>
      <p className="cv-exam-rubric">
        Complete the notes below using <strong>NO MORE THAN TWO WORDS AND/OR A NUMBER</strong>.
      </p>

      <div className="cv-exam">
        <div className="cv-exam-paper" data-kind="notes">
          <h3 className="cv-exam-form-title">The history of dentistry</h3>

          <h4 className="cv-exam-section">Early history</h4>
          <ul className="cv-exam-bullets">
            <li>The earliest reference to problems with teeth was in {gap(1)}.</li>
            <li>The ancient Sumerians called problems with teeth &apos;tooth {gap(2)}&apos;.</li>
            <li>There is {gap(3, "lg")} to show that the Chinese used dental treatments.</li>
          </ul>

          <h4 className="cv-exam-section">Remedies and treatment</h4>
          <ul className="cv-exam-bullets">
            <li>
              An old text from {gap(4)} reveals medical practices from 1700 to 1500 BC. The text
              refers to the use of {gap(5)} and {gap(6)} to relieve toothache.
            </li>
            <li>
              In the fifth century BC a Greek {gap(7)} noted the beginnings of specialisation in
              medicine.
            </li>
            <li>A Greek doctor was the first to {gap(8)} problem teeth.</li>
            <li>
              In Europe during the {gap(9)}, doctors performed dentistry in people&apos;s homes.
            </li>
            <li>A dentist from France is said to have founded {gap(10)} dentistry.</li>
          </ul>
        </div>

        {checked && score !== null ? (
          <p className="cv-exam-score" data-tone={score === 10 ? "ok" : "warn"}>
            Score: <strong>{score} / 10</strong>
            {score < 10 ? " — check spelling and the two-word limit." : null}
          </p>
        ) : null}

        {show ? (
          <ol className="cv-exam-key">
            {UNIT_8_NOTES.map((item) => (
              <li key={item.id}>
                {item.answers[0]}
                {item.answers.length > 1 ? (
                  <span className="cv-exam-alt"> (also: {item.answers.slice(1).join(", ")})</span>
                ) : null}
              </li>
            ))}
          </ol>
        ) : null}

        <ExerciseActions
          letter="1–10"
          checked={checked}
          show={show}
          onToggleCheck={() => setChecked((value) => !value)}
          onToggleShow={() => setShow((value) => !value)}
        />
      </div>
    </section>
  );
}
