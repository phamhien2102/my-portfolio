"use client";

import { CV_U2 } from "./data";
import { GrowthStagesFigure } from "./exercise-figure";
import { GapExercise } from "./practice-widgets";
import {
  UNIT_2_EX_1_1,
  UNIT_2_EX_1_3,
  UNIT_2_EX_2_1,
  UNIT_2_EX_2_3,
  UNIT_2_READING,
} from "./unit-2-content";
import { MatchExercise } from "./unit-1-widgets";
import { DevelopmentTable, StageSort, WordBuildingTable } from "./unit-2-widgets";

/** Unit 2 · The body (book §1.1–2.3). */
export function Unit2Body() {
  return (
    <section id={CV_U2.body} className="chapter">
      <p className="lead">
        <span className="cv-wash">The body</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.1</span>
          <span className="cv-instruction">How old were you when you first learned to…</span>
        </h2>
        <GrowthStagesFigure />
        <ol className="cv-list" type="A">
          {UNIT_2_EX_1_1.map((skill) => (
            <li key={skill}>
              <span className="cv-body">
                {skill}?{" "}
                <input className="cv-gap" aria-label={`Age for ${skill}`} placeholder="age" />
              </span>
              <p className="cv-feedback" style={{ color: "var(--cv-muted)" }}>
                Self-check — answers vary.
              </p>
            </li>
          ))}
        </ol>
      </div>

      <DevelopmentTable />

      <MatchExercise
        letter="1.3"
        instruction="Listen to the talk again and find words that mean the same as the following."
        track="2a"
        items={UNIT_2_EX_1_3.map((item, index) => ({
          id: `u2-13-${index + 1}`,
          prompt: item.prompt,
          answers: item.answers,
        }))}
      />

      <WordBuildingTable />

      <GapExercise
        letter="2.1"
        instruction="Read this text about development in adolescence. Then complete the following sentences with words from the text."
        lead={UNIT_2_READING.split("\n\n").map((paragraph) => (
          <p key={paragraph.slice(0, 32)} className="cv-body">
            {paragraph}
          </p>
        ))}
        items={UNIT_2_EX_2_1.map((item, index) => ({
          id: `u2-21-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
          example: "example" in item && item.example,
        }))}
      />

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <StageSort />
        </div>
        <aside className="cv-spread-margin" aria-label="Vocabulary note and error warning">
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">
              The prefix <em>im-</em> is often in front of adjectives beginning with <em>b</em>,{" "}
              <em>m</em> or <em>p</em> to form the opposite or to show that something is lacking:{" "}
              <em>
                <strong>
                  <u>im</u>
                </strong>
                mature
              </em>
              ,{" "}
              <em>
                <strong>
                  <u>im</u>
                </strong>
                possible
              </em>
              . Similarly, <em>ir-</em> often comes in front of words beginning with <em>r</em>,{" "}
              <em>il-</em> often comes in front of words beginning with <em>l</em> and <em>in-</em> in
              front of other words:{" "}
              <em>
                <strong>
                  <u>ir</u>
                </strong>
                responsible
              </em>
              ,{" "}
              <em>
                <strong>
                  <u>il</u>
                </strong>
                legal
              </em>
              ,{" "}
              <em>
                <strong>
                  <u>in</u>
                </strong>
                sensitive
              </em>
              . However, there are exceptions: <em>unbelievable</em>, <em>displeased</em>,{" "}
              <em>unlikely</em>, <em>unpopular</em> etc. The prefix <em>over-</em> can also be
              negative, meaning too much:{" "}
              <em>
                <strong>
                  <u>over</u>
                </strong>
                developed
              </em>
              ,{" "}
              <em>
                <strong>
                  <u>over</u>
                </strong>
                due
              </em>
              ,{" "}
              <em>
                <strong>
                  <u>over</u>
                </strong>
                crowded
              </em>
              ,{" "}
              <em>
                <strong>
                  <u>over</u>
                </strong>
                sensitive
              </em>
              .
            </p>
          </div>
          <div className="cv-note" data-kind="error">
            <p className="cv-note-title">Error warning</p>
            <p className="cv-body">
              <em>Grow</em> can be used with plants: <em>We could grow flowers and trees here.</em>{" "}
              Or with things: <em>The business is growing rapidly.</em> But <em>grow up</em> can only
              be used with people or cities:{" "}
              <em>The city grew up from a small group of houses near the river.</em>{" "}
              <em>Grow up</em> is intransitive, which means you can’t use it with an object. NOT{" "}
              <em>
                <s className="cv-strike">The government grew up the city.</s>
              </em>
            </p>
          </div>
        </aside>
      </div>

      <GapExercise
        letter="2.3"
        instruction="Many words used to talk about human growth can also be used to talk about data and statistics. Complete the sentences with a suitable word from the text in 2.1. You may need to change the form of the words."
        items={UNIT_2_EX_2_3.map((item, index) => ({
          id: `u2-23-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />
    </section>
  );
}
