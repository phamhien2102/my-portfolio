"use client";

import { useState } from "react";

import { CV_U1 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { SpeakingFigures } from "./exercise-figure";
import { GapExercise } from "./practice-widgets";
import { renderScanArticle } from "./scan-marks";
import { SpeakingPromptList } from "./speaking-recorder";
import { TrackAudio } from "./track-audio";
import {
  UNIT_1_EX_2_2,
  UNIT_1_EX_2_3,
  UNIT_1_EX_2_4,
  UNIT_1_EX_2_4_WORDS,
  UNIT_1_EX_3_1,
  UNIT_1_EX_3_1_A_WORDS,
  UNIT_1_EX_3_1_B_WORDS,
  UNIT_1_EX_3_3,
  UNIT_1_READING,
  UNIT_1_READING_TITLE,
  UNIT_1_SCAN_WORDS,
} from "./unit-1-content";
import { CompoundNounExercise, MatchExercise, TfExercise } from "./unit-1-widgets";

/** Unit 1 · Families and early learning (book §2.1–3.4). */
export function Unit1Families() {
  const [scanShow, setScanShow] = useState(false);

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
        <div className="cv-word-box" role="list" aria-label="Words to underline">
          {UNIT_1_SCAN_WORDS.map((word) => (
            <span key={word} className="cv-word-box-item" role="listitem">
              {word}
            </span>
          ))}
        </div>
        <h3 className="cv-article-title">{UNIT_1_READING_TITLE}</h3>
        {UNIT_1_READING.split("\n\n").map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="cv-body cv-article-body">
            {renderScanArticle(paragraph, scanShow)}
          </p>
        ))}
        <ExerciseActions
          letter="2.1"
          checked={false}
          show={scanShow}
          hideCheck
          onToggleCheck={() => undefined}
          onToggleShow={() => setScanShow((value) => !value)}
        />
      </div>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <MatchExercise
            letter="2.2"
            instruction="Read the text and match the words you have underlined to the following definitions."
            items={UNIT_1_EX_2_2.map((item, index) => ({
              id: `u1-22-${index + 1}`,
              prompt: item.prompt,
              answers: item.answers,
            }))}
          />
        </div>
        <aside className="cv-spread-margin" aria-label="Vocabulary note">
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">
              Look for familiar words in longer words to work out their meaning, e.g.{" "}
              <em>
                cor<strong>relation</strong>
              </em>{" "}
              (one thing is linked with another);{" "}
              <em>
                inter<strong>related</strong>
              </em>{" "}
              (the relationship between two or more things). NB The prefix <em>co-</em>, (
              <em>
                <strong>
                  <u>co</u>
                </strong>
                rrelation
              </em>{" "}
              or{" "}
              <em>
                <strong>
                  <u>co</u>
                </strong>
                operate
              </em>
              ) often means <em>with</em> or <em>together</em>. The prefix <em>inter-</em> (
              <em>
                <strong>
                  <u>inter</u>
                </strong>
                act
              </em>{" "}
              or{" "}
              <em>
                <strong>
                  <u>inter</u>
                </strong>
                city
              </em>
              ) often means <em>between</em>.
            </p>
          </div>
        </aside>
      </div>

      <TfExercise
        letter="2.3"
        instruction="Read the text again and say whether these sentences are true (T) or false (F)."
        items={UNIT_1_EX_2_3.map((item, index) => ({
          id: `u1-23-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <GapExercise
            letter="2.4"
            instruction="A lot of words connected with families and relationships can also be used in a different context. Complete the sentences with a word from the box."
            bank={UNIT_1_EX_2_4_WORDS}
            items={UNIT_1_EX_2_4.map((item, index) => ({
              id: `u1-24-${index + 1}`,
              before: item.before,
              after: item.after,
              answers: item.answers,
            }))}
          />
        </div>
        <aside className="cv-spread-margin" aria-label="Error warning and vocabulary note">
          <div className="cv-note" data-kind="error">
            <p className="cv-note-title">Error warning</p>
            <p className="cv-body">
              Note the following common errors:{" "}
              <em>
                I am writing <strong>in relation to/with</strong> your job advertisement.
              </em>{" "}
              NOT{" "}
              <em>
                <s className="cv-strike">in relation of …</s>
              </em>
              .{" "}
              <em>
                My <strong>relationship with</strong> my parents is very strong.
              </em>{" "}
              NOT{" "}
              <em>
                <s className="cv-strike">My relation with my parents …</s>
              </em>
            </p>
          </div>
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">
              Note these collocations with the word <em>relationship</em>.
            </p>
            <p className="cv-body">
              <strong>Verbs:</strong>{" "}
              <em>
                <strong>build</strong> a relationship
              </em>
              ,{" "}
              <em>
                <strong>develop</strong> a relationship
              </em>
              ,{" "}
              <em>
                <strong>establish</strong> a relationship
              </em>
              ,{" "}
              <em>
                <strong>form</strong> a relationship
              </em>
              ,{" "}
              <em>
                <strong>have</strong> a relationship
              </em>
            </p>
            <p className="cv-body">
              <strong>Adjectives:</strong>{" "}
              <em>
                a <strong>close</strong> relationship
              </em>
              ,{" "}
              <em>
                a <strong>long-standing</strong> relationship
              </em>
              ,{" "}
              <em>
                a <strong>working</strong> relationship
              </em>
              ,{" "}
              <em>
                a <strong>successful</strong> relationship
              </em>
            </p>
            <p className="cv-body">
              <strong>Prepositions:</strong>{" "}
              <em>
                a relationship <strong>with</strong> someone
              </em>
              ,{" "}
              <em>
                a relationship <strong>between</strong> two things or people
              </em>{" "}
              (NOT{" "}
              <em>
                <s className="cv-strike">relationship to someone</s>
              </em>
              )
            </p>
          </div>
        </aside>
      </div>

      <CompoundNounExercise
        letter="3.1"
        skill="Compound nouns"
        instruction="Match the words in box A with the words in box B to make 10 compound nouns. You will need to use some words more than once."
        boxA={UNIT_1_EX_3_1_A_WORDS}
        boxB={UNIT_1_EX_3_1_B_WORDS}
        items={UNIT_1_EX_3_1.map((item, index) => ({
          id: `u1-31-${index + 1}`,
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
          persistScope="unit-1-families:3.4"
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
