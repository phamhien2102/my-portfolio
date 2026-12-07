/** Data for Cambridge Vocab · Unit 22 (Language building 2). */

export const UNIT_22_SECTION_TITLES = {
  learning: "Learning vocabulary",
  collocation: "Collocation",
} as const;

// ------------------------------
// 1.1 / Weekly word list (book p.114)
// ------------------------------

export const UNIT_22_WEEK_WORDS = [
  "analysis",
  "benefit",
  "consistent",
  "create",
  "define",
  "environment",
  "occur",
  "period",
  "significant",
  "theory",
] as const;

export const UNIT_22_STUDY_TIP_1_1 =
  "Each week, try to build up a list of new words you have seen or read. These may be words you are familiar with, but don’t know well enough to use actively or accurately. Don’t make the list too long — ten should be enough.";

// ------------------------------
// 1.2 / Closest meaning (book p.114)
// ------------------------------

export const UNIT_22_EX_1_2 = [
  { id: "A", prompt: "happen", answers: ["occur"] as const },
  { id: "B", prompt: "make", answers: ["create"] as const },
  { id: "C", prompt: "reliable", answers: ["consistent"] as const },
  { id: "D", prompt: "close examination", answers: ["analysis"] as const },
  { id: "E", prompt: "important", answers: ["significant"] as const },
  { id: "F", prompt: "length of time", answers: ["period"] as const },
  { id: "G", prompt: "advantage", answers: ["benefit"] as const },
  { id: "H", prompt: "opinion or explanation", answers: ["theory"] as const },
  { id: "I", prompt: "clearly show", answers: ["define"] as const },
  { id: "J", prompt: "surroundings", answers: ["environment"] as const },
] as const;

// ------------------------------
// 1.3 / Word forms checklist (book p.114)
// ------------------------------

export const UNIT_22_EX_1_3_POS = [
  { id: "1", word: "analysis", answers: ["N", "n", "noun"] as const },
  { id: "2", word: "benefit", answers: ["N/V", "N, V", "V/N", "noun/verb", "n/v"] as const },
  { id: "3", word: "consistent", answers: ["A", "a", "adjective", "adj"] as const },
  { id: "4", word: "create", answers: ["V", "v", "verb"] as const },
  { id: "5", word: "define", answers: ["V", "v", "verb"] as const },
  { id: "6", word: "environment", answers: ["N", "n", "noun"] as const },
  { id: "7", word: "occur", answers: ["V", "v", "verb"] as const },
  { id: "8", word: "period", answers: ["N", "n", "noun"] as const },
  { id: "9", word: "significant", answers: ["A", "a", "adjective", "adj"] as const },
  { id: "10", word: "theory", answers: ["N", "n", "noun"] as const },
] as const;

export const UNIT_22_EX_1_3_POS_CHOICES = ["N", "V", "A", "N/V"] as const;

export const UNIT_22_EX_1_3_NOUN_OR_VERB = {
  answers: ["benefit"] as const,
};

export const UNIT_22_EX_1_3_PREFIXES = {
  prompt: "Which of the words can have the following prefixes: in, re?",
  answers: [
    "inconsistent, recreate, redefine, recur, insignificant",
    "inconsistent recreate redefine recur insignificant",
  ] as const,
  /** Shown under Show answers. */
  display: "inconsistent, recreate, redefine, recur, insignificant",
};

// ------------------------------
// 1.4 / Word building table (book p.114)
// ------------------------------

export type Unit22WbCell = {
  fixed?: string;
  answers?: readonly string[];
  shaded?: boolean;
};

export type Unit22WbRow = {
  noun: Unit22WbCell;
  verb: Unit22WbCell;
  adjective: Unit22WbCell;
};

export const UNIT_22_EX_1_4: readonly Unit22WbRow[] = [
  {
    noun: { answers: ["analysis"] },
    verb: { answers: ["analyse", "analyze"] },
    adjective: { answers: ["analytical"] },
  },
  {
    noun: { answers: ["benefit"] },
    verb: { answers: ["benefit"] },
    adjective: { answers: ["beneficial"] },
  },
  {
    noun: { answers: ["consistency"] },
    verb: { answers: ["consist"] },
    adjective: { answers: ["consistent"] },
  },
  {
    noun: {
      answers: [
        "creation / creator / creativity",
        "creation/creator/creativity",
        "creation, creator, creativity",
        "creation",
        "creator",
        "creativity",
      ],
    },
    verb: { answers: ["create"] },
    adjective: { answers: ["creative"] },
  },
  {
    noun: { answers: ["definition"] },
    verb: { answers: ["define"] },
    adjective: {
      answers: [
        "definable / definitive / definite",
        "definable/definitive/definite",
        "definable, definitive, definite",
        "definable",
        "definitive",
        "definite",
      ],
    },
  },
  {
    noun: {
      answers: [
        "environment / environmentalist",
        "environment/environmentalist",
        "environment, environmentalist",
        "environment",
        "environmentalist",
      ],
    },
    verb: { shaded: true },
    adjective: { answers: ["environmental"] },
  },
  {
    noun: { answers: ["occurrence"] },
    verb: { answers: ["occur"] },
    adjective: { shaded: true },
  },
  {
    noun: {
      answers: [
        "period / periodical",
        "period/periodical",
        "period, periodical",
        "period",
        "periodical",
      ],
    },
    verb: { shaded: true },
    adjective: {
      answers: [
        "periodical / periodic",
        "periodical/periodic",
        "periodical, periodic",
        "periodical",
        "periodic",
      ],
    },
  },
  {
    noun: { answers: ["significance"] },
    verb: { answers: ["signify"] },
    adjective: { answers: ["significant"] },
  },
  {
    noun: { answers: ["theory"] },
    verb: { answers: ["theorise", "theorize"] },
    adjective: { answers: ["theoretical"] },
  },
];

// ------------------------------
// 1.5 / Pronunciation / listening (book p.115) — track 22a + 22b
// ------------------------------

export const UNIT_22_EX_1_5 = [
  {
    id: "A",
    answers: ["environmentalist (noun)", "environmentalist noun", "environmentalist"] as const,
    form: "noun",
    example: true,
  },
  {
    id: "B",
    answers: [
      "beneficial (adj)",
      "beneficial (adjective)",
      "beneficial adj",
      "beneficial",
    ] as const,
    form: "adj",
  },
  {
    id: "C",
    answers: ["significance (noun)", "significance noun", "significance"] as const,
    form: "noun",
  },
  {
    id: "D",
    answers: ["creative (adj)", "creative (adjective)", "creative adj", "creative"] as const,
    form: "adj",
  },
  {
    id: "E",
    answers: ["define (verb)", "define verb", "define"] as const,
    form: "verb",
  },
  {
    id: "F",
    answers: ["theory (noun)", "theory noun", "theory"] as const,
    form: "noun",
  },
  {
    id: "G",
    answers: ["consists (verb)", "consists verb", "consist (verb)", "consists", "consist"] as const,
    form: "verb",
  },
  {
    id: "H",
    answers: [
      "periodically (adverb)",
      "periodically (adv)",
      "periodically adverb",
      "periodically",
    ] as const,
    form: "adverb",
  },
  {
    id: "I",
    answers: [
      "analysed (past simple verb)",
      "analyzed (past simple verb)",
      "analysed (verb)",
      "analyzed (verb)",
      "analysed",
      "analyzed",
    ] as const,
    form: "past simple verb",
  },
  {
    id: "J",
    answers: ["occurred (past simple verb)", "occurred (verb)", "occurred"] as const,
    form: "past simple verb",
  },
] as const;

// ------------------------------
// 1.6 / Spelling (book p.115)
// ------------------------------

export const UNIT_22_STUDY_TIP_1_6 =
  "When you are learning new words, look carefully to see if there are any spelling rules that can help you. Make a note of any double letters. It is sometimes easier to break the longer words up, e.g. en-vi-ron-ment.";

export const UNIT_22_EX_1_6 = [
  {
    id: "1",
    choices: ["analasis", "analysis", "analisis"] as const,
    answers: ["analysis"] as const,
    example: true,
  },
  {
    id: "2",
    choices: ["beneficial", "benefitial", "benefisial"] as const,
    answers: ["beneficial"] as const,
  },
  {
    id: "3",
    choices: ["consistent", "consistant", "concistent"] as const,
    answers: ["consistent"] as const,
  },
  {
    id: "4",
    choices: ["recretion", "recreation", "recration"] as const,
    answers: ["recreation"] as const,
  },
  {
    id: "5",
    choices: ["defined", "defind", "defende"] as const,
    answers: ["defined"] as const,
  },
  {
    id: "6",
    choices: ["enviroment", "environment", "environement"] as const,
    answers: ["environment"] as const,
  },
  {
    id: "7",
    choices: ["occurred", "ocurred", "ocured"] as const,
    answers: ["occurred"] as const,
  },
  {
    id: "8",
    choices: ["periodicaly", "periodicly", "periodically"] as const,
    answers: ["periodically"] as const,
  },
  {
    id: "9",
    choices: ["sinificant", "singificant", "significant"] as const,
    answers: ["significant"] as const,
  },
  {
    id: "10",
    choices: ["theoretical", "theretical", "theorretical"] as const,
    answers: ["theoretical"] as const,
  },
] as const;

// ------------------------------
// 1.7 / Use the words — cloze (book p.115)
// ------------------------------

export const UNIT_22_STUDY_TIP_1_7 =
  "Try to use new words as often as possible when speaking and writing. They should start to become part of your active vocabulary. Look back at new words as often as you can and test yourself on the meaning, pronunciation and spelling.";

/** Answer forms shown in the word box (gap 1 is the printed example). */
export const UNIT_22_EX_1_7_BANK = [
  "Environmentalists",
  "benefits",
  "significant",
  "defined",
  "consists",
  "theory",
  "analysis",
  "recreate",
  "recurrence",
] as const;

export const UNIT_22_EX_1_7 = [
  { id: "1", answers: ["periodicals"] as const, example: true },
  { id: "2", answers: ["Environmentalists", "environmentalists"] as const },
  { id: "3", answers: ["benefits"] as const },
  { id: "4", answers: ["significant"] as const },
  { id: "5", answers: ["defined"] as const },
  { id: "6", answers: ["consists"] as const },
  { id: "7", answers: ["theory"] as const },
  { id: "8", answers: ["analysis"] as const },
  { id: "9", answers: ["recreate"] as const },
  { id: "10", answers: ["recurrence"] as const },
] as const;

export const UNIT_22_EX_1_7_TEXT = `Nowadays we hear the word ‘sustainable’ being used a great deal in academic journals and {{1}}. {{2}} in particular are very concerned that any development should be ‘sustainable’. They argue that sustainable practices have great {{3}} for us and can have a {{4}} impact on the future of our planet.

However, the word ‘sustainable’ needs to be clearly {{5}}. Sustainable development {{6}} in exploiting our natural resources without destroying them. We need to establish whether this can be put into practice or whether it is a mere {{7}}. There needs to be a thorough {{8}} of any development plans before they are allowed to proceed, as once an area has been destroyed it is almost impossible to {{9}} it. We should do our best to ensure that there is no {{10}} of the logging and land clearing that destroyed so many forests at the start of the twentieth century.`;

// ------------------------------
// 1.8 / Remember the context (book p.116) — track 22b
// ------------------------------

export const UNIT_22_STUDY_TIP_1_8 =
  "When you are trying to remember a word, it often helps to think about the context in which you last heard or read it. Think about where you were and what you were doing, or try to remember what the reading or listening text was about.";

export const UNIT_22_EX_1_8 = [
  {
    id: "1",
    prompt: "very bad storms",
    answers: ["occurred", "occur"] as const,
    example: true,
  },
  {
    id: "2",
    prompt: "global warming",
    answers: ["environmentalists", "environment", "environmentalists / environment"] as const,
  },
  {
    id: "3",
    prompt: "the student council",
    answers: ["consists", "consist", "consists / consist"] as const,
  },
  {
    id: "4",
    prompt: "growing plants",
    answers: ["periodically", "period", "periodically / period"] as const,
  },
  {
    id: "5",
    prompt: "eating fish",
    answers: ["beneficial", "benefit", "beneficial / benefit"] as const,
  },
  {
    id: "6",
    prompt: "studying chemistry",
    answers: ["theory"] as const,
  },
  {
    id: "7",
    prompt: "video games and violence",
    answers: [
      "analysed",
      "analyzed",
      "analysis",
      "analysed / analysis",
      "analyzed / analysis",
    ] as const,
  },
  {
    id: "8",
    prompt: "space exploration and Mars",
    answers: ["significance", "significant", "significance / significant"] as const,
  },
  {
    id: "9",
    prompt: "a teacher commenting on an essay",
    answers: ["define"] as const,
  },
  {
    id: "10",
    prompt: "young children and the impact of school",
    answers: ["creative", "create", "creative / create"] as const,
  },
] as const;

// ------------------------------
// 1.9 / Spelling rules (book p.116)
// ------------------------------

export const UNIT_22_EX_1_9_ENDINGS = [
  { id: "A", prompt: "surprise", ending: "(ing)", answers: ["surprising"] as const, example: true },
  { id: "B", prompt: "true", ending: "(ly)", answers: ["truly"] as const },
  { id: "C", prompt: "advance", ending: "(ment)", answers: ["advancement"] as const },
  { id: "D", prompt: "happy", ending: "(est)", answers: ["happiest"] as const },
  { id: "E", prompt: "worry", ending: "(ed)", answers: ["worried"] as const },
  { id: "F", prompt: "worry", ending: "(ing)", answers: ["worrying"] as const },
  { id: "G", prompt: "unplug", ending: "(ed)", answers: ["unplugged"] as const },
  { id: "H", prompt: "stop", ending: "(ed)", answers: ["stopped"] as const },
  { id: "I", prompt: "slope", ending: "(ed)", answers: ["sloped"] as const },
  { id: "J", prompt: "change", ending: "(able)", answers: ["changeable"] as const },
] as const;

export const UNIT_22_EX_1_9_PREFIXES = [
  { id: "A", prompt: "suitable", answers: ["unsuitable"] as const, example: true },
  { id: "B", prompt: "appropriate", answers: ["inappropriate"] as const },
  { id: "C", prompt: "similar", answers: ["dissimilar"] as const },
  { id: "D", prompt: "noticed", answers: ["unnoticed"] as const },
  {
    id: "E",
    prompt: "interested",
    answers: ["disinterested", "uninterested", "disinterested / uninterested"] as const,
  },
  { id: "F", prompt: "patient", answers: ["impatient"] as const },
  {
    id: "G",
    prompt: "ability",
    answers: ["disability", "inability", "disability / inability"] as const,
  },
  {
    id: "H",
    prompt: "organised",
    answers: [
      "disorganised",
      "unorganised",
      "disorganized",
      "unorganized",
      "disorganised / unorganised",
      "disorganized / unorganized",
    ] as const,
  },
  { id: "I", prompt: "polite", answers: ["impolite"] as const },
  { id: "J", prompt: "employment", answers: ["unemployment"] as const },
] as const;

// ------------------------------
// 2.1 / Collocation errors (book p.116–117)
// ------------------------------

export const UNIT_22_EX_2_1 = [
  {
    id: "1",
    wrong: "After a careful analysis from the situation we decided to cancel the trip.",
    answers: [
      "After a careful analysis of the situation we decided to cancel the trip.",
      "analysis of",
    ] as const,
  },
  {
    id: "2",
    wrong: "Regular exercise can be to benefit for people with asthma.",
    answers: [
      "Regular exercise can be of benefit to people with asthma.",
      "of benefit to",
    ] as const,
  },
  {
    id: "3",
    wrong: "These results are consistent to the ones we obtained last month.",
    answers: [
      "These results are consistent with the ones we obtained last month.",
      "consistent with",
    ] as const,
  },
  {
    id: "4",
    wrong: "We need to create for a new design.",
    answers: ["We need to create a new design.", "create a new design"] as const,
  },
  {
    id: "5",
    wrong: "I am looking up the definition from this word.",
    answers: ["I am looking up the definition of this word.", "definition of"] as const,
  },
  {
    id: "6",
    wrong: "We should use products that are environmentally good.",
    answers: [
      "We should use products that are environmentally friendly.",
      "environmentally friendly",
    ] as const,
  },
] as const;

// ------------------------------
// 2.2 / Preposition collocations (book p.117)
// ------------------------------

export const UNIT_22_EX_2_2_BANK = ["about", "for", "in", "on", "to", "with", "of"] as const;

export const UNIT_22_EX_2_2 = [
  { id: "1", prompt: "The president refused to comment …… the problem.", answers: ["on"] as const },
  { id: "2", prompt: "I found out about the hotel …… the Internet.", answers: ["on"] as const },
  {
    id: "3",
    prompt: "I would like to apply …… the position of head chef.",
    answers: ["for"] as const,
  },
  {
    id: "4a",
    prompt: "The students were allowed …… participate …… the basketball tournament.",
    answers: ["to"] as const,
    pair: "4b",
  },
  {
    id: "4b",
    prompt: "(second gap in 4)",
    answers: ["in"] as const,
    hidden: true,
  },
  {
    id: "5",
    prompt: "I was completely satisfied …… the service at your hotel.",
    answers: ["with"] as const,
  },
  {
    id: "6a",
    prompt: "My mother is concerned …… the amount …… money I spend each week.",
    answers: ["about"] as const,
    pair: "6b",
  },
  {
    id: "6b",
    prompt: "(second gap in 6)",
    answers: ["of"] as const,
    hidden: true,
  },
  {
    id: "7",
    prompt: "The cost …… living has increased by 5 per cent this year.",
    answers: ["of"] as const,
  },
  {
    id: "8",
    prompt: "There are several reasons …… this increase.",
    answers: ["for"] as const,
  },
] as const;

// ------------------------------
// 2.3 / Odd one out (book p.117)
// ------------------------------

export const UNIT_22_EX_2_3 = [
  {
    id: "1",
    bold: "arise",
    choices: ["difficulty", "knowledge", "need", "opportunity", "problem"] as const,
    answers: ["knowledge"] as const,
    example: true,
  },
  {
    id: "2",
    bold: "attention",
    choices: ["draw", "have", "need", "pay", "receive", "seek"] as const,
    answers: ["have"] as const,
  },
  {
    id: "3",
    bold: "damage",
    choices: ["assess", "cause", "inflict", "repair", "take"] as const,
    answers: ["take"] as const,
  },
  {
    id: "4",
    bold: "interest",
    choices: ["attract", "develop", "excite", "feign", "give", "lose"] as const,
    answers: ["give"] as const,
  },
  {
    id: "5",
    bold: "language",
    choices: ["acquire", "learn", "speak", "tell", "use"] as const,
    answers: ["tell"] as const,
  },
  {
    id: "6",
    bold: "pass",
    choices: ["control", "an exam", "a law", "judgment", "the time"] as const,
    answers: ["control"] as const,
  },
] as const;

// ------------------------------
// 2.4 / Adverb collocations (book p.117)
// ------------------------------

export const UNIT_22_STUDY_TIP_END =
  "Once you have done all of these things, you should be able to say that you know a word.";

export const UNIT_22_EX_2_4 = [
  {
    id: "1",
    before: "I was",
    choices: ["completely", "utterly"] as const,
    after: "satisfied with my test result.",
    answers: ["completely"] as const,
  },
  {
    id: "2",
    before: "It is highly",
    choices: ["likely", "possible"] as const,
    after: "that the president will resign today.",
    answers: ["likely"] as const,
  },
  {
    id: "3",
    before: "The machine was",
    choices: ["slightly", "utterly"] as const,
    after: "useless.",
    answers: ["utterly"] as const,
  },
  {
    id: "4",
    before: "I am",
    choices: ["extremely", "totally"] as const,
    after: "concerned about your behaviour.",
    answers: ["extremely"] as const,
  },
  {
    id: "5",
    before: "It was",
    choices: ["bitterly", "completely"] as const,
    after: "cold in the winter.",
    answers: ["bitterly"] as const,
  },
  {
    id: "6",
    before: "I was",
    choices: ["absolutely", "totally"] as const,
    after: "freezing by the time we arrived.",
    answers: ["absolutely"] as const,
  },
  {
    id: "7",
    before: "The oil spill had a",
    choices: ["big", "heavy"] as const,
    after: "impact on the surrounding environment.",
    answers: ["big"] as const,
  },
  {
    id: "8",
    before: "It is",
    choices: ["absolutely", "very"] as const,
    after: "impossible to predict the future with any certainty.",
    answers: ["absolutely"] as const,
  },
] as const;
