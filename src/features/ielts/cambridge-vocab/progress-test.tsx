"use client";

import { McqExercise } from "./mcq-exercise";
import type { ProgressMcq } from "./test-1-content";

/** Shared UI for progress Tests 1–5 (30 multiple-choice items). */
export function ProgressTest({
  sectionId,
  title,
  range,
  items,
}: {
  sectionId: string;
  title: string;
  range: string;
  items: readonly ProgressMcq[];
}) {
  return (
    <section id={sectionId} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">{title}</h2>
      <p className="cv-exam-rubric">Choose the correct letter A, B, C or D.</p>

      <McqExercise
        letter="1–30"
        instruction={`Vocabulary from ${range}.`}
        items={items.map((item, index) => ({
          id: `${sectionId}-q${index + 1}`,
          prompt: item.prompt,
          options: item.options,
          answers: item.answers,
          hint: `Unit ${item.unit}`,
        }))}
      />
    </section>
  );
}
