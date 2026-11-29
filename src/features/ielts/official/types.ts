import type { Choice, Paragraph, Task1Visual } from "../mock/types";

export type OfficialSkill = "listening" | "reading" | "writing" | "speaking";

export interface TfItem {
  n: number;
  text: string;
  answer: "TRUE" | "FALSE" | "NOT GIVEN" | "YES" | "NO";
  why: string;
}

export interface McqItem {
  n: number;
  text: string;
  options: Choice[];
  answer: string;
  why: string;
}

export interface MatchItem {
  n: number;
  text: string;
  answer: string;
  why: string;
}

export type NoteItem =
  | { kind: "text"; text: string }
  | {
      kind: "gap";
      n: number;
      /** Sentence or bullet containing "____" where the input sits. */
      text: string;
      answer: string[];
      why: string;
    };

export interface NoteSection {
  heading?: string;
  lead?: string;
  items: NoteItem[];
}

export interface GapDef {
  n: number;
  /** Accepted spellings (for text gaps) or single choice key in a 1-element array (for word-bank gaps). */
  answer: string[];
  why: string;
}

export type OfficialGroup =
  | {
      kind: "tf";
      mode: "TFNG" | "YNNG";
      title: string;
      instructions: string;
      questions: TfItem[];
    }
  | {
      kind: "mcq";
      title: string;
      instructions: string;
      heading?: string;
      questions: McqItem[];
    }
  | {
      kind: "mcq2";
      title: string;
      instructions: string;
      numbers: [number, number];
      prompt: string;
      options: Choice[];
      /** Two option keys, marked in either order. */
      answers: [string, string];
      why: string;
    }
  | {
      kind: "match";
      title: string;
      instructions: string;
      boxTitle?: string;
      choices: Choice[];
      hideChoicesBox?: boolean;
      flowChart?: boolean;
      questionsHeading?: string;
      imageSrc?: string;
      imageAlt?: string;
      questions: MatchItem[];
    }
  | {
      kind: "notes";
      title: string;
      instructions: string;
      limit: string;
      heading?: string;
      flowChart?: boolean;
      sections: NoteSection[];
    }
  | {
      kind: "table";
      title: string;
      instructions: string;
      limit: string;
      caption: string;
      columns: string[];
      /** Cell strings may contain `{{1}}`, `{{2}}`... placeholders and `\n` line breaks. */
      rows: string[][];
      gaps: GapDef[];
    }
  | {
      kind: "summary";
      title: string;
      instructions: string;
      limit?: string;
      heading: string;
      /** Paragraphs containing `{{18}}`, `{{19}}`... placeholders. */
      paragraphs: string[];
      /** Present when candidates pick letters A–I from a word bank rather than typing words. */
      choices?: Choice[];
      gaps: GapDef[];
    };

export interface ListeningPart {
  part: 1 | 2 | 3 | 4;
  title: string;
  /** Start offset in seconds inside the full test recording. */
  audioStartSec: number;
  groups: OfficialGroup[];
  transcript: { speaker?: string; text: string }[];
}

export interface OfficialListening {
  audioSrc: string;
  durationMinutes: number;
  parts: ListeningPart[];
}

export interface OfficialPassage {
  title: string;
  subtitle?: string;
  paragraphs: Paragraph[];
  footnotes?: string[];
  groups: OfficialGroup[];
}

export interface OfficialReading {
  passages: OfficialPassage[];
}

export interface OfficialWritingSample {
  band: string;
  essay: string;
  examinerComment: string;
  exampleOverview?: string;
}

export type OfficialTask1Visual =
  Task1Visual | { kind: "image"; src: string; alt: string; caption?: string };

export interface OfficialWriting {
  task1: {
    prompt: string;
    visual: OfficialTask1Visual;
    modelAnswer: string;
    candidateSample?: OfficialWritingSample;
    checklist?: string[];
  };
  task2: {
    prompt: string;
    ideas: string[];
    modelAnswer: string;
    candidateSample?: OfficialWritingSample;
    checklist?: string[];
  };
}

export interface OfficialSpeaking {
  part1: { topic: string; questions: string[] }[];
  part2: { cue: string; bullets: string[]; followUp?: string };
  part3: { topic: string; questions: string[] }[];
}

export interface OfficialPaper {
  slug: string;
  book: string;
  testNumber: number;
  title: string;
  subtitle: string;
  listening: OfficialListening;
  reading: OfficialReading;
  writing: OfficialWriting;
  speaking: OfficialSpeaking;
}

/** Standard IELTS Academic Listening raw-score (out of 40) to band conversion. */
const LISTENING_BANDS: [number, number][] = [
  [39, 9],
  [37, 8.5],
  [35, 8],
  [32, 7.5],
  [30, 7],
  [26, 6.5],
  [23, 6],
  [18, 5.5],
  [16, 5],
  [13, 4.5],
  [10, 4],
  [8, 3.5],
  [6, 3],
  [4, 2.5],
];

/** Standard IELTS Academic Reading raw-score (out of 40) to band conversion. */
const READING_BANDS: [number, number][] = [
  [39, 9],
  [37, 8.5],
  [35, 8],
  [33, 7.5],
  [30, 7],
  [27, 6.5],
  [23, 6],
  [19, 5.5],
  [15, 5],
  [13, 4.5],
  [10, 4],
  [8, 3.5],
  [6, 3],
  [4, 2.5],
];

export function listeningBandFromRaw(raw: number): number {
  for (const [min, band] of LISTENING_BANDS) if (raw >= min) return band;
  return 2;
}

export function readingBandFromRaw(raw: number): number {
  for (const [min, band] of READING_BANDS) if (raw >= min) return band;
  return 2;
}

/** Question numbers belonging to a single group, in ascending order. */
export function numbersOfGroup(group: OfficialGroup): number[] {
  switch (group.kind) {
    case "tf":
    case "mcq":
    case "match":
      return group.questions.map((q) => q.n);
    case "mcq2":
      return [...group.numbers];
    case "notes":
      return group.sections.flatMap((s) =>
        s.items
          .filter((i): i is Extract<NoteItem, { kind: "gap" }> => i.kind === "gap")
          .map((i) => i.n),
      );
    case "table":
    case "summary":
      return group.gaps.map((g) => g.n);
  }
}
