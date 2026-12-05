"use client";

import { useState } from "react";

import { CV_U2 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { SpeakingPromptList } from "./speaking-recorder";
import { UNIT_2_EX_3, UNIT_2_EX_3_DEFS, UNIT_2_EX_4_1, UNIT_2_EX_4_3 } from "./unit-2-content";
import { MemoryNotes } from "./unit-2-widgets";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 2 · The mind (book §3–4.3). */
export function Unit2Mind() {
  const [matchAnswers, setMatchAnswers] = useState<Record<string, string>>({});
  const [matchChecked, setMatchChecked] = useState(false);
  const [matchShow, setMatchShow] = useState(false);

  const [fixAnswers, setFixAnswers] = useState<Record<string, string>>({});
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
          <span className="cv-instruction">Match the phrases in A with the definitions in B.</span>
        </h2>
        <div className="cv-match-cols">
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
                      <strong>{item.answers[0]}</strong>
                    ) : (
                      <input
                        className="cv-gap"
                        aria-label={`Match for ${item.prompt}`}
                        placeholder="A–H"
                        value={value}
                        data-result={matchChecked ? (ok ? "correct" : "wrong") : undefined}
                        onChange={(event) => {
                          setMatchChecked(false);
                          setMatchAnswers((current) => ({
                            ...current,
                            [id]: event.target.value,
                          }));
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
          <ol className="cv-list cv-defs" type="A">
            {UNIT_2_EX_3_DEFS.map((def) => (
              <li key={def.id}>
                <span className="cv-body">{def.label}</span>
              </li>
            ))}
          </ol>
        </div>
        <ExerciseActions
          letter="3"
          checked={matchChecked}
          show={matchShow}
          onToggleCheck={() => setMatchChecked((value) => !value)}
          onToggleShow={() => setMatchShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">4.1</span>
          <span className="cv-instruction">Think about your answers to these questions.</span>
        </h2>
        <SpeakingPromptList letter="4.1" prompts={UNIT_2_EX_4_1} />
        <p className="cv-body" style={{ color: "var(--cv-muted)" }}>
          Speaking practice — no single correct answer. You can also jot notes below each recording
          if you like.
        </p>
      </div>

      <MemoryNotes />

      <aside className="cv-note" data-kind="warn">
        <p className="cv-note-title">Error warning</p>
        <p className="cv-body">
          <strong>Remember</strong> = to have a memory in your mind.{" "}
          <em>I remember my first day at school.</em>
          <br />
          <strong>Remind</strong> = someone or something helps you remember.{" "}
          <em>It reminds me of when I lived in Egypt.</em> / <em>You remind me of my sister.</em>{" "}
          (<em>NOT</em> I remind of… / I remind me of…)
        </p>
      </aside>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">4.3</span>
          <span className="cv-instruction">Correct the vocabulary mistakes in these sentences.</span>
        </h2>
        <ol className="cv-list">
          {UNIT_2_EX_4_3.map((item, index) => {
            const id = `u2-43-${index + 1}`;
            const isExample = "example" in item && item.example;
            const value = isExample ? item.answers[0] : (fixAnswers[id] ?? "");
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <p className="cv-body">{item.wrong}</p>
                <span className="cv-body">
                  Correction:{" "}
                  {isExample ? (
                    <strong>{item.answers[0]}</strong>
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
