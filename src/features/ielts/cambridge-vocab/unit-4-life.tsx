"use client";

import { useState } from "react";

import { CV_U4 } from "./data";
import { LifestylesFigure } from "./exercise-figure";
import { ExerciseActions } from "./exercise-actions";
import { GapExercise } from "./practice-widgets";
import { SpeakingPromptList } from "./speaking-recorder";
import { TrackAudio } from "./track-audio";
import {
  UNIT_4_EX_1_1,
  UNIT_4_EX_1_2,
  UNIT_4_EX_1_2_BANK,
  UNIT_4_EX_1_3,
  UNIT_4_EX_2,
} from "./unit-4-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 4 · Life (book §1.1–2). */
export function Unit4Life() {
  const [labels, setLabels] = useState<Record<string, string>>({});
  const [labelChecked, setLabelChecked] = useState(false);
  const [labelShow, setLabelShow] = useState(false);

  const [phrases, setPhrases] = useState<Record<string, string>>({});
  const [phraseChecked, setPhraseChecked] = useState(false);
  const [phraseShow, setPhraseShow] = useState(false);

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
        <SpeakingPromptList letter="1.1" prompts={UNIT_4_EX_1_1} />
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
        <p className="cv-body cv-bank">{UNIT_4_EX_1_2_BANK}</p>
        <ol className="cv-list">
          {UNIT_4_EX_1_2.map((item) => {
            const id = item.speaker;
            const value = labels[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.speaker}{" "}
                  <input
                    className="cv-gap"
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
        </ol>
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
        {UNIT_4_EX_1_3.map((group) => (
          <div key={group.speaker} style={{ marginBottom: "0.85rem" }}>
            <p className="cv-body">
              <strong>{group.speaker}</strong>
            </p>
            <ol className="cv-list">
              {group.items.map((item, index) => {
                const id = `${group.speaker}-${index}`;
                const value = phrases[id] ?? "";
                const ok = matches(value, item.answers);
                return (
                  <li key={id}>
                    <span className="cv-body">
                      {item.before}
                      <input
                        className="cv-gap"
                        aria-label={`${group.speaker} gap ${index + 1}`}
                        value={value}
                        data-result={phraseChecked ? (ok ? "correct" : "wrong") : undefined}
                        onChange={(event) => {
                          setPhraseChecked(false);
                          setPhrases((current) => ({
                            ...current,
                            [id]: event.target.value,
                          }));
                        }}
                      />
                      {item.after}
                    </span>
                    {phraseShow && (
                      <p className="cv-feedback" data-tone="ok">
                        Answer: {item.answers[0]}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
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
          className="cv-notes"
          rows={4}
          aria-label="Personal life phrases"
          placeholder="Words and phrases that apply to you…"
        />
      </div>

      <GapExercise
        letter="2"
        instruction="COLLOCATION Complete the words or phrases in the sentences with life or living. Which answers are written as one word?"
        items={UNIT_4_EX_2.map((item) => ({
          id: `u4-2-${item.id}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />
      <p className="cv-body" style={{ color: "var(--cv-muted)" }}>
        One-word answers: <strong>lifetime</strong>, <strong>lifelong</strong>.
      </p>

      <div className="cv-note">
        <p className="cv-note-title">Vocabulary note</p>
        <p className="cv-body">
          Note the difference between <strong>life</strong> and <strong>living</strong>.{" "}
          <em>Life</em> refers to the period between birth and death; <em>living</em> refers to
          being alive. <em>Make a living</em> means to earn money.
        </p>
      </div>
    </section>
  );
}
