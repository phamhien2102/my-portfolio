"use client";

import { CV_U7 } from "./data";
import { MatchExercise } from "./unit-1-widgets";
import { UNIT_7_ADS, UNIT_7_MATCH } from "./unit-7-content";

/** Unit 7 · Test practice — GT Reading Section 1. */
export function Unit7Test() {
  return (
    <section id={CV_U7.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">General Training Reading Section 1</h2>
      <p className="cv-exam-rubric">Look at the five holiday advertisements, A–E.</p>

      {UNIT_7_ADS.map((ad) => (
        <div key={ad.id} className="cv-cue-card">
          <p className="cv-cue-title">{ad.id}</p>
          <p className="cv-body">{ad.text}</p>
        </div>
      ))}

      <h3 className="cv-exam-qs">Questions 1–8</h3>
      <p className="cv-exam-rubric">
        For which holiday are the following statements true? Write the correct letter A–E next to
        questions 1–8. You may use any letter more than once.
      </p>
      <MatchExercise
        letter="1–8"
        instruction="Write the correct letter A–E."
        placeholder="A–E"
        items={UNIT_7_MATCH.map((item, index) => ({
          id: `u7-t-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />
    </section>
  );
}
