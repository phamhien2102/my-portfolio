"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U3 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { McqExercise } from "./mcq-exercise";
import { ChoiceGap, TFNG_CHOICES } from "./unit-1-widgets";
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

const READING_HEADINGS = new Set([
  "Psychological effects of stress",
  "Heart disease",
  "Eating problems",
  "Pain",
  "Sleep disturbances",
]);

const ABC = ["A", "B", "C"] as const;

function LetterClassify({
  letter,
  start,
  options,
  items,
}: {
  letter: string;
  start: number;
  options: readonly { id: string; label: string }[];
  items: readonly { prompt: string; answers: readonly string[] }[];
}) {
  const [answers, setAnswers] = useCvPersistedState<Record<number, string>>("unit-3-test:abc", {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  return (
    <div className="cv-exercise">
      <ol className="cv-list" start={start}>
        {items.map((item, index) => {
          const n = start + index;
          const value = answers[n] ?? "";
          const ok = matches(value, item.answers);
          return (
            <li key={`${letter}-${n}`}>
              <span className="cv-body">
                {item.prompt}{" "}
                <ChoiceGap
                  aria-label={`Question ${n}`}
                  value={value}
                  choices={ABC}
                  result={checked ? (ok ? "correct" : "wrong") : undefined}
                  onChange={(next) => {
                    setChecked(false);
                    setAnswers((current) => ({ ...current, [n]: next }));
                  }}
                />
              </span>
              {show && (
                <p className="cv-feedback" data-tone="ok">
                  Answer: {item.answers[0]} — {options.find((o) => o.id === item.answers[0])?.label}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <ExerciseActions
        letter={letter}
        checked={checked}
        show={show}
        onToggleCheck={() => setChecked((value) => !value)}
        onToggleShow={() => setShow((value) => !value)}
      />
    </div>
  );
}

function TfngQuestions() {
  const [answers, setAnswers] = useCvPersistedState<Record<number, string>>("unit-3-test:tfng", {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  return (
    <div className="cv-exercise">
      <ol className="cv-list" start={1}>
        {UNIT_3_TFNG.map((item, index) => {
          const n = index + 1;
          const value = answers[n] ?? "";
          const ok = matches(value, item.answers);
          return (
            <li key={`tfng-${n}`}>
              <span className="cv-body">
                {item.prompt}{" "}
                <ChoiceGap
                  aria-label={`Question ${n}`}
                  value={value}
                  choices={TFNG_CHOICES}
                  result={checked ? (ok ? "correct" : "wrong") : undefined}
                  onChange={(next) => {
                    setChecked(false);
                    setAnswers((current) => ({ ...current, [n]: next }));
                  }}
                />
              </span>
              {show && (
                <p className="cv-feedback" data-tone="ok">
                  Answer: {item.answers[0]}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <ExerciseActions
        letter="1–4"
        checked={checked}
        show={show}
        onToggleCheck={() => setChecked((value) => !value)}
        onToggleShow={() => setShow((value) => !value)}
      />
    </div>
  );
}

/** Unit 3 · Test practice — Academic Reading (book pp. 19–21). */
export function Unit3Test() {
  const genderOptions = [
    { id: "A", label: "only men" },
    { id: "B", label: "only women" },
    { id: "C", label: "both men and women" },
  ] as const;

  const topicOptions = [
    { id: "A", label: "pain" },
    { id: "B", label: "weight" },
    { id: "C", label: "sleep" },
  ] as const;

  return (
    <section id={CV_U3.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">Academic Reading</h2>
      <p className="cv-exam-rubric">Read the following passage and answer questions 1–13.</p>

      <article className="cv-reading">
        <h3 className="cv-reading-title">{UNIT_3_READING_TITLE}</h3>
        {UNIT_3_READING.split("\n\n").map((block) => {
          if (READING_HEADINGS.has(block)) {
            return (
              <h4 key={block} className="cv-reading-h">
                {block}
              </h4>
            );
          }
          return (
            <p key={block.slice(0, 48)} className="cv-body cv-reading-p">
              {block}
            </p>
          );
        })}
      </article>

      {/* Book: Test tip sits in the margin beside Questions 1–4. */}
      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <h3 className="cv-exam-qs">Questions 1–4</h3>
          <p className="cv-exam-rubric">
            Do the following statements agree with the information given in the passage?
            <br />
            Next to questions 1–4 write
          </p>
          <dl className="cv-tfng-key">
            <div>
              <dt>True</dt>
              <dd>if the statement agrees with the information in the passage</dd>
            </div>
            <div>
              <dt>False</dt>
              <dd>if the statement contradicts the information in the passage</dd>
            </div>
            <div>
              <dt>Not Given</dt>
              <dd>if there is no information on this</dd>
            </div>
          </dl>
          <TfngQuestions />
        </div>
        <aside className="cv-spread-margin" aria-label="Test tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">
              True / False / Not Given questions — <strong>False</strong> means that the information
              in the question is factually wrong. <strong>Not Given</strong> means that the
              information in the statement is impossible to check because it is not mentioned in the
              text. Use the questions to help guide you through the reading passage. Look for clues
              in the questions to find the correct part of the passage then read this section
              carefully.
            </p>
          </div>
        </aside>
      </div>

      <h3 className="cv-exam-qs">Questions 5–6</h3>
      <p className="cv-exam-rubric">Choose the correct answer A, B, C or D.</p>
      <McqExercise
        letter="5–6"
        instruction="Choose the correct letter."
        start={5}
        items={UNIT_3_MCQ.map((item, index) => ({
          id: `u3-mcq-${index + 5}`,
          prompt: item.prompt,
          options: item.options,
          answers: item.answers,
        }))}
      />

      {/* Book: classification tip sits beside Questions 7–9. */}
      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <h3 className="cv-exam-qs">Questions 7–9</h3>
          <p className="cv-exam-rubric">
            Classify the following characteristics as being associated with
          </p>
          <ul className="cv-list cv-classify-opts">
            {genderOptions.map((option) => (
              <li key={option.id}>
                <span className="cv-body">
                  <strong>{option.id}</strong> {option.label}
                </span>
              </li>
            ))}
          </ul>
          <p className="cv-exam-rubric">
            Write the correct letter <strong>A</strong>, <strong>B</strong> or <strong>C</strong>{" "}
            next to questions 7–9.
          </p>
          <LetterClassify
            letter="7–9"
            start={7}
            options={genderOptions}
            items={UNIT_3_CLASSIFY_GENDER}
          />

          <h3 className="cv-exam-qs">Questions 10–13</h3>
          <p className="cv-exam-rubric">
            Classify the following characteristics as being associated with
          </p>
          <ul className="cv-list cv-classify-opts">
            {topicOptions.map((option) => (
              <li key={option.id}>
                <span className="cv-body">
                  <strong>{option.id}</strong> {option.label}
                </span>
              </li>
            ))}
          </ul>
          <p className="cv-exam-rubric">
            Write the correct letter <strong>A</strong>, <strong>B</strong> or <strong>C</strong>{" "}
            next to questions 10–13.
          </p>
          <LetterClassify
            letter="10–13"
            start={10}
            options={topicOptions}
            items={UNIT_3_CLASSIFY_TOPIC}
          />
        </div>
        <aside className="cv-spread-margin" aria-label="Classification test tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">
              For <em>classification</em> items, locate the part of the text which refers to the
              three options you are given. Read this part of the text carefully and look for ideas
              that match the ideas in the questions. Remember, the wording will not be the same as
              in the question!
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
