"use client";

import { useState } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U16 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { KitchenWasteFigure } from "./exercise-figure";
import { McqExercise } from "./mcq-exercise";
import { BankClozeExercise } from "./practice-widgets";
import { TrackAudio } from "./track-audio";
import {
  UNIT_16_EX_1_1,
  UNIT_16_EX_1_2,
  UNIT_16_EX_1_3,
  UNIT_16_EX_1_3_TEXT,
} from "./unit-16-content";

function norm(value: string) {
  return value.trim().toUpperCase().replace(/\s+/g, "");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 16 · Natural resources (book p. 84). */
export function Unit16Resources() {
  const [listen, setListen] = useCvPersistedState<Record<string, string>>(
    "unit-16-resources:1.2",
    {},
  );
  const [listenChecked, setListenChecked] = useState(false);
  const [listenShow, setListenShow] = useState(false);

  return (
    <section id={CV_U16.resources} className="chapter">
      <p className="lead">
        <span className="cv-wash">Natural resources</span>
      </p>

      <div className="cv-spread cv-u16-11-spread">
        <div className="cv-spread-main">
          <McqExercise
            letter="1.1"
            instruction="Answer the questions in this quiz."
            items={UNIT_16_EX_1_1}
            persistKey="unit-16-resources:1.1"
          />
        </div>
        <aside className="cv-spread-margin" aria-label="Kitchen energy waste illustration">
          <KitchenWasteFigure />
        </aside>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <TrackAudio track="16" />
          <span className="cv-instruction">
            Listen to the answers to find out how environmentally aware you are. Write the correct
            letter for each question.
          </span>
        </h2>
        <ol className="cv-list cv-u16-12-answers">
          {UNIT_16_EX_1_2.map((item) => {
            const typed = listen[item.id] ?? "";
            const value = listenShow ? item.answers[0]! : typed;
            const ok = matches(typed, item.answers);
            return (
              <li key={item.id}>
                <span className="cv-body">
                  Question {item.id}{" "}
                  <input
                    className="cv-gap cv-u16-12-gap"
                    aria-label={`1.2 answer for question ${item.id}`}
                    value={value}
                    maxLength={2}
                    autoComplete="off"
                    spellCheck={false}
                    data-result={
                      listenShow
                        ? "correct"
                        : listenChecked
                          ? ok
                            ? "correct"
                            : "wrong"
                          : undefined
                    }
                    readOnly={listenShow}
                    onChange={(event) => {
                      setListenChecked(false);
                      setListen((current) => ({ ...current, [item.id]: event.target.value }));
                    }}
                  />
                </span>
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="1.2"
          checked={listenChecked}
          show={listenShow}
          onToggleCheck={() => setListenChecked((value) => !value)}
          onToggleShow={() => setListenShow((value) => !value)}
        />
      </div>

      {/* No printed word bank — bank is empty; learners type into the continuous gaps. */}
      <BankClozeExercise
        letter="1.3"
        instruction="Complete the text with one word in each gap. Then look at the recording script at the back of the book to check your answers."
        bank={[]}
        items={UNIT_16_EX_1_3}
        template={UNIT_16_EX_1_3_TEXT}
        persistKey="unit-16-resources:1.3"
      />
    </section>
  );
}
