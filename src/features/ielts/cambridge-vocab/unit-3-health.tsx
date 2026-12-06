"use client";

import { CV_U3 } from "./data";
import { GapExercise } from "./practice-widgets";
import { UNIT_3_EX_4_2 } from "./unit-3-content";
import {
  EssayImproveExercise,
  HealthSummaryExercise,
  HealthTalkPart2,
  PronunciationSort,
  WritingQuestions,
} from "./unit-3-widgets";

/** Unit 3 · Health and exercise (book §2.1–6). */
export function Unit3Health() {
  return (
    <section id={CV_U3.health} className="chapter">
      <p className="lead">
        <span className="cv-wash">Health and exercise</span>
      </p>

      <HealthSummaryExercise />

      <HealthTalkPart2 />

      <PronunciationSort />

      <GapExercise
        letter="4.2"
        track="3d"
        instruction="Complete the sentences with words from 4.1. Then listen to the recording to check your answers. Practise saying the sentences."
        items={UNIT_3_EX_4_2}
      />

      <EssayImproveExercise />

      <WritingQuestions />
    </section>
  );
}
