"use client";

import { CV_U1 } from "./data";
import { TrackAudio } from "./track-audio";
import { Unit1TestForm } from "./unit-1-test-form";

/** Unit 1 · Test practice — Listening Section 1 (book form completion). */
export function Unit1Test() {
  return (
    <section id={CV_U1.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <aside className="cv-note" data-kind="tip">
        <p className="cv-note-title">Test tip</p>
        <p className="cv-body">
          You may not hear exactly the same words as you see on the question paper, so you need to
          listen for paraphrases. If you miss an answer, go on to the next one. Remember that the
          questions are in the same order as the information in the recording. For notes completion
          items make sure you stick to the word limit given and check your spelling at the end.
        </p>
      </aside>

      <h2 className="cv-exam-head">LISTENING Section 1</h2>
      <TrackAudio track="1c" block />

      <h3 className="cv-exam-qs">Questions 1–10</h3>
      <p className="cv-exam-rubric">
        Complete the form below using{" "}
        <strong>NO MORE THAN TWO WORDS AND/OR A NUMBER</strong> for each answer.
      </p>

      <Unit1TestForm />
    </section>
  );
}
