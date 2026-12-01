"use client";

import { WatchOut } from "./watch-out";
import { HelpfulHints } from "./helpful-hints";
import { WorkbookPractice } from "./workbook-practice";

import { ChoiceDrill, GapDrill } from "./drills";

/** Original Unit 2 — past simple, past continuous, used to. */
export function Unit2Chapters() {
  return (
    <>
      <section id="d1-u2-overview" className="chapter d1-chapter">
        <h1>Unit 2 · Overview</h1>
        <p className="lead">
          Move into the past: completed actions (past simple), background scenes (past continuous),
          and old habits with <em>used to</em>.
        </p>
        <h2>Learning goals</h2>
        <ul>
          <li>
            Form past simple statements, negatives, and questions (regular + common irregulars).
          </li>
          <li>Use past continuous for actions in progress around a past time.</li>
          <li>
            Contrast past simple vs continuous, and talk about discontinued habits with used to.
          </li>
        </ul>
      </section>

      <section id="d1-u2-past-simple" className="chapter d1-chapter">
        <h1>Past simple</h1>
        <h2>Form</h2>
        <div className="d1-table" role="table" aria-label="Past simple forms">
          <div className="d1-row d1-row-head" role="row">
            <span role="columnheader"> </span>
            <span role="columnheader">All persons</span>
            <span role="columnheader">Notes</span>
          </div>
          <div className="d1-row" role="row">
            <span role="rowheader">+</span>
            <span>played / went</span>
            <span>regular: verb + ed</span>
          </div>
          <div className="d1-row" role="row">
            <span role="rowheader">−</span>
            <span>did not (didn&apos;t) play</span>
            <span>base form after did</span>
          </div>
          <div className="d1-row" role="row">
            <span role="rowheader">?</span>
            <span>Did … play …?</span>
            <span>Did + subject + base</span>
          </div>
        </div>
        <h2>Use</h2>
        <ul>
          <li>
            <strong>Finished actions:</strong> I <em>saw</em> that film yesterday.
          </li>
          <li>
            <strong>Repeated past events:</strong> We <em>visited</em> grandma every Sunday.
          </li>
          <li>
            <strong>Story sequence:</strong> She <em>opened</em> the door and <em>looked</em>{" "}
            inside.
          </li>
        </ul>
        <HelpfulHints chapter="d1-u2-past-simple" />
        <WatchOut chapter="d1-u2-past-simple" />
        <ChoiceDrill
          title="A · Choose the past simple"
          items={[
            {
              id: "u2ps1",
              prompt: "Completed yesterday",
              options: [
                "I go to the market yesterday.",
                "I went to the market yesterday.",
                "I going to the market yesterday.",
              ],
              answer: "I went to the market yesterday.",
            },
            {
              id: "u2ps2",
              prompt: "Negative",
              options: [
                "She didn't liked the soup.",
                "She didn't like the soup.",
                "She not liked the soup.",
              ],
              answer: "She didn't like the soup.",
            },
            {
              id: "u2ps3",
              prompt: "Question",
              options: [
                "Did you saw the email?",
                "Did you see the email?",
                "Do you saw the email?",
              ],
              answer: "Did you see the email?",
            },
          ]}
        />
        <GapDrill
          title="B · Write the past simple form"
          items={[
            { id: "u2psg1", before: "Last night we", after: "pizza at home. (eat)", answer: "ate" },
            { id: "u2psg2", before: "He", after: "his keys on the bus. (lose)", answer: "lost" },
            {
              id: "u2psg3",
              before: "They",
              after: "to the match because it rained. (not / go)",
              answer: "didn't go",
              also: ["did not go"],
            },
          ]}
        />
      </section>

      <section id="d1-u2-past-continuous" className="chapter d1-chapter">
        <h1>Past continuous</h1>
        <p>
          <em>was / were</em> + verb-<em>ing</em>. Use it for an action already in progress at a
          past moment, or as background to a past simple event.
        </p>
        <ul>
          <li>
            At 9pm I <em>was studying</em>.
          </li>
          <li>
            We <em>were walking</em> home when it <em>started</em> to rain.
          </li>
        </ul>
        <HelpfulHints chapter="d1-u2-past-continuous" />
        <WatchOut chapter="d1-u2-past-continuous" />
        <ChoiceDrill
          title="A · Past continuous or past simple?"
          items={[
            {
              id: "u2pc1",
              prompt: "Background + interruption",
              options: [
                "I cooked when the phone rang.",
                "I was cooking when the phone rang.",
                "I am cooking when the phone rang.",
              ],
              answer: "I was cooking when the phone rang.",
            },
            {
              id: "u2pc2",
              prompt: "Two parallel past actions",
              options: [
                "While Mia read, Tom was listening to music.",
                "While Mia was reading, Tom was listening to music.",
                "While Mia was reading, Tom listened to music every day.",
              ],
              answer: "While Mia was reading, Tom was listening to music.",
            },
            {
              id: "u2pc3",
              prompt: "Negative",
              options: [
                "We wasn't watching TV at eight.",
                "We weren't watching TV at eight.",
                "We didn't watching TV at eight.",
              ],
              answer: "We weren't watching TV at eight.",
            },
          ]}
        />
      </section>

      <section id="d1-u2-used-to" className="chapter d1-chapter">
        <h1>used to</h1>
        <p>
          <em>used to</em> + base verb = a past habit or state that is no longer true. Negative:{" "}
          <em>didn&apos;t use to</em>. Question: <em>Did … use to …?</em>
        </p>
        <ul>
          <li>
            I <em>used to live</em> near the stadium. (I don&apos;t now.)
          </li>
          <li>
            She <em>didn&apos;t use to like</em> coffee.
          </li>
        </ul>
        <p className="d1-callout">
          Don&apos;t confuse with <em>be used to</em> + noun/-ing (= be accustomed to): I{" "}
          <em>am used to</em> getting up early.
        </p>
        <ChoiceDrill
          title="A · Pick used to"
          items={[
            {
              id: "u2ut1",
              prompt: "Old habit",
              options: [
                "He used to play football every weekend.",
                "He uses to play football every weekend.",
                "He is used to play football every weekend.",
              ],
              answer: "He used to play football every weekend.",
            },
            {
              id: "u2ut2",
              prompt: "Negative habit in the past",
              options: [
                "We didn't used to own a car.",
                "We didn't use to own a car.",
                "We not used to own a car.",
              ],
              answer: "We didn't use to own a car.",
            },
          ]}
        />
      </section>

      <section id="d1-u2-mixed" className="chapter d1-chapter">
        <h1>Unit 2 · Workbook practice</h1>
        <WorkbookPractice unit={2} />
      </section>
    </>
  );
}
