"use client";

import { Fragment } from "react";

import { ChoiceDrill, GapDrill } from "../drills";
import { HelpfulHints } from "../helpful-hints";
import { WatchOut } from "../watch-out";
import { WorkbookPractice } from "../workbook-practice";
import { hasWorkbookPractice } from "../workbook-data";
import type { ChapterSpec, LessonBlock, UnitSpec } from "./types";

function Block({ block }: { block: LessonBlock }) {
  switch (block.type) {
    case "lead":
      return <p className="lead">{block.text}</p>;
    case "goals":
      return (
        <>
          <h2>Learning goals</h2>
          <ul>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </>
      );
    case "ul":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "p":
      return <p>{block.text}</p>;
    case "callout":
      return <p className="d1-callout">{block.text}</p>;
    case "table":
      return (
        <table className="d1-grammar-table">
          {block.caption && <caption>{block.caption}</caption>}
          <thead>
            <tr>
              {block.headers.map((heading) => (
                <th key={heading} scope="col">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row) => (
              <tr key={row.join("|")}>
                {row.map((cell, index) =>
                  index === 0 ? (
                    <th key={`${index}-${cell}`} scope="row">
                      {cell}
                    </th>
                  ) : (
                    <td key={`${index}-${cell}`}>{cell}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "choice":
      return <ChoiceDrill title={block.title} items={block.items} />;
    case "gap":
      return <GapDrill title={block.title} items={block.items} />;
    default:
      return null;
  }
}

function Chapter({
  chapter,
  grammar,
  excludeQuestions,
}: {
  chapter: ChapterSpec;
  grammar: boolean;
  excludeQuestions: boolean;
}) {
  const blocks = excludeQuestions
    ? chapter.blocks.filter((block) => block.type !== "choice" && block.type !== "gap")
    : chapter.blocks;
  return (
    <section id={chapter.id} className={`chapter d1-chapter${grammar ? "d1-grammar-chapter" : ""}`}>
      <h1>{chapter.title}</h1>
      {blocks.map((block, index) => (
        <Fragment key={`${chapter.id}-${index}`}>
          <Block block={block} />
          {index === 0 && (
            <>
              <HelpfulHints chapter={chapter.id} />
              <WatchOut chapter={chapter.id} />
            </>
          )}
        </Fragment>
      ))}
    </section>
  );
}

function PracticeChapter({
  id,
  unit,
  letters,
  drills = [],
  includeWorkbook = false,
  review = false,
}: {
  id: string;
  unit: number | string;
  letters?: string;
  drills?: readonly LessonBlock[];
  includeWorkbook?: boolean;
  review?: boolean;
}) {
  const title = typeof unit === "number" ? `Unit ${unit}` : `Review ${unit.slice(1)}`;
  return (
    <section id={id} className="chapter d1-chapter d1-practice-chapter">
      <h1>
        {title} · {review ? "Workbook practice" : "Practice"}
      </h1>
      {drills.map((block, index) => (
        <Block key={`${id}-drill-${index}`} block={block} />
      ))}
      {includeWorkbook && <WorkbookPractice unit={unit} letters={letters} />}
    </section>
  );
}

function isPracticeChapter(chapter: ChapterSpec) {
  return /(?:practice|mixed)$/i.test(chapter.id) || /practice/i.test(chapter.label);
}

function practiceId(chapter: ChapterSpec) {
  return chapter.blocks.length === 0 && isPracticeChapter(chapter)
    ? chapter.id
    : `${chapter.id}-practice`;
}

/** Renders data-driven Destination units (Units 7+ and Reviews). */
export function UnitFromSpec({ spec }: { spec: UnitSpec }) {
  const prefix = typeof spec.key === "number" ? `u${spec.key}` : spec.key.toLowerCase();
  return (
    <>
      {spec.chapters
        .filter((chapter) => spec.kind !== "Grammar" || chapter.label.toLowerCase() !== "overview")
        .flatMap((chapter) => {
          const workbook =
            (chapter.workbookLetters || chapter.id === `d1-${prefix}-mixed`) &&
            hasWorkbookPractice(spec.key);
          if (spec.kind === "Review" && workbook) {
            return [
              <PracticeChapter
                key={chapter.id}
                id={chapter.id}
                unit={spec.key}
                letters={chapter.workbookLetters}
                includeWorkbook
                review
              />,
            ];
          }
          const dedicatedPractice =
            workbook && chapter.blocks.length === 0 && isPracticeChapter(chapter);
          const separateQuestions =
            spec.kind === "Grammar" || chapter.label.toLowerCase() === "overview";
          const drills = separateQuestions
            ? chapter.blocks.filter((block) => block.type === "choice" || block.type === "gap")
            : [];
          const rendered = dedicatedPractice
            ? []
            : [
                <Chapter
                  key={chapter.id}
                  chapter={chapter}
                  grammar={spec.kind === "Grammar"}
                  excludeQuestions={separateQuestions}
                />,
              ];
          if (!workbook && drills.length === 0) return rendered;
          const id = workbook ? practiceId(chapter) : `${chapter.id}-practice`;
          return [
            ...rendered,
            <PracticeChapter
              key={id}
              id={id}
              unit={spec.key}
              letters={workbook ? chapter.workbookLetters : undefined}
              drills={drills}
              includeWorkbook={Boolean(workbook)}
            />,
          ];
        })}
    </>
  );
}
