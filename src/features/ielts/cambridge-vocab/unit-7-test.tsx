"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U7 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { ChoiceGap } from "./unit-1-widgets";
import { UNIT_7_ADS, UNIT_7_MATCH } from "./unit-7-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

const AD_LETTERS = UNIT_7_ADS.map((ad) => ad.id);

/** Unit 7 · Test practice — GT Reading Section 1 (book p. 41). */
export function Unit7Test() {
  const [answers, setAnswers] = useCvPersistedState<Record<number, string>>("unit-7-test:answers", {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  return (
    <section id={CV_U7.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">General Training Reading Section 1</h2>

      <div className="cv-u7-ads">
        {UNIT_7_ADS.map((ad) => (
          <article key={ad.id} className="cv-u7-ad">
            <h3 className="cv-u7-ad-letter">{ad.id}</h3>
            <p className="cv-body">{ad.text}</p>
          </article>
        ))}
      </div>

      <div className="cv-exercise">
        <h3 className="cv-exam-qs">Questions 1–8</h3>
        <p className="cv-exam-rubric">
          Look at the five holiday advertisements, <strong>A–E</strong>.
          <br />
          For which holiday are the following statements true? Write the correct letter{" "}
          <strong>A–E</strong> next to questions 1–8.
          <br />
          <strong>NB</strong> You may use any letter more than once.
        </p>

        <ol className="cv-list cv-ending-stems">
          {UNIT_7_MATCH.map((item, index) => {
            const n = index + 1;
            const value = answers[n] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={item.prompt}>
                <span className="cv-body cv-ending-stem">
                  {item.prompt}{" "}
                  <ChoiceGap
                    aria-label={`Question ${n}`}
                    value={value}
                    choices={AD_LETTERS}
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
          letter="1–8"
          checked={checked}
          show={show}
          onToggleCheck={() => setChecked((value) => !value)}
          onToggleShow={() => setShow((value) => !value)}
        />
      </div>
    </section>
  );
}
