"use client";

import { CV_U5 } from "./data";
import { GapExercise } from "./practice-widgets";
import { MatchExercise } from "./unit-1-widgets";
import { UNIT_5_EX_2_1, UNIT_5_EX_2_3 } from "./unit-5-content";
import { Unit5WordBuilding } from "./unit-5-widgets";

/** Unit 5 · Education (book §2.1–2.3). */
export function Unit5Education() {
  return (
    <section id={CV_U5.education} className="chapter">
      <p className="lead">
        <span className="cv-wash">Education</span>
      </p>

      <MatchExercise
        letter="2.1"
        track="5a"
        instruction="Replace the words in italics below with ONE word. Then listen to the recording and check your answers."
        items={UNIT_5_EX_2_1.map((item, index) => ({
          id: `u5-21-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />

      <div className="cv-note">
        <p className="cv-note-title">Vocabulary note</p>
        <p className="cv-body">
          Words ending in <strong>-ist</strong> usually describe a person who studies a particular
          subject or who holds a particular set of beliefs: economist, scientist, feminist, Marxist.
        </p>
      </div>

      <Unit5WordBuilding />

      <GapExercise
        letter="2.3"
        instruction="Complete the sentences with suitable words from the table."
        items={UNIT_5_EX_2_3.map((item, index) => ({
          id: `u5-23-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />
    </section>
  );
}
