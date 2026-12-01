/**
 * Destination B1 course outline. Unit titles follow the book's contents page; lesson bodies are
 * original (not a dump of Macmillan exercises). The full book (Units 1–42 + Reviews) is open.
 */

import { partsFromRestSpecs } from "./content/index";

export type UnitKind = "Grammar" | "Vocabulary" | "Review";

export interface DestChapterMeta {
  id: string;
  label: string;
  /** Rough reading time shown in the lesson header. */
  minutes: number;
  locked: boolean;
}

export interface DestPart {
  id: string;
  number: string;
  name: string;
  kind: UnitKind | "Map";
  color: string;
  chapters: readonly DestChapterMeta[];
}

/** Compact catalogue for the Book map page (not each row as a sidebar folder). */
export interface DestUnitRef {
  n: number | string;
  kind: UnitKind;
  title: string;
}

const COLORS = ["#8fb4d6", "#1f9d8f", "#5b6fd6", "#2f86ce", "#4aa3e8", "#17a8a0"] as const;

/** Highest numbered content unit currently open. */
export const DESTINATION_OPEN_THROUGH = 42;

const UNIT_1_CHAPTERS: readonly DestChapterMeta[] = [
  { id: "d1-u1-overview", label: "Overview", minutes: 3, locked: false },
  { id: "d1-u1-present-simple", label: "Present simple", minutes: 8, locked: false },
  { id: "d1-u1-present-continuous", label: "Present continuous", minutes: 8, locked: false },
  { id: "d1-u1-stative", label: "Stative verbs", minutes: 7, locked: false },
  { id: "d1-u1-mixed", label: "Practice A–F", minutes: 20, locked: false },
];

const UNIT_2_CHAPTERS: readonly DestChapterMeta[] = [
  { id: "d1-u2-overview", label: "Overview", minutes: 3, locked: false },
  { id: "d1-u2-past-simple", label: "Past simple", minutes: 8, locked: false },
  { id: "d1-u2-past-continuous", label: "Past continuous", minutes: 7, locked: false },
  { id: "d1-u2-used-to", label: "used to", minutes: 6, locked: false },
  { id: "d1-u2-mixed", label: "Workbook practice", minutes: 8, locked: false },
];

export const UNIT_3_CHAPTERS = [
  { id: "d1-u3-words", label: "Topic vocabulary", minutes: 12, locked: false, exercises: "ABC" },
  { id: "d1-u3-phrasal-verbs", label: "Phrasal verbs", minutes: 6, locked: false, exercises: "D" },
  {
    id: "d1-u3-prepositional-phrases",
    label: "Prepositional phrases",
    minutes: 5,
    locked: false,
    exercises: "E",
  },
  {
    id: "d1-u3-word-formation",
    label: "Word formation",
    minutes: 9,
    locked: false,
    exercises: "FG",
  },
  { id: "d1-u3-word-patterns", label: "Word patterns", minutes: 8, locked: false, exercises: "HI" },
] as const;

export const DESTINATION_CHAPTER_ALIASES: Readonly<Record<string, string>> = {
  "d1-u3-overview": "d1-u3-words",
  "d1-u3-collocations": "d1-u3-phrasal-verbs",
  "d1-u3-mixed": "d1-u3-words",
};

const UNIT_4_CHAPTERS: readonly DestChapterMeta[] = [
  { id: "d1-u4-overview", label: "Overview", minutes: 3, locked: false },
  { id: "d1-u4-pp-simple", label: "Present perfect simple", minutes: 8, locked: false },
  { id: "d1-u4-pp-continuous", label: "Present perfect continuous", minutes: 7, locked: false },
  { id: "d1-u4-mixed", label: "Workbook practice", minutes: 8, locked: false },
];

const UNIT_5_CHAPTERS: readonly DestChapterMeta[] = [
  { id: "d1-u5-overview", label: "Overview", minutes: 3, locked: false },
  { id: "d1-u5-past-perf-simple", label: "Past perfect simple", minutes: 8, locked: false },
  { id: "d1-u5-past-perf-continuous", label: "Past perfect continuous", minutes: 7, locked: false },
  { id: "d1-u5-mixed", label: "Workbook practice", minutes: 8, locked: false },
];

const UNIT_6_CHAPTERS: readonly DestChapterMeta[] = [
  { id: "d1-u6-overview", label: "Overview", minutes: 2, locked: false },
  { id: "d1-u6-study-verbs", label: "Study verbs", minutes: 6, locked: false },
  { id: "d1-u6-school-words", label: "School words", minutes: 6, locked: false },
  { id: "d1-u6-mixed", label: "Workbook practice", minutes: 6, locked: false },
];

/** Full book titles for the roadmap page. */
export const DESTINATION_CATALOG: readonly DestUnitRef[] = [
  { n: 1, kind: "Grammar", title: "Present simple, present continuous, stative verbs" },
  { n: 2, kind: "Grammar", title: "Past simple, past continuous, used to" },
  { n: 3, kind: "Vocabulary", title: "Fun and games" },
  { n: "R1", kind: "Review", title: "Units 1–3" },
  { n: 4, kind: "Grammar", title: "Present perfect simple & continuous" },
  { n: 5, kind: "Grammar", title: "Past perfect simple & continuous" },
  { n: 6, kind: "Vocabulary", title: "Learning and doing" },
  { n: "R2", kind: "Review", title: "Units 4–6" },
  { n: 7, kind: "Grammar", title: "Future time" },
  { n: 8, kind: "Grammar", title: "Prepositions of time and place" },
  { n: 9, kind: "Vocabulary", title: "Coming and going" },
  { n: "R3", kind: "Review", title: "Units 7–9" },
  { n: 10, kind: "Grammar", title: "The passive 1" },
  { n: 11, kind: "Grammar", title: "The passive 2" },
  { n: 12, kind: "Vocabulary", title: "Friends and relations" },
  { n: "R4", kind: "Review", title: "Units 10–12" },
  { n: 13, kind: "Grammar", title: "Countable and uncountable nouns" },
  { n: 14, kind: "Grammar", title: "Articles" },
  { n: 15, kind: "Vocabulary", title: "Buying and selling" },
  { n: "R5", kind: "Review", title: "Units 13–15" },
  { n: 16, kind: "Grammar", title: "Pronouns and possessive determiners" },
  { n: 17, kind: "Grammar", title: "Relative clauses" },
  { n: 18, kind: "Vocabulary", title: "Inventions and discoveries" },
  { n: "R6", kind: "Review", title: "Units 16–18" },
  { n: 19, kind: "Grammar", title: "Modals 1: ability, permission, advice" },
  { n: 20, kind: "Grammar", title: "Modals 2: obligation, probability, possibility" },
  { n: 21, kind: "Vocabulary", title: "Sending and receiving" },
  { n: "R7", kind: "Review", title: "Units 19–21" },
  { n: 22, kind: "Grammar", title: "Modals 3: the modal perfect" },
  { n: 23, kind: "Grammar", title: "Questions, tags, indirect questions" },
  { n: 24, kind: "Vocabulary", title: "People and daily life" },
  { n: "R8", kind: "Review", title: "Units 22–24" },
  { n: 25, kind: "Grammar", title: "So / such, too / enough" },
  { n: 26, kind: "Grammar", title: "Comparatives and superlatives" },
  { n: 27, kind: "Vocabulary", title: "Working and earning" },
  { n: "R9", kind: "Review", title: "Units 25–27" },
  { n: 28, kind: "Grammar", title: "Conditionals 1 (zero, first, second)" },
  { n: 29, kind: "Grammar", title: "Conditionals 2 (third)" },
  { n: 30, kind: "Vocabulary", title: "Body and lifestyle" },
  { n: "R10", kind: "Review", title: "Units 28–30" },
  { n: 31, kind: "Grammar", title: "Reported speech" },
  { n: 32, kind: "Grammar", title: "Reported questions, orders, requests" },
  { n: 33, kind: "Vocabulary", title: "Creating and building" },
  { n: "R11", kind: "Review", title: "Units 31–33" },
  { n: 34, kind: "Grammar", title: "Direct and indirect objects" },
  { n: 35, kind: "Grammar", title: "wish" },
  { n: 36, kind: "Vocabulary", title: "Nature and the universe" },
  { n: "R12", kind: "Review", title: "Units 34–36" },
  { n: 37, kind: "Grammar", title: "-ing and infinitive" },
  { n: 38, kind: "Grammar", title: "Both, either, neither, so, nor" },
  { n: 39, kind: "Vocabulary", title: "Laughing and crying" },
  { n: "R13", kind: "Review", title: "Units 37–39" },
  { n: 40, kind: "Grammar", title: "Connectives" },
  { n: 41, kind: "Grammar", title: "The causative" },
  { n: 42, kind: "Vocabulary", title: "Problems and solutions" },
  { n: "R14", kind: "Review", title: "Units 40–42" },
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
 * Sidebar order follows the book: Units 1–3, R1, 4–6, R2, then generated 7–42 with reviews.
 */
export const DESTINATION_PARTS: readonly DestPart[] = [
  unitPart(1, "Grammar", "Present simple, present continuous, stative verbs", 0, UNIT_1_CHAPTERS),
  unitPart(2, "Grammar", "Past simple, past continuous, used to", 1, UNIT_2_CHAPTERS),
  unitPart(3, "Vocabulary", "Fun and games", 2, UNIT_3_CHAPTERS),
  ...partsFromRestSpecs(3).filter((part) => part.id === "d1-review-1"),
  unitPart(4, "Grammar", "Present perfect simple & continuous", 3, UNIT_4_CHAPTERS),
  unitPart(5, "Grammar", "Past perfect simple & continuous", 4, UNIT_5_CHAPTERS),
  unitPart(6, "Vocabulary", "Learning and doing", 5, UNIT_6_CHAPTERS),
  ...partsFromRestSpecs(6).filter((part) => part.id !== "d1-review-1"),
  {
    id: "d1-map",
    number: "···",
    name: "Book map",
    kind: "Map",
    color: COLORS[2],
    chapters: [{ id: "d1-roadmap", label: "All units", minutes: 2, locked: false }],
  },
];

export function isDestinationUnitOpen(n: DestUnitRef["n"]): boolean {
  if (typeof n === "number") return n >= 1 && n <= DESTINATION_OPEN_THROUGH;
  if (typeof n === "string" && /^R\d+$/.test(n)) {
    const reviewNum = Number(n.slice(1));
    // Each review covers three units ending at reviewNum * 3.
    return reviewNum >= 1 && reviewNum * 3 <= DESTINATION_OPEN_THROUGH;
  }
  return false;
}

export function destinationOverviewHash(n: DestUnitRef["n"]): string {
  if (n === 3) return UNIT_3_CHAPTERS[0].id;
  if (typeof n === "number") return `d1-u${n}-overview`;
  return `d1-r${String(n).slice(1)}-overview`;
}

export const DESTINATION_TITLE = "Destination B1";
export const DESTINATION_BLURB =
  "Grammar & vocabulary course reader. Full book open: Units 1–42 plus review blocks.";
