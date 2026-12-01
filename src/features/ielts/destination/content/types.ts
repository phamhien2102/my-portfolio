import type { ChoiceItem, GapItem } from "../drills";

export type UnitKind = "Grammar" | "Vocabulary" | "Review";

export type LessonBlock =
  | { type: "lead"; text: string }
  | { type: "goals"; items: readonly string[] }
  | { type: "ul"; items: readonly string[] }
  | { type: "p"; text: string }
  | { type: "callout"; text: string }
  | {
      type: "table";
      caption?: string;
      headers: readonly string[];
      rows: readonly (readonly string[])[];
    }
  | { type: "choice"; title: string; items: readonly ChoiceItem[] }
  | { type: "gap"; title: string; items: readonly GapItem[] };

export interface ChapterSpec {
  id: string;
  label: string;
  minutes: number;
  title: string;
  blocks: readonly LessonBlock[];
  workbookLetters?: string;
}

export interface UnitSpec {
  key: number | string;
  kind: UnitKind;
  name: string;
  chapters: readonly ChapterSpec[];
}
