"use client";

import { WatchOut } from "./watch-out";
import { HelpfulHints } from "./helpful-hints";
import { WorkbookPractice } from "./workbook-practice";

import { ChoiceDrill, GapDrill } from "./drills";

/** Original Unit 5 — past perfect simple & continuous. */
export function Unit5Chapters() {
  return (
    <>
      <section id="d1-u5-overview" className="chapter d1-chapter">
        <h1>Unit 5 · Overview</h1>
        <p className="lead">
          Look further back: the past perfect places one past action before another past action —
          simple for completed earlier events, continuous for earlier duration.
        </p>
        <h2>Learning goals</h2>
        <ul>
          <li>Form had + past participle and had been + -ing.</li>
          <li>Order two past events clearly (earlier → later).</li>
          <li>Choose continuous when the earlier action was in progress for a stretch of time.</li>
        </ul>
      </section>

      <section id="d1-u5-past-perf-simple" className="chapter d1-chapter">
        <h1>Past perfect simple</h1>
        <p>
          <em>had</em> + past participle (same for all persons). Negative: <em>hadn&apos;t</em>.
          Question: <em>Had</em> + subject + participle?
        </p>
        <ul>
          <li>
            By the time I arrived, everyone <em>had left</em>.
          </li>
          <li>
            She was tired because she <em>had slept</em> badly.
          </li>
        </ul>
        <HelpfulHints chapter="d1-u5-past-perf-simple" />
        <WatchOut chapter="d1-u5-past-perf-simple" />
        <ChoiceDrill
          title="A · Which action is earlier?"
          items={[
            {
              id: "u5ps1",
              prompt: "Correct sequence",
              options: [
                "When I arrived, the film already started.",
                "When I arrived, the film had already started.",
                "When I had arrived, the film already started.",
              ],
              answer: "When I arrived, the film had already started.",
            },
            {
              id: "u5ps2",
              prompt: "Reason in the past",
              options: [
                "He failed the test because he didn't study enough the night before (as narrative).",
                "He failed the test because he hadn't studied enough.",
                "He failed the test because he hasn't studied enough.",
              ],
              answer: "He failed the test because he hadn't studied enough.",
            },
            {
              id: "u5ps3",
              prompt: "Question",
              options: [
                "Had you finished the book before the class?",
                "Did you had finished the book before the class?",
                "Have you finished the book before the class yesterday?",
              ],
              answer: "Had you finished the book before the class?",
            },
          ]}
        />
        <GapDrill
          title="B · had + participle"
          items={[
            {
              id: "u5psg1",
              before: "They",
              after: "dinner before we called. (eat)",
              answer: "had eaten",
            },
            {
              id: "u5psg2",
              before: "I realised I",
              after: "my wallet at home. (leave)",
              answer: "had left",
            },
          ]}
        />
      </section>

      <section id="d1-u5-past-perf-continuous" className="chapter d1-chapter">
        <h1>Past perfect continuous</h1>
        <p>
          <em>had been</em> + -ing — an earlier activity lasting up to a past point.
        </p>
        <ul>
          <li>
            Her eyes were red because she <em>had been crying</em>.
          </li>
          <li>
            We <em>had been walking</em> for an hour when we found a café.
          </li>
        </ul>
        <HelpfulHints chapter="d1-u5-past-perf-continuous" />
        <WatchOut chapter="d1-u5-past-perf-continuous" />
        <ChoiceDrill
          title="A · Simple or continuous past perfect?"
          items={[
            {
              id: "u5pc1",
              prompt: "Duration before a past moment",
              options: [
                "They had waited for ages when the bus came.",
                "They had been waiting for ages when the bus came.",
                "They have been waiting for ages when the bus came.",
              ],
              answer: "They had been waiting for ages when the bus came.",
            },
            {
              id: "u5pc2",
              prompt: "Completed earlier action (result)",
              options: [
                "She was pleased because she had been passing the exam.",
                "She was pleased because she had passed the exam.",
                "She was pleased because she passed the exam next week.",
              ],
              answer: "She was pleased because she had passed the exam.",
            },
          ]}
        />
      </section>

      <section id="d1-u5-mixed" className="chapter d1-chapter">
        <h1>Unit 5 · Workbook practice</h1>
        <WorkbookPractice unit={5} />
      </section>
    </>
  );
}
