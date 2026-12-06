"use client";

import { CV_U9 } from "./data";
import { McqExercise } from "./mcq-exercise";
import { MatchExercise } from "./unit-1-widgets";
import { UNIT_9_MATCH, UNIT_9_MCQ, UNIT_9_READING_SECTIONS } from "./unit-9-content";

/** Unit 9 · Test practice — Academic Reading. */
export function Unit9Test() {
  return (
    <section id={CV_U9.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">Academic Reading</h2>
      <h3 className="cv-exam-qs">Meet the hedgehog</h3>

      {UNIT_9_READING_SECTIONS.map((section) => (
        <div key={section.id} className="cv-cue-card">
          <p className="cv-cue-title">{section.id}</p>
          <p className="cv-body">{section.text}</p>
        </div>
      ))}

      <h3 className="cv-exam-qs">Questions 1–9</h3>
      <p className="cv-exam-rubric">
        The reading passage has eight sections A–H. Which sections contain the following
        information? Write the correct letter A–H.
      </p>
      <MatchExercise
        letter="1–9"
        instruction="Write the correct letter A–H."
        placeholder="A–H"
        items={UNIT_9_MATCH.map((item, index) => ({
          id: `u9-m-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />

      <McqExercise
        letter="10–13"
        instruction="Choose the correct answer A, B, C or D."
        start={10}
        items={UNIT_9_MCQ.map((item, index) => ({
          id: `u9-mcq-${index + 10}`,
          prompt: item.prompt,
          options: item.options,
          answers: item.answers,
        }))}
      />
    </section>
  );
}
