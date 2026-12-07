/** Data for Cambridge Vocab · Unit 21 (Language building 1). */

export const UNIT_21_SECTION_TITLES = {
  usingDictionary: "Using a dictionary",
  wordFamilies: "Word families",
} as const;

// ------------------------------
// 1.1 / Personal dictionary questions
// ------------------------------

export const UNIT_21_EX_1_1_TYPE_OPTIONS = [
  "English — English",
  "English — your language",
  "your language -> English",
] as const;

export const UNIT_21_EX_1_1_WHEN_OPTIONS = [
  "Only in class",
  "Only at home",
  "At home and in class",
] as const;

export const UNIT_21_EX_1_1_WHICH_TRUE_OPTIONS = [
  "I look up every word I don't know.",
  "only use my dictionary to check words after I have done an exercise.",
  "I've got a dictionary, but I rarely use it.",
] as const;

// ------------------------------
// 1.3 / Dictionary organisation checklist
// ------------------------------

export const UNIT_21_EX_1_3_QUESTIONS = [
  "How can you tell whether the word is a noun/verb/adjective etc.?",
  "How does it tell you the pronunciation of the word?",
  "Does it give you other words in the same family?",
  "Does it give you example sentences?",
  "Does it tell you whether a word is slang or taboo?",
  "Does it tell you which other words can / need to be used with this word?",
  "information about measurements?",
  "information about grammar?",
  "hints on how to use the dictionary?",
  "an explanation of the phonetic script used?",
  "a list of abbreviations used?",
] as const;

// ------------------------------
// 1.2 / Match dictionary words to meanings
// ------------------------------

export const UNIT_21_EX_1_2_MEANINGS = [
  "A a large amount of written material organised to show how language works",
  "B written in only one language",
  "C a word that means the same",
  "D a dictionary containing synonyms and antonyms",
  "E the sound and pronunciation of words",
  "F written in two different languages for translation purposes",
  "G the origin of words",
  "H a word that means the opposite",
] as const;

export const UNIT_21_EX_1_2_ITEMS = [
  {
    id: "monolingual",
    prompt: "monolingual",
    answers: ["B written in only one language"] as const,
  },
  {
    id: "bilingual",
    prompt: "bilingual",
    answers: ["F written in two different languages for translation purposes"] as const,
  },
  {
    id: "corpus",
    prompt: "corpus",
    answers: ["A a large amount of written material organised to show how language works"] as const,
  },
  { id: "synonym", prompt: "synonym", answers: ["C a word that means the same"] as const },
  { id: "antonym", prompt: "antonym", answers: ["H a word that means the opposite"] as const },
  {
    id: "thesaurus",
    prompt: "thesaurus",
    answers: ["D a dictionary containing synonyms and antonyms"] as const,
  },
  {
    id: "phonology",
    prompt: "phonology",
    answers: ["E the sound and pronunciation of words"] as const,
  },
  { id: "etymology", prompt: "etymology", answers: ["G the origin of words"] as const },
] as const;

// ------------------------------
// 1.6 / Word -> two possible meanings
// ------------------------------

export const UNIT_21_EX_1_6_MEANING_POOL = [
  "narrow crack",
  "light ringing sound",
  "60 seconds",
  "very small",
  "view",
  "future situation",
  "information",
  "cloth",
] as const;

export const UNIT_21_EX_1_6_ITEMS = [
  {
    id: "chink",
    prompt: "chink",
    answers: ["narrow crack", "light ringing sound"] as const,
  },
  {
    id: "minute",
    prompt: "minute",
    answers: ["60 seconds", "very small"] as const,
  },
  {
    id: "outlook",
    prompt: "outlook",
    answers: ["view", "future situation"] as const,
  },
  {
    id: "material",
    prompt: "material",
    answers: ["information", "cloth"] as const,
  },
] as const;

// ------------------------------
// 1.7 / Phonetic symbols (match vowel sounds)
// ------------------------------

export const UNIT_21_PHONETIC_SYMBOLS = [
  "iː",
  "uː",
  "ɜː",
  "ɑː",
  "ɔː",
  "e",
  "ɒ",
  "ʌ",
  "æ",
  "ə",
  "ʊ",
  "ɪ",
] as const;

export const UNIT_21_EX_1_7_ITEMS = [
  { id: "put", prompt: "put", answer: "ʊ" },
  { id: "these", prompt: "these", answer: "iː" },
  { id: "in", prompt: "in", answer: "ɪ" },
  { id: "some", prompt: "some", answer: "ʌ" },
  { id: "ball", prompt: "ball", answer: "ɔː" },
  { id: "choose", prompt: "choose", answer: "uː" },
  { id: "word", prompt: "word", answer: "ɜː" },
  { id: "about", prompt: "about", answer: "ə" },
  { id: "guest", prompt: "guest", answer: "e" },
  { id: "what", prompt: "what", answer: "ɒ" },
  { id: "attack", prompt: "attack", answer: "æ" },
  { id: "hard", prompt: "hard", answer: "ɑː" },
] as const;

// ------------------------------
// 2.1 / Word families DnD
// ------------------------------

export const UNIT_21_EX_2_1_COLUMNS = [
  { id: "-ment", label: "-ment", words: ["assessment", "establishment"] as const },
  {
    id: "-tion",
    label: "-tion",
    words: [
      "assumption",
      "creation",
      "definition",
      "distribution",
      "identification",
      "interpretation",
      "representation",
      "variation",
    ] as const,
  },
  {
    id: "-able",
    label: "-able",
    words: ["approachable", "assessable", "definable", "identifiable", "variable"] as const,
  },
  {
    id: "mis-",
    label: "mis-",
    words: ["misinterpret", "misrepresent", "misrepresentation"] as const,
  },
  {
    id: "re-",
    label: "re-",
    words: [
      "recreation",
      "recreate",
      "redefine",
      "redistribute",
      "reinterpret",
      "reassess",
    ] as const,
  },
  {
    id: "un-",
    label: "un-",
    words: ["unapproachable", "unassessable", "unidentified", "unidentifiable"] as const,
  },
] as const;

export const UNIT_21_EX_2_1_POOL = UNIT_21_EX_2_1_COLUMNS.flatMap((c) => c.words);

// ------------------------------
// 2.2 / Prefix/suffix meaning match (A–E)
// ------------------------------

export const UNIT_21_EX_2_2_MEANINGS = [
  "A used to form a noun referring to an action, a process or its result",
  "B a person who has a connection with, or belief in, the stated subject",
  "C used to form nouns which describe social, political or religious beliefs",
  "D opposed to, or against",
  "E used to form the opposite or negative",
] as const;

export const UNIT_21_EX_2_2_ITEMS = [
  { id: "anti", prompt: "1 anti-", answers: ["D"] as const },
  { id: "dis", prompt: "2 dis-", answers: ["E"] as const },
  { id: "ment", prompt: "3 -ment", answers: ["A"] as const },
  { id: "arian", prompt: "4 -arian", answers: ["B"] as const },
  { id: "ism", prompt: "5 -ism", answers: ["C"] as const },
] as const;

// ------------------------------
// 2.3 / Example words (open response + reveal)
// ------------------------------

export const UNIT_21_EX_2_3_EXAMPLES = [
  { id: "anti", prompt: "anti-", answers: ["antibiotic"] as const },
  { id: "dis", prompt: "dis-", answers: ["disagree / disabled"] as const },
  { id: "ment", prompt: "-ment", answers: ["punishment / argument"] as const },
  { id: "arian", prompt: "-arian", answers: ["vegetarian"] as const },
  { id: "ism", prompt: "-ism", answers: ["Marxism / socialism"] as const },
] as const;
