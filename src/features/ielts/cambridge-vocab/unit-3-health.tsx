"use client";

import { CV_U3 } from "./data";
import { GapExercise } from "./practice-widgets";
import { SpeakingPromptList } from "./speaking-recorder";
import { MatchExercise } from "./unit-1-widgets";
import {
  UNIT_3_EX_2_1,
  UNIT_3_EX_2_2_SYNONYMS,
  UNIT_3_EX_4_2,
  UNIT_3_EX_5,
  UNIT_3_EX_5_ESSAY,
  UNIT_3_EX_6,
} from "./unit-3-content";
import { AerobicExercise, PronunciationSort, Unit3WordBuilding } from "./unit-3-widgets";

/** Unit 3 · Health and exercise (book §2.1–6). */
export function Unit3Health() {
  return (
    <section id={CV_U3.health} className="chapter">
      <p className="lead">
        <span className="cv-wash">Health and exercise</span>
      </p>

      <GapExercise
        letter="2.1"
        track="3a"
        instruction="You will hear part of a health talk. Listen and complete the summary below. Write NO MORE THAN TWO WORDS."
        items={UNIT_3_EX_2_1}
      />

      <div className="cv-note">
        <p className="cv-note-title">Vocabulary note</p>
        <p className="cv-body">
          The following words are often used with the word <strong>health</strong>.
          <br />
          Nouns: health benefits, health risks, health problems, health care, health education,
          health system.
          <br />
          Adjectives: in good health, in poor health, in excellent health.
          <br />
          We can use <strong>healthy</strong> to describe things other than your body: a healthy
          appetite, a healthy diet, a healthy economy, a healthy disrespect for authority.
        </p>
      </div>

      <AerobicExercise />

      <MatchExercise
        letter="2.2 · 2"
        track="3b"
        instruction="Listen again and find words that mean the same as the following."
        items={UNIT_3_EX_2_2_SYNONYMS.map((item) => ({
          id: `u3-22-${item.letter}`,
          prompt: `${item.letter} ${item.prompt}`,
          answers: item.answers,
        }))}
      />

      <Unit3WordBuilding />

      <aside className="cv-note" data-kind="warn">
        <p className="cv-note-title">Error warning</p>
        <p className="cv-body">
          Note that <strong>health</strong> is a noun and <strong>healthy</strong> is the adjective.
          We write or talk about <em>education and health</em> or <em>mental health</em> —{" "}
          <em>NOT</em> education and healthy or mental healthy. We say someone is{" "}
          <em>strong and healthy</em> — <em>NOT</em> strong and health.
        </p>
      </aside>

      <div className="cv-note">
        <p className="cv-note-title">Vocabulary note</p>
        <p className="cv-body">
          <strong>-tion</strong> at the end of a word usually indicates that the word is a noun:
          action, repetition. <strong>-tious</strong> indicates an adjective: repetitious.
        </p>
      </div>

      <PronunciationSort />

      <GapExercise
        letter="4.2"
        track="3d"
        instruction="Complete the sentences with words from 4.1. Then listen to the recording to check your answers. Practise saying the sentences."
        items={UNIT_3_EX_4_2}
      />

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">5</span>
          <span className="cv-instruction">
            Improve this essay by replacing the words in italics with ONE OR TWO words from this
            unit.
          </span>
        </h2>
        {UNIT_3_EX_5_ESSAY.split("\n\n").map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="cv-body">
            {paragraph}
          </p>
        ))}
      </div>

      <MatchExercise
        letter="5"
        instruction="Replace each italic phrase with one or two words from this unit."
        items={UNIT_3_EX_5.map((item) => ({
          id: `u3-5-${item.id}`,
          prompt: `(${item.id}) ${item.italic}`,
          answers: item.answers,
        }))}
      />

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">6</span>
          <span className="cv-instruction">Answer the questions. Write one or two sentences.</span>
        </h2>
        <SpeakingPromptList letter="6" prompts={UNIT_3_EX_6} />
        <p className="cv-body" style={{ color: "var(--cv-muted)" }}>
          Speaking / writing practice — answers vary. Sample ideas are in the answer key (show after
          you try).
        </p>
      </div>
    </section>
  );
}
