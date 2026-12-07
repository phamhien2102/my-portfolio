"use client";

import { Fragment, useState, type ReactNode } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U20 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_20_ENDINGS,
  UNIT_20_PEOPLE,
  UNIT_20_READING_DEK,
  UNIT_20_READING_PASSAGE,
  UNIT_20_READING_TITLE,
  UNIT_20_TEST_ENDINGS,
  UNIT_20_TEST_PEOPLE,
} from "./unit-20-content";

const PEOPLE_LETTERS = UNIT_20_PEOPLE.map((person) => person.letter);
const ENDING_LETTERS = UNIT_20_ENDINGS.map((ending) => ending.letter);

function renderItalic(text: string): ReactNode[] {
  return text.split(/(_[^_]+_)/g).map((chunk, index) => {
    const italic = /^_([^_]+)_$/.exec(chunk);
    if (italic) return <em key={`i-${index}`}>{italic[1]}</em>;
    return <Fragment key={`t-${index}`}>{chunk}</Fragment>;
  });
}

function LetterQuestions({
  letter,
  start,
  items,
  choices,
  persistKey,
  box,
}: {
  letter: string;
  start: number;
  items: readonly { prompt: string; answer: string; evidence: string }[];
  choices: readonly string[];
  persistKey: string;
  /** Book box printed under the questions (list of people / endings). */
  box: ReactNode;
}) {
  const [answers, setAnswers] = useCvPersistedState<Record<number, string>>(persistKey, {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  return (
    <div className="cv-exercise">
      <ol className="cv-list" start={start}>
        {items.map((item, index) => {
          const n = start + index;
          const value = answers[n] ?? "";
          const ok = value === item.answer;
          return (
            <li key={`${letter}-${n}`}>
              <span className="cv-body">
                {item.prompt}{" "}
                <ChoiceGap
                  aria-label={`Question ${n}`}
                  value={show ? item.answer : value}
                  choices={choices}
                  result={show ? "correct" : checked ? (ok ? "correct" : "wrong") : undefined}
                  onChange={(next) => {
                    setChecked(false);
                    setAnswers((current) => ({ ...current, [n]: next }));
                  }}
                />
              </span>
              {show && (
                <p className="cv-feedback" data-tone="ok">
                  Answer: {item.answer} — <em>{item.evidence}</em>
                </p>
              )}
            </li>
          );
        })}
      </ol>
      {box}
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

/** Unit 20 · Test practice — Academic Reading (book pp. 105–107). */
export function Unit20Test() {
  return (
    <section id={CV_U20.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">Academic Reading</h2>
      <p className="cv-exam-rubric">
        You should spend about 20 minutes on questions 1–12, which are based on the reading passage.
      </p>

      <article className="cv-reading cv-reading-gt cv-u20-passage">
        <h3 className="cv-reading-title">{UNIT_20_READING_TITLE}</h3>
        <p className="cv-reading-dek">{UNIT_20_READING_DEK}</p>
        {UNIT_20_READING_PASSAGE.split("\n\n").map((block, index) => (
          <p key={`p-${index}`} className="cv-body cv-reading-p">
            {renderItalic(block)}
          </p>
        ))}
      </article>

      <h3 className="cv-exam-qs">Questions 1–8</h3>
      <p className="cv-exam-rubric">
        Look at the following theories (questions 1–8) and the list of people below.
        <br />
        Match each person with the correct theory.
        <br />
        Write the correct letter <strong>(A–H)</strong> next to questions 1–8.
      </p>
      <LetterQuestions
        letter="1–8"
        start={1}
        items={UNIT_20_TEST_PEOPLE}
        choices={PEOPLE_LETTERS}
        persistKey="unit-20-test:people"
        box={
          <div className="cv-u20-box" aria-label="List of people">
            <p className="cv-u20-box-title">List of people</p>
            <ul className="cv-u20-people">
              {UNIT_20_PEOPLE.map((person) => (
                <li key={person.letter} className="cv-body">
                  <strong>{person.letter}</strong> {person.name}
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <h3 className="cv-exam-qs">Questions 9–12</h3>
      <p className="cv-exam-rubric">
        Complete each sentence with the correct ending <strong>A–F</strong> from the box.
        <br />
        Write the correct letter <strong>(A–F)</strong> next to questions 9–12.
      </p>
      <LetterQuestions
        letter="9–12"
        start={9}
        items={UNIT_20_TEST_ENDINGS}
        choices={ENDING_LETTERS}
        persistKey="unit-20-test:endings"
        box={
          <div className="cv-u20-box" aria-label="Sentence endings">
            <ul className="cv-u20-endings">
              {UNIT_20_ENDINGS.map((ending) => (
                <li key={ending.letter} className="cv-body">
                  <strong>{ending.letter}</strong> {ending.text}
                </li>
              ))}
            </ul>
          </div>
        }
      />
    </section>
  );
}
