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
          Listen for <strong>paraphrases</strong> of the words on the form. The speaker often uses a
          different word with a similar meaning (for example <em>grandmother</em> instead of{" "}
          <em>relation to child</em>). Write only what you hear —{" "}
          <strong>no more than two words and/or a number</strong>.
        </p>
      </aside>

      <h2 className="cv-exam-head">LISTENING Section 1</h2>
      <TrackAudio track="1c" block />

      <h3 className="cv-exam-qs">Questions 1–10</h3>
      <p className="cv-exam-rubric">
        Complete the form below.
        <br />
        Write <strong>NO MORE THAN TWO WORDS AND/OR A NUMBER</strong> for each answer.
      </p>

      <Unit1TestForm />
    </section>
  );
}
