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
  isPractice?: boolean;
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

export const DESTINATION_OPEN_THROUGH = 42;
export const DESTINATION_LAST_REVIEW = 14;
export const DESTINATION_COMING_SOON = "";

const UNIT_1_CHAPTERS: readonly DestChapterMeta[] = [
  { id: "d1-u1-present-simple", label: "Present simple", minutes: 8, locked: false },
  { id: "d1-u1-present-continuous", label: "Present continuous", minutes: 8, locked: false },
  { id: "d1-u1-stative", label: "Stative verbs", minutes: 7, locked: false },
  { id: "d1-u1-mixed", label: "Practice A–F", minutes: 20, locked: false, hasExercises: true },
];

const UNIT_2_CHAPTERS: readonly DestChapterMeta[] = [
  { id: "d1-u2-past-simple", label: "Past simple", minutes: 8, locked: false },
  {
    id: "d1-u2-past-continuous",
    label: "Past continuous",
    minutes: 7,
    locked: false,
    hasExercises: false,
  },
  { id: "d1-u2-used-to", label: "used to", minutes: 6, locked: false },
  { id: "d1-u2-mixed", label: "Workbook practice", minutes: 8, locked: false, hasExercises: true },
];

export const DESTINATION_CHAPTER_ALIASES: Readonly<Record<string, string>> = {
  "d1-u4-mixed": "d1-u4-practice",
  "d1-u7-will-going-practice": "d1-u7-practice",
  "d1-u7-arrangements": "d1-u7-will-going",
  "d1-u7-arrangements-practice": "d1-u7-practice",
  "d1-u7-mixed": "d1-u7-practice",
  "d1-u7-mixed-practice": "d1-u7-practice",
  "d1-u10-form-practice": "d1-u10-practice",
  "d1-u10-use": "d1-u10-form",
  "d1-u10-use-practice": "d1-u10-practice",
  "d1-u10-mixed": "d1-u10-practice",
  "d1-u10-mixed-practice": "d1-u10-practice",
  "d1-u3-words": "d1-u3-overview",
  "d1-u3-collocations": "d1-u3-overview",
  "d1-u3-phrasal-verbs": "d1-u3-overview",
  "d1-u3-prepositional-phrases": "d1-u3-overview",
  "d1-u3-word-formation": "d1-u3-overview",
  "d1-u3-word-patterns": "d1-u3-overview",
  "d1-u3-mixed": "d1-u3-practice",
  "d1-u6-school-words": "d1-u6-overview",
  "d1-u6-study-verbs": "d1-u6-overview",
  "d1-u6-phrasal-verbs": "d1-u6-overview",
  "d1-u6-prepositional-phrases": "d1-u6-overview",
  "d1-u6-word-formation": "d1-u6-overview",
  "d1-u6-word-patterns": "d1-u6-overview",
  "d1-u6-mixed": "d1-u6-practice",
  "d1-u9-travel": "d1-u9-overview",
  "d1-u9-collocations": "d1-u9-overview",
  "d1-u9-phrasal-verbs": "d1-u9-overview",
  "d1-u9-prepositional-phrases": "d1-u9-overview",
  "d1-u9-word-formation": "d1-u9-overview",
  "d1-u9-word-patterns": "d1-u9-overview",
  "d1-u9-mixed": "d1-u9-practice",
  "d1-u12-topic-vocabulary": "d1-u12-overview",
  "d1-u12-topic-vocabulary-practice": "d1-u12-practice",
  "d1-u12-phrasal-verbs": "d1-u12-overview",
  "d1-u12-phrasal-verbs-practice": "d1-u12-practice",
  "d1-u12-prepositional-phrases": "d1-u12-overview",
  "d1-u12-prepositional-phrases-practice": "d1-u12-practice",
  "d1-u12-word-formation": "d1-u12-overview",
  "d1-u12-word-formation-practice": "d1-u12-practice",
  "d1-u12-word-patterns": "d1-u12-overview",
  "d1-u12-word-patterns-practice": "d1-u12-practice",
  "d1-u15-topic-vocabulary": "d1-u15-overview",
  "d1-u15-topic-vocabulary-practice": "d1-u15-practice",
  "d1-u15-phrasal-verbs": "d1-u15-overview",
  "d1-u15-phrasal-verbs-practice": "d1-u15-practice",
  "d1-u15-prepositional-phrases": "d1-u15-overview",
  "d1-u15-prepositional-phrases-practice": "d1-u15-practice",
  "d1-u15-word-formation": "d1-u15-overview",
  "d1-u15-word-formation-practice": "d1-u15-practice",
  "d1-u15-word-patterns": "d1-u15-overview",
  "d1-u15-word-patterns-practice": "d1-u15-practice",
  "d1-u18-topic-vocabulary": "d1-u18-overview",
  "d1-u18-topic-vocabulary-practice": "d1-u18-practice",
  "d1-u18-phrases-patterns": "d1-u18-overview",
  "d1-u18-phrases-patterns-practice": "d1-u18-practice",
  "d1-u21-topic-vocabulary": "d1-u21-overview",
  "d1-u21-topic-vocabulary-practice": "d1-u21-practice",
  "d1-u21-phrasal-verbs": "d1-u21-overview",
  "d1-u21-phrasal-verbs-practice": "d1-u21-practice",
  "d1-u21-prepositional-phrases": "d1-u21-overview",
  "d1-u21-prepositional-phrases-practice": "d1-u21-practice",
  "d1-u21-word-formation": "d1-u21-overview",
  "d1-u21-word-formation-practice": "d1-u21-practice",
  "d1-u21-word-patterns": "d1-u21-overview",
  "d1-u21-word-patterns-practice": "d1-u21-practice",
  "d1-u24-topic-vocabulary": "d1-u24-overview",
  "d1-u24-topic-vocabulary-practice": "d1-u24-practice",
  "d1-u24-phrasal-verbs": "d1-u24-overview",
  "d1-u24-phrasal-verbs-practice": "d1-u24-practice",
  "d1-u24-prepositional-phrases": "d1-u24-overview",
  "d1-u24-prepositional-phrases-practice": "d1-u24-practice",
  "d1-u24-word-formation": "d1-u24-overview",
  "d1-u24-word-formation-practice": "d1-u24-practice",
  "d1-u24-word-patterns": "d1-u24-overview",
  "d1-u24-word-patterns-practice": "d1-u24-practice",
  "d1-u27-topic-vocabulary": "d1-u27-overview",
  "d1-u27-topic-vocabulary-practice": "d1-u27-practice",
  "d1-u27-phrasal-verbs": "d1-u27-overview",
  "d1-u27-phrasal-verbs-practice": "d1-u27-practice",
  "d1-u27-prepositional-phrases": "d1-u27-overview",
  "d1-u27-prepositional-phrases-practice": "d1-u27-practice",
  "d1-u27-word-formation": "d1-u27-overview",
  "d1-u27-word-formation-practice": "d1-u27-practice",
  "d1-u27-word-patterns": "d1-u27-overview",
  "d1-u27-word-patterns-practice": "d1-u27-practice",
  "d1-u30-topic-vocabulary": "d1-u30-overview",
  "d1-u30-topic-vocabulary-practice": "d1-u30-practice",
  "d1-u30-health-verbs": "d1-u30-overview",
  "d1-u30-health-verbs-practice": "d1-u30-practice",
  "d1-u30-phrasal-verbs": "d1-u30-overview",
  "d1-u30-phrasal-verbs-practice": "d1-u30-practice",
  "d1-u30-prepositional-phrases": "d1-u30-overview",
  "d1-u30-prepositional-phrases-practice": "d1-u30-practice",
  "d1-u30-word-formation": "d1-u30-overview",
  "d1-u30-word-formation-practice": "d1-u30-practice",
  "d1-u30-word-patterns": "d1-u30-overview",
  "d1-u30-word-patterns-practice": "d1-u30-practice",
  "d1-u33-topic-vocabulary": "d1-u33-overview",
  "d1-u33-topic-vocabulary-practice": "d1-u33-practice",
  "d1-u33-phrasal-prepositional": "d1-u33-overview",
  "d1-u33-phrasal-prepositional-practice": "d1-u33-practice",
  "d1-u33-word-patterns": "d1-u33-overview",
  "d1-u33-word-patterns-practice": "d1-u33-practice",
  "d1-u36-vocabulary": "d1-u36-overview",
  "d1-u36-vocabulary-practice": "d1-u36-practice",
  "d1-u39-vocabulary": "d1-u39-overview",
  "d1-u39-vocabulary-practice": "d1-u39-practice",
  "d1-u42-vocabulary": "d1-u42-overview",
  "d1-u42-vocabulary-practice": "d1-u42-practice",
};

const UNIT_4_CHAPTERS: readonly DestChapterMeta[] = [
  {
    id: "d1-u4-pp-simple",
    label: "Present perfect simple",
    minutes: 8,
    locked: false,
    hasExercises: false,
  },
  {
    id: "d1-u4-pp-continuous",
    label: "Present perfect continuous",
    minutes: 7,
    locked: false,
    hasExercises: false,
  },
  {
    id: "d1-u4-practice",
    label: "Practice",
    minutes: 25,
    locked: false,
    hasExercises: true,
    isPractice: true,
  },
];

const UNIT_5_CHAPTERS: readonly DestChapterMeta[] = [
  {
    id: "d1-u5-past-perf-simple",
    label: "Past perfect simple",
    minutes: 8,
    locked: false,
    hasExercises: false,
  },
  {
    id: "d1-u5-past-perf-continuous",
    label: "Past perfect continuous",
    minutes: 7,
    locked: false,
    hasExercises: false,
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
 * Sidebar order follows the book through Unit 24 and Review 8.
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
