"use client";

import { CV_U5 } from "./data";
import { GapExercise } from "./practice-widgets";
import { MatchExercise } from "./unit-1-widgets";
import {
  UNIT_5_ENDING_OPTIONS,
  UNIT_5_READING,
  UNIT_5_READING_TITLE,
  UNIT_5_SENTENCE_ENDINGS,
  UNIT_5_SUMMARY,
} from "./unit-5-content";

/** Unit 5 · Test practice — GT Reading Section 2. */
export function Unit5Test() {
  return (
    <section id={CV_U5.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">General Training Reading Section 2</h2>
      <h3 className="cv-exam-qs">{UNIT_5_READING_TITLE}</h3>
      {UNIT_5_READING.split("\n\n").map((paragraph) => (
        <p key={paragraph.slice(0, 48)} className="cv-body">
          {paragraph}
        </p>
      ))}

      <h3 className="cv-exam-qs">Questions 1–3</h3>
      <p className="cv-exam-rubric">
        Complete the sentence with the correct ending A–E.
        <br />
        Write the correct letter, A–E, next to questions 1–3.
      </p>
      <ol className="cv-list cv-defs" type="A">
        {UNIT_5_ENDING_OPTIONS.map((option) => (
          <li key={option.id}>
            <span className="cv-body">{option.label}</span>
          </li>
        ))}
      </ol>
      <MatchExercise
        letter="1–3"
        instruction="Write the correct letter A–E."
        placeholder="A–E"
        items={UNIT_5_SENTENCE_ENDINGS.map((item, index) => ({
          id: `u5-t-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />

      <aside className="cv-note" data-kind="tip">
        <p className="cv-note-title">Test tip</p>
        <p className="cv-body">
          The information in the summary may not be in the same order as in the reading text.
        </p>
      </aside>

      <h3 className="cv-exam-qs">Questions 4–8</h3>
      <p className="cv-exam-rubric">
        Complete the summary below.
        <br />
        Choose <strong>NO MORE THAN TWO WORDS AND/OR A NUMBER</strong> from the text for each
        answer.
      </p>
      <GapExercise
        letter="4–8"
        instruction="To take part in the work experience program…"
        start={4}
        items={UNIT_5_SUMMARY.map((item) => ({
          id: `u5-s-${item.id}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />
    </section>
  );
}
