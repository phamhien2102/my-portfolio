"use client";

import { useState } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U23 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { ChewingGumFigure } from "./exercise-figure";
import { BankClozeExercise } from "./practice-widgets";
import {
  UNIT_23_EX_2_1,
  UNIT_23_EX_2_2,
  UNIT_23_EX_2_2_BANK,
  UNIT_23_EX_2_2_TEXT,
  UNIT_23_NOTE_NO_CONCLUSION,
  UNIT_23_TEST_TIP_PROCESS,
} from "./unit-23-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matchesLoose(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => {
    const a = norm(answer);
    if (n === a) return true;
    if (a.includes(n) && n.length >= 10) return true;
    if (n.includes(a) && a.length >= 10) return true;
    return false;
  });
}

/** Unit 23 · Diagrams and processes (book page 121). */
export function Unit23Diagrams() {
  const [q, setQ] = useCvPersistedState<Record<string, string>>("unit-23-diagrams:2.1", {});
  const [qChecked, setQChecked] = useState(false);
  const [qShow, setQShow] = useState(false);

  return (
    <section id={CV_U23.diagrams} className="chapter">
      <p className="lead">
        <span className="cv-wash">Diagrams and processes</span>
      </p>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">2.1</span>
              <span className="cv-instruction">
                Look at the following diagram and answer the questions.
              </span>
            </h2>
            <ChewingGumFigure />
            <ol className="cv-list">
              {UNIT_23_EX_2_1.map((item) => {
                const value = q[item.id] ?? "";
                const ok = matchesLoose(value, item.answers);
                return (
                  <li key={item.id}>
                    <span className="cv-body">
                      {item.prompt}{" "}
                      <input
                        className="cv-gap"
                        style={{ minWidth: "16rem" }}
                        aria-label={`2.1 question ${item.id}`}
                        value={qShow ? item.answers[0]! : value}
                        data-result={
                          qShow ? "correct" : qChecked ? (ok ? "correct" : "wrong") : undefined
                        }
                        onChange={(event) => {
                          setQChecked(false);
                          setQ((current) => ({ ...current, [item.id]: event.target.value }));
                        }}
                        readOnly={qShow}
                      />
                    </span>
                    {qShow && (
                      <p className="cv-feedback" data-tone="ok">
                        Answer: {item.answers[0]}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
            <ExerciseActions
              letter="2.1"
              checked={qChecked}
              show={qShow}
              onToggleCheck={() => setQChecked((value) => !value)}
              onToggleShow={() => setQShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Test tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">{UNIT_23_TEST_TIP_PROCESS}</p>
          </div>
        </aside>
      </div>

      <BankClozeExercise
        letter="2.2"
        instruction="Now complete the description of the diagram with the correct form of the words in the box. You will need to use some of the words more than once."
        bank={UNIT_23_EX_2_2_BANK}
        items={UNIT_23_EX_2_2}
        template={UNIT_23_EX_2_2_TEXT}
        persistKey="unit-23-diagrams:2.2"
        reuseBank
      />
      <aside className="cv-note" data-kind="tip">
        <p className="cv-note-title">Note</p>
        <p className="cv-body">{UNIT_23_NOTE_NO_CONCLUSION}</p>
      </aside>
    </section>
  );
}
