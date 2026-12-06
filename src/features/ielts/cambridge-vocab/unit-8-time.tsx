"use client";

import { useState } from "react";

import { CV_U8 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { GapExercise } from "./practice-widgets";
import { TrackAudio } from "./track-audio";
import { UNIT_8_EX_1_2, UNIT_8_EX_1_3, UNIT_8_EX_1_4 } from "./unit-8-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 8 · Time (book §1.1–1.4). */
export function Unit8Time() {
  const [punctual, setPunctual] = useState<Record<string, string>>({});
  const [punctualChecked, setPunctualChecked] = useState(false);
  const [punctualShow, setPunctualShow] = useState(false);
  const [timing, setTiming] = useState<Record<string, string>>({});
  const [timingChecked, setTimingChecked] = useState(false);
  const [timingShow, setTimingShow] = useState(false);

  return (
    <section id={CV_U8.time} className="chapter">
      <p className="lead">
        <span className="cv-wash">Time</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.1</span>
          <span className="cv-instruction">Choose the option that best describes you.</span>
        </h2>
        <ul className="cv-list">
          <li className="cv-body">
            A I wear a digital watch. · B I wear an analogue watch. · C I don&apos;t wear a watch.
          </li>
          <li className="cv-body">
            A I write important dates on my calendar. · B I keep a diary. · C I don&apos;t use
            either.
          </li>
          <li className="cv-body">
            A I am very punctual. · B I am often in a hurry. · C I am always late.
          </li>
        </ul>
        <p className="cv-muted-hint">Self-check — answers vary.</p>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <TrackAudio track="8a" />
          <span className="cv-instruction">
            Listen to three people speaking about punctuality and decide whether they are A
            punctual, B always in a hurry, or C always late.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_8_EX_1_2.map((item) => {
            const value = punctual[item.id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={item.id}>
                <span className="cv-body">
                  {item.prompt}{" "}
                  <input
                    className="cv-gap"
                    aria-label={item.prompt}
                    placeholder="A–C"
                    value={value}
                    data-result={punctualChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setPunctualChecked(false);
                      setPunctual((current) => ({ ...current, [item.id]: event.target.value }));
                    }}
                  />
                </span>
                {punctualShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="1.2"
          checked={punctualChecked}
          show={punctualShow}
          onToggleCheck={() => setPunctualChecked((value) => !value)}
          onToggleShow={() => setPunctualShow((value) => !value)}
        />
      </div>

      <p className="cv-body cv-bank">
        on time · in time · took so long · take my time · the right time · spend time · save time ·
        lose track of time · time-consuming
      </p>
      <GapExercise
        letter="1.3"
        instruction="Listen again and complete the sentences using the correct phrase from the box."
        track="8a"
        items={UNIT_8_EX_1_3.map((item, index) => ({
          id: `u8-13-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.4</span>
          <span className="cv-instruction">
            Say whether the words in bold are closest in meaning to before or after.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_8_EX_1_4.map((item, index) => {
            const id = `u8-14-${index + 1}`;
            const value = timing[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.prompt}{" "}
                  <input
                    className="cv-gap"
                    aria-label={`Before or after ${index + 1}`}
                    placeholder="before / after"
                    value={value}
                    data-result={timingChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setTimingChecked(false);
                      setTiming((current) => ({ ...current, [id]: event.target.value }));
                    }}
                  />
                </span>
                {timingShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="1.4"
          checked={timingChecked}
          show={timingShow}
          onToggleCheck={() => setTimingChecked((value) => !value)}
          onToggleShow={() => setTimingShow((value) => !value)}
        />
      </div>
    </section>
  );
}
