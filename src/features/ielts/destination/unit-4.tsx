"use client";

import { WatchOut } from "./watch-out";
import { HelpfulHints } from "./helpful-hints";
import { WorkbookPractice } from "./workbook-practice";

import { ChoiceDrill, GapDrill } from "./drills";

/** Original Unit 4 — present perfect simple & continuous. */
export function Unit4Chapters() {
  return (
    <>
      <section id="d1-u4-overview" className="chapter d1-chapter">
        <h1>Unit 4 · Overview</h1>
        <p className="lead">
          Link past and present with the present perfect: life experience, unfinished time, and
          recent results — plus the continuous for ongoing activities.
        </p>
        <h2>Learning goals</h2>
        <ul>
          <li>Form have/has + past participle and have/has been + -ing.</li>
          <li>Choose perfect simple for completed results and experiences.</li>
          <li>Choose perfect continuous for duration and temporary ongoing actions.</li>
        </ul>
      </section>

      <section id="d1-u4-pp-simple" className="chapter d1-chapter">
        <h1>Present perfect simple</h1>
        <p>
          <em>have / has</em> + past participle. Negatives: <em>haven&apos;t / hasn&apos;t</em>.
          Questions: <em>Have / Has</em> + subject + participle?
        </p>
        <ul>
          <li>
            <strong>Experience:</strong> I <em>have visited</em> Huế twice.
          </li>
          <li>
            <strong>Unfinished time:</strong> She <em>has sent</em> three emails today.
          </li>
          <li>
            <strong>Present result:</strong> Oh no — I <em>have lost</em> my pass.
          </li>
        </ul>
        <HelpfulHints chapter="d1-u4-pp-simple" />
        <WatchOut chapter="d1-u4-pp-simple" />
        <ChoiceDrill
          title="A · Perfect or past simple?"
          items={[
            {
              id: "u4ps1",
              prompt: "Life experience (no time given)",
              options: [
                "I already saw that series.",
                "I have already seen that series.",
                "I am already seeing that series.",
              ],
              answer: "I have already seen that series.",
            },
            {
              id: "u4ps2",
              prompt: "Finished time",
              options: [
                "We have finished the project yesterday.",
                "We finished the project yesterday.",
                "We have finish the project yesterday.",
              ],
              answer: "We finished the project yesterday.",
            },
            {
              id: "u4ps3",
              prompt: "Unfinished day",
              options: [
                "He wrote four pages this morning (and morning continues).",
                "He has written four pages this morning.",
                "He was writing four pages this morning as a habit.",
              ],
              answer: "He has written four pages this morning.",
            },
          ]}
        />
        <GapDrill
          title="B · have/has + participle"
          items={[
            {
              id: "u4psg1",
              before: "They",
              after: "to Japan three times. (be)",
              answer: "have been",
            },
            {
              id: "u4psg2",
              before: "Mia",
              after: "her keys again. (lose)",
              answer: "has lost",
            },
            {
              id: "u4psg3",
              before: "",
              after: "you ever tried bún chả? (have)",
              answer: "Have",
            },
          ]}
        />
      </section>

      <section id="d1-u4-pp-continuous" className="chapter d1-chapter">
        <h1>Present perfect continuous</h1>
        <p>
          <em>have / has been</em> + -ing. Focus on the activity lasting up to now, often with{" "}
          <em>for / since / all day</em>.
        </p>
        <ul>
          <li>
            I <em>have been waiting</em> for an hour.
          </li>
          <li>
            It <em>has been raining</em> since lunchtime.
          </li>
        </ul>
        <HelpfulHints chapter="d1-u4-pp-continuous" />
        <WatchOut chapter="d1-u4-pp-continuous" />
        <ChoiceDrill
          title="A · Simple or continuous perfect?"
          items={[
            {
              id: "u4pc1",
              prompt: "Focus on duration",
              options: [
                "She has read all morning.",
                "She has been reading all morning.",
                "She is reading all morning as a fact about yesterday.",
              ],
              answer: "She has been reading all morning.",
            },
            {
              id: "u4pc2",
              prompt: "Completed quantity / result",
              options: [
                "I have been writing three emails (finished count).",
                "I have written three emails.",
                "I wrote three emails since I woke up (wrong tense feel).",
              ],
              answer: "I have written three emails.",
            },
            {
              id: "u4pc3",
              prompt: "State",
              options: [
                "We have been knowing each other since school.",
                "We have known each other since school.",
                "We know each other since school.",
              ],
              answer: "We have known each other since school.",
            },
          ]}
        />
      </section>

      <section id="d1-u4-mixed" className="chapter d1-chapter">
        <h1>Unit 4 · Workbook practice</h1>
        <WorkbookPractice unit={4} />
      </section>
    </>
  );
}
