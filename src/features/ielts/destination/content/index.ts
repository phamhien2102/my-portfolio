import { VOCABULARY_CHAPTERS } from "../vocabulary-outline";
import type { DestChapterMeta, DestPart, UnitKind } from "../data";
import type { UnitSpec } from "./types";
import { UNITS_REST } from "./units-rest";
import { UNITS_LATER } from "./units-later";

const COLORS = ["#8fb4d6", "#1f9d8f", "#5b6fd6", "#2f86ce", "#4aa3e8", "#17a8a0"] as const;

/** Units 7–42 and Reviews R1–R14 (data-driven lessons). */
export const REST_SPECS: readonly UnitSpec[] = [...UNITS_REST, ...UNITS_LATER];

export function chaptersFromSpec(spec: UnitSpec): readonly DestChapterMeta[] {
  if (spec.key === 9) return VOCABULARY_CHAPTERS[9];
  return spec.chapters.map((chapter) => {
    const workbook =
      Boolean(chapter.workbookLetters) || /^d1-(?:u(?:7|8|10)|r[123])-mixed$/.test(chapter.id);
    return {
      id: chapter.id,
      label: /^d1-(?:u(?:7|8|10)|r[123])-mixed$/.test(chapter.id)
        ? "Workbook practice"
        : chapter.label,
      minutes: chapter.minutes,
      locked: false,
      hasExercises:
        workbook || chapter.blocks.some(({ type }) => type === "choice" || type === "gap"),
    };
  });
}

export function partsFromRestSpecs(startColorIndex = 6): readonly DestPart[] {
  return REST_SPECS.map((spec, i) => {
    const isReview = typeof spec.key === "string";
    return {
      id: isReview ? `d1-review-${String(spec.key).slice(1)}` : `d1-unit-${spec.key}`,
      number: String(spec.key),
      name: spec.name,
      kind: spec.kind as UnitKind,
      color: COLORS[(startColorIndex + i) % COLORS.length],
      chapters: chaptersFromSpec(spec),
    };
  });
}

export { UnitFromSpec } from "./render-unit";
