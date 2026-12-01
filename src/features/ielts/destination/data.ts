import { partsFromRestSpecs } from "./content/index";
import { VOCABULARY_CHAPTERS } from "./vocabulary-outline";

export type UnitKind = "Grammar" | "Vocabulary" | "Review";

export interface DestChapterMeta {
  id: string;
  label: string;
  /** Rough reading time shown in the lesson header. */
  minutes: number;
  locked: boolean;
  hasExercises?: boolean;
}

export interface DestPart {
  id: string;
  number: string;
  name: string;
  kind: UnitKind;
  color: string;
  chapters: readonly DestChapterMeta[];
}

const COLORS = ["#8fb4d6", "#1f9d8f", "#5b6fd6", "#2f86ce", "#4aa3e8", "#17a8a0"] as const;

export const DESTINATION_OPEN_THROUGH = 15;
export const DESTINATION_LAST_REVIEW = 5;
export const DESTINATION_COMING_SOON = "Units 16–42 and Reviews 6–14";

const UNIT_1_CHAPTERS: readonly DestChapterMeta[] = [
  { id: "d1-u1-overview", label: "Overview", minutes: 3, locked: false },
  { id: "d1-u1-present-simple", label: "Present simple", minutes: 8, locked: false },
  { id: "d1-u1-present-continuous", label: "Present continuous", minutes: 8, locked: false },
  { id: "d1-u1-stative", label: "Stative verbs", minutes: 7, locked: false },
  { id: "d1-u1-mixed", label: "Practice A–F", minutes: 20, locked: false, hasExercises: true },
];

const UNIT_2_CHAPTERS: readonly DestChapterMeta[] = [
  { id: "d1-u2-overview", label: "Overview", minutes: 3, locked: false },
  { id: "d1-u2-past-simple", label: "Past simple", minutes: 8, locked: false, hasExercises: true },
  {
    id: "d1-u2-past-continuous",
    label: "Past continuous",
    minutes: 7,
    locked: false,
    hasExercises: true,
  },
  { id: "d1-u2-used-to", label: "used to", minutes: 6, locked: false, hasExercises: true },
  { id: "d1-u2-mixed", label: "Workbook practice", minutes: 8, locked: false, hasExercises: true },
];

export const DESTINATION_CHAPTER_ALIASES: Readonly<Record<string, string>> = {
  "d1-u3-overview": "d1-u3-words",
  "d1-u3-collocations": "d1-u3-phrasal-verbs",
  "d1-u3-mixed": "d1-u3-words",
  "d1-u6-overview": "d1-u6-school-words",
  "d1-u6-study-verbs": "d1-u6-phrasal-verbs",
  "d1-u6-mixed": "d1-u6-school-words",
  "d1-u9-overview": "d1-u9-travel",
  "d1-u9-collocations": "d1-u9-phrasal-verbs",
  "d1-u9-mixed": "d1-u9-travel",
};

const UNIT_4_CHAPTERS: readonly DestChapterMeta[] = [
  { id: "d1-u4-overview", label: "Overview", minutes: 3, locked: false },
  {
    id: "d1-u4-pp-simple",
    label: "Present perfect simple",
    minutes: 8,
    locked: false,
    hasExercises: true,
  },
  {
    id: "d1-u4-pp-continuous",
    label: "Present perfect continuous",
    minutes: 7,
    locked: false,
    hasExercises: true,
  },
  { id: "d1-u4-mixed", label: "Workbook practice", minutes: 8, locked: false, hasExercises: true },
];

const UNIT_5_CHAPTERS: readonly DestChapterMeta[] = [
  { id: "d1-u5-overview", label: "Overview", minutes: 3, locked: false },
  {
    id: "d1-u5-past-perf-simple",
    label: "Past perfect simple",
    minutes: 8,
    locked: false,
    hasExercises: true,
  },
  {
    id: "d1-u5-past-perf-continuous",
    label: "Past perfect continuous",
    minutes: 7,
    locked: false,
    hasExercises: true,
  },
  { id: "d1-u5-mixed", label: "Workbook practice", minutes: 8, locked: false, hasExercises: true },
];

function unitPart(
  n: number,
  kind: UnitKind,
  title: string,
  colorIndex: number,
  chapters: readonly DestChapterMeta[],
): DestPart {
  return {
    id: `d1-unit-${n}`,
    number: String(n),
    name: title,
    kind,
    color: COLORS[colorIndex % COLORS.length],
    chapters,
  };
}

/**
 * Sidebar order follows the book: Units 1–3, R1, 4–6, R2, then Units 7–15 with Reviews 3–5.
 */
export const DESTINATION_PARTS: readonly DestPart[] = [
  unitPart(1, "Grammar", "Present simple, present continuous, stative verbs", 0, UNIT_1_CHAPTERS),
  unitPart(2, "Grammar", "Past simple, past continuous, used to", 1, UNIT_2_CHAPTERS),
  unitPart(3, "Vocabulary", "Fun and games", 2, VOCABULARY_CHAPTERS[3]),
  ...partsFromRestSpecs(3).filter((part) => part.id === "d1-review-1"),
  unitPart(4, "Grammar", "Present perfect simple & continuous", 3, UNIT_4_CHAPTERS),
  unitPart(5, "Grammar", "Past perfect simple & continuous", 4, UNIT_5_CHAPTERS),
  unitPart(6, "Vocabulary", "Learning and doing", 5, VOCABULARY_CHAPTERS[6]),
  ...partsFromRestSpecs(6).filter((part) => part.id !== "d1-review-1"),
];

export const DESTINATION_TITLE = "Destination B1";
