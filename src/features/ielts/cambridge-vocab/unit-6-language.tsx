"use client";

import { useState } from "react";

import { CV_U6 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { GapExercise } from "./practice-widgets";
import { MatchExercise } from "./unit-1-widgets";
import { TrackAudio } from "./track-audio";
import {
  UNIT_6_EX_1_2,
  UNIT_6_EX_1_2_KEY,
  UNIT_6_EX_1_3,
  UNIT_6_EX_2_1,
  UNIT_6_EX_2_1_BANK,
  UNIT_6_EX_2_2,
  UNIT_6_EX_2_3,
  UNIT_6_SKILLS,
} from "./unit-6-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 6 · Language (book §1.1–2.3). */
export function Unit6Language() {
  const [hard, setHard] = useState<Record<string, boolean>>({});
  const [diff, setDiff] = useState<Record<string, string>>({});
  const [diffChecked, setDiffChecked] = useState(false);
  const [diffShow, setDiffShow] = useState(false);
  const [fix, setFix] = useState<Record<string, string>>({});
  const [fixChecked, setFixChecked] = useState(false);
  const [fixShow, setFixShow] = useState(false);
  const [odd, setOdd] = useState<Record<string, string>>({});
  const [oddChecked, setOddChecked] = useState(false);
  const [oddShow, setOddShow] = useState(false);

  return (
    <section id={CV_U6.language} className="chapter">
      <p className="lead">
        <span className="cv-wash">Language</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.1</span>
          <span className="cv-instruction">
            Which of the following aspects of English do you find the most difficult?
          </span>
        </h2>
        <ul className="cv-list">
          {UNIT_6_SKILLS.map((skill) => (
            <li key={skill.id}>
              <label className="cv-body">
                <input
                  type="checkbox"
                  checked={hard[skill.id] ?? false}
                  onChange={(event) =>
                    setHard((current) => ({ ...current, [skill.id]: event.target.checked }))
                  }
                />{" "}
                {skill.id} {skill.label}
              </label>
            </li>
          ))}
        </ul>
        <p className="cv-muted-hint">Self-check — answers vary.</p>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <TrackAudio track="6a" />
          <span className="cv-instruction">
            Listen to somebody talking about learning a language and say which THREE things in 1.1
            she had difficulty with.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_6_EX_1_2.map((item) => {
            const value = diff[item.id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={item.id}>
                <span className="cv-body">
                  {item.prompt}{" "}
                  <input
                    className="cv-gap"
                    aria-label={item.prompt}
                    placeholder="A–G"
                    value={value}
                    data-result={diffChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setDiffChecked(false);
                      setDiff((current) => ({ ...current, [item.id]: event.target.value }));
                    }}
                  />
                </span>
              </li>
            );
          })}
        </ol>
        {diffShow && (
          <p className="cv-feedback" data-tone="ok">
            {UNIT_6_EX_1_2_KEY}
          </p>
        )}
        <ExerciseActions
          letter="1.2"
          checked={diffChecked}
          show={diffShow}
          onToggleCheck={() => setDiffChecked((value) => !value)}
          onToggleShow={() => setDiffShow((value) => !value)}
        />
      </div>

      <MatchExercise
        letter="1.3"
        instruction="Listen again and find words that match these definitions."
        track="6a"
        items={UNIT_6_EX_1_3.map((item, index) => ({
          id: `u6-13-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />

      <p className="cv-body cv-bank">{UNIT_6_EX_2_1_BANK.join(" · ")}</p>
      <GapExercise
        letter="2.1"
        instruction="IDIOMS Use a dictionary to check the meaning of the phrases in the box. Then complete the sentences with the correct phrase."
        items={UNIT_6_EX_2_1.map((item, index) => ({
          id: `u6-21-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />

      <aside className="cv-note" data-kind="error">
        <p className="cv-note-title">Error warning</p>
        <p className="cv-body">
          I speak German — not <em>talk German</em>. She&apos;s always talking about her dog — not{" "}
          <em>tell about</em>. Can I tell you something? Prefer chart language that is impersonal:{" "}
          <em>The chart shows…</em>
        </p>
      </aside>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.2</span>
          <span className="cv-instruction">Correct the mistakes in these sentences.</span>
        </h2>
        <ol className="cv-list">
          {UNIT_6_EX_2_2.map((item, index) => {
            const id = `u6-22-${index + 1}`;
            const value = fix[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <p className="cv-body">{item.wrong}</p>
                <span className="cv-body">
                  Correction:{" "}
                  <input
                    className="cv-gap"
                    aria-label={`Correction ${index + 1}`}
                    value={value}
                    data-result={fixChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setFixChecked(false);
                      setFix((current) => ({ ...current, [id]: event.target.value }));
                    }}
                  />
                </span>
                {fixShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers.join(" / ")}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="2.2"
          checked={fixChecked}
          show={fixShow}
          onToggleCheck={() => setFixChecked((value) => !value)}
          onToggleShow={() => setFixShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.3</span>
          <span className="cv-instruction">
            The words in column B should be similar in meaning to those in column A. Cross out the
            odd word in each group.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_6_EX_2_3.map((item, index) => {
            const id = `u6-23-${index + 1}`;
            const value = odd[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  <strong>{item.prompt}</strong> — {item.options}{" "}
                  <input
                    className="cv-gap"
                    aria-label={`Odd word for ${item.prompt}`}
                    placeholder="odd word"
                    value={value}
                    data-result={oddChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setOddChecked(false);
                      setOdd((current) => ({ ...current, [id]: event.target.value }));
                    }}
                  />
                </span>
                {oddShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Odd one out: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="2.3"
          checked={oddChecked}
          show={oddShow}
          onToggleCheck={() => setOddChecked((value) => !value)}
          onToggleShow={() => setOddShow((value) => !value)}
        />
      </div>
    </section>
  );
}
