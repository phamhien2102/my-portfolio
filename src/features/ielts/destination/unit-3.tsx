"use client";

import { WorkbookPractice } from "./workbook-practice";
import { WorkbookVocabulary } from "./workbook-vocabulary";

import { ChoiceDrill, GapDrill } from "./drills";

/** Original Unit 3 — Fun and games vocabulary (topic words + practice). */
export function Unit3Chapters() {
  return (
    <>
      <section id="d1-u3-overview" className="chapter d1-chapter">
        <h1>Unit 3 · Overview</h1>
        <p className="lead">
          Vocabulary for free time: sports, games, hobbies, and how we talk about winning, losing,
          and joining in.
        </p>
        <h2>Learning goals</h2>
        <ul>
          <li>Use common nouns and verbs for sports and hobbies accurately.</li>
          <li>Choose natural collocations (play / go / do + activity).</li>
          <li>Describe a match or hobby in short, clear sentences.</li>
        </ul>
      </section>

      <section id="d1-u3-collocations" className="chapter d1-chapter">
        <h1>play / go / do</h1>
        <ul>
          <li>
            <strong>play</strong> + ball games / board games: play football, play tennis, play chess
          </li>
          <li>
            <strong>go</strong> + -ing activities: go swimming, go running, go skating
          </li>
          <li>
            <strong>do</strong> + martial arts / exercises: do yoga, do karate, do athletics
          </li>
        </ul>
        <p className="d1-callout">
          We usually <em>play</em> a game, <em>win</em> or <em>lose</em> a match, and <em>score</em>{" "}
          a goal or a point.
        </p>
        <ChoiceDrill
          title="A · Pick the natural verb"
          items={[
            {
              id: "u3c1",
              prompt: "At the weekend I often ___ hiking with friends.",
              options: ["play", "go", "do"],
              answer: "go",
            },
            {
              id: "u3c2",
              prompt: "My sister ___ volleyball for the school team.",
              options: ["plays", "goes", "does"],
              answer: "plays",
            },
            {
              id: "u3c3",
              prompt: "He started to ___ judo last year.",
              options: ["play", "go", "do"],
              answer: "do",
            },
            {
              id: "u3c4",
              prompt: "We ___ the final 3–1.",
              options: ["won", "scored", "played"],
              answer: "won",
              hint: "Teams win or lose a match; players score goals.",
            },
          ]}
        />
      </section>

      <section id="d1-u3-words" className="chapter d1-chapter">
        <h1>Topic words</h1>
        <WorkbookVocabulary unit={3} />
        <ul>
          <li>
            <strong>hobby / pastime</strong> — something you enjoy in free time
          </li>
          <li>
            <strong>opponent</strong> — the person or team you play against
          </li>
          <li>
            <strong>referee / umpire</strong> — official who controls the game
          </li>
          <li>
            <strong>spectator / crowd</strong> — people watching
          </li>
          <li>
            <strong>tournament / championship</strong> — series of matches
          </li>
          <li>
            <strong>draw</strong> — a match with no winner
          </li>
        </ul>
        <GapDrill
          title="A · Complete with a topic word"
          items={[
            {
              id: "u3w1",
              before: "Thousands of",
              after: "filled the stadium.",
              answer: "spectators",
              also: ["fans"],
            },
            {
              id: "u3w2",
              before: "The",
              after: "blew the whistle for half-time.",
              answer: "referee",
            },
            {
              id: "u3w3",
              before: "After ninety minutes it was still a",
              after: "— 1–1.",
              answer: "draw",
            },
            {
              id: "u3w4",
              before: "Her favourite",
              after: "is photography.",
              answer: "hobby",
              also: ["pastime"],
            },
          ]}
        />
      </section>

      <section id="d1-u3-mixed" className="chapter d1-chapter">
        <h1>Unit 3 · Workbook practice</h1>
        <WorkbookPractice unit={3} />
      </section>
    </>
  );
}
