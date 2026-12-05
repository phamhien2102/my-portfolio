"use client";

import { useState } from "react";

import { CV_U3 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { MatchExercise } from "./unit-1-widgets";
import {
  UNIT_3_CLASSIFY_GENDER,
  UNIT_3_CLASSIFY_TOPIC,
  UNIT_3_MCQ,
  UNIT_3_READING,
  UNIT_3_READING_TITLE,
  UNIT_3_TFNG,
} from "./unit-3-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 3 · Test practice — Academic Reading. */
export function Unit3Test() {
  const [mcq, setMcq] = useState<Record<string, string>>({});
  const [mcqChecked, setMcqChecked] = useState(false);
  const [mcqShow, setMcqShow] = useState(false);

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
        placeholder="True / False / NG"
        items={UNIT_3_TFNG.map((item, index) => ({
          id: `u3-tf-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />

      <h3 className="cv-exam-qs">Questions 5–6</h3>
      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">5–6</span>
          <span className="cv-instruction">Choose the correct answer A, B, C or D.</span>
        </h2>
        <ol className="cv-list" start={5}>
          {UNIT_3_MCQ.map((item, index) => {
            const id = `u3-mcq-${index + 5}`;
            const value = mcq[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <p className="cv-body">{item.prompt}</p>
                <ul className="cv-list" style={{ listStyle: "none", paddingLeft: 0 }}>
                  {item.options.map((option) => (
                    <li key={option.id}>
                      <label className="cv-body">
                        <input
                          type="radio"
                          name={id}
                          value={option.id}
                          checked={value === option.id}
                          onChange={() => {
                            setMcqChecked(false);
                            setMcq((current) => ({ ...current, [id]: option.id }));
                          }}
                        />{" "}
                        <strong>{option.id}</strong> {option.label}
                      </label>
                    </li>
                  ))}
                </ul>
                {mcqChecked && (
                  <p className="cv-feedback" data-tone={ok ? "ok" : undefined}>
                    {ok ? "Correct" : "Not quite — try again or show the answer."}
                  </p>
                )}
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
          letter="5–6"
          checked={mcqChecked}
          show={mcqShow}
          onToggleCheck={() => setMcqChecked((value) => !value)}
          onToggleShow={() => setMcqShow((value) => !value)}
        />
      </div>

      <aside className="cv-note" data-kind="tip">
        <p className="cv-note-title">Test tip</p>
        <p className="cv-body">
          For classification items, locate the part of the text which refers to the three options
          you are given. Read this part carefully and look for ideas that match the questions — the
          wording will not be the same!
        </p>
      </aside>

      <h3 className="cv-exam-qs">Questions 7–9</h3>
      <p className="cv-exam-rubric">
        Classify the following characteristics as being associated with
        <br />
        <strong>A</strong> only men &nbsp; <strong>B</strong> only women &nbsp; <strong>C</strong>{" "}
        both men and women
      </p>
      <MatchExercise
        letter="7–9"
        instruction="Write the correct letter A, B or C."
        placeholder="A / B / C"
        items={UNIT_3_CLASSIFY_GENDER.map((item, index) => ({
          id: `u3-cg-${index + 7}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />

      <h3 className="cv-exam-qs">Questions 10–13</h3>
      <p className="cv-exam-rubric">
        Classify the following characteristics as being associated with
        <br />
        <strong>A</strong> pain &nbsp; <strong>B</strong> weight &nbsp; <strong>C</strong> sleep
      </p>
      <MatchExercise
        letter="10–13"
        instruction="Write the correct letter A, B or C."
        placeholder="A / B / C"
        items={UNIT_3_CLASSIFY_TOPIC.map((item, index) => ({
          id: `u3-ct-${index + 10}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />
    </section>
  );
}
