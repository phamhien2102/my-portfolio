import { OFFICIAL_PAPERS } from "../official/data";
import type { ListeningPart, OfficialGroup, OfficialPaper } from "../official/types";

export type PracticeMode = "shadowing" | "dictation";
export type DictationSubmode = "cloze" | "sentence";
export type SentenceInputMode = "plain" | "underscore";
export type ClozeDifficulty = "exam" | "standard" | "hard";
export type ShadowVisibility = "full" | "keywords" | "initials" | "blind";

export interface PracticeTurn {
  index: number;
  speaker?: string;
  text: string;
  wordCount: number;
  /** Official gap-fill words from this Part that appear inside this turn. */
  examKeys: string[];
  /** Proportional position (0..1) inside the spoken dialogue of this part, weighted by character length. */
  estProgress: number;
}

export interface PracticeUnit {
  id: string;
  paperSlug: string;
  book: string;
  bookShort: string;
  testNumber: number;
  paperTitle: string;
  partNumber: 1 | 2 | 3 | 4;
  partKind: string;
  partTitle: string;
  audioSrc: string;
  audioStartSec: number;
  /** Next part's start offset in seconds, or null for Part 4 (uses audio file duration). */
  nextPartStartSec: number | null;
  turns: PracticeTurn[];
  totalWords: number;
  examAnswers: string[];
}

const STOPWORDS = new Set([
  "a",
  "an",
  "the",
  "and",
  "or",
  "but",
  "if",
  "so",
  "as",
  "at",
  "by",
  "for",
  "in",
  "of",
  "on",
  "to",
  "up",
  "is",
  "am",
  "are",
  "was",
  "were",
  "be",
  "been",
  "being",
  "do",
  "does",
  "did",
  "have",
  "has",
  "had",
  "he",
  "she",
  "it",
  "we",
  "they",
  "you",
  "i",
  "me",
  "him",
  "her",
  "us",
  "them",
  "my",
  "your",
  "his",
  "its",
  "our",
  "their",
  "this",
  "that",
  "these",
  "those",
  "oh",
  "ok",
  "okay",
  "uh",
  "huh",
  "um",
  "mm",
  "mmm",
  "er",
  "ah",
  "well",
  "yes",
  "yeah",
  "no",
  "not",
  "just",
  "very",
  "too",
  "also",
  "with",
  "from",
  "into",
  "out",
  "about",
  "there",
  "here",
  "what",
  "when",
  "where",
  "who",
  "which",
  "how",
  "why",
  "can",
  "could",
  "would",
  "should",
  "will",
  "may",
  "might",
  "must",
  "i'm",
  "i'd",
  "i'll",
  "i've",
  "it's",
  "that's",
  "there's",
  "you're",
  "you'd",
  "you'll",
  "we're",
  "we've",
  "we'd",
  "they're",
  "don't",
  "doesn't",
  "didn't",
  "isn't",
  "aren't",
  "wasn't",
  "weren't",
  "won't",
  "can't",
  "couldn't",
  "wouldn't",
  "haven't",
  "hasn't",
]);

const NUMBER_WORDS: Record<string, string> = {
  zero: "0",
  one: "1",
  two: "2",
  three: "3",
  four: "4",
  five: "5",
  six: "6",
  seven: "7",
  eight: "8",
  nine: "9",
  ten: "10",
  eleven: "11",
  twelve: "12",
  thirteen: "13",
  fourteen: "14",
  fifteen: "15",
  sixteen: "16",
  seventeen: "17",
  eighteen: "18",
  nineteen: "19",
  twenty: "20",
  thirty: "30",
  forty: "40",
  fifty: "50",
  sixty: "60",
  seventy: "70",
  eighty: "80",
  ninety: "90",
  hundred: "100",
};

const DIGITS_TO_WORD: Record<string, string> = Object.fromEntries(
  Object.entries(NUMBER_WORDS).map(([word, num]) => [num, word]),
);

const PART_KINDS: Record<1 | 2 | 3 | 4, string> = {
  1: "Everyday Dialogue",
  2: "Everyday Monologue",
  3: "Academic Discussion",
  4: "Academic Lecture",
};

/** Normalizes apostrophes, diacritics, and surrounding symbols for forgiving word matching. */
export function normalizeWord(raw: string): string {
  return raw
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u2018\u2019\u02bc`]/g, "'")
    .toLowerCase()
    .replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, "");
}

export function isContentWord(raw: string): boolean {
  const clean = normalizeWord(raw);
  if (!clean) return false;
  if (/\d/.test(clean)) return true;
  if (clean.length <= 2) return false;
  return !STOPWORDS.has(clean);
}

/** Forgiving word equality used by both Cloze blanks and Sentence Dictation diffing. */
export function isWordMatch(typed: string, expected: string): boolean {
  const a = normalizeWord(typed.trim());
  const b = normalizeWord(expected.trim());
  if (!a || !b) return false;
  if (a === b) return true;
  if (NUMBER_WORDS[a] && NUMBER_WORDS[a] === b) return true;
  if (DIGITS_TO_WORD[a] && DIGITS_TO_WORD[a] === b) return true;
  // Accept hyphenless match for compound words if user typed solid or without hyphen
  if (b.includes("-") && a === b.replace(/-/g, "")) return true;
  return false;
}

function collectGroupGapWords(groups: OfficialGroup[]): string[] {
  const rawAnswers: string[] = [];
  for (const g of groups) {
    if (g.kind === "notes") {
      for (const s of g.sections) {
        for (const item of s.items) {
          if (item.kind === "gap" && item.answer[0]) rawAnswers.push(item.answer[0]);
        }
      }
    } else if (g.kind === "table") {
      for (const gap of g.gaps) {
        if (gap.answer[0]) rawAnswers.push(gap.answer[0]);
      }
    } else if (g.kind === "summary" && !g.choices) {
      for (const gap of g.gaps) {
        if (gap.answer[0]) rawAnswers.push(gap.answer[0]);
      }
    }
  }

  const seen = new Set<string>();
  const result: string[] = [];
  for (const ans of rawAnswers) {
    const trimmed = ans.trim();
    const norm = normalizeWord(trimmed);
    if (!norm || (norm.length === 1 && !/\d/.test(norm))) continue;
    if (seen.has(norm)) continue;
    seen.add(norm);
    result.push(trimmed);
  }
  return result;
}

function shortBookName(book: string): string {
  const m = /(\d+)$/.exec(book.trim());
  return m ? `AP ${m[1]}` : book;
}

function countWords(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter((t) => /[a-zA-Z0-9]/.test(t)).length;
}

function buildUnit(paper: OfficialPaper, part: ListeningPart, partIndex: number): PracticeUnit {
  const nextPart = paper.listening.parts[partIndex + 1];
  const examAnswers = collectGroupGapWords(part.groups);

  // Individual normalized tokens from official gap answers so multi-word answers highlight too
  const examTokenMap = new Map<string, string>();
  for (const ans of examAnswers) {
    for (const partWord of ans.split(/\s+/)) {
      const n = normalizeWord(partWord);
      if (n && (n.length >= 3 || /\d/.test(n)) && !STOPWORDS.has(n)) {
        if (!examTokenMap.has(n)) examTokenMap.set(n, partWord);
      }
    }
  }

  const charLengths = part.transcript.map((t) => Math.max(12, t.text.length));
  const totalChars = charLengths.reduce((sum, n) => sum + n, 0) || 1;
  let cumulative = 0;

  let totalWords = 0;
  const turns: PracticeTurn[] = part.transcript.map((line, index) => {
    const estProgress = cumulative / totalChars;
    cumulative += charLengths[index];
    const wc = countWords(line.text);
    totalWords += wc;

    const matchedKeys: string[] = [];
    const seenKeys = new Set<string>();
    for (const token of line.text.split(/\s+/)) {
      const n = normalizeWord(token);
      if (n && examTokenMap.has(n) && !seenKeys.has(n)) {
        seenKeys.add(n);
        matchedKeys.push(examTokenMap.get(n)!);
      }
    }

    return {
      index,
      speaker: line.speaker,
      text: line.text,
      wordCount: wc,
      examKeys: matchedKeys,
      estProgress,
    };
  });

  return {
    id: `${paper.slug}:p${part.part}`,
    paperSlug: paper.slug,
    book: paper.book,
    bookShort: shortBookName(paper.book),
    testNumber: paper.testNumber,
    paperTitle: paper.title,
    partNumber: part.part,
    partKind: PART_KINDS[part.part],
    partTitle: part.title,
    audioSrc: paper.listening.audioSrc,
    audioStartSec: part.audioStartSec,
    nextPartStartSec: nextPart ? nextPart.audioStartSec : null,
    turns,
    totalWords,
    examAnswers,
  };
}

export const PRACTICE_UNITS: readonly PracticeUnit[] = OFFICIAL_PAPERS.flatMap((paper) =>
  paper.listening.parts.map((part, idx) => buildUnit(paper, part, idx)),
);

export function findPracticeUnit(paperSlug: string, partNumber: number): PracticeUnit {
  return (
    PRACTICE_UNITS.find((u) => u.paperSlug === paperSlug && u.partNumber === partNumber) ??
    PRACTICE_UNITS[0]
  );
}

/**
 * Estimates a turn's audio timestamp inside a part when the user hasn't pinned a manual cue yet.
 * IELTS parts start with ~32s of instructions and end with ~28s of answer-checking silence.
 */
export function estimateTurnAudioSec(
  unit: PracticeUnit,
  turnIndex: number,
  partEndSec: number,
): number {
  const turn = unit.turns[turnIndex];
  if (!turn) return unit.audioStartSec;
  const span = Math.max(60, partEndSec - unit.audioStartSec);
  const introPad = Math.min(32, span * 0.1);
  const outroPad = Math.min(28, span * 0.09);
  const spokenSpan = Math.max(30, span - introPad - outroPad);
  return Math.round(unit.audioStartSec + introPad + turn.estProgress * spokenSpan);
}

/* ---- Cloze / Keyword Dictation Tokenizer ------------------------------------------ */

export type ClozeSegment =
  | { kind: "text"; value: string }
  | {
      kind: "blank";
      blankId: string;
      turnIndex: number;
      answer: string;
      prefix: string;
      suffix: string;
      isExamKey: boolean;
    };

export type ClozeMaskCell = { ch: string; kind: "typed" | "slot" | "hint" };
export type SentenceMaskCell = { ch: string; kind: "typed" | "slot" | "hint" | "fixed" };

/** Pure number tokens (`120`, `1.5`, `1,000`) — first-letter hints would spoil the whole answer. */
function isNumericClozeAnswer(answer: string): boolean {
  return /^\d+(?:[.,]\d+)*$/.test(answer);
}

/**
 * Fill-as-you-type mask: empty slots are `_`; typed chars replace them left-to-right.
 * With first-letter hints, position 0 shows the answer's first letter until the user types over it
 * (skipped for numeric answers so digits aren't spoiled).
 */
export function buildClozeMask(
  typed: string,
  answer: string,
  firstLetterHints: boolean,
): ClozeMaskCell[] {
  const len = Math.max(1, answer.length);
  const hintFirst =
    firstLetterHints && Boolean(answer[0]) && !isNumericClozeAnswer(answer);
  const cells: ClozeMaskCell[] = [];
  for (let i = 0; i < len; i++) {
    if (i < typed.length) cells.push({ ch: typed[i]!, kind: "typed" });
    else if (hintFirst && i === 0) cells.push({ ch: answer[0]!, kind: "hint" });
    else cells.push({ ch: "_", kind: "slot" });
  }
  return cells;
}

/**
 * Full-sentence underscore mask: spaces/punct stay visible; letters/digits are `_`
 * (optional first-letter hints). Typed chars replace template cells left-to-right.
 */
export function buildSentenceMask(
  expected: string,
  typed: string,
  withInitials: boolean,
): SentenceMaskCell[] {
  const template: Array<{ ch: string; kind: "slot" | "hint" | "fixed" }> = [];
  for (const chunk of expected.split(/(\s+)/)) {
    if (!chunk) continue;
    if (/^\s+$/.test(chunk)) {
      for (const ch of chunk) template.push({ ch, kind: "fixed" });
      continue;
    }
    const { prefix, core, suffix } = splitPunctuation(chunk);
    for (const ch of prefix) template.push({ ch, kind: "fixed" });
    let sawLetter = false;
    for (const ch of core) {
      if (/[a-zA-Z0-9]/.test(ch)) {
        if (withInitials && !sawLetter) {
          template.push({ ch, kind: "hint" });
          sawLetter = true;
        } else {
          template.push({ ch: "_", kind: "slot" });
          sawLetter = true;
        }
      } else {
        template.push({ ch, kind: "fixed" });
      }
    }
    for (const ch of suffix) template.push({ ch, kind: "fixed" });
  }

  const cells: SentenceMaskCell[] = [];
  const len = Math.max(template.length, typed.length);
  for (let i = 0; i < len; i++) {
    if (i < typed.length) {
      cells.push({ ch: typed[i]!, kind: "typed" });
    } else {
      const t = template[i]!;
      cells.push({ ch: t.ch, kind: t.kind });
    }
  }
  return cells;
}

function splitPunctuation(rawToken: string): { prefix: string; core: string; suffix: string } {
  // Keep currency symbols (£, $, €) in prefix so learners only type the number/word itself
  const m = /^([^a-zA-Z0-9]*)([a-zA-Z0-9]+(?:['’.-][a-zA-Z0-9]+)*)([^a-zA-Z0-9]*)$/.exec(rawToken);
  if (!m) return { prefix: "", core: rawToken, suffix: "" };
  return { prefix: m[1], core: m[2], suffix: m[3] };
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function buildTurnCloze(
  unit: PracticeUnit,
  turn: PracticeTurn,
  difficulty: ClozeDifficulty,
): ClozeSegment[] {
  const examNormSet = new Set<string>();
  for (const ans of unit.examAnswers) {
    for (const w of ans.split(/\s+/)) {
      const n = normalizeWord(w);
      if (n && (n.length >= 3 || /\d/.test(n)) && !STOPWORDS.has(n)) examNormSet.add(n);
    }
  }

  const rawParts = turn.text.split(/(\s+)/);
  const segments: ClozeSegment[] = [];
  let wordCounter = 0;
  let lastWasBlank = false;

  for (const chunk of rawParts) {
    if (!chunk) continue;
    if (/^\s+$/.test(chunk)) {
      segments.push({ kind: "text", value: chunk });
      continue;
    }

    const { prefix, core, suffix } = splitPunctuation(chunk);
    const norm = normalizeWord(core);
    if (!norm) {
      segments.push({ kind: "text", value: chunk });
      continue;
    }

    const idx = wordCounter++;
    const isExam = examNormSet.has(norm);
    const isNumber = /\d/.test(norm);
    const content = isContentWord(core);
    const seed = hashSeed(`${unit.id}:${turn.index}:${idx}:${norm}`) % 100;

    let makeBlank = false;
    if (isExam) {
      makeBlank = true;
    } else if (difficulty === "exam") {
      // Exam-focus: exam keys + numbers + ~18% of high-value 6+ letter academic words (avoid adjacent blanks)
      if (!lastWasBlank && (isNumber || (content && norm.length >= 6 && seed < 26))) {
        makeBlank = true;
      }
    } else if (difficulty === "standard") {
      if (!lastWasBlank && content && (isNumber || (norm.length >= 4 && seed < 48))) {
        makeBlank = true;
      }
    } else {
      // hard: ~62% of content words + occasional longer function words
      if ((content && seed < 72) || (!lastWasBlank && norm.length >= 5 && seed < 45)) {
        makeBlank = true;
      }
    }

    if (makeBlank) {
      lastWasBlank = true;
      segments.push({
        kind: "blank",
        blankId: `${turn.index}:${idx}`,
        turnIndex: turn.index,
        answer: core,
        prefix,
        suffix,
        isExamKey: isExam,
      });
    } else {
      lastWasBlank = false;
      segments.push({ kind: "text", value: chunk });
    }
  }

  return segments;
}

/* ---- Full-Sentence Dictation Word Diff (LCS Alignment) ---------------------------- */

export type DiffToken =
  | { kind: "match"; expected: string; typed: string }
  | { kind: "missing"; expected: string }
  | { kind: "extra"; typed: string };

export interface SentenceDiffResult {
  tokens: DiffToken[];
  matched: number;
  total: number;
  accuracyPct: number;
}

function extractWords(text: string): string[] {
  return text
    .trim()
    .split(/\s+/)
    .map((t) => splitPunctuation(t).core)
    .filter((w) => normalizeWord(w).length > 0);
}

export function diffSentence(expectedText: string, typedText: string): SentenceDiffResult {
  const exp = extractWords(expectedText);
  const typ = extractWords(typedText);
  const n = exp.length;
  const m = typ.length;

  if (n === 0) {
    return { tokens: [], matched: 0, total: 0, accuracyPct: 100 };
  }

  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      if (isWordMatch(typ[j], exp[i])) {
        dp[i][j] = 1 + dp[i + 1][j + 1];
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const tokens: DiffToken[] = [];
  let i = 0;
  let j = 0;
  let matched = 0;
  while (i < n && j < m) {
    if (isWordMatch(typ[j], exp[i])) {
      tokens.push({ kind: "match", expected: exp[i], typed: typ[j] });
      matched++;
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      tokens.push({ kind: "missing", expected: exp[i] });
      i++;
    } else {
      tokens.push({ kind: "extra", typed: typ[j] });
      j++;
    }
  }
  while (i < n) {
    tokens.push({ kind: "missing", expected: exp[i++] });
  }
  while (j < m) {
    tokens.push({ kind: "extra", typed: typ[j++] });
  }

  const accuracyPct = Math.round((matched / n) * 100);
  return { tokens, matched, total: n, accuracyPct };
}

/** First-letter skeleton hint for Sentence Dictation & Initials Shadowing (`sailing` -> `s______`). */
export function toInitialsHint(text: string): string {
  return text
    .split(/(\s+)/)
    .map((chunk) => {
      if (/^\s+$/.test(chunk) || !chunk) return chunk;
      const { prefix, core, suffix } = splitPunctuation(chunk);
      const norm = normalizeWord(core);
      if (!norm) return chunk;
      if (core.length <= 1) return chunk;
      const masked = core[0] + core.slice(1).replace(/[a-zA-Z0-9]/g, "_");
      return `${prefix}${masked}${suffix}`;
    })
    .join("");
}

/* ---- Shadowing Prosody & Visibility Tokens ---------------------------------------- */

export interface ShadowWordToken {
  raw: string;
  display: string;
  isContent: boolean;
  isExamKey: boolean;
  masked: boolean;
  pauseAfter: "short" | "long" | null;
}

export function buildShadowTokens(
  unit: PracticeUnit,
  turn: PracticeTurn,
  visibility: ShadowVisibility,
  showProsody: boolean,
): ShadowWordToken[] {
  const examSet = new Set<string>();
  for (const ans of unit.examAnswers) {
    for (const w of ans.split(/\s+/)) {
      const n = normalizeWord(w);
      if (n && (n.length >= 3 || /\d/.test(n)) && !STOPWORDS.has(n)) examSet.add(n);
    }
  }

  const words = turn.text.trim().split(/\s+/).filter(Boolean);
  return words.map((raw, idx) => {
    const { prefix, core, suffix } = splitPunctuation(raw);
    const norm = normalizeWord(core);
    const content = isContentWord(core);
    const isExamKey = Boolean(norm && examSet.has(norm));

    let pauseAfter: "short" | "long" | null = null;
    if (showProsody && idx < words.length - 1) {
      if (/[.?!]/.test(suffix)) pauseAfter = "long";
      else if (/[,;:—–]/.test(suffix) || raw === "—") pauseAfter = "short";
    }

    if (!norm) {
      return {
        raw,
        display: raw,
        isContent: false,
        isExamKey: false,
        masked: false,
        pauseAfter,
      };
    }

    if (visibility === "keywords" && !content && !isExamKey) {
      return {
        raw,
        display: `${prefix}${"·".repeat(Math.min(4, Math.max(2, core.length)))}${suffix}`,
        isContent: false,
        isExamKey: false,
        masked: true,
        pauseAfter,
      };
    }

    if (visibility === "initials") {
      const skel = core.length <= 1 ? core : core[0] + core.slice(1).replace(/[a-zA-Z0-9]/g, "_");
      return {
        raw,
        display: `${prefix}${skel}${suffix}`,
        isContent: content,
        isExamKey,
        masked: true,
        pauseAfter,
      };
    }

    return {
      raw,
      display: raw,
      isContent: content,
      isExamKey,
      masked: visibility === "blind",
      pauseAfter,
    };
  });
}
