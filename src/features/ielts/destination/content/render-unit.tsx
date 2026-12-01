"use client";

import { Fragment } from "react";

import { ChoiceDrill, GapDrill } from "../drills";
import { HelpfulHints } from "../helpful-hints";
import { WatchOut } from "../watch-out";
import { WorkbookPractice, hasWorkbookPractice } from "../workbook-practice";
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
        <div className="d1-table" role="table" aria-label={block.caption ?? "Grammar table"}>
          <div className="d1-row d1-row-head" role="row">
            {block.headers.map((h) => (
              <span key={h} role="columnheader">
                {h}
              </span>
            ))}
          </div>
          {block.rows.map((row) => (
            <div key={row.join("|")} className="d1-row" role="row">
              {row.map((cell, i) => (
                <span key={`${i}-${cell}`} role="cell">
                  {cell}
                </span>
              ))}
            </div>
          ))}
        </div>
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
  workbookSection,
  workbookLetters,
}: {
  chapter: ChapterSpec;
  workbookSection?: number | string;
  workbookLetters?: string;
}) {
  const title =
    workbookSection && !workbookLetters
      ? `${typeof workbookSection === "number" ? `Unit ${workbookSection}` : `Review ${workbookSection.slice(1)}`} · Workbook practice`
      : chapter.title;
  return (
    <section id={chapter.id} className="chapter d1-chapter">
      <h1>{title}</h1>
      {workbookSection ? (
        <WorkbookPractice unit={workbookSection} letters={workbookLetters} />
      ) : (
        chapter.blocks.map((block, i) => (
          <Fragment key={`${chapter.id}-${i}`}>
            <Block block={block} />
            {i === 0 && (
              <>
                <HelpfulHints chapter={chapter.id} />
                <WatchOut chapter={chapter.id} />
              </>
            )}
          </Fragment>
        ))
      )}
    </section>
  );
}

/** Renders a data-driven Destination unit (Units 7+ and Reviews). */
export function UnitFromSpec({ spec }: { spec: UnitSpec }) {
  const prefix = typeof spec.key === "number" ? `u${spec.key}` : spec.key.toLowerCase();
  return (
    <>
      {spec.chapters.map((chapter) => (
        <Chapter
          key={chapter.id}
          chapter={chapter}
          workbookSection={
            (chapter.workbookLetters || chapter.id === `d1-${prefix}-mixed`) &&
            hasWorkbookPractice(spec.key)
              ? spec.key
              : undefined
          }
          workbookLetters={chapter.workbookLetters}
        />
      ))}
    </>
  );
}
