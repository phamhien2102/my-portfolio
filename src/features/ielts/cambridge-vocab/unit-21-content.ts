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
  "I only use my dictionary to check words after I have done an exercise.",
  "I've got a dictionary, but I rarely use it.",
] as const;

/** Book p.110 — margin tip beside 1.1. */
export const UNIT_21_STUDY_TIP_1_1 =
  "There are several different types of dictionary. Make sure you are familiar with yours and the way it is organised. Try to use a monolingual dictionary as this will help you to practise your English more. If you are using a small pocket or electronic dictionary you may find that it does not contain many of the words you need to look up and it will not give you example sentences. If you would like to buy a dictionary, Exercises 1.3 and 1.4 might help you to assess the different dictionaries you find. Don't use your dictionary to look up every new word. When you are using this book use the context to work out the meaning of a word and then complete the exercises. Use your dictionary when you have finished. When you are writing, use your dictionary to help with spellings as well as the correct usage of a word.";

// ------------------------------
// 1.3 / Dictionary organisation checklist (book p.111)
// ------------------------------

export type Unit21TextPart = { text: string; bold?: boolean };

export const UNIT_21_EX_1_3 = [
  {
    id: "1",
    parts: [
      { text: "How can you tell whether the word is a " },
      { text: "noun/verb/adjective etc.", bold: true },
      { text: "?" },
    ] as const satisfies readonly Unit21TextPart[],
  },
  {
    id: "2",
    parts: [
      { text: "How does it tell you the " },
      { text: "pronunciation", bold: true },
      { text: " of the word?" },
    ] as const satisfies readonly Unit21TextPart[],
  },
  {
    id: "3",
    parts: [
      { text: "Does it give you other words in the " },
      { text: "same family", bold: true },
      { text: "?" },
    ] as const satisfies readonly Unit21TextPart[],
  },
  {
    id: "4",
    parts: [
      { text: "Does it give you " },
      { text: "example sentences", bold: true },
      { text: "?" },
    ] as const satisfies readonly Unit21TextPart[],
  },
  {
    id: "5",
    parts: [
      { text: "Does it tell you whether a word is " },
      { text: "slang", bold: true },
      { text: " or " },
      { text: "taboo", bold: true },
      { text: "?" },
    ] as const satisfies readonly Unit21TextPart[],
  },
  {
    id: "6",
    parts: [
      { text: "Does it tell you which other words " },
      { text: "can / need to be used", bold: true },
      { text: " with this word?" },
    ] as const satisfies readonly Unit21TextPart[],
  },
  {
    id: "7",
    /** Book prints the whole stem in bold. */
    parts: [
      {
        text: "What information is given in the front of your dictionary? Does it give:",
        bold: true,
      },
    ] as const satisfies readonly Unit21TextPart[],
    bullets: [
      "information about measurements?",
      "information about grammar?",
      "hints on how to use the dictionary?",
      "an explanation of the phonetic script used?",
      "a list of abbreviations used?",
    ],
  },
] as const;

// ------------------------------
// 1.4 / Look up evolve / exist / develop / swerve (book p.111)
// ------------------------------

export const UNIT_21_EX_1_4_VERBS = ["evolve", "exist", "develop", "swerve"] as const;

export const UNIT_21_EX_1_4_Q5_CHOICES = ["A curve", "B halve", "C mauve"] as const;

/** Accepted answers — free-text items allow a few book-faithful phrasings. */
export const UNIT_21_EX_1_4 = [
  {
    id: "1",
    kind: "text" as const,
    prompt: "Which verb(s) are transitive and which are intransitive?",
    answers: [
      "develop is transitive; develop, evolve, exist and swerve are intransitive",
      "transitive: develop; intransitive: develop, evolve, exist, swerve",
      "develop (transitive); develop / evolve / exist / swerve (intransitive)",
    ] as const,
  },
  {
    id: "2",
    kind: "text" as const,
    prompt: "Which verb can be either?",
    answers: ["develop"] as const,
  },
  {
    id: "3",
    kind: "text" as const,
    prompt: "Which verb(s) can have an object and which verb(s) cannot have an object?",
    answers: [
      "develop can have an object, the others cannot",
      "develop can have an object; evolve, exist and swerve cannot",
      "object: develop; no object: evolve, exist, swerve",
    ] as const,
  },
  {
    id: "4",
    kind: "abc" as const,
    prompt: "Which verb(s) means the same as:",
    parts: [
      {
        id: "4a",
        label: "A",
        prompt: "move uncontrollably",
        answers: ["swerve"] as const,
      },
      {
        id: "4b",
        label: "B",
        prompt: "be",
        answers: ["exist"] as const,
      },
      {
        id: "4c",
        label: "C",
        prompt: "change or grow?",
        answers: ["develop, evolve", "evolve, develop", "develop / evolve", "evolve / develop"] as const,
      },
    ],
  },
  {
    id: "5",
    kind: "choice" as const,
    prompt: "Does the verb swerve rhyme with",
    italicWord: "swerve",
    choices: UNIT_21_EX_1_4_Q5_CHOICES,
    answers: ["A curve"] as const,
  },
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
// 1.5 / Dictionary abbreviations (book p.111)
// ------------------------------

export const UNIT_21_EX_1_5_BANK = [
  "choice",
  "of",
  "good",
  "well",
  "kids",
  "differ",
] as const;

export const UNIT_21_EX_1_5 = [
  {
    id: "1",
    abbr: "adj",
    /** Book worked example. */
    example: "= adjective: good",
    answers: ["= adjective: good", "adjective: good", "adjective good"] as const,
  },
  {
    id: "2",
    abbr: "n",
    answers: ["= noun: choice", "noun: choice", "noun choice"] as const,
  },
  {
    id: "3",
    abbr: "vi",
    answers: [
      "= intransitive verb: differ",
      "intransitive verb: differ",
      "= verb intransitive: differ",
      "verb intransitive: differ",
      "vi = intransitive verb: differ",
    ] as const,
  },
  {
    id: "4",
    abbr: "sl",
    answers: ["= slang: kids", "slang: kids", "slang kids"] as const,
  },
  {
    id: "5",
    abbr: "adv",
    answers: ["= adverb: well", "adverb: well", "adverb well"] as const,
  },
  {
    id: "6",
    abbr: "prep",
    answers: ["= preposition: of", "preposition: of", "preposition of"] as const,
  },
] as const;

// ------------------------------
// 1.6 / Match A words to two B meanings (book p.112)
// ------------------------------

/** Book column B order (scrambled meanings). */
export const UNIT_21_EX_1_6_MEANINGS = [
  "view",
  "information",
  "future situation",
  "60 seconds",
  "narrow crack",
  "cloth",
  "light ringing sound",
  "very small",
] as const;

export const UNIT_21_EX_1_6_ITEMS = [
  {
    id: "chink",
    prompt: "chink",
    answers: ["narrow crack", "light ringing sound"] as const,
    /** Book draws lines from chink to both meanings. */
    example: true,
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
// 1.7 / Phonetic symbols (match vowel sounds) — book p.112
// ------------------------------

/** Word strip order (underlined vowel = mark). */
export const UNIT_21_EX_1_7_WORDS = [
  { id: "put", before: "p", mark: "u", after: "t" },
  { id: "these", before: "th", mark: "e", after: "se" },
  { id: "in", before: "", mark: "i", after: "n" },
  { id: "some", before: "s", mark: "o", after: "me" },
  { id: "ball", before: "b", mark: "a", after: "ll" },
  { id: "choose", before: "ch", mark: "oo", after: "se" },
  { id: "word", before: "w", mark: "or", after: "d" },
  { id: "about", before: "", mark: "a", after: "bout" },
  { id: "guest", before: "gu", mark: "e", after: "st" },
  { id: "what", before: "wh", mark: "a", after: "t" },
  { id: "attack", before: "", mark: "a", after: "ttack" },
  { id: "hard", before: "h", mark: "ar", after: "d" },
] as const;

/**
 * Book phonetic-symbols table (2×6). Students write the matching word under each
 * symbol; `these` under iː is the printed worked example.
 */
export const UNIT_21_EX_1_7_TABLE = [
  { symbol: "iː", answer: "these", example: true },
  { symbol: "uː", answer: "choose" },
  { symbol: "ɜː", answer: "word" },
  { symbol: "ɑː", answer: "hard" },
  { symbol: "ɔː", answer: "ball" },
  { symbol: "e", answer: "guest" },
  { symbol: "ɒ", answer: "what" },
  { symbol: "ʌ", answer: "some" },
  { symbol: "æ", answer: "attack" },
  { symbol: "ə", answer: "about" },
  { symbol: "ʊ", answer: "put" },
  { symbol: "ɪ", answer: "in" },
] as const;

export const UNIT_21_PHONETIC_SYMBOLS = UNIT_21_EX_1_7_TABLE.map((cell) => cell.symbol);

/** Word choices for the phonetic table gaps (exclude the worked example). */
export const UNIT_21_EX_1_7_WORD_CHOICES = UNIT_21_EX_1_7_WORDS.filter(
  (word) => word.id !== "these",
).map((word) => word.id);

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
  { id: "anti", prompt: "anti-", answers: ["D"] as const },
  { id: "dis", prompt: "dis-", answers: ["E"] as const },
  { id: "ment", prompt: "-ment", answers: ["A"] as const },
  { id: "arian", prompt: "-arian", answers: ["B"] as const },
  { id: "ism", prompt: "-ism", answers: ["C"] as const },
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
