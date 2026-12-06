"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U4 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { LifestylesFigure } from "./exercise-figure";
import { SpeakingPromptList } from "./speaking-recorder";
import { TrackAudio } from "./track-audio";
import {
  UNIT_4_EX_1_1,
  UNIT_4_EX_1_2,
  UNIT_4_EX_1_2_BANK,
  UNIT_4_EX_1_3,
  UNIT_4_EX_2,
} from "./unit-4-content";

/** Book grid is column-wise: Speaker 1|3 on the first row, 2|4 on the second. */
const UNIT_4_EX_1_2_GRID = [
  UNIT_4_EX_1_2[0],
  UNIT_4_EX_1_2[2],
  UNIT_4_EX_1_2[1],
  UNIT_4_EX_1_2[3],
] as const;

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 4 · Life (book §1.1–2). */
export function Unit4Life() {
  const [labels, setLabels] = useCvPersistedState<Record<string, string>>("unit-4-life:labels", {});
  const [labelChecked, setLabelChecked] = useState(false);
  const [labelShow, setLabelShow] = useState(false);

  const [phrases, setPhrases] = useCvPersistedState<Record<string, string>>(
    "unit-4-life:phrases",
    {},
  );
  const [phraseChecked, setPhraseChecked] = useState(false);
  const [phraseShow, setPhraseShow] = useState(false);

  const [lifeGaps, setLifeGaps] = useCvPersistedState<Record<string, string>>(
    "unit-4-life:lifeGaps",
    {},
  );
  const [lifeChecked, setLifeChecked] = useState(false);
  const [lifeShow, setLifeShow] = useState(false);

  return (
    <section id={CV_U4.life} className="chapter">
      <p className="lead">
        <span className="cv-wash">Life</span>
      </p>

      <LifestylesFigure />

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.1</span>
          <span className="cv-instruction">
            Think about how you would answer the following questions.
          </span>
        </h2>
        <SpeakingPromptList letter="1.1" persistScope="unit-4-life:1.1" prompts={UNIT_4_EX_1_1} />
        <p className="cv-body" style={{ color: "var(--cv-muted)" }}>
          Speaking practice — answers vary.
        </p>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <TrackAudio track="4a" />
          <span className="cv-instruction">
            Now listen to four people answering these questions and decide which of the words in the
            box best describes each speaker.
          </span>
        </h2>
        <div className="cv-word-box cv-word-box-spread" role="list" aria-label="Speaker labels">
          {UNIT_4_EX_1_2_BANK.map((word) => (
            <span key={word} className="cv-word-box-item" role="listitem">
              {word}
            </span>
          ))}
        </div>
        {/* Book: Speaker 1|3 top row, Speaker 2|4 bottom. */}
        <ul className="cv-speaker-grid">
          {UNIT_4_EX_1_2_GRID.map((item) => {
            const id = item.speaker;
            const value = labels[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body cv-speaker-line">
                  {item.speaker}{" "}
                  <input
                    className="cv-gap"
                    list="u4-12-labels"
                    aria-label={item.speaker}
                    value={value}
                    data-result={labelChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setLabelChecked(false);
                      setLabels((current) => ({ ...current, [id]: event.target.value }));
                    }}
                  />
                </span>
                {labelShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
        <datalist id="u4-12-labels">
          {UNIT_4_EX_1_2_BANK.map((word) => (
            <option key={word} value={word} />
          ))}
        </datalist>
        <ExerciseActions
          letter="1.2"
          checked={labelChecked}
          show={labelShow}
          onToggleCheck={() => setLabelChecked((value) => !value)}
          onToggleShow={() => setLabelShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.3</span>
          <TrackAudio track="4a" />
          <span className="cv-instruction">
            Listen to the speakers again and complete the following phrases.
          </span>
        </h2>
        <div className="cv-table-scroll">
          <table className="cv-table cv-phrase-table">
            <tbody>
              {UNIT_4_EX_1_3.map((group) => {
                let gapIndex = 0;
                const flat = group.lines.flat();
                return (
                  <tr key={group.speaker}>
                    <th scope="row">{group.speaker}</th>
                    <td>
                      {group.lines.map((line, lineIndex) => (
                        <p key={`${group.speaker}-l${lineIndex}`} className="cv-phrase-line">
                          {line.map((item, index) => {
                            gapIndex += 1;
                            const id = `${group.speaker}-${gapIndex}`;
                            const value = phrases[id] ?? "";
                            const ok = matches(value, item.answers);
                            const trailing =
                              lineIndex < group.lines.length - 1 && index === line.length - 1;
                            return (
                              <span key={id}>
                                {index > 0 ? "; " : null}
                                <em>
                                  {item.before}
                                  <input
                                    className="cv-gap"
                                    aria-label={`${group.speaker} gap ${gapIndex}`}
                                    value={value}
                                    data-result={
                                      phraseChecked ? (ok ? "correct" : "wrong") : undefined
                                    }
                                    onChange={(event) => {
                                      setPhraseChecked(false);
                                      setPhrases((current) => ({
                                        ...current,
                                        [id]: event.target.value,
                                      }));
                                    }}
                                  />
                                  {item.after}
                                </em>
                                {trailing ? ";" : null}
                              </span>
                            );
                          })}
                        </p>
                      ))}
                      {phraseShow && (
                        <p className="cv-feedback" data-tone="ok">
                          {flat.map((item) => item.answers[0]).join(" · ")}
                        </p>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <ExerciseActions
          letter="1.3"
          checked={phraseChecked}
          show={phraseShow}
          onToggleCheck={() => setPhraseChecked((value) => !value)}
          onToggleShow={() => setPhraseShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.4</span>
          <span className="cv-instruction">
            Make a note of any of these words and phrases that apply to you and then answer the
            questions in 1.1 again.
          </span>
        </h2>
        <textarea
          className="cv-write-lines cv-note-lines"
          rows={3}
          aria-label="Personal life phrases"
          defaultValue=""
        />
      </div>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">2</span>
              <span className="cv-skill">Collocation</span>
              <span className="cv-instruction">
                Complete the words or phrases in the sentences with <em>life</em> or <em>living</em>
                . Which answers are written as one word?
              </span>
            </h2>
            <ol className="cv-list cv-life-list">
              {UNIT_4_EX_2.map((item) => {
                const id = `u4-2-${item.id}`;
                const value = lifeGaps[id] ?? "";
                const ok = matches(value, item.answers);
                return (
                  <li key={id}>
                    <span className="cv-body">
                      {item.lead}
                      <em className="cv-life-em">
                        {item.emBefore}
                        <input
                          className="cv-gap"
                          aria-label={`Exercise 2, question ${item.id}`}
                          value={value}
                          data-result={lifeChecked ? (ok ? "correct" : "wrong") : undefined}
                          onChange={(event) => {
                            setLifeChecked(false);
                            setLifeGaps((current) => ({
                              ...current,
                              [id]: event.target.value,
                            }));
                          }}
                        />
                        {item.emAfter}
                      </em>
                      {item.trail}
                    </span>
                    {lifeShow && (
                      <p className="cv-feedback" data-tone="ok">
                        Answer: {item.answers[0]}
                        {item.id === "1" || item.id === "6" ? " (one word with the next word)" : ""}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
            <ExerciseActions
              letter="2"
              checked={lifeChecked}
              show={lifeShow}
              onToggleCheck={() => setLifeChecked((value) => !value)}
              onToggleShow={() => setLifeShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Vocabulary note">
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">
              Note the difference between <em>life</em> and <em>living</em>. <em>Life</em> is used
              to refer to the period between birth and death; <em>living</em> is used to refer to
              being alive; <em>make a living</em> refers to earning money.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
