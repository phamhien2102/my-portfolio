"use client";

import { CV_U10 } from "./data";
import { McqExercise } from "./mcq-exercise";
import { TrackAudio } from "./track-audio";
import { UNIT_10_MCQ, UNIT_10_OPINIONS } from "./unit-10-content";

/** Unit 10 · Test practice — Listening Section 3. */
export function Unit10Test() {
  return (
    <section id={CV_U10.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">Listening Section 3</h2>
      <TrackAudio track="10c" />

      <McqExercise
        letter="1–4"
        instruction="Choose the correct answer A, B or C."
        items={UNIT_10_MCQ.map((item, index) => ({
          id: `u10-mcq-${index + 1}`,
          prompt: item.prompt,
          options: item.options,
          answers: item.answers,
        }))}
      />

      <McqExercise
        letter="5–10"
        instruction="Who expresses the following opinions? Choose A, B or C."
        start={5}
        items={UNIT_10_OPINIONS.map((item, index) => ({
          id: `u10-op-${index + 5}`,
          prompt: item.prompt,
          options: [
            { id: "A", label: "John" },
            { id: "B", label: "Susan" },
            { id: "C", label: "Both John and Susan" },
          ],
          answers: item.answers,
        }))}
      />
    </section>
  );
}
