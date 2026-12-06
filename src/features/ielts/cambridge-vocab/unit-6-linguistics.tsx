"use client";

import { useState } from "react";

import { CV_U6 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { GapExercise } from "./practice-widgets";
import { SpeakingPromptList } from "./speaking-recorder";
import { TrackAudio } from "./track-audio";
import { ChoiceGap, TRUE_FALSE_CHOICES } from "./unit-1-widgets";
import {
  UNIT_6_EX_3_2,
  UNIT_6_EX_4_1,
  UNIT_6_EX_4_2,
  UNIT_6_NSL_READING,
  UNIT_6_NSL_SUB,
  UNIT_6_NSL_TITLE,
} from "./unit-6-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 6 · Linguistics (book §3.1–4.2). */
export function Unit6Linguistics() {
  const [tf, setTf] = useState<Record<string, string>>({});
  const [tfChecked, setTfChecked] = useState(false);
  const [tfShow, setTfShow] = useState(false);

  return (
    <section id={CV_U6.linguistics} className="chapter">
      <p className="lead">
        <span className="cv-wash">Linguistics</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.1</span>
          <span className="cv-instruction">Read the text and then answer the questions.</span>
        </h2>
        <h3 className="cv-exam-qs">{UNIT_6_NSL_TITLE}</h3>
        <p className="cv-muted-hint">{UNIT_6_NSL_SUB}</p>
        {UNIT_6_NSL_READING.split("\n\n").map((paragraph) => (
          <p key={paragraph.slice(0, 48)} className="cv-body cv-article-body">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.2</span>
          <span className="cv-instruction">
            Decide whether the following statements are true or false. Give an explanation for each
            answer using words from the text.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_6_EX_3_2.map((item, index) => {
            const id = `u6-32-${index + 1}`;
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
                    {item.note}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="3.2"
          checked={tfChecked}
          show={tfShow}
          onToggleCheck={() => setTfChecked((value) => !value)}
          onToggleShow={() => setTfShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">4.1</span>
          <span className="cv-instruction">Think about your answers to these questions.</span>
        </h2>
        <SpeakingPromptList letter="4.1" prompts={[...UNIT_6_EX_4_1]} />
        <p className="cv-muted-hint">Speaking practice — answers vary.</p>
      </div>

      <GapExercise
        letter="4.2"
        track="6b"
        instruction="Look at these answers to the questions in 4.1 and complete them with a suitable word from this unit. Listen to the recording to check your answers."
        items={UNIT_6_EX_4_2.map((item, index) => ({
          id: `u6-42-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />
    </section>
  );
}
