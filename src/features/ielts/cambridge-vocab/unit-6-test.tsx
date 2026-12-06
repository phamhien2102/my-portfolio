"use client";

import { useState } from "react";

import { CV_U6 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { MatchExercise } from "./unit-1-widgets";
import {
  UNIT_6_MATCH,
  UNIT_6_MCQ,
  UNIT_6_PEOPLE,
  UNIT_6_READING,
  UNIT_6_READING_LEAD,
  UNIT_6_READING_TITLE,
} from "./unit-6-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 6 · Test practice — Academic Reading. */
export function Unit6Test() {
  const [mcq, setMcq] = useState<Record<string, string>>({});
  const [mcqChecked, setMcqChecked] = useState(false);
  const [mcqShow, setMcqShow] = useState(false);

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

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1–5</span>
          <span className="cv-instruction">Choose the correct answer A, B, C or D.</span>
        </h2>
        <ol className="cv-list">
          {UNIT_6_MCQ.map((item, index) => {
            const id = `u6-mcq-${index + 1}`;
            const value = mcq[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <p className="cv-body">{item.prompt}</p>
                <ul className="cv-list" style={{ listStyle: "none", paddingLeft: 0 }}>
                  {item.options.map((option) => (
                    <li key={option}>
                      <span className="cv-body">{option}</span>
                    </li>
                  ))}
                </ul>
                <span className="cv-body">
                  Answer:{" "}
                  <input
                    className="cv-gap"
                    aria-label={`Question ${index + 1}`}
                    placeholder="A–D"
                    value={value}
                    data-result={mcqChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setMcqChecked(false);
                      setMcq((current) => ({ ...current, [id]: event.target.value }));
                    }}
                  />
                </span>
                {mcqShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="1–5"
          checked={mcqChecked}
          show={mcqShow}
          onToggleCheck={() => setMcqChecked((value) => !value)}
          onToggleShow={() => setMcqShow((value) => !value)}
        />
      </div>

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
