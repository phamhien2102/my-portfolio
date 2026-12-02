import { VOCABULARY_CHAPTERS } from "../vocabulary-outline";
import { hasWorkbookPractice } from "../workbook-data";
import type { DestChapterMeta, DestPart, UnitKind } from "../data";
import type { UnitSpec } from "./types";
import { UNITS_REST } from "./units-rest";
import { UNITS_LATER } from "./units-later";

const COLORS = ["#8fb4d6", "#1f9d8f", "#5b6fd6", "#2f86ce", "#4aa3e8", "#17a8a0"] as const;

/** Units 7–42 and Reviews R1–R14 (data-driven lessons). */
export const REST_SPECS: readonly UnitSpec[] = [...UNITS_REST, ...UNITS_LATER];

function isWorkbookSection(chapter: UnitSpec["chapters"][number]) {
  return Boolean(chapter.workbookLetters) || /^d1-(?:u(?:7|8|10)|r[123])-mixed$/.test(chapter.id);
}

function isPracticeChapter(chapter: UnitSpec["chapters"][number]) {
  return /(?:practice|mixed)$/i.test(chapter.id) || /practice/i.test(chapter.label);
}

function practiceChapterId(chapter: UnitSpec["chapters"][number]) {
  return chapter.blocks.length === 0 && isPracticeChapter(chapter)
    ? chapter.id
    : `${chapter.id}-practice`;
}

export function chaptersFromSpec(spec: UnitSpec): readonly DestChapterMeta[] {
  if (spec.key === 9) return VOCABULARY_CHAPTERS[9];
  if (spec.kind === "Review") {
    return spec.chapters.map((chapter) => {
      const workbook = isWorkbookSection(chapter) && hasWorkbookPractice(spec.key);
      return {
        id: chapter.id,
        label: /^d1-r[123]-mixed$/.test(chapter.id) ? "Workbook practice" : chapter.label,
        minutes: chapter.minutes,
        locked: false,
        hasExercises:
          workbook || chapter.blocks.some(({ type }) => type === "choice" || type === "gap"),
        isPractice: workbook,
      };
    });
  }
  return spec.chapters
    .filter((chapter) => spec.kind !== "Grammar" || chapter.label.toLowerCase() !== "overview")
    .flatMap((chapter) => {
      const workbook = isWorkbookSection(chapter) && hasWorkbookPractice(spec.key);
      const isOverview = chapter.label.toLowerCase() === "overview";
      const hasQuestionBlocks =
        spec.kind !== "Review" &&
        (spec.kind === "Grammar" || isOverview) &&
        chapter.blocks.some(({ type }) => type === "choice" || type === "gap");
      const dedicatedPractice =
        workbook && chapter.blocks.length === 0 && isPracticeChapter(chapter);
      const entries: DestChapterMeta[] = [];
      if (!dedicatedPractice) {
        entries.push({
          id: chapter.id,
          label: chapter.label,
          minutes: chapter.minutes,
          locked: false,
          hasExercises:
            !hasQuestionBlocks &&
            chapter.blocks.some(({ type }) => type === "choice" || type === "gap"),
          isPractice: false,
        });
      }
      if (workbook || hasQuestionBlocks) {
        entries.push({
          id: workbook
            ? dedicatedPractice
              ? chapter.id
              : practiceChapterId(chapter)
            : `${chapter.id}-practice`,
          label: "Practice",
          minutes: dedicatedPractice ? chapter.minutes : Math.max(chapter.minutes, 10),
          locked: false,
          hasExercises: true,
          isPractice: true,
        });
      }
      return entries;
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
