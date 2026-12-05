"use client";

import { CV_U4 } from "./data";
import { GapExercise } from "./practice-widgets";
import { TrackAudio } from "./track-audio";
import { UNIT_4_TEST } from "./unit-4-content";

/** Unit 4 · Test practice — Listening Section 2. */
export function Unit4Test() {
  return (
    <section id={CV_U4.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <aside className="cv-note" data-kind="tip">
        <p className="cv-note-title">Test tip</p>
        <p className="cv-body">
          You will have time at the start of each listening section to look at the questions. Read
          all of the information carefully. For notes completion, check how many words you need and
          use the question wording to predict the type of word (number, date, name…).
        </p>
      </aside>

      <h2 className="cv-exam-head">LISTENING Section 2</h2>
      <TrackAudio track="4b" block />

      <h3 className="cv-exam-qs">Questions 1–10</h3>
      <p className="cv-exam-rubric">
        Complete the notes using <strong>NO MORE THAN ONE WORD AND/OR A NUMBER</strong> for each
        answer.
      </p>
      <p className="cv-body">
        <strong>Things to do in the holidays</strong>
      </p>

      <GapExercise
        letter="1–10"
        instruction="Complete the notes."
        items={UNIT_4_TEST.map((item) => ({
          id: `u4-t-${item.id}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />
    </section>
  );
}
