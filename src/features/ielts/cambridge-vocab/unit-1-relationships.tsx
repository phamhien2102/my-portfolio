"use client";

import { CV_U1 } from "./data";
import { RelationshipFigures } from "./exercise-figure";
import { GapExercise } from "./practice-widgets";
import { TrackAudio } from "./track-audio";
import {
  UNIT_1_EX_1_1_OPTIONS,
  UNIT_1_EX_1_1_TOPICS,
  UNIT_1_EX_1_2,
  UNIT_1_EX_1_3,
  UNIT_1_EX_1_4,
} from "./unit-1-content";
import { MatchExercise, OpinionSelect, SpeakerTable } from "./unit-1-widgets";

/** Unit 1 · Relationships (book §1.1–1.4). */
export function Unit1Relationships() {
  return (
    <section id={CV_U1.relationships} className="chapter">
      <p className="lead">
        <span className="cv-wash">Relationships</span>
      </p>

      {/* Tip beside rubric; A/B/C figures + topic choices sit full-width underneath. */}
      <div className="cv-exercise cv-u1-11">
        <div className="cv-spread cv-spread-note">
          <div className="cv-spread-main">
            <h2>
              <span className="cv-exercise-letter">1.1</span>
              <span className="cv-instruction">
                Look at the following topics and decide whether you would discuss them with A your
                family, B your friends or C a teacher.
              </span>
            </h2>
          </div>
          <aside className="cv-spread-margin" aria-label="Vocabulary note">
            <div className="cv-note">
              <p className="cv-note-title">Vocabulary note</p>
              <p className="cv-body">
                Group words by meaning or form. The suffix <strong>-hood</strong> (adulthood,
                brotherhood, fatherhood) shows something belongs to a particular group or stage of
                life.
              </p>
            </div>
          </aside>
        </div>

        <div className="cv-u1-11-legend">
          <RelationshipFigures />
        </div>

        <OpinionSelect topics={UNIT_1_EX_1_1_TOPICS} options={UNIT_1_EX_1_1_OPTIONS} />
        <p className="cv-muted-hint">Self-check — answers vary.</p>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <TrackAudio track="1a" />
          <span className="cv-instruction">
            Listen to four people talking about the topics above. Write the number of the topic
            (1–4) from the list above and the person/people the speakers say they would talk to
            about this. Write the words that helped you decide.
          </span>
        </h2>
        <SpeakerTable rows={UNIT_1_EX_1_2} />
      </div>

      <MatchExercise
        letter="1.3"
        instruction="Listen again and decide which of the speakers (A–D) the sentences apply to."
        track="1a"
        items={UNIT_1_EX_1_3.map((item, index) => ({
          id: `u1-13-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
        placeholder="A–D"
      />

      <GapExercise
        letter="1.4"
        instruction="Use words from the previous exercises to complete the sentences."
        items={UNIT_1_EX_1_4.map((item, index) => ({
          id: `u1-14-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />
    </section>
  );
}
