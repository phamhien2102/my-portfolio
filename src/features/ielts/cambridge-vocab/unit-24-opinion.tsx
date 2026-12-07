"use client";

import { useState } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U24 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { GapExercise } from "./practice-widgets";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_24_EX_3_1,
  UNIT_24_EX_3_1_CHOICES,
  UNIT_24_EX_3_1_MEANINGS,
  UNIT_24_EX_3_2,
} from "./unit-24-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 24 · Opinion words (book page 124). */
export function Unit24Opinion() {
  const [match, setMatch] = useCvPersistedState<Record<string, string>>("unit-24-opinion:3.1", {});
  const [matchChecked, setMatchChecked] = useState(false);
  const [matchShow, setMatchShow] = useState(false);

  return (
    <section id={CV_U24.opinion} className="chapter">
      <p className="lead">
        <span className="cv-wash">Opinion words</span>
      </p>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">3.1</span>
              <span className="cv-instruction">
                Match the adverbs in column <strong>A</strong> with the correct meaning in column{" "}
                <strong>B</strong>.
              </span>
            </h2>
            <div className="cv-match-cols cv-u24-31-match">
              <div className="cv-match-col">
                <p className="cv-match-heading">A</p>
                <ol className="cv-list">
                  {UNIT_24_EX_3_1.map((item) => {
                    const isExample = "example" in item && item.example;
                    const value = isExample
                      ? item.answers[0]!
                      : matchShow
                        ? item.answers[0]!
                        : (match[item.id] ?? "");
                    const ok = matches(value, item.answers);
                    return (
                      <li key={item.id}>
                        <span className="cv-body cv-u24-31-row">
                          <span className="cv-u24-31-word">{item.prompt}</span>
                          {isExample ? (
                            <span className="cv-exam-example">{item.answers[0]}</span>
                          ) : (
                            <ChoiceGap
                              aria-label={`3.1 ${item.prompt}`}
                              value={value}
                              choices={UNIT_24_EX_3_1_CHOICES}
                              result={
                                matchShow
                                  ? "correct"
                                  : matchChecked
                                    ? ok
                                      ? "correct"
                                      : "wrong"
                                    : undefined
                              }
                              onChange={(next) => {
                                setMatchChecked(false);
                                setMatch((current) => ({ ...current, [item.id]: next }));
                              }}
                            />
                          )}
                        </span>
                        {matchShow && !isExample ? (
                          <p className="cv-feedback" data-tone="ok">
                            Answer: {item.answers.join(" / ")}
                          </p>
                        ) : null}
                      </li>
                    );
                  })}
                </ol>
              </div>
              <div className="cv-match-col">
                <p className="cv-match-heading">B</p>
                <ol className="cv-list cv-defs" type="A" aria-label="Column B">
                  {UNIT_24_EX_3_1_MEANINGS.map((meaning) => (
                    <li key={meaning.id}>
                      <span className="cv-body">{meaning.text}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <ExerciseActions
              letter="3.1"
              checked={matchChecked}
              show={matchShow}
              onToggleCheck={() => setMatchChecked((value) => !value)}
              onToggleShow={() => setMatchShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Vocabulary note">
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">We often use adverbs to show our opinion of an idea.</p>
          </div>
        </aside>
      </div>

      <div className="cv-note" data-kind="error">
        <p className="cv-note-title">Error warning!</p>
        <p className="cv-body">
          Be careful with punctuation. You must use a comma after the following words and phrases
          when they are used at the start of a sentence:{" "}
          <em>
            In addition, Also, For example, In conclusion, Finally, However, Furthermore, Lastly, In
            my opinion, Similarly, To summarise, Therefore, Unfortunately, To sum up
          </em>
          , e.g.{" "}
          <em>
            To sum up<strong>,</strong> in my opinion taking a gap year is a very good idea.
          </em>{" "}
          NOT{" "}
          <em>
            <s className="cv-strike">To sum up in my opinion…</s>
          </em>
        </p>
      </div>

      <GapExercise
        letter="3.2"
        instruction="Complete the sentences with adverbs from 3.1. Don’t forget the necessary punctuation."
        items={UNIT_24_EX_3_2}
        persistKey="unit-24-opinion:3.2"
      />
    </section>
  );
}
