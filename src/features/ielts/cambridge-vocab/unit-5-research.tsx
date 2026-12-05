"use client";

import { useState } from "react";

import { CV_U5 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { GapExercise } from "./practice-widgets";
import { TrackAudio } from "./track-audio";
import { MatchExercise } from "./unit-1-widgets";
import { UNIT_5_EX_3_1, UNIT_5_EX_3_2, UNIT_5_STRESS, UNIT_5_STRESS_KEY } from "./unit-5-content";

/** Unit 5 · Research (book §3.1–4). */
export function Unit5Research() {
  const [showStress, setShowStress] = useState(false);

  return (
    <section id={CV_U5.research} className="chapter">
      <p className="lead">
        <span className="cv-wash">Research</span>
      </p>

      <GapExercise
        letter="3.1"
        track="5b"
        instruction="You will hear part of a talk for students. Listen and complete the notes below. Write NO MORE THAN TWO WORDS for each answer. Continuing your studies after graduation — Writing your dissertation"
        items={UNIT_5_EX_3_1.map((item) => ({
          id: `u5-31-${item.id}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />

      <MatchExercise
        letter="3.2"
        track="5b"
        instruction="Listen to the talk again and write synonyms for the words in italics in 3.1. Example: after = postgraduate"
        items={UNIT_5_EX_3_2.map((item, index) => ({
          id: `u5-32-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">4</span>
          <TrackAudio track="5c" />
          <span className="cv-instruction">
            PRONUNCIATION Mark the stress on these words. Then listen and check to see if you were
            correct. Practise saying the words.
          </span>
        </h2>
        <p className="cv-body cv-bank">{UNIT_5_STRESS.join(" · ")}</p>
        <textarea
          className="cv-notes"
          rows={4}
          aria-label="Stress marks practice"
          placeholder="Mark primary stress, e.g. aˈssignment…"
        />
        {showStress && (
          <p className="cv-feedback" data-tone="ok">
            {UNIT_5_STRESS_KEY}
          </p>
        )}
        <ExerciseActions
          letter="4"
          checked={false}
          show={showStress}
          hideCheck
          onToggleCheck={() => undefined}
          onToggleShow={() => setShowStress((value) => !value)}
        />
      </div>
    </section>
  );
}
