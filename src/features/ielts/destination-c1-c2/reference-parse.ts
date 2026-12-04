/** Parse Destination C1&C2 reference PDF dumps into readable entries. */

export type RefEntry = {
  word: string;
  pos?: string;
  def: string;
  example?: string;
};

export type RefSection = {
  unit?: number;
  topic: string;
  entries: RefEntry[];
};

type PageChunk = { page: number; title?: string; body: string };

const TOPIC_UNIT: Record<string, number> = {
  Thinking: 2,
  Learning: 2,
  Change: 4,
  Technology: 4,
  Time: 6,
  Work: 6,
  Movement: 8,
  Transport: 8,
  Communication: 10,
  "The media": 10,
  Chance: 12,
  Nature: 12,
  Quantity: 14,
  Money: 14,
  Materials: 16,
  "The built environment": 16,
  Reactions: 18,
  Health: 18,
  Power: 20,
  "Social issues": 20,
  Quality: 22,
  "The arts": 22,
  Relationships: 24,
  People: 24,
  Preference: 26,
  "Leisure activities": 26,
};

const TOPICS = new Set(Object.keys(TOPIC_UNIT));

const POS = "v|n|adj|adv|phr|n phr|v phr|prep|conj|exclam|det|pron|modal|idiom|prefix|suffix";

/** Lowercase headwords only — stops the matcher eating the previous sentence. */
const ENTRY_START = new RegExp(
  `(?<![A-Za-z])([a-z][a-z'-]*(?:\\s+[a-z][a-z'-]*){0,4})\\s+\\(((?:${POS})(?:\\s*/\\s*(?:${POS}))*)\\)\\s+`,
  "g",
);

const PARTICLES =
  "up|out|in|on|off|down|over|away|back|through|about|around|for|to|with|of|into|onto|across|along|aside|apart|by|from|after|against|ahead|forward|together|round|under|upon";

const PHRASAL_HEAD = new RegExp(`^([a-z]+(?:\\s+(?:${PARTICLES})(?:\\/[a-z]+)*)+)\\s+(.+)$`, "i");

const DATABASE_TITLES =
  /Topic vocabulary database|Phrasal verbs database|Phrases, patterns and collocations database|Idioms database|Word formation database/gi;

function fixOcr(input: string): string {
  return input
    .replace(/\u00ad/g, "")
    .replace(/a\/lowed/gi, "allowed")
    .replace(/andyse/gi, "and use")
    .replace(/physicaUy/gi, "physically")
    .replace(/there'\/\//g, "there'll")
    .replace(/h\.appe\.ned/gi, "happened")
    .replace(/colle\.ge/gi, "college")
    .replace(/university\.or/gi, "university or")
    .replace(/res1gnat1on/gi, "resignation")
    .replace(/\b1n\b/g, "in")
    .replace(/\(adjl\b/gi, "(adj)")
    .replace(/\(nl\b/gi, "(n)")
    .replace(/\(advl\b/gi, "(adv)")
    .replace(/\(vl\b/gi, "(v)")
    .replace(/backup In\)/gi, "backup (n)")
    .replace(/Or\s+(Wilson)\b/g, "Dr $1")
    .replace(/([a-z])7\b/g, "$1?")
    .replace(/(^|:\s+|[.!?]\s+)\/\s*(?=[A-Za-z])/g, "$1I ")
    .replace(/:\s*\/\s*/g, ": I ")
    .replace(/\s+/g, " ")
    .trim();
}

function flattenPages(pages: PageChunk[]): string {
  return pages
    .map((page) => page.body)
    .join("\n")
    .replace(DATABASE_TITLES, "")
    .replace(/-{5,}­?/g, "\n")
    .replace(/\u00ad/g, "");
}

function splitDefExample(rest: string): { def: string; example: string } {
  const cleaned = fixOcr(rest).replace(/:$/, "");
  const match = cleaned.match(/^(.*?):\s+(.+)$/);
  if (!match) return { def: cleaned, example: "" };
  return { def: fixOcr(match[1]), example: fixOcr(match[2]) };
}

function repairPosTags(text: string): string {
  return text.replace(/\((adj|n|v|adv|phr|n phr|v phr)(?=\s+[a-z])/gi, "($1)");
}

function cleanHeadword(raw: string): string {
  const tokens = raw
    .split(/\s+/)
    .map((token) => token.replace(/^[^a-z]+|[^a-z-]+$/gi, "").toLowerCase())
    .filter((token) => /^[a-z]+(?:-[a-z]+)?$/.test(token));
  if (tokens.length === 0) return raw.split(/\s+/).at(-1)?.toLowerCase() ?? raw;
  // Keep short multi-word heads (distance learning) but drop sentence leftovers.
  return tokens.length <= 3 ? tokens.join(" ") : tokens.at(-1)!;
}

function parsePosEntries(text: string): RefEntry[] {
  const fixed = fixOcr(repairPosTags(text.replace(/\n/g, " ")));
  ENTRY_START.lastIndex = 0;
  const matches = [...fixed.matchAll(ENTRY_START)];
  const entries: RefEntry[] = [];

  for (let i = 0; i < matches.length; i++) {
    const match = matches[i];
    const start = (match.index ?? 0) + match[0].length;
    const end = i + 1 < matches.length ? (matches[i + 1].index ?? fixed.length) : fixed.length;
    const { def, example } = splitDefExample(fixed.slice(start, end));
    if (!def || def.length < 3) continue;
    // Quote/OCR bleed can glue the previous example onto the headword.
    const word = cleanHeadword(match[1]);
    if (!word) continue;
    entries.push({
      word,
      pos: match[2].replace(/\s+/g, " "),
      def,
      example: example || undefined,
    });
  }

  return entries;
}

function joinWrappedLines(
  lines: string[],
  isNewEntry: (line: string, previous: string) => boolean,
): string[] {
  const joined: string[] = [];
  for (const line of lines) {
    if (!joined.length) {
      joined.push(line);
      continue;
    }
    const previous = joined[joined.length - 1];
    if (isNewEntry(line, previous)) joined.push(line);
    else joined[joined.length - 1] += ` ${line}`;
  }
  return joined;
}

function cleanSourceLines(pages: PageChunk[]): string[] {
  return flattenPages(pages)
    .split(/\n/)
    .map((line) => line.trim())
    .filter((line) => line && !/^\d{3}$/.test(line) && !/^-{3,}/.test(line) && line !== "-");
}

export function parseTopicVocabulary(pages: PageChunk[]): RefSection[] {
  const lines = cleanSourceLines(pages);
  const chunks: Array<{ type: "topic" | "text"; value: string }> = [];

  for (const line of lines) {
    if (/^Unit\s+\d+$/i.test(line)) continue;
    if (TOPICS.has(line)) {
      chunks.push({ type: "topic", value: line });
      continue;
    }
    const last = chunks[chunks.length - 1];
    if (!last || last.type !== "text") chunks.push({ type: "text", value: line });
    else last.value += ` ${line}`;
  }

  const sections: RefSection[] = [];
  let current: RefSection | null = null;

  for (const chunk of chunks) {
    if (chunk.type === "topic") {
      current = {
        unit: TOPIC_UNIT[chunk.value],
        topic: chunk.value,
        entries: [],
      };
      sections.push(current);
      continue;
    }
    if (!current) continue;
    current.entries.push(...parsePosEntries(chunk.value));
  }

  return sections.filter((section) => section.entries.length > 0);
}

const PHRASAL_VERB_START =
  /^(add|answer|ask|back|black|blow|break|bring|burn|call|carry|catch|check|clear|close|come|count|cover|cross|cut|deal|die|do|draw|drop|eat|end|face|fall|figure|fill|find|get|give|go|grow|hand|hang|head|help|hold|join|keep|kick|knock|lay|leave|let|lie|line|live|lock|look|make|mess|miss|move|note|open|opt|pack|pass|pay|pick|play|plug|point|press|pull|push|put|read|rely|ring|rule|run|save|see|send|set|settle|show|shut|sit|slow|sort|speak|split|spread|stand|stick|stop|sum|switch|take|talk|tell|think|throw|try|turn|use|wait|wake|walk|warm|wash|watch|wear|win|wipe|work|write|zip)\b/i;

export function parsePhrasalVerbs(pages: PageChunk[]): RefSection[] {
  const lines = cleanSourceLines(pages);
  const blocks = joinWrappedLines(
    lines,
    (line) => PHRASAL_HEAD.test(line) && PHRASAL_VERB_START.test(line),
  );
  const entries: RefEntry[] = [];

  for (const block of blocks) {
    const fixed = fixOcr(block);
    const match = fixed.match(PHRASAL_HEAD);
    if (!match) continue;
    const { def, example } = splitDefExample(match[2]);
    if (!def) continue;
    entries.push({
      word: fixOcr(match[1].toLowerCase()),
      def,
      example: example || undefined,
    });
  }

  return [{ topic: "Phrasal verbs", entries }];
}

export function parseIdioms(pages: PageChunk[]): RefSection[] {
  const lines = cleanSourceLines(pages);
  const blocks = joinWrappedLines(lines, (line, previous) => {
    if (!/[.!?]$/.test(previous)) return false;
    return /^(?:a |an |the |be |have |get |go |keep |make |take |give |put |once |when |if |it's |it is |you |your |don't |do not |not |there's |there is )/i.test(
      line,
    );
  });

  const entries: RefEntry[] = [];
  for (const block of blocks) {
    const fixed = fixOcr(block);
    const match = fixed.match(
      /^(.+?)\s+((?:used for|someone|something|a very|a place|a feeling|an amount|the fact|the process|the feeling|the idea|the particular|not |to |if |when |very ).+)$/i,
    );
    if (!match) continue;
    const { def, example } = splitDefExample(match[2]);
    entries.push({
      word: fixOcr(match[1]),
      def,
      example: example || undefined,
    });
  }

  return [{ topic: "Idioms", entries }];
}

export function parsePhrases(pages: PageChunk[]): RefSection[] {
  const lines = cleanSourceLines(pages).filter((line) => !/^I+\s*Phrases/i.test(line));
  const blocks = joinWrappedLines(lines, (line, previous) => {
    const head = line.match(/^([a-z][a-z'-]{1,24})\b/i);
    if (!head || head[1].length < 3) return false;
    if (/^(?:and|the|for|with|from|into|about|have|take|your|sth|sb)\b/i.test(line)) return false;
    // New lemma rows usually begin after a comma-heavy collocation line.
    return /[,)]$/.test(previous) || /\b(?:etc|sth|sb)\b/i.test(previous);
  });

  const entries: RefEntry[] = [];
  for (const block of blocks) {
    const fixed = fixOcr(block);
    const match = fixed.match(/^([A-Za-z][A-Za-z'-]{1,24})\s+(.+)$/);
    if (!match) continue;
    entries.push({ word: match[1].toLowerCase(), def: fixOcr(match[2]) });
  }

  // Ensure early alphabet rows (about/access/…) survive OCR banner glue.
  if (!entries.some((entry) => entry.word === "about")) {
    const flat = fixOcr(lines.join(" "));
    const about = flat.match(/\babout\s+(partly\/mainly\/all about.+?)(?=\s+access\b)/i);
    const access = flat.match(/\baccess\s+(\(have\/gain\/provide\).+?)(?=\s+account\b)/i);
    const account = flat.match(/\baccount\s+(account for.+?)(?=\s+act\b)/i);
    const act = flat.match(/\bact\s+(act in good.+?)(?=\s+age\b)/i);
    const prepend: RefEntry[] = [];
    if (about) prepend.push({ word: "about", def: fixOcr(about[1]) });
    if (access) prepend.push({ word: "access", def: fixOcr(access[1]) });
    if (account) prepend.push({ word: "account", def: fixOcr(account[1]) });
    if (act) prepend.push({ word: "act", def: fixOcr(act[1]) });
    entries.unshift(...prepend);
  }

  const byWord = new Map<string, RefEntry>();
  for (const entry of entries) {
    // Drop mid-line OCR fragments such as "wheelchair access account…"
    if (/^access account\b/i.test(entry.def)) continue;
    const previous = byWord.get(entry.word);
    if (!previous || entry.def.length > previous.def.length) byWord.set(entry.word, entry);
  }

  return [{ topic: "Phrases, patterns and collocations", entries: [...byWord.values()] }];
}

export function parseWordFormation(pages: PageChunk[]): RefSection[] {
  const lines = cleanSourceLines(pages).filter((line) => line !== "I");
  const blocks = joinWrappedLines(lines, (line) => /^[a-z][a-z-]{2,24}\s+[a-z(]/i.test(line));

  const entries: RefEntry[] = [];
  for (const block of blocks) {
    const fixed = fixOcr(block);
    const match = fixed.match(/^([A-Za-z][A-Za-z-]*)\s+(.+)$/);
    if (!match) continue;
    entries.push({ word: match[1], def: fixOcr(match[2]) });
  }

  return [{ topic: "Word formation", entries }];
}
