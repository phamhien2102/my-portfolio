"use client";

import { CV_U6 } from "./data";
import { McqExercise } from "./mcq-exercise";
import { MatchExercise } from "./unit-1-widgets";
import {
  UNIT_6_MATCH,
  UNIT_6_MCQ,
  UNIT_6_PEOPLE,
  UNIT_6_READING,
  UNIT_6_READING_LEAD,
  UNIT_6_READING_TITLE,
} from "./unit-6-content";

/** Unit 6 · Test practice — Academic Reading. */
export function Unit6Test() {
  return (
    <section id={CV_U6.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">Academic Reading</h2>
      <h3 className="cv-exam-qs">{UNIT_6_READING_TITLE}</h3>
      <p className="cv-body cv-fix-lead">{UNIT_6_READING_LEAD}</p>
      {UNIT_6_READING.split("\n\n").map((paragraph) => (
        <p key={paragraph.slice(0, 48)} className="cv-body cv-article-body">
          {paragraph}
        </p>
      ))}

      <McqExercise
        letter="1–5"
        instruction="Choose the correct answer A, B, C or D."
        items={UNIT_6_MCQ.map((item, index) => ({
          id: `u6-mcq-${index + 1}`,
          prompt: item.prompt,
          options: item.options,
          answers: item.answers,
        }))}
      />

      <aside className="cv-note" data-kind="tip">
        <p className="cv-note-title">Test tip</p>
        <p className="cv-body">
          For matching items, first locate all the people listed in the text. Read all the views
          they express and then find the statement which matches. The ideas will not be in the same
          words or the same order as in the text.
        </p>
      </aside>

      <h3 className="cv-exam-qs">Questions 6–14</h3>
      <p className="cv-exam-rubric">
        Match each statement with the correct person or people (A–E). You may use any letter more
        than once.
      </p>
      <ol className="cv-list" type="A">
        {UNIT_6_PEOPLE.map((person) => (
          <li key={person.id}>
            <span className="cv-body">{person.label}</span>
          </li>
        ))}
      </ol>
      <MatchExercise
        letter="6–14"
        instruction="Write the correct letter A–E."
        placeholder="A–E"
        items={UNIT_6_MATCH.map((item, index) => ({
          id: `u6-m-${index + 6}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />
    </section>
  );
}
