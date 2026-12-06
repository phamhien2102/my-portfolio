"use client";

import { useState } from "react";

import { CV_U10 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { GapExercise } from "./practice-widgets";
import { TrackAudio } from "./track-audio";
import { ChoiceGap, TRUE_FALSE_CHOICES } from "./unit-1-widgets";
import {
  UNIT_10_EX_2_1,
  UNIT_10_EX_2_2,
  UNIT_10_EX_2_4,
  UNIT_10_EX_3,
  UNIT_10_EX_4,
  UNIT_10_SCHWA,
  UNIT_10_SKYLAB,
} from "./unit-10-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 10 · The planets (book §2.1–5). */
export function Unit10Planets() {
  const [table, setTable] = useState<Record<string, string>>({});
  const [tableChecked, setTableChecked] = useState(false);
  const [tableShow, setTableShow] = useState(false);
  const [tf, setTf] = useState<Record<string, string>>({});
  const [tfChecked, setTfChecked] = useState(false);
  const [tfShow, setTfShow] = useState(false);

  return (
    <section id={CV_U10.planets} className="chapter">
      <p className="lead">
        <span className="cv-wash">The planets</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.1</span>
          <TrackAudio track="10a" />
          <span className="cv-instruction">
            Listen to someone talking about the problems of forming colonies on other planets.
            Complete the table with NO MORE THAN TWO WORDS from the talk.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_10_EX_2_1.map((item, index) => {
            const id = `u10-21-${index + 1}`;
            const value = table[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.prompt}{" "}
                  <input
                    className="cv-gap"
                    aria-label={item.prompt}
                    value={value}
                    data-result={tableChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setTableChecked(false);
                      setTable((current) => ({ ...current, [id]: event.target.value }));
                    }}
                  />
                </span>
                {tableShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers.join(" / ")}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="2.1"
          checked={tableChecked}
          show={tableShow}
          onToggleCheck={() => setTableChecked((value) => !value)}
          onToggleShow={() => setTableShow((value) => !value)}
        />
      </div>

      <GapExercise
        letter="2.2"
        instruction="Listen again and complete the sentences below."
        track="10a"
        items={UNIT_10_EX_2_2.map((item, index) => ({
          id: `u10-22-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />

      <GapExercise
        letter="2.4"
        instruction="Complete the sentences with suitable words from the word-building table (horizon, galaxy, meteor, lunar, universe, horizontal, universal, Solar)."
        items={UNIT_10_EX_2_4.map((item, index) => ({
          id: `u10-24-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />

      <h3 className="cv-exam-qs">Skylab</h3>
      {UNIT_10_SKYLAB.split("\n\n").map((paragraph) => (
        <p key={paragraph.slice(0, 48)} className="cv-body cv-article-body">
          {paragraph}
        </p>
      ))}

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3</span>
          <span className="cv-instruction">
            Decide whether the statements are true or false. Give a reason using an underlined word
            from the text.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_10_EX_3.map((item, index) => {
            const id = `u10-3-${index + 1}`;
            const value = tf[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.prompt}{" "}
                  <ChoiceGap
                    aria-label={`True/False ${index + 1}`}
                    value={value}
                    choices={TRUE_FALSE_CHOICES}
                    result={tfChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(next) => {
                      setTfChecked(false);
                      setTf((current) => ({ ...current, [id]: next }));
                    }}
                  />
                </span>
                {tfShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]} ({item.reason})
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="3"
          checked={tfChecked}
          show={tfShow}
          onToggleCheck={() => setTfChecked((value) => !value)}
          onToggleShow={() => setTfShow((value) => !value)}
        />
      </div>

      <GapExercise
        letter="4"
        instruction="Complete the text using suitable words from this unit."
        items={UNIT_10_EX_4.map((item, index) => ({
          id: `u10-4-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">5</span>
          <TrackAudio track="10b" />
          <span className="cv-instruction">
            PRONUNCIATION Each word has a weak sound (schwa). Listen and practise saying the words.
          </span>
        </h2>
        <p className="cv-body cv-bank">{UNIT_10_SCHWA.join(" · ")}</p>
        <p className="cv-muted-hint">Listening / pronunciation practice — no single written key.</p>
      </div>
    </section>
  );
}
