"use client";

import { CV_U9 } from "./data";
import { HedgehogFigure } from "./exercise-figure";
import { McqExercise } from "./mcq-exercise";
import { MatchExercise } from "./unit-1-widgets";
import {
  UNIT_9_MATCH,
  UNIT_9_MATCH_CHOICES,
  UNIT_9_MCQ,
  UNIT_9_READING_SECTIONS,
} from "./unit-9-content";

/** Unit 9 · Test practice — Academic Reading (book pp. 49–51). */
export function Unit9Test() {
  return (
    <section id={CV_U9.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">Academic Reading</h2>

      {/* Book p.49: tip + photo float right of A/B; text wraps under. */}
      <div className="cv-exam">
        <div className="cv-exam-paper cv-u9-passage" data-kind="reading">
          <aside className="cv-u9-hedgehog-margin" aria-label="Test tip and figure">
            <div className="cv-note" data-kind="tip">
              <p className="cv-note-title">Test tip</p>
              <p className="cv-body">
                This reading text is also good practice for General Training section 3.
              </p>
            </div>
            <HedgehogFigure />
          </aside>
          <h3 className="cv-u9-passage-title">Meet the hedgehog</h3>
          {UNIT_9_READING_SECTIONS.map((section) => (
            <div key={section.id} className="cv-u9-section">
              <p className="cv-u9-section-letter">{section.id}</p>
              <p className="cv-body">{section.text}</p>
            </div>
          ))}
          <p className="cv-u9-footnote">
            <sup>1</sup> genome: the complete set of genetic material of a living thing
          </p>
        </div>
      </div>

      {/* Book p.50–51: tip sits with Questions 1–9. */}
      <div className="cv-spread cv-spread-note cv-u9-test-qs">
        <div className="cv-spread-main">
          <h3 className="cv-exam-qs">Questions 1–9</h3>
          <p className="cv-exam-rubric">
            The reading passage has eight sections <strong>A–H</strong>. Which sections contain the
            following information? Write the correct letter (<strong>A–H</strong>) next to questions{" "}
            <strong>1–9</strong> below.
          </p>
          <MatchExercise
            letter="1–9"
            instruction="Write the correct letter (A–H)."
            hideHeader
            choices={UNIT_9_MATCH_CHOICES}
            items={UNIT_9_MATCH.map((item, index) => ({
              id: `u9-m-${index + 1}`,
              prompt: item.prompt,
              answers: item.answers,
            }))}
          />
        </div>
        <aside className="cv-spread-margin" aria-label="Test tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">
              For questions that require you to locate information, you also need to understand the
              function of the information. For example, for question 1 you will need to find the
              part of the text which tells you <em>why</em> it is important to know how animal
              species are connected (i.e. the <em>relevance</em> of this information).
            </p>
          </div>
        </aside>
      </div>

      <h3 className="cv-exam-qs">Questions 10–13</h3>
      <p className="cv-exam-rubric">Choose the correct answer A, B, C or D.</p>
      <McqExercise
        letter="10–13"
        instruction="Choose the correct answer A, B, C or D."
        hideHeader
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
