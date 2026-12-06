"use client";

import { useState } from "react";

import { CV_U7 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { GapExercise } from "./practice-widgets";
import { TrackAudio } from "./track-audio";
import {
  UNIT_7_EX_2_1,
  UNIT_7_EX_2_2,
  UNIT_7_EX_2_3,
  UNIT_7_EX_2_3_BANK,
  UNIT_7_OU_BOXES,
  UNIT_7_OU_WORDS,
  UNIT_7_TRAVEL_ADVICE,
  type OuSound,
} from "./unit-7-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

const SOUND_BY_WORD: Record<string, OuSound> = Object.fromEntries(
  UNIT_7_OU_BOXES.flatMap((box) => box.words.map((word) => [word, box.id])),
);

/** Unit 7 · Travel (book §2.1–3). */
export function Unit7Travel() {
  const [fix, setFix] = useState<Record<string, string>>({});
  const [fixChecked, setFixChecked] = useState(false);
  const [fixShow, setFixShow] = useState(false);
  const [sound, setSound] = useState<Record<string, OuSound | "">>(() =>
    Object.fromEntries(UNIT_7_OU_WORDS.map((word) => [word, "" as const])),
  );
  const [soundChecked, setSoundChecked] = useState(false);
  const [soundShow, setSoundShow] = useState(false);

  return (
    <section id={CV_U7.travel} className="chapter">
      <p className="lead">
        <span className="cv-wash">Travel</span>
      </p>

      <aside className="cv-note" data-kind="tip">
        <p className="cv-note-title">Vocabulary note</p>
        <p className="cv-body">
          <strong>Travel</strong> = verb / uncountable noun (general). <strong>Trip</strong> = short
          holiday or journey. <strong>Journey</strong> = getting from A to B.{" "}
          <strong>Tourism</strong> = the industry. Luggage is uncountable.
        </p>
      </aside>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.1</span>
          <span className="cv-instruction">Correct the seven vocabulary mistakes in the text.</span>
        </h2>
        <ol className="cv-list">
          {UNIT_7_EX_2_1.map((item, index) => {
            const id = `u7-21-${index + 1}`;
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
          letter="2.1"
          checked={fixChecked}
          show={fixShow}
          onToggleCheck={() => setFixChecked((value) => !value)}
          onToggleShow={() => setFixShow((value) => !value)}
        />
      </div>

      <GapExercise
        letter="2.2"
        instruction="Think of a suitable word or words to complete the sentences. Then read the travel advice and check your answers."
        items={UNIT_7_EX_2_2.map((item, index) => ({
          id: `u7-22-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />
      <h3 className="cv-exam-qs">Travel advice</h3>
      {UNIT_7_TRAVEL_ADVICE.split("\n\n").map((paragraph) => (
        <p key={paragraph.slice(0, 40)} className="cv-body cv-article-body">
          {paragraph}
        </p>
      ))}

      <p className="cv-body cv-bank">{UNIT_7_EX_2_3_BANK}</p>
      <GapExercise
        letter="2.3"
        instruction="Complete the essay below with suitable words from the box."
        items={UNIT_7_EX_2_3.map((item, index) => ({
          id: `u7-23-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />
      <p className="cv-muted-hint">
        Optional: write a short conclusion for the essay in your notes.
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3</span>
          <TrackAudio track="7b" />
          <span className="cv-instruction">
            PRONUNCIATION All of these words contain the letters <em>ou</em>, but they are not all
            pronounced the same way. Put each word into the correct box. Then listen and check.
          </span>
        </h2>
        <p className="cv-body cv-bank">{UNIT_7_OU_WORDS.join(" · ")}</p>
        <ol className="cv-list">
          {UNIT_7_OU_WORDS.map((word) => {
            const value = sound[word] ?? "";
            const expected = SOUND_BY_WORD[word];
            const ok = value === expected;
            return (
              <li key={word}>
                <span className="cv-body">
                  {word}{" "}
                  <select
                    className="cv-gap"
                    aria-label={`Sound for ${word}`}
                    value={value}
                    data-result={soundChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setSoundChecked(false);
                      setSound((current) => ({
                        ...current,
                        [word]: event.target.value as OuSound | "",
                      }));
                    }}
                  >
                    <option value="">—</option>
                    {UNIT_7_OU_BOXES.map((box) => (
                      <option key={box.id} value={box.id}>
                        {box.label}
                      </option>
                    ))}
                  </select>
                </span>
              </li>
            );
          })}
        </ol>
        {soundShow && (
          <div className="cv-sort-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
            {UNIT_7_OU_BOXES.map((box) => (
              <div key={box.id}>
                <p className="cv-sort-title">{box.label}</p>
                <ul className="cv-list">
                  {box.words.map((word) => (
                    <li key={word} className="cv-feedback" data-tone="ok">
                      {word}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
        <ExerciseActions
          letter="3"
          checked={soundChecked}
          show={soundShow}
          onToggleCheck={() => setSoundChecked((value) => !value)}
          onToggleShow={() => setSoundShow((value) => !value)}
        />
      </div>
    </section>
  );
}
