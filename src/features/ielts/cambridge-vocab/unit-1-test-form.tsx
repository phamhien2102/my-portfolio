"use client";

import { useMemo, useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { ExerciseActions } from "./exercise-actions";
import { UNIT_1_TEST_PRACTICE } from "./unit-1-content";

function norm(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[.]/g, "")
    .replace(/\s+/g, " ")
    .replace(/\band\b/g, "and");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => {
    const a = norm(answer);
    return n === a || n.replace(/\s+and\s+/g, " ") === a.replace(/\s+and\s+/g, " ");
  });
}

/** IELTS Listening accepts up to two words and/or a number — soft check for marking. */
function withinWordLimit(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return true;
  // Numbers like 4:00 / 108 count as one token chunk.
  const tokens = trimmed.split(/\s+/).filter(Boolean);
  return tokens.length <= 2;
}

type FieldProps = {
  n: number;
  value: string;
  result?: "correct" | "wrong" | "over";
  width?: "sm" | "md" | "lg";
  onChange: (value: string) => void;
};

function Gap({ n, value, result, width = "md", onChange }: FieldProps) {
  return (
    <span className="cv-exam-slot">
      <span className="cv-exam-num">({n})</span>
      <input
        className={`cv-exam-gap cv-exam-gap-${width}`}
        value={value}
        data-result={result}
        autoComplete="off"
        spellCheck={false}
        aria-label={`Question ${n}`}
        onChange={(event) => onChange(event.target.value)}
      />
    </span>
  );
}

/** Interactive Ascot enrolment form — IELTS Listening Section 1 style. */
export function Unit1TestForm() {
  const [answers, setAnswers] = useCvPersistedState<Record<number, string>>("unit-1-test-form:answers", {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  const setAnswer = (n: number, value: string) => {
    setChecked(false);
    setAnswers((current) => ({ ...current, [n]: value }));
  };

  const resultFor = (n: number): FieldProps["result"] => {
    if (!checked) return undefined;
    const value = answers[n] ?? "";
    if (matches(value, UNIT_1_TEST_PRACTICE[n - 1].answers)) return "correct";
    // Over-length answers usually score 0 in IELTS even if the idea is right.
    if (value.trim() && !withinWordLimit(value)) return "over";
    return "wrong";
  };

  const score = useMemo(() => {
    if (!checked) return null;
    let ok = 0;
    for (let n = 1; n <= 10; n += 1) {
      if (matches(answers[n] ?? "", UNIT_1_TEST_PRACTICE[n - 1].answers)) ok += 1;
    }
    return ok;
  }, [answers, checked]);

  return (
    <div className="cv-exam">
      <div className="cv-exam-paper">
        <h3 className="cv-exam-form-title">Ascot Child Care Centre Enrolment form</h3>

        <h4 className="cv-exam-section">Personal details</h4>
        <p className="cv-exam-line">
          <span className="cv-exam-label">Family name:</span>{" "}
          <span className="cv-exam-example">Cullen</span>
        </p>
        <p className="cv-exam-line">
          <span className="cv-exam-label">Child’s first name:</span>{" "}
          <Gap
            n={1}
            width="md"
            value={answers[1] ?? ""}
            result={resultFor(1)}
            onChange={(v) => setAnswer(1, v)}
          />
        </p>
        <p className="cv-exam-line">
          <span className="cv-exam-label">Age:</span>{" "}
          <Gap
            n={2}
            width="sm"
            value={answers[2] ?? ""}
            result={resultFor(2)}
            onChange={(v) => setAnswer(2, v)}
          />
        </p>
        <p className="cv-exam-line">
          <span className="cv-exam-label">Birthday:</span>{" "}
          <Gap
            n={3}
            width="md"
            value={answers[3] ?? ""}
            result={resultFor(3)}
            onChange={(v) => setAnswer(3, v)}
          />
        </p>
        <p className="cv-exam-line">
          <span className="cv-exam-label">Other children in the family:</span> a brother aged{" "}
          <Gap
            n={4}
            width="sm"
            value={answers[4] ?? ""}
            result={resultFor(4)}
            onChange={(v) => setAnswer(4, v)}
          />
        </p>
        <p className="cv-exam-line">
          <span className="cv-exam-label">Address:</span>{" "}
          <Gap
            n={5}
            width="lg"
            value={answers[5] ?? ""}
            result={resultFor(5)}
            onChange={(v) => setAnswer(5, v)}
          />
          , Brisbane
        </p>
        <p className="cv-exam-line">
          <span className="cv-exam-label">Emergency contact number:</span> 3467 8890
        </p>
        <p className="cv-exam-line">
          <span className="cv-exam-label">Relationship to child:</span>{" "}
          <Gap
            n={6}
            width="md"
            value={answers[6] ?? ""}
            result={resultFor(6)}
            onChange={(v) => setAnswer(6, v)}
          />
        </p>

        <h4 className="cv-exam-section">Development</h4>
        <ul className="cv-exam-bullets">
          <li>
            Has difficulty{" "}
            <Gap
              n={7}
              width="md"
              value={answers[7] ?? ""}
              result={resultFor(7)}
              onChange={(v) => setAnswer(7, v)}
            />{" "}
            during the day
          </li>
          <li>
            Is able to{" "}
            <Gap
              n={8}
              width="md"
              value={answers[8] ?? ""}
              result={resultFor(8)}
              onChange={(v) => setAnswer(8, v)}
            />{" "}
            herself
          </li>
        </ul>

        <h4 className="cv-exam-section">Child-care arrangements</h4>
        <p className="cv-exam-line">
          <span className="cv-exam-label">Days required:</span>{" "}
          <Gap
            n={9}
            width="lg"
            value={answers[9] ?? ""}
            result={resultFor(9)}
            onChange={(v) => setAnswer(9, v)}
          />
        </p>
        <p className="cv-exam-line">
          <span className="cv-exam-label">Pick-up time:</span>{" "}
          <Gap
            n={10}
            width="md"
            value={answers[10] ?? ""}
            result={resultFor(10)}
            onChange={(v) => setAnswer(10, v)}
          />
        </p>
      </div>

      {checked && score !== null ? (
        <p className="cv-exam-score" data-tone={score === 10 ? "ok" : "warn"}>
          Score: <strong>{score} / 10</strong>
          {score < 10 ? " — check spelling and the two-word limit." : " — band-ready."}
        </p>
      ) : null}

      {show ? (
        <ol className="cv-exam-key">
          {UNIT_1_TEST_PRACTICE.map((item) => (
            <li key={item.label}>
              {item.answers[0]}
              {item.answers.length > 1 ? (
                <span className="cv-exam-alt"> (also: {item.answers.slice(1).join(", ")})</span>
              ) : null}
            </li>
          ))}
        </ol>
      ) : null}

      <ExerciseActions
        letter="1–10"
        checked={checked}
        show={show}
        onToggleCheck={() => setChecked((value) => !value)}
        onToggleShow={() => setShow((value) => !value)}
      />
    </div>
  );
}
