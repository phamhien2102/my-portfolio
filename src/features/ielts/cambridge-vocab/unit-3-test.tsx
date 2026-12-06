"use client";

import { CV_U3 } from "./data";
import { McqExercise } from "./mcq-exercise";
import { MatchExercise, TFNG_CHOICES } from "./unit-1-widgets";
import {
  UNIT_3_CLASSIFY_GENDER,
  UNIT_3_CLASSIFY_TOPIC,
  UNIT_3_MCQ,
  UNIT_3_READING,
  UNIT_3_READING_TITLE,
  UNIT_3_TFNG,
} from "./unit-3-content";

/** Unit 3 · Test practice — Academic Reading. */
export function Unit3Test() {
  return (
    <section id={CV_U3.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">Academic Reading</h2>
      <p className="cv-exam-rubric">Read the following passage and answer questions 1–13.</p>

      <h3 className="cv-exam-qs">{UNIT_3_READING_TITLE}</h3>
      {UNIT_3_READING.split("\n\n").map((block) => {
        const isHeading =
          block === "Psychological effects of stress" ||
          block === "Heart disease" ||
          block === "Eating problems" ||
          block === "Pain" ||
          block === "Sleep disturbances";
        if (isHeading) {
          return (
            <h4 key={block} className="cv-exam-qs">
              {block}
            </h4>
          );
        }
        return (
          <p key={block.slice(0, 48)} className="cv-body">
            {block}
          </p>
        );
      })}

      <aside className="cv-note" data-kind="tip">
        <p className="cv-note-title">Test tip</p>
        <p className="cv-body">
          True / False / Not Given questions — <strong>False</strong> means that the information in
          the question is factually wrong. <strong>Not Given</strong> means that the information in
          the statement is impossible to check because it is not mentioned in the text. Use the
          questions to help guide you through the reading passage.
        </p>
      </aside>

      <h3 className="cv-exam-qs">Questions 1–4</h3>
      <MatchExercise
        letter="1–4"
        instruction="Do the following statements agree with the information given in the passage? Write True / False / Not Given."
        choices={TFNG_CHOICES}
        items={UNIT_3_TFNG.map((item, index) => ({
          id: `u3-tf-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />

      <h3 className="cv-exam-qs">Questions 5–6</h3>
      <McqExercise
        letter="5–6"
        instruction="Choose the correct answer A, B, C or D."
        start={5}
        items={UNIT_3_MCQ.map((item, index) => ({
          id: `u3-mcq-${index + 5}`,
          prompt: item.prompt,
          options: item.options,
          answers: item.answers,
        }))}
      />

      <aside className="cv-note" data-kind="tip">
        <p className="cv-note-title">Test tip</p>
        <p className="cv-body">
          For classification items, locate the part of the text which refers to the three options
          you are given. Read this part carefully and look for ideas that match the questions — the
          wording will not be the same!
        </p>
      </aside>

      <McqExercise
        letter="7–9"
        instruction="Classify the following characteristics as being associated with A–C."
        start={7}
        items={UNIT_3_CLASSIFY_GENDER.map((item, index) => ({
          id: `u3-cg-${index + 7}`,
          prompt: item.prompt,
          options: [
            { id: "A", label: "only men" },
            { id: "B", label: "only women" },
            { id: "C", label: "both men and women" },
          ],
          answers: item.answers,
        }))}
      />

      <McqExercise
        letter="10–13"
        instruction="Classify the following characteristics as being associated with A–C."
        start={10}
        items={UNIT_3_CLASSIFY_TOPIC.map((item, index) => ({
          id: `u3-ct-${index + 10}`,
          prompt: item.prompt,
          options: [
            { id: "A", label: "pain" },
            { id: "B", label: "weight" },
            { id: "C", label: "sleep" },
          ],
          answers: item.answers,
        }))}
      />
    </section>
  );
}
