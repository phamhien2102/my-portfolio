"use client";

import { useState } from "react";

import { CV_U9 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { GapExercise } from "./practice-widgets";
import { ChoiceGap, MatchExercise, TRUE_FALSE_CHOICES } from "./unit-1-widgets";
import { TrackAudio } from "./track-audio";
import {
  UNIT_9_EX_2_2,
  UNIT_9_EX_2_3,
  UNIT_9_EX_3,
  UNIT_9_INTRODUCED,
  UNIT_9_ODD,
  UNIT_9_SCHWA,
} from "./unit-9-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 9 · Agriculture (book §2.1–4). */
export function Unit9Agriculture() {
  const [odd, setOdd] = useState<Record<string, string>>({});
  const [oddChecked, setOddChecked] = useState(false);
  const [oddShow, setOddShow] = useState(false);
  const [tf, setTf] = useState<Record<string, string>>({});
  const [tfChecked, setTfChecked] = useState(false);
  const [tfShow, setTfShow] = useState(false);

  return (
    <section id={CV_U9.agriculture} className="chapter">
      <p className="lead">
        <span className="cv-wash">Agriculture</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.1</span>
          <span className="cv-instruction">
            Which is the odd one out? Circle the word which is different and say why.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_9_ODD.map((item, index) => {
            const id = `u9-21-${index + 1}`;
            const value = odd[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.prompt}{" "}
                  <input
                    className="cv-gap"
                    aria-label={`Odd one out ${index + 1}`}
                    value={value}
                    data-result={oddChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setOddChecked(false);
                      setOdd((current) => ({ ...current, [id]: event.target.value }));
                    }}
                  />
                </span>
                {oddShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]} — {item.why}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="2.1"
          checked={oddChecked}
          show={oddShow}
          onToggleCheck={() => setOddChecked((value) => !value)}
          onToggleShow={() => setOddShow((value) => !value)}
        />
      </div>

      <h3 className="cv-exam-qs">Introduced species</h3>
      {UNIT_9_INTRODUCED.split("\n\n").map((paragraph) => (
        <p key={paragraph.slice(0, 48)} className="cv-body cv-article-body">
          {paragraph}
        </p>
      ))}

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.2</span>
          <span className="cv-instruction">Decide if the statements are true or false.</span>
        </h2>
        <ol className="cv-list">
          {UNIT_9_EX_2_2.map((item, index) => {
            const id = `u9-22-${index + 1}`;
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
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="2.2"
          checked={tfChecked}
          show={tfShow}
          onToggleCheck={() => setTfChecked((value) => !value)}
          onToggleShow={() => setTfShow((value) => !value)}
        />
      </div>

      <MatchExercise
        letter="2.3"
        instruction="Match the words in italics from the text to the definitions."
        placeholder="Word(s)"
        items={UNIT_9_EX_2_3.map((item, index) => ({
          id: `u9-23-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />

      <GapExercise
        letter="3"
        instruction="Improve the text by replacing the words in italics with a suitable word or phrase from this unit."
        items={UNIT_9_EX_3.map((item, index) => ({
          id: `u9-3-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">4</span>
          <TrackAudio track="9b" />
          <span className="cv-instruction">
            PRONUNCIATION Each word has a weak sound (schwa). Listen and practise saying the words.
          </span>
        </h2>
        <p className="cv-body cv-bank">{UNIT_9_SCHWA.join(" · ")}</p>
        <p className="cv-muted-hint">Listening / pronunciation practice — no single written key.</p>
      </div>
    </section>
  );
}
