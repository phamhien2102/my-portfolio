"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U2 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { SpeakingPromptList } from "./speaking-recorder";
import { ChoiceGap } from "./unit-1-widgets";
import { UNIT_2_EX_3, UNIT_2_EX_3_DEFS, UNIT_2_EX_4_1, UNIT_2_EX_4_3 } from "./unit-2-content";
import { MemoryNotes } from "./unit-2-widgets";

const LETTER_CHOICES = ["A", "B", "C", "D", "E", "F", "G", "H"] as const;

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 2 · The mind (book §3–4.3). */
export function Unit2Mind() {
  const [matchAnswers, setMatchAnswers] = useCvPersistedState<Record<string, string>>(
    "unit-2-mind:matchAnswers",
    {},
  );
  const [matchChecked, setMatchChecked] = useState(false);
  const [matchShow, setMatchShow] = useState(false);

  const [fixAnswers, setFixAnswers] = useCvPersistedState<Record<string, string>>(
    "unit-2-mind:fixAnswers",
    {},
  );
  const [fixChecked, setFixChecked] = useState(false);
  const [fixShow, setFixShow] = useState(false);

  return (
    <section id={CV_U2.mind} className="chapter">
      <p className="lead">
        <span className="cv-wash">The mind</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3</span>
          <span className="cv-instruction">
            Match the phrases in <strong>A</strong> with the definitions in <strong>B</strong>.
          </span>
        </h2>
        <div className="cv-match-cols">
          <div className="cv-match-col">
            <p className="cv-match-heading">A</p>
            <ol className="cv-list">
              {UNIT_2_EX_3.map((item, index) => {
                const id = `u2-3-${index + 1}`;
                const isExample = "example" in item && item.example;
                const value = isExample ? item.answers[0] : (matchAnswers[id] ?? "");
                const ok = matches(value, item.answers);
                return (
                  <li key={id}>
                    <span className="cv-body">
                      {item.prompt}{" "}
                      {isExample ? (
                        <span className="cv-exam-example">{item.answers[0]}</span>
                      ) : (
                        <ChoiceGap
                          aria-label={`Match for ${item.prompt}`}
                          value={value}
                          choices={LETTER_CHOICES}
                          result={matchChecked ? (ok ? "correct" : "wrong") : undefined}
                          onChange={(next) => {
                            setMatchChecked(false);
                            setMatchAnswers((current) => ({ ...current, [id]: next }));
                          }}
                        />
                      )}
                    </span>
                    {matchShow && !isExample && (
                      <p className="cv-feedback" data-tone="ok">
                        Answer: {item.answers[0]} — {item.definition}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
          <div className="cv-match-col">
            <p className="cv-match-heading">B</p>
            <ol className="cv-list cv-defs" type="A">
              {UNIT_2_EX_3_DEFS.map((def) => (
                <li key={def.id}>
                  <span className="cv-body">{def.label}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <ExerciseActions
          letter="3"
          checked={matchChecked}
          show={matchShow}
          onToggleCheck={() => setMatchChecked((value) => !value)}
          onToggleShow={() => setMatchShow((value) => !value)}
        />
      </div>

      {/* Book: Error warning sits in the right margin beside 4.1–4.2. */}
      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">4.1</span>
              <span className="cv-instruction">Think about your answers to these questions.</span>
            </h2>
            <SpeakingPromptList
              letter="4.1"
              persistScope="unit-2-mind:4.1"
              prompts={UNIT_2_EX_4_1}
            />
            <p className="cv-body" style={{ color: "var(--cv-muted)" }}>
              Speaking practice — no single correct answer. You can also jot notes below each
              recording if you like.
            </p>
          </div>

          <MemoryNotes />
        </div>
        <aside className="cv-spread-margin" aria-label="Error warning">
          <div className="cv-note" data-kind="error">
            <p className="cv-note-title">Error warning</p>
            <p className="cv-body">
              <em>
                <strong>Remember</strong> = to have a memory in your mind. I{" "}
                <strong>remember</strong> my first day at school.
              </em>
            </p>
            <p className="cv-body">
              <em>
                <strong>Remind</strong> = someone or something helps you to remember something.
                Remind is not usually used with the subject I. It reminds me of when I lived in
                Egypt. NOT <s className="cv-strike">I remind of when</s>. You remind me of my
                sister. NOT <s className="cv-strike">I remind me of</s>.
              </em>
            </p>
          </div>
        </aside>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">4.3</span>
          <span className="cv-instruction">
            Correct the vocabulary mistakes in these sentences.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_2_EX_4_3.map((item, index) => {
            const id = `u2-43-${index + 1}`;
            const isExample = "example" in item && item.example;
            const value = isExample ? item.answers[0] : (fixAnswers[id] ?? "");
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.before}
                  {isExample ? <s className="cv-strike">{item.mistake}</s> : item.mistake}
                  {item.after}{" "}
                  {isExample ? (
                    <span className="cv-exam-example">{item.answers[0]}</span>
                  ) : (
                    <input
                      className="cv-gap"
                      aria-label={`Correction ${index + 1}`}
                      value={value}
                      data-result={fixChecked ? (ok ? "correct" : "wrong") : undefined}
                      onChange={(event) => {
                        setFixChecked(false);
                        setFixAnswers((current) => ({ ...current, [id]: event.target.value }));
                      }}
                    />
                  )}
                </span>
                {fixShow && !isExample && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                    {item.answers.length > 1 ? ` (also: ${item.answers.slice(1).join(", ")})` : ""}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="4.3"
          checked={fixChecked}
          show={fixShow}
          onToggleCheck={() => setFixChecked((value) => !value)}
          onToggleShow={() => setFixShow((value) => !value)}
        />
      </div>
    </section>
  );
}
