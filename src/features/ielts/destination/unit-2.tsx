"use client";

import { Fragment } from "react";

import { HelpfulHints } from "./helpful-hints";
import { WatchOut } from "./watch-out";
import { WorkbookPractice } from "./workbook-practice";

function BookText({ children }: { children: string }) {
  return (
    <>
      {children.split("\n").map((line, lineIndex) => (
        <Fragment key={lineIndex}>
          {lineIndex > 0 && <br />}
          {line
            .split("**")
            .map((part, index) =>
              index % 2 ? (
                <strong key={index}>{part}</strong>
              ) : (
                <Fragment key={index}>{part}</Fragment>
              ),
            )}
        </Fragment>
      ))}
    </>
  );
}

function GrammarTable({
  label,
  headings,
  rows,
  rowHeadings = true,
}: {
  label: string;
  headings: string[];
  rows: string[][];
  rowHeadings?: boolean;
}) {
  return (
    <table className="d1-grammar-table" aria-label={label}>
      <thead>
        <tr>
          {headings.map((heading) => (
            <th key={heading} scope="col">
              {heading}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={`${rowIndex}-${row[0]}`}>
            {row.map((cell, index) =>
              rowHeadings && index === 0 ? (
                <th key={`${index}-${cell}`} scope="row">
                  <BookText>{cell}</BookText>
                </th>
              ) : (
                <td key={`${index}-${cell}`}>
                  <BookText>{cell}</BookText>
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Unit 2 grammar page, transcribed from Destination B1 page 9. */
export function Unit2Chapters() {
  return (
    <>
      <section id="d1-u2-past-simple" className="chapter d1-chapter d1-grammar-chapter">
        <h1>Past simple</h1>
        <h2>Form</h2>
        <GrammarTable
          label="Past simple forms"
          headings={["statement", "negative", "question"]}
          rowHeadings={false}
          rows={[
            [
              "I / you / he / she / it / we / they **played** …",
              "I / you / he / she / it / we / they **did not (didn’t) play** …",
              "**Did** I / you / he / she / it / we / they **play** …?",
            ],
          ]}
        />
        <h2>Use</h2>
        <GrammarTable
          label="Past simple uses and examples"
          headings={["Use", "Example"]}
          rows={[
            ["Completed actions", "I **saw** the new James Bond film yesterday."],
            ["Repeated actions in the past", "I **went** to the theatre four times last month."],
            [
              "General truths about the past",
              "Fifty years ago, people **didn’t spend** as much on entertainment as they do today.",
            ],
            [
              "Main events in a story",
              "Josh **pushed** the door open and **looked** inside the room.",
            ],
          ]}
        />
        <HelpfulHints chapter="d1-u2-past-simple" />
        <WatchOut chapter="d1-u2-past-simple" />
      </section>

      <section id="d1-u2-past-continuous" className="chapter d1-chapter d1-grammar-chapter">
        <h1>Past continuous</h1>
        <h2>Form</h2>
        <GrammarTable
          label="Past continuous forms"
          headings={["statement", "negative", "question"]}
          rowHeadings={false}
          rows={[
            [
              "I / he / she / it **was playing** …\nYou / we / they **were playing** …",
              "I / he / she / it **was not (wasn’t) playing** …\nYou / we / they **were not (weren’t) playing** …",
              "**Was** I / he / she / it **playing**?\n**Were** you / we / they **playing**?",
            ],
          ]}
        />
        <h2>Use</h2>
        <GrammarTable
          label="Past continuous uses and examples"
          headings={["Use", "Example"]}
          rows={[
            [
              "Actions happening at a moment in the past",
              "At nine o’clock last night, I **was watching** TV.",
            ],
            [
              "Two actions in progress at the same time",
              "I **was reading** a book while you **were doing** the washing-up.",
            ],
            [
              "Background information in a story",
              "It **was raining** so Wendy decided to go to the cinema.",
            ],
          ]}
        />
        <HelpfulHints chapter="d1-u2-past-continuous" />
        <WatchOut chapter="d1-u2-past-continuous" />
      </section>

      <section id="d1-u2-used-to" className="chapter d1-chapter d1-grammar-chapter">
        <h1>used to</h1>
        <p>
          <strong>used to</strong> + bare infinitive
        </p>
        <GrammarTable
          label="used to forms"
          headings={["statement", "negative", "question"]}
          rowHeadings={false}
          rows={[
            [
              "I / you / he / she / it / we / they **used to** …",
              "I / you / he / she / it / we / they **never used to** …\nI / you / he / she / it / we / they **didn’t use to** …",
              "**Did** I / you / he / she / it / we / they **use to** …?",
            ],
          ]}
        />
        <h2>Use</h2>
        <GrammarTable
          label="used to use and example"
          headings={["Use", "Example"]}
          rows={[
            [
              "Distant past habits and states",
              "When I was four, I **used to eat** ice cream every day.",
            ],
          ]}
        />
      </section>

      <section id="d1-u2-mixed" className="chapter d1-chapter d1-practice-chapter">
        <h1>Unit 2 · Workbook practice</h1>
        <WorkbookPractice unit={2} />
      </section>
    </>
  );
}
