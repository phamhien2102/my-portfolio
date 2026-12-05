"use client";

import { CV_U1 } from "./data";
import { SpeakingFigures } from "./exercise-figure";
import { GapExercise } from "./practice-widgets";
import { SpeakingPromptList } from "./speaking-recorder";
import { TrackAudio } from "./track-audio";
import {
  UNIT_1_EX_2_2,
  UNIT_1_EX_2_3,
  UNIT_1_EX_2_4,
  UNIT_1_EX_2_4_BANK,
  UNIT_1_EX_3_1,
  UNIT_1_EX_3_1_A,
  UNIT_1_EX_3_1_B,
  UNIT_1_EX_3_3,
  UNIT_1_READING,
  UNIT_1_READING_TITLE,
  UNIT_1_SCAN_WORDS,
} from "./unit-1-content";
import { MatchExercise, TfExercise } from "./unit-1-widgets";

/** Unit 1 · Families and early learning (book §2.1–3.4). */
export function Unit1Families() {
  return (
    <section id={CV_U1.families} className="chapter">
      <p className="lead">
        <span className="cv-wash">Families and early learning</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.1</span>
          <span className="cv-instruction">Scan the text below and underline these words:</span>
        </h2>
        <p className="cv-body">
          {UNIT_1_SCAN_WORDS.map((word, index) => (
            <span key={word}>
              {index > 0 ? " · " : ""}
              <strong>{word}</strong>
            </span>
          ))}
        </p>
      </div>

      <h3>{UNIT_1_READING_TITLE}</h3>
      {UNIT_1_READING.split("\n\n").map((paragraph) => (
        <p key={paragraph.slice(0, 24)} className="cv-body">
          {paragraph}
        </p>
      ))}

      <div className="cv-note">
        <p className="cv-note-title">Vocabulary note</p>
        <p className="cv-body">
          Look for prefixes in longer words: <strong>co-</strong> (with / together) as in{" "}
          <em>correlation</em>, <em>cooperate</em>; <strong>inter-</strong> (between) as in{" "}
          <em>interaction</em>, <em>interrelated</em>.
        </p>
      </div>

      <MatchExercise
        letter="2.2"
        instruction="Match the underlined words from the text to these definitions."
        items={UNIT_1_EX_2_2.map((item, index) => ({
          id: `u1-22-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />

      <TfExercise
        letter="2.3"
        instruction="Read the text again and say whether these sentences are true (T) or false (F)."
        items={UNIT_1_EX_2_3.map((item, index) => ({
          id: `u1-23-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />

      <GapExercise
        letter="2.4"
        instruction={`Complete the sentences with a word from the box: ${UNIT_1_EX_2_4_BANK}`}
        items={UNIT_1_EX_2_4.map((item, index) => ({
          id: `u1-24-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />

      <div className="cv-note" data-kind="error">
        <p className="cv-note-title">Error warning</p>
        <p className="cv-body">
          Use <em>in relation to</em> (not <em>in relation of</em>). Use{" "}
          <em>a relationship with</em> someone.
        </p>
      </div>

      <MatchExercise
        letter="3.1"
        instruction={`Match words from box A with box B to make compound nouns. A: ${UNIT_1_EX_3_1_A}. B: ${UNIT_1_EX_3_1_B}.`}
        items={UNIT_1_EX_3_1.map((item, index) => ({
          id: `u1-31-${index + 1}`,
          prompt: "",
          answers: item.answers,
        }))}
      />

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.2</span>
          <TrackAudio track="1b" />
          <span className="cv-instruction">
            Think about your answers to these questions. Then listen to a student’s answers and tick
            the phrases you hear from 3.1.
          </span>
        </h2>
        <SpeakingFigures />
        <ol className="cv-list">
          <li className="cv-body">Tell me about your family.</li>
          <li className="cv-body">Who are you most similar to in your family?</li>
          <li className="cv-body">What do you think it takes to be a good parent?</li>
        </ol>
        <p className="cv-body" style={{ color: "var(--cv-muted)" }}>
          Speaking / listening — tick compound nouns from 3.1 as you hear them.
        </p>
      </div>

      <MatchExercise
        letter="3.3"
        instruction="Listen again and find the words that match these definitions."
        track="1b"
        items={UNIT_1_EX_3_3.map((item, index) => ({
          id: `u1-33-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.4</span>
          <span className="cv-instruction">
            Practise answering the questions in 3.2. Use the pictures to help you talk about
            resemblance and family gatherings. Record your answers if possible.
          </span>
        </h2>
        <SpeakingFigures />
        <SpeakingPromptList
          letter="3.4"
          prompts={[
            "Tell me about your family.",
            "Who are you most similar to in your family?",
            "What do you think it takes to be a good parent?",
          ]}
        />
        <p className="cv-body" style={{ color: "var(--cv-muted)" }}>
          Speaking practice — no single correct answer.
        </p>
      </div>
    </section>
  );
}
