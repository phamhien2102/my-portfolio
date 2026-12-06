"use client";

import { useState } from "react";

import { CV_U7 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { GapExercise } from "./practice-widgets";
import { SpeakingPromptList } from "./speaking-recorder";
import { TrackAudio } from "./track-audio";
import {
  UNIT_7_EX_1_2,
  UNIT_7_EX_1_3,
  UNIT_7_EX_1_4,
  UNIT_7_EX_1_4_BANK,
  UNIT_7_PLACE_TYPES,
} from "./unit-7-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 7 · Tourism (book §1.1–1.4). */
export function Unit7Tourism() {
  const [types, setTypes] = useState<Record<string, string>>({});
  const [typeChecked, setTypeChecked] = useState(false);
  const [typeShow, setTypeShow] = useState(false);
  const [access, setAccess] = useState<Record<string, string>>({});
  const [accessChecked, setAccessChecked] = useState(false);
  const [accessShow, setAccessShow] = useState(false);

  return (
    <section id={CV_U7.tourism} className="chapter">
      <p className="lead">
        <span className="cv-wash">Tourism</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.1</span>
          <span className="cv-instruction">
            Answer these questions about the place where you live.
          </span>
        </h2>
        <SpeakingPromptList
          letter="1.1"
          prompts={[
            "What would you take a visitor to your hometown to see?",
            `Which best describes where you live? ${UNIT_7_PLACE_TYPES.join(" / ")}`,
          ]}
        />
        <p className="cv-muted-hint">Speaking practice — answers vary.</p>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <TrackAudio track="7a" />
          <span className="cv-instruction">
            Listen to four people describing where they live and complete the table. Use the correct
            adjective from 1.1 for the Type of place column.
          </span>
        </h2>
        <p className="cv-body cv-bank">{UNIT_7_PLACE_TYPES.join(" · ")}</p>
        <ol className="cv-list">
          {UNIT_7_EX_1_2.map((item) => {
            const value = types[item.speaker] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={item.speaker}>
                <span className="cv-body">
                  {item.speaker} — type of place{" "}
                  <input
                    className="cv-gap"
                    aria-label={`${item.speaker} place type`}
                    value={value}
                    data-result={typeChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setTypeChecked(false);
                      setTypes((current) => ({ ...current, [item.speaker]: event.target.value }));
                    }}
                  />
                </span>
                {typeShow && (
                  <p className="cv-feedback" data-tone="ok">
                    {item.answers[0]} — {item.helpers}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="1.2"
          checked={typeChecked}
          show={typeShow}
          onToggleCheck={() => setTypeChecked((value) => !value)}
          onToggleShow={() => setTypeShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.3</span>
          <TrackAudio track="7a" />
          <span className="cv-instruction">
            Listen again and decide which of the speakers&apos; hometowns can be reached by each
            means of transport. Write the speaker number (1–4).
          </span>
        </h2>
        <ol className="cv-list" type="A">
          {UNIT_7_EX_1_3.map((item) => {
            const value = access[item.prompt] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={item.prompt}>
                <span className="cv-body">
                  {item.prompt}{" "}
                  <input
                    className="cv-gap"
                    aria-label={item.prompt}
                    placeholder="1–4"
                    value={value}
                    data-result={accessChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setAccessChecked(false);
                      setAccess((current) => ({ ...current, [item.prompt]: event.target.value }));
                    }}
                  />
                </span>
                {accessShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Speaker {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="1.3"
          checked={accessChecked}
          show={accessShow}
          onToggleCheck={() => setAccessChecked((value) => !value)}
          onToggleShow={() => setAccessShow((value) => !value)}
        />
      </div>

      <aside className="cv-note" data-kind="tip">
        <p className="cv-note-title">Vocabulary note</p>
        <p className="cv-body">
          Figures reach a peak of / peak at. The opposite of a peak is a low. Trough is often used
          with peak: peaks and troughs.
        </p>
      </aside>

      <p className="cv-body cv-bank">{UNIT_7_EX_1_4_BANK}</p>
      <GapExercise
        letter="1.4"
        instruction="Complete the sentences using the correct form of the words in the box. You may use the words more than once."
        items={UNIT_7_EX_1_4.map((item, index) => ({
          id: `u7-14-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />
    </section>
  );
}
