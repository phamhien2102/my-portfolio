"use client";

import { CV_U8 } from "./data";
import { GapExercise } from "./practice-widgets";
import { UNIT_8_NOTES } from "./unit-8-content";

/** Unit 8 · Test practice — Listening Section 4. */
export function Unit8Test() {
  return (
    <section id={CV_U8.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">Listening Section 4</h2>
      <h3 className="cv-exam-qs">The history of dentistry</h3>
      <p className="cv-exam-rubric">
        Complete the notes below using NO MORE THAN TWO WORDS AND/OR A NUMBER.
      </p>

      <GapExercise
        letter="1–10"
        instruction="Listen and complete the notes."
        track="8b"
        items={UNIT_8_NOTES.map((item, index) => ({
          id: `u8-t-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />
    </section>
  );
}
