"use client";

import { useState } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U19 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { NewsroomFigure } from "./exercise-figure";
import { BankClozeExercise, GapExercise } from "./practice-widgets";
import { SpeakingRecorder } from "./speaking-recorder";
import { TrackAudio } from "./track-audio";
import { ChoiceGap, TRUE_FALSE_CHOICES } from "./unit-1-widgets";
import {
  UNIT_19_EX_1_1,
  UNIT_19_EX_1_2,
  UNIT_19_EX_1_3,
  UNIT_19_EX_1_4,
  UNIT_19_EX_1_4_BANK,
  UNIT_19_EX_1_4_TEXT,
  UNIT_19_EX_1_5,
} from "./unit-19-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 19 · The news (book pp. 98–99). */
export function Unit19News() {
  /** lettered warm-up picks — answers vary (book discussion). */
  const [opinion, setOpinion] = useCvPersistedState<Record<string, string>>("unit-19-news:1.1", {});

  const [tf, setTf] = useCvPersistedState<Record<string, string>>("unit-19-news:1.2-tf", {});
  const [fix, setFix] = useCvPersistedState<Record<string, string>>("unit-19-news:1.2-fix", {});
  const [tfChecked, setTfChecked] = useState(false);
  const [tfShow, setTfShow] = useState(false);

  const [qa, setQa] = useCvPersistedState<Record<string, string>>("unit-19-news:1.5", {});
  const [qaChecked, setQaChecked] = useState(false);
  const [qaShow, setQaShow] = useState(false);

  return (
    <section id={CV_U19.news} className="chapter">
      <p className="lead">
        <span className="cv-wash">The news</span>
      </p>

      <div className="cv-spread cv-u19-11-spread">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.1</span>
              <span className="cv-instruction">Answer these questions.</span>
            </h2>
            <ol className="cv-list cv-u19-11">
              {UNIT_19_EX_1_1.map((item) => {
                const picked = opinion[item.id] ?? "";
                return (
                  <li key={item.id} className="cv-u19-11-q">
                    <p className="cv-body cv-u19-11-stem">{item.stem}</p>
                    <ul
                      className="cv-u19-11-opts"
                      data-layout={item.layout}
                      role="listbox"
                      aria-label={`Question ${item.id}`}
                    >
                      {item.options.map((option) => {
                        const selected = picked === option.letter;
                        return (
                          <li key={option.letter}>
                            <button
                              type="button"
                              className="cv-u19-11-opt"
                              role="option"
                              aria-selected={selected}
                              data-picked={selected ? "true" : undefined}
                              onClick={() =>
                                setOpinion((current) => ({
                                  ...current,
                                  [item.id]: option.letter,
                                }))
                              }
                            >
                              <span className="cv-u19-11-letter">{option.letter}</span>
                              <span className="cv-u19-11-text">{option.text}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                    <SpeakingRecorder
                      label={`1.1 · Question ${item.id}`}
                      persistKey={`unit-19-news:1.1:${item.id}`}
                    />
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Newsroom illustration">
          <NewsroomFigure />
        </aside>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <TrackAudio track="19a" />
          <span className="cv-instruction">
            Listen and say whether the following statements are true or false according to the
            speaker. Correct the statements that are false.
          </span>
        </h2>
        <ol className="cv-list cv-u19-tf">
          {UNIT_19_EX_1_2.map((item) => {
            const isExample = "example" in item && item.example;
            const value = tf[item.id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={item.id}>
                <div className="cv-u18-tf-row">
                  <span className="cv-body cv-u18-tf-prompt">{item.prompt}</span>
                  <span className="cv-u18-tf-answers">
                    {isExample ? (
                      <span className="cv-exam-example">
                        {item.answers[0]}, {item.correction}.
                      </span>
                    ) : (
                      <>
                        <ChoiceGap
                          aria-label={`True or False ${item.id}`}
                          value={tfShow ? item.answers[0] : value}
                          choices={TRUE_FALSE_CHOICES}
                          result={
                            tfShow ? "correct" : tfChecked ? (ok ? "correct" : "wrong") : undefined
                          }
                          onChange={(next) => {
                            setTfChecked(false);
                            setTf((current) => ({ ...current, [item.id]: next }));
                          }}
                        />
                        <input
                          className="cv-gap cv-u19-tf-fix"
                          aria-label={`Correction, statement ${item.id}`}
                          placeholder="correction if false"
                          value={fix[item.id] ?? ""}
                          onChange={(event) => {
                            setFix((current) => ({ ...current, [item.id]: event.target.value }));
                          }}
                        />
                      </>
                    )}
                  </span>
                </div>
                {tfShow && !isExample && (
                  <p className="cv-feedback" data-tone="ok">
                    {item.answers[0]}
                    {item.correction ? `, ${item.correction}` : ""}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="1.2"
          checked={tfChecked}
          show={tfShow}
          onToggleCheck={() => setTfChecked((value) => !value)}
          onToggleShow={() => setTfShow((value) => !value)}
        />
      </div>

      <GapExercise
        letter="1.3"
        track="19a"
        instruction="Listen again and find words or phrases that match these definitions."
        items={UNIT_19_EX_1_3.map((item) => ({
          id: item.id,
          before: item.before,
          after: "",
          answers: item.answers,
        }))}
        persistKey="unit-19-news:1.3"
      />

      <BankClozeExercise
        letter="1.4"
        instruction="Read the following information about the same story and complete the text with words from the box."
        bank={UNIT_19_EX_1_4_BANK}
        items={UNIT_19_EX_1_4}
        template={UNIT_19_EX_1_4_TEXT}
        persistKey="unit-19-news:1.4"
      />

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.5</span>
          <span className="cv-instruction">Now answer these questions.</span>
        </h2>
        <ol className="cv-list cv-u19-15">
          {UNIT_19_EX_1_5.map((item) => {
            const isOpen = "open" in item && item.open;
            const value = qa[item.id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={item.id}>
                <p className="cv-body">{item.question}</p>
                <input
                  className="cv-gap cv-u19-15-gap"
                  aria-label={`1.5 question ${item.id}`}
                  value={value}
                  data-result={qaChecked && !isOpen ? (ok ? "correct" : "wrong") : undefined}
                  onChange={(event) => {
                    setQaChecked(false);
                    setQa((current) => ({ ...current, [item.id]: event.target.value }));
                  }}
                />
                {qaShow && (
                  <p className="cv-feedback" data-tone="ok">
                    {isOpen ? "Suggested answer" : "Answer"}: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="1.5"
          checked={qaChecked}
          show={qaShow}
          onToggleCheck={() => setQaChecked((value) => !value)}
          onToggleShow={() => setQaShow((value) => !value)}
        />
      </div>
    </section>
  );
}
