"use client";

import { WorkbookPractice } from "./workbook-practice";
import { WorkbookVocabulary } from "./workbook-vocabulary";

import { ChoiceDrill, GapDrill } from "./drills";

/** Original Unit 6 — Learning and doing vocabulary. */
export function Unit6Chapters() {
  return (
    <>
      <section id="d1-u6-overview" className="chapter d1-chapter">
        <h1>Unit 6 · Overview</h1>
        <p className="lead">
          Words for school, skills, and getting things done: study verbs, classroom nouns, and
          useful phrases for progress.
        </p>
        <h2>Learning goals</h2>
        <ul>
          <li>Use study verbs: learn, revise, practise, research, memorise.</li>
          <li>Name school items and people: assignment, deadline, tutor, classmate.</li>
          <li>Talk about ability and progress with clear collocations.</li>
        </ul>
      </section>

      <section id="d1-u6-study-verbs" className="chapter d1-chapter">
        <h1>Study verbs</h1>
        <ul>
          <li>
            <strong>learn</strong> — gain knowledge or a skill
          </li>
          <li>
            <strong>study</strong> — spend time on a subject
          </li>
          <li>
            <strong>revise / review</strong> — go over material before a test
          </li>
          <li>
            <strong>practise</strong> — repeat to improve (AmE: practice as noun only)
          </li>
          <li>
            <strong>research</strong> — look for information carefully
          </li>
          <li>
            <strong>memorise</strong> — learn by heart
          </li>
        </ul>
        <ChoiceDrill
          title="A · Pick the best verb"
          items={[
            {
              id: "u6v1",
              prompt: "Before the exam I need to ___ my notes.",
              options: ["revise", "memorise to the air", "research the cafeteria"],
              answer: "revise",
            },
            {
              id: "u6v2",
              prompt: "She wants to ___ how to code this summer.",
              options: ["learn", "revise", "deadline"],
              answer: "learn",
            },
            {
              id: "u6v3",
              prompt: "Actors must ___ their lines.",
              options: ["research", "memorise", "study about"],
              answer: "memorise",
            },
            {
              id: "u6v4",
              prompt: "He ___ the topic online for two hours.",
              options: ["practised", "researched", "revised a song"],
              answer: "researched",
            },
          ]}
        />
      </section>

      <section id="d1-u6-school-words" className="chapter d1-chapter">
        <h1>School & progress words</h1>
        <WorkbookVocabulary unit={6} />
        <ul>
          <li>
            <strong>assignment / project</strong> — work you must complete
          </li>
          <li>
            <strong>deadline</strong> — the last day/time to submit
          </li>
          <li>
            <strong>tutor / lecturer</strong> — teacher at college
          </li>
          <li>
            <strong>skill / fluency</strong> — what you can do well
          </li>
          <li>
            <strong>make progress / improve</strong> — get better
          </li>
          <li>
            <strong>fail / pass</strong> — exam results
          </li>
        </ul>
        <GapDrill
          title="A · Complete"
          items={[
            {
              id: "u6s1",
              before: "The essay",
              after: "is Friday at noon.",
              answer: "deadline",
            },
            {
              id: "u6s2",
              before: "Ask your",
              after: "if you don't understand the task.",
              answer: "tutor",
              also: ["teacher", "lecturer"],
            },
            {
              id: "u6s3",
              before: "With daily practice she is making real",
              after: ".",
              answer: "progress",
            },
            {
              id: "u6s4",
              before: "I still need to finish one more",
              after: "for history.",
              answer: "assignment",
              also: ["project", "essay"],
            },
          ]}
        />
      </section>

      <section id="d1-u6-mixed" className="chapter d1-chapter">
        <h1>Unit 6 · Workbook practice</h1>
        <WorkbookPractice unit={6} />
      </section>
    </>
  );
}
