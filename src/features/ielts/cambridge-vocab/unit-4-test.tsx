"use client";

import { useMemo, useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U4 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { TrackAudio } from "./track-audio";
import { UNIT_4_TEST } from "./unit-4-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

/** Book: NO MORE THAN ONE WORD AND/OR A NUMBER. */
function withinWordLimit(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return true;
  const tokens = trimmed.split(/\s+/).filter(Boolean);
  return tokens.length <= 1;
}

function answersFor(n: number) {
  return UNIT_4_TEST[n - 1]?.answers ?? [];
}

type GapProps = {
  n: number;
  value: string;
  result?: "correct" | "wrong" | "over";
  width?: "sm" | "md" | "lg";
  onChange: (value: string) => void;
};

function Gap({ n, value, result, width = "md", onChange }: GapProps) {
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

/** Unit 4 · Test practice — Listening Section 2 notes (book p. 25). */
export function Unit4Test() {
  const [answers, setAnswers] = useCvPersistedState<Record<number, string>>("unit-4-test:answers", {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  const setAnswer = (n: number, value: string) => {
    setChecked(false);
    setAnswers((current) => ({ ...current, [n]: value }));
  };

  const resultFor = (n: number): GapProps["result"] => {
    if (!checked) return undefined;
    const value = answers[n] ?? "";
    if (matches(value, answersFor(n))) return "correct";
    if (value.trim() && !withinWordLimit(value)) return "over";
    return "wrong";
  };

  const score = useMemo(() => {
    if (!checked) return null;
    let ok = 0;
    for (let n = 1; n <= 10; n += 1) {
      if (matches(answers[n] ?? "", answersFor(n))) ok += 1;
    }
    return ok;
  }, [answers, checked]);

  const gap = (n: number, width: GapProps["width"] = "md") => (
    <Gap
      n={n}
      width={width}
      value={answers[n] ?? ""}
      result={resultFor(n)}
      onChange={(value) => setAnswer(n, value)}
    />
  );

  return (
    <section id={CV_U4.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <aside className="cv-note" data-kind="tip">
        <p className="cv-note-title">Test tip</p>
        <p className="cv-body">
          You will have time at the start of each listening section to look at the questions. Read
          all of the information carefully. For notes completion questions you should check how many
          words you need to write. You should also use the information in the questions to help you
          predict the type of word you need to listen for (e.g. a number, a date, or a name).
        </p>
      </aside>

      <h2 className="cv-exam-head">Listening Section 2</h2>
      <div className="cv-exam-track-row">
        <TrackAudio track="4b" />
        <h3 className="cv-exam-qs">Questions 1–10</h3>
      </div>
      <p className="cv-exam-rubric">
        Complete the notes using <strong>NO MORE THAN ONE WORD AND/OR A NUMBER</strong> for each
        answer.
      </p>

      <div className="cv-exam">
        <div className="cv-exam-paper" data-kind="notes">
          <h3 className="cv-exam-form-title">Things to do in the holidays</h3>

          <ul className="cv-exam-bullets">
            <li>Main problem – children do not have a traditional {gap(1)} .</li>
          </ul>

          <h4 className="cv-exam-section">Some ideas</h4>
          <ul className="cv-exam-bullets">
            <li>Give children jobs, for example cleaning the {gap(2)} .</li>
            <li>At home, ask children to help in the {gap(3)} .</li>
            <li>Get children to make {gap(4)} ahead of time.</li>
            <li>Get children involved in community work such as visiting the {gap(5)} .</li>
            <li>Involve older children in long-term {gap(6)} in your community.</li>
            <li>You may get some ideas from the {gap(7)} .</li>
            <li>The local {gap(8)} is often the best place to find ideas.</li>
          </ul>

          <h4 className="cv-exam-section">Things to remember</h4>
          <ul className="cv-exam-bullets">
            <li>Make sure children stay {gap(9)} .</li>
            <li>Children up to the age of {gap(10, "sm")} need to be supervised by an adult.</li>
          </ul>
        </div>

        {checked && score !== null ? (
          <p className="cv-exam-score" data-tone={score === 10 ? "ok" : "warn"}>
            Score: <strong>{score} / 10</strong>
            {score < 10 ? " — check spelling and the one-word limit." : null}
          </p>
        ) : null}

        {show ? (
          <ol className="cv-exam-key">
            {UNIT_4_TEST.map((item) => (
              <li key={item.id}>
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
    </section>
  );
}
