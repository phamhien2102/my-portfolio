"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U10 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { McqExercise } from "./mcq-exercise";
import { TrackAudio } from "./track-audio";
import { ChoiceGap } from "./unit-1-widgets";
import { UNIT_10_MCQ, UNIT_10_OPINION_CHOICES, UNIT_10_OPINIONS } from "./unit-10-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 10 · Test practice — Listening Section 3 (book p.55). */
export function Unit10Test() {
  const [opinions, setOpinions] = useCvPersistedState<Record<string, string>>("unit-10-test:opinions", {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);
  const choiceIds = UNIT_10_OPINION_CHOICES.map((choice) => choice.id);

  return (
    <section id={CV_U10.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">Listening Section 3</h2>
      <TrackAudio track="10c" />

      {/* Book: tip floats right of Questions 1–4. */}
      <div className="cv-spread cv-spread-note cv-u10-test-qs">
        <div className="cv-spread-main">
          <h3 className="cv-exam-qs">Questions 1–4</h3>
          <p className="cv-exam-rubric">
            Choose the correct answer <strong>A</strong>, <strong>B</strong> or <strong>C</strong>.
          </p>
          <McqExercise
            letter="1–4"
            instruction="Choose the correct answer A, B or C."
            hideHeader
            items={UNIT_10_MCQ.map((item, index) => ({
              id: `u10-mcq-${index + 1}`,
              prompt: item.prompt,
              options: item.options,
              answers: item.answers,
            }))}
          />
        </div>
        <aside className="cv-spread-margin" aria-label="Test tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">
              Read through all of the information on the question paper before you start to listen.{" "}
              <strong className="cv-tip-circle">Circle</strong> or{" "}
              <u className="cv-ul">underline</u> the most important words. Use the questions to help
              you follow the conversation.
            </p>
          </div>
        </aside>
      </div>

      <div className="cv-exercise">
        <h3 className="cv-exam-qs">Questions 5–10</h3>
        <p className="cv-exam-rubric">Who expresses the following opinions?</p>
        <ul className="cv-list cv-u10-opinion-key" aria-label="Opinion choices">
          {UNIT_10_OPINION_CHOICES.map((choice) => (
            <li key={choice.id} className="cv-body">
              <strong>{choice.id}</strong> {choice.label}
            </li>
          ))}
        </ul>
        <ol className="cv-list" start={5}>
          {UNIT_10_OPINIONS.map((item, index) => {
            const id = `u10-op-${index + 5}`;
            const value = opinions[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.prompt}{" "}
                  <ChoiceGap
                    aria-label={`Question ${index + 5}`}
                    value={value}
                    choices={choiceIds}
                    result={checked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(next) => {
                      setChecked(false);
                      setOpinions((current) => ({ ...current, [id]: next }));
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
          letter="5–10"
          checked={checked}
          show={show}
          onToggleCheck={() => setChecked((value) => !value)}
          onToggleShow={() => setShow((value) => !value)}
        />
      </div>
    </section>
  );
}
