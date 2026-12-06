"use client";

import { useState } from "react";

import { CV_U8 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { GapExercise } from "./practice-widgets";
import { MatchExercise } from "./unit-1-widgets";
import { SpeakingPromptList } from "./speaking-recorder";
import {
  UNIT_8_EX_2_1,
  UNIT_8_EX_2_2,
  UNIT_8_EX_2_3,
  UNIT_8_EX_2_3_BANK,
  UNIT_8_EX_3_2,
  UNIT_8_STONEHENGE,
} from "./unit-8-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 8 · History (book §2.1–3.2). */
export function Unit8History() {
  const [fix, setFix] = useState<Record<string, string>>({});
  const [fixChecked, setFixChecked] = useState(false);
  const [fixShow, setFixShow] = useState(false);

  return (
    <section id={CV_U8.history} className="chapter">
      <p className="lead">
        <span className="cv-wash">History</span>
      </p>

      <h3 className="cv-exam-qs">Stonehenge</h3>
      {UNIT_8_STONEHENGE.split("\n\n").map((paragraph) => (
        <p key={paragraph.slice(0, 48)} className="cv-body cv-article-body">
          {paragraph}
        </p>
      ))}

      <MatchExercise
        letter="2.1"
        instruction="Answer the questions about the text."
        placeholder="Answer"
        items={UNIT_8_EX_2_1.map((item, index) => ({
          id: `u8-21-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />

      <MatchExercise
        letter="2.2"
        instruction="Read the text again and find a word or words that match these definitions."
        placeholder="Word(s)"
        items={UNIT_8_EX_2_2.map((item, index) => ({
          id: `u8-22-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />

      <p className="cv-body cv-bank">{UNIT_8_EX_2_3_BANK}</p>
      <GapExercise
        letter="2.3"
        instruction="Complete the sentences with suitable words from the box. You do not need to use all of the words."
        items={UNIT_8_EX_2_3.map((item, index) => ({
          id: `u8-23-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.1</span>
          <span className="cv-instruction">Answer the questions.</span>
        </h2>
        <SpeakingPromptList
          letter="3.1"
          prompts={[
            "Do you often think back to the past or do you prefer to concentrate on the future?",
            "Do you think it is important for children to study history? (Why? / Why not?)",
            "If you could go back in time, which period of time would you like to visit? (Why?)",
          ]}
        />
        <p className="cv-muted-hint">Speaking practice — answers vary.</p>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.2</span>
          <span className="cv-instruction">
            Correct the mistakes in italics in these answers to the questions in 3.1.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_8_EX_3_2.map((item, index) => {
            const id = `u8-32-${index + 1}`;
            const value = fix[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <p className="cv-body">{item.wrong}</p>
                <span className="cv-body">
                  Correction:{" "}
                  <input
                    className="cv-gap"
                    aria-label={`Correction ${index + 1}`}
                    value={value}
                    data-result={fixChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setFixChecked(false);
                      setFix((current) => ({ ...current, [id]: event.target.value }));
                    }}
                  />
                </span>
                {fixShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="3.2"
          checked={fixChecked}
          show={fixShow}
          onToggleCheck={() => setFixChecked((value) => !value)}
          onToggleShow={() => setFixShow((value) => !value)}
        />
      </div>
    </section>
  );
}
