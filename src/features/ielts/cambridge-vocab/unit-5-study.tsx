"use client";

import { useState } from "react";

import { CV_U5 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { GapExercise } from "./practice-widgets";
import { MatchExercise } from "./unit-1-widgets";
import { UNIT_5_EX_1_2, UNIT_5_EX_1_2_BANK, UNIT_5_EX_1_3, UNIT_5_EX_1_4 } from "./unit-5-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 5 · Study (book §1.1–1.4). */
export function Unit5Study() {
  const [prefs, setPrefs] = useState({ place: "", time: "", company: "" });
  const [choice, setChoice] = useState<Record<string, string>>({});
  const [choiceChecked, setChoiceChecked] = useState(false);
  const [choiceShow, setChoiceShow] = useState(false);

  return (
    <section id={CV_U5.study} className="chapter">
      <p className="lead">
        <span className="cv-wash">Study</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.1</span>
          <span className="cv-instruction">Before you read the text, answer these questions.</span>
        </h2>
        <ol className="cv-list">
          <li>
            <span className="cv-body">
              Do you prefer to study{" "}
              <select
                className="cv-gap"
                aria-label="Prefer to study where"
                value={prefs.place}
                onChange={(event) =>
                  setPrefs((current) => ({ ...current, place: event.target.value }))
                }
              >
                <option value="">—</option>
                <option value="A">at school or college</option>
                <option value="B">in a library</option>
                <option value="C">at home</option>
              </select>
            </span>
          </li>
          <li>
            <span className="cv-body">
              Do you study best{" "}
              <select
                className="cv-gap"
                aria-label="Study best when"
                value={prefs.time}
                onChange={(event) =>
                  setPrefs((current) => ({ ...current, time: event.target.value }))
                }
              >
                <option value="">—</option>
                <option value="A">early in the morning</option>
                <option value="B">during the day</option>
                <option value="C">at night</option>
              </select>
            </span>
          </li>
          <li>
            <span className="cv-body">
              Do you prefer to work{" "}
              <select
                className="cv-gap"
                aria-label="Prefer to work how"
                value={prefs.company}
                onChange={(event) =>
                  setPrefs((current) => ({ ...current, company: event.target.value }))
                }
              >
                <option value="">—</option>
                <option value="A">with friends</option>
                <option value="B">with background music</option>
                <option value="C">in silence</option>
              </select>
            </span>
          </li>
        </ol>
        <p className="cv-feedback" style={{ color: "var(--cv-muted)" }}>
          Self-check — answers vary.
        </p>
      </div>

      <p className="cv-body cv-bank">Verbs: {UNIT_5_EX_1_2_BANK}</p>
      <GapExercise
        letter="1.2"
        instruction="Now complete the text with the correct form of the verbs in the box. There may be more than one possible answer so try to use each verb once only."
        items={UNIT_5_EX_1_2.map((item) => ({
          id: `u5-12-${item.id}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />

      <MatchExercise
        letter="1.3"
        instruction="Now read the text again and find a word or phrase to match these definitions."
        items={UNIT_5_EX_1_3.map((item, index) => ({
          id: `u5-13-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.4</span>
          <span className="cv-instruction">Underline the correct words in each sentence.</span>
        </h2>
        <ol className="cv-list">
          {UNIT_5_EX_1_4.map((item, index) => {
            const id = `u5-14-${index + 1}`;
            const value = choice[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.prompt.split("_____")[0]}
                  <select
                    className="cv-gap"
                    aria-label={`Choice ${index + 1}`}
                    value={value}
                    data-result={choiceChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setChoiceChecked(false);
                      setChoice((current) => ({ ...current, [id]: event.target.value }));
                    }}
                  >
                    <option value="">—</option>
                    {item.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {item.prompt.split("_____")[1] ?? ""}
                </span>
                {choiceShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="1.4"
          checked={choiceChecked}
          show={choiceShow}
          onToggleCheck={() => setChoiceChecked((value) => !value)}
          onToggleShow={() => setChoiceShow((value) => !value)}
        />
      </div>

      <aside className="cv-note" data-kind="warn">
        <p className="cv-note-title">Error warning</p>
        <p className="cv-body">
          <strong>Know</strong> = already have the information; <strong>find out</strong> = get the
          information.
          <br />
          <strong>Study</strong> = learn about a subject through books / a course:{" "}
          <em>I’m studying law</em>. Do not say <em>studying about</em>.
          <br />
          <strong>Learn</strong> = get new knowledge or skills: <em>I’m learning English</em>. Say
          you are <em>taking a course</em>, not learning a course. Prepositions: learn about, learn
          from, learn to.
        </p>
      </aside>
    </section>
  );
}
