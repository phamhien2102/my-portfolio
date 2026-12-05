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

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.1</span>
          <span className="cv-instruction">
            Read this text about development in adolescence. Then complete the following sentences
            with words from the text.
          </span>
        </h2>
        {UNIT_2_READING.split("\n\n").map((paragraph) => (
          <p key={paragraph.slice(0, 32)} className="cv-body">
            {paragraph}
          </p>
        ))}
      </div>

      <p className="cv-body">
        <em>Example:</em> First-year students often struggle with the{" "}
        <strong>transition</strong> from high school to university.
      </p>
      <GapExercise
        letter="2.1"
        instruction="Complete the sentences with words from the text."
        start={2}
        items={UNIT_2_EX_2_1.filter((item) => !("example" in item && item.example)).map(
          (item, index) => ({
            id: `u2-21-${index + 2}`,
            before: item.before,
            after: item.after,
            answers: item.answers,
          }),
        )}
      />

      <div className="cv-note">
        <p className="cv-note-title">Vocabulary note</p>
        <p className="cv-body">
          The prefix <strong>im-</strong> is often in front of adjectives beginning with{" "}
          <em>b</em>, <em>m</em> or <em>p</em> (immature, impossible). Similarly{" "}
          <strong>ir-</strong> before <em>r</em>, <strong>il-</strong> before <em>l</em>, and{" "}
          <strong>in-</strong> elsewhere — with exceptions like <em>unbelievable</em>. The prefix{" "}
          <strong>over-</strong> can mean too much: overdeveloped, overdue, overcrowded,
          oversensitive.
        </p>
      </div>

      <StageSort />

      <aside className="cv-note" data-kind="warn">
        <p className="cv-note-title">Error warning</p>
        <p className="cv-body">
          <strong>Grow</strong> can be used with plants or things. <strong>Grow up</strong> is only
          for people or cities and is intransitive — you can’t use it with an object (
          <em>NOT</em> The government grew up the city).
        </p>
      </aside>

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
