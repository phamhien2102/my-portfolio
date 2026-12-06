"use client";

import { useState } from "react";

import { CV_U9 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { GapExercise } from "./practice-widgets";
import { SpeakingPromptList } from "./speaking-recorder";
import {
  UNIT_9_CLASSIFY,
  UNIT_9_CLASSIFY_BANK,
  UNIT_9_EX_1_3,
  UNIT_9_MEERKAT,
} from "./unit-9-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 9 · Flora and fauna (book §1.1–1.4). */
export function Unit9Flora() {
  const [group, setGroup] = useState<Record<string, string>>({});
  const [groupChecked, setGroupChecked] = useState(false);
  const [groupShow, setGroupShow] = useState(false);

  return (
    <section id={CV_U9.flora} className="chapter">
      <p className="lead">
        <span className="cv-wash">Flora and fauna</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.1</span>
          <span className="cv-instruction">How many plants and animals do you know?</span>
        </h2>
        <SpeakingPromptList
          letter="1.1"
          prompts={[
            "Name five animals found in Africa.",
            "Name five different types of flower.",
            "Name five types of fruit.",
            "Name five animals found in Australia.",
            "Name five different types of tree.",
            "Name five types of vegetable.",
          ]}
        />
        <p className="cv-muted-hint">Speaking practice — answers vary.</p>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <span className="cv-instruction">
            Are these words associated with plants or animals? Write animals, plants, or both.
          </span>
        </h2>
        <p className="cv-body cv-bank">{UNIT_9_CLASSIFY_BANK}</p>
        <ol className="cv-list">
          {UNIT_9_CLASSIFY.map((item) => {
            const value = group[item.word] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={item.word}>
                <span className="cv-body">
                  {item.word}{" "}
                  <input
                    className="cv-gap"
                    aria-label={`Column for ${item.word}`}
                    placeholder="animals / plants / both"
                    value={value}
                    data-result={groupChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setGroupChecked(false);
                      setGroup((current) => ({ ...current, [item.word]: event.target.value }));
                    }}
                  />
                </span>
                {groupShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <p className="cv-muted-hint">
          Covering words: coat, feathers, fur, hide, scales. Trunk can go in both columns.
        </p>
        <ExerciseActions
          letter="1.2"
          checked={groupChecked}
          show={groupShow}
          onToggleCheck={() => setGroupChecked((value) => !value)}
          onToggleShow={() => setGroupShow((value) => !value)}
        />
      </div>

      <GapExercise
        letter="1.3"
        instruction="Complete the sentences by adding animal, human, nature, or natural."
        items={UNIT_9_EX_1_3.map((item, index) => ({
          id: `u9-13-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />

      <GapExercise
        letter="1.4"
        instruction="Listen to a description of a meerkat and complete the table."
        track="9a"
        items={UNIT_9_MEERKAT.map((item, index) => ({
          id: `u9-14-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />
    </section>
  );
}
