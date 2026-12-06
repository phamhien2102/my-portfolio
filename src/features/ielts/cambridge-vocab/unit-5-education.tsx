"use client";

import { useState, type ReactNode } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U5 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { SchoolyardFigure } from "./exercise-figure";
import { TrackAudio } from "./track-audio";
import { UNIT_5_EX_2_1 } from "./unit-5-content";
import { Unit5WordBuilding } from "./unit-5-widgets";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

function ItalicGap({ n, phrase, struck }: { n: string; phrase: string; struck?: boolean }) {
  const body = struck ? <s className="cv-strike">{phrase}</s> : phrase;
  return (
    <span className="cv-script-gap">
      <sup className="cv-script-num">{n}</sup>
      <em>{body}</em>
    </span>
  );
}

function gap(n: string): ReactNode {
  const item = UNIT_5_EX_2_1.find((entry) => entry.id === n);
  if (!item) return null;
  return (
    <ItalicGap n={item.id} phrase={item.italic} struck={"example" in item && !!item.example} />
  );
}

/** Unit 5 · Education (book §2.1–2.3). */
export function Unit5Education() {
  const [answers, setAnswers] = useCvPersistedState<Record<string, string>>("unit-5-education:answers", {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  const set = (id: string, value: string) => {
    setChecked(false);
    setAnswers((current) => ({ ...current, [id]: value }));
  };

  return (
    <section id={CV_U5.education} className="chapter">
      <p className="lead">
        <span className="cv-wash">Education</span>
      </p>

      {/* Book: dialogue + answer grid left; schoolyard + Vocabulary note right. */}
      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">2.1</span>
              <TrackAudio track="5a" />
              <span className="cv-instruction">
                Replace the words in italics below with ONE word. Then listen to the recording and
                check your answers.
              </span>
            </h2>

            <div className="cv-script">
              <p className="cv-script-line">
                <span className="cv-script-speaker">Teacher</span>
                <span className="cv-body">Can you tell me about your early education?</span>
              </p>
              <p className="cv-script-line">
                <span className="cv-script-speaker">Student</span>
                <span className="cv-body">
                  Well, I went to {gap("1")} from the age of four and I remember that I didn’t enjoy
                  it very much at all. My {gap("2")} school was a little better, especially because
                  my mum was a teacher in the school. She taught in the {gap("3")} and she was
                  actually my teacher in first {gap("4")}, but when I went up to the {gap("5")} I
                  didn’t see very much of her. After that I was lucky enough to receive a {gap("6")}{" "}
                  for a very good {gap("7")} school. My parents couldn’t have afforded to send me to
                  a {gap("8")} so it was a really great opportunity for me. It was a {gap("9")}, so
                  there were no boys. I’m glad I didn’t go to a {gap("10")} because I think there
                  are fewer distractions so everyone can just concentrate on their studies.
                </span>
              </p>
            </div>

            <div className="cv-form-grid" aria-label="Answers 1 to 10">
              {UNIT_5_EX_2_1.map((item) => {
                const example = "example" in item ? item.example : undefined;
                if (example) {
                  return (
                    <div key={item.id} className="cv-form-slot">
                      <span className="cv-form-num">{item.id}</span>
                      <span className="cv-form-example">{example}</span>
                    </div>
                  );
                }
                const value = answers[item.id] ?? "";
                const ok = matches(value, item.answers);
                return (
                  <div key={item.id} className="cv-form-slot">
                    <span className="cv-form-num">{item.id}</span>
                    <input
                      className="cv-gap cv-form-gap"
                      aria-label={`Answer ${item.id}`}
                      value={value}
                      data-result={checked ? (ok ? "correct" : "wrong") : undefined}
                      autoComplete="off"
                      spellCheck={false}
                      onChange={(event) => set(item.id, event.target.value)}
                    />
                  </div>
                );
              })}
            </div>

            {show && (
              <div className="cv-form-key" role="list">
                {UNIT_5_EX_2_1.map((item) => (
                  <p key={item.id} className="cv-feedback" data-tone="ok" role="listitem">
                    {item.id} {item.answers[0]}
                    {item.answers.length > 1 ? (
                      <span className="cv-exam-alt">
                        {" "}
                        (also: {item.answers.slice(1).join(", ")})
                      </span>
                    ) : null}
                  </p>
                ))}
              </div>
            )}

            <ExerciseActions
              letter="2.1"
              checked={checked}
              show={show}
              onToggleCheck={() => setChecked((value) => !value)}
              onToggleShow={() => setShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="School illustration and vocabulary note">
          <SchoolyardFigure />
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">
              Words ending in <strong>-ist</strong> are usually used to describe a person who
              studies a particular subject or who holds a particular set of beliefs:{" "}
              <em>economist, scientist, feminist, Marxist</em>.
            </p>
          </div>
        </aside>
      </div>

      <Unit5WordBuilding />
    </section>
  );
}
