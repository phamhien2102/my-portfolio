"use client";

import { CV_U10 } from "./data";
import { GapExercise } from "./practice-widgets";
import { MatchExercise } from "./unit-1-widgets";
import { SpeakingPromptList } from "./speaking-recorder";
import {
  UNIT_10_EX_1_2,
  UNIT_10_EX_1_2_BANK,
  UNIT_10_EX_1_3,
  UNIT_10_EX_1_4,
} from "./unit-10-content";

/** Unit 10 · Space (book §1.1–1.4). */
export function Unit10Space() {
  return (
    <section id={CV_U10.space} className="chapter">
      <p className="lead">
        <span className="cv-wash">Space</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.1</span>
          <span className="cv-instruction">Answer these questions.</span>
        </h2>
        <SpeakingPromptList
          letter="1.1"
          prompts={[
            "Would you like to travel into space? (Why? / Why not?)",
            "What do you imagine it would be like?",
            "What problems do you think you would experience in space?",
          ]}
        />
        <p className="cv-muted-hint">Speaking practice — answers vary.</p>
      </div>

      <p className="cv-body cv-bank">{UNIT_10_EX_1_2_BANK}</p>
      <GapExercise
        letter="1.2"
        instruction="Complete the text below with suitable words from the box."
        items={UNIT_10_EX_1_2.map((item, index) => ({
          id: `u10-12-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />

      <MatchExercise
        letter="1.3"
        instruction="Read the text again and find words that match these definitions."
        placeholder="Word(s)"
        items={UNIT_10_EX_1_3.map((item, index) => ({
          id: `u10-13-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />

      <GapExercise
        letter="1.4"
        instruction="Complete the sentences with words from the text. You will need to change the form of the words."
        items={UNIT_10_EX_1_4.map((item, index) => ({
          id: `u10-14-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />
    </section>
  );
}
