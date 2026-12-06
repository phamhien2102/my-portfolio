/** Unit 5 · Student life — book pp. 26–29. */

/** Book word box for §1.2 (base forms — gaps need the correct form). */
export const UNIT_5_EX_1_2_BANK = [
  "concentrate",
  "do",
  "learn",
  "overcome",
  "organise",
  "study",
  "take",
  "teach",
  "review",
  "revise",
] as const;

/** Answers for the continuous gap-fill paragraph in §1.2 (book key; alts after /). */
export const UNIT_5_EX_1_2 = [
  { id: "1", answers: ["overcome"] },
  { id: "2", answers: ["study"] },
  { id: "3", answers: ["concentrate", "study"] },
  { id: "4", answers: ["organise", "organize"] },
  { id: "5", answers: ["taking", "studying"] },
  { id: "6", answers: ["learn"] },
  { id: "7", answers: ["doing"] },
  { id: "8", answers: ["revise"] },
  { id: "9", answers: ["review"] },
  { id: "10", answers: ["taught"] },
] as const;

/** Book §1.3 — definitions with dotted gaps; item 4 has two gaps joined by “and”. */
export const UNIT_5_EX_1_3 = [
  {
    lead: "describes someone who studies a lot",
    answers: ["studious"],
  },
  {
    lead: "things that stop you from working",
    answers: ["distractions"],
  },
  {
    lead: "a sound you can hear, but do not actively listen to",
    answers: ["background noise"],
  },
  {
    lead: "two different types of homework or school task",
    dual: true,
    answers: ["assignment", "project"],
    /** Either order is fine. */
    altPair: ["project", "assignment"],
  },
  {
    lead: "to study for an exam",
    answers: ["revise"],
  },
  {
    lead: "another word for ",
    em: "syllabus",
    answers: ["curriculum"],
  },
  {
    lead: "to check your work",
    answers: ["review"],
  },
  {
    lead: "to do something with great difficulty",
    answers: ["struggle"],
  },
] as const;

/** Book §1.4 — italic A / B pairs; click to underline (book order). */
export const UNIT_5_EX_1_4 = [
  {
    lead: "I would really like to ",
    left: "learn about",
    right: "study about",
    trail: " the ancient Egyptians.",
    answers: ["learn about"],
  },
  {
    lead: "We need to ",
    left: "find out",
    right: "know",
    trail: " where to buy the tickets for the concert.",
    answers: ["find out"],
  },
  {
    lead: "I got into trouble at school because I didn’t ",
    left: "know",
    right: "find out",
    trail: " my multiplication tables.",
    answers: ["know"],
  },
  {
    lead: "I did well in the test because I had ",
    left: "known",
    right: "learned",
    trail: " how to spell all of the words on the list.",
    answers: ["learned", "learnt"],
  },
  {
    lead: "Excuse me, do you ",
    left: "find out",
    right: "know",
    trail: " where the nearest post office is?",
    answers: ["know"],
  },
  {
    lead: "It was difficult for me to ",
    left: "learn",
    right: "study",
    trail: " at home, because we didn’t have a lot of space.",
    answers: ["study"],
  },
  {
    lead: "I want to ",
    left: "learn how",
    right: "study how",
    trail: " to drive a car.",
    answers: ["learn how"],
  },
  {
    lead: "I think you can only really ",
    left: "learn from",
    right: "learn with",
    trail: " experience.",
    answers: ["learn from"],
  },
] as const;

/**
 * Book §2.1 — italic phrases embedded in the Student turn.
 * `example` is pre-filled on the answer grid (struck through in the script).
 */
export const UNIT_5_EX_2_1 = [
  {
    id: "1",
    italic: "a school for very young children",
    answers: ["kindergarten", "nursery"],
    example: "kindergarten",
  },
  {
    id: "2",
    italic: "from the age of 5 to 11",
    answers: ["primary", "elementary"],
  },
  {
    id: "3",
    italic: "younger part of the school",
    answers: ["junior"],
  },
  {
    id: "4",
    italic: "level",
    answers: ["grade"],
  },
  {
    id: "5",
    italic: "older part of the school",
    answers: ["senior"],
  },
  {
    id: "6",
    italic: "chance to go to school without paying fees",
    answers: ["scholarship", "grant"],
  },
  {
    id: "7",
    italic: "from age 11 to 18",
    answers: ["high", "secondary", "high school", "secondary school"],
  },
  {
    id: "8",
    italic: "not free school",
    answers: ["private", "public"],
  },
  {
    id: "9",
    italic: "only for one sex school",
    answers: ["single-sex", "single sex"],
  },
  {
    id: "10",
    italic: "for boys and girls school",
    answers: ["mixed"],
  },
] as const;

export type Unit5WordRow = {
  subject: string | readonly string[];
  subjectFixed?: boolean;
  person?: string | readonly string[];
  personFixed?: boolean;
  adjective?: string | readonly string[];
  adjectiveFixed?: boolean;
};

export const UNIT_5_WORD_BUILDING: readonly Unit5WordRow[] = [
  {
    subject: "architecture",
    subjectFixed: true,
    person: ["architect"],
    adjective: ["architectural"],
  },
  {
    subject: ["archaeology", "archeology"],
    person: ["archaeologist", "archeologist"],
    adjective: "archaeological",
    adjectiveFixed: true,
  },
  {
    subject: "biology",
    subjectFixed: true,
    person: ["biologist"],
    adjective: ["biological"],
  },
  {
    subject: "economics",
    subjectFixed: true,
    person: ["economist"],
    adjective: ["economic"],
  },
  {
    subject: "geology",
    subjectFixed: true,
    person: ["geologist"],
    adjective: ["geological"],
  },
  {
    subject: ["geography"],
    person: "geographer",
    personFixed: true,
    adjective: ["geographical"],
  },
  {
    subject: ["journalism"],
    person: "journalist",
    personFixed: true,
    adjective: ["journalistic"],
  },
  {
    subject: "languages",
    subjectFixed: true,
    person: ["linguist"],
    adjective: ["linguistic"],
  },
  {
    subject: ["law"],
    person: "lawyer",
    personFixed: true,
    adjective: ["legal"],
  },
  {
    subject: ["mathematics", "maths", "math"],
    person: ["mathematician"],
    adjective: "mathematical",
    adjectiveFixed: true,
  },
  {
    subject: "science",
    subjectFixed: true,
    person: ["scientist"],
    adjective: ["scientific"],
  },
];

/** Book §2.3 — Q1 worked example; Q2–6 print the first letter then a dotted gap. */
export const UNIT_5_EX_2_3 = [
  {
    before: "I’ve always wanted to go on an ",
    after: " dig to try to find fossils and ancient artefacts.",
    answers: ["archaeological", "archeological"],
    example: "archaeological",
  },
  {
    before: "Have you seen a copy of the ",
    after: " plan for the new building?",
    seed: "a",
    answers: ["architectural"],
  },
  {
    before: "My daughter is a ",
    after: "; she speaks six different languages.",
    seed: "l",
    answers: ["linguist"],
  },
  {
    before: "The government has a good ",
    after: " policy. I’m sure the recession will be over soon.",
    seed: "e",
    answers: ["economic"],
  },
  {
    before: "I’m studying ",
    after: ", I’ve always wanted to be a political writer.",
    seed: "j",
    answers: ["journalism"],
  },
  {
    before: "I’m not very familiar with the ",
    after: " of that part of the world.",
    seed: "g",
    answers: ["geography"],
  },
] as const;

/** Book §3.1 notes gaps (NO MORE THAN TWO WORDS). */
export const UNIT_5_EX_3_1 = [
  { id: "1", answers: ["topic"] },
  { id: "2", answers: ["thesis"] },
  { id: "3", answers: ["literature", "current literature"] },
  { id: "4", answers: ["knowledge"] },
  { id: "5", answers: ["relevant"] },
  { id: "6", answers: ["limits", "scope"] },
  { id: "7", answers: ["controversies"] },
  { id: "8", answers: ["financial resources"] },
  { id: "9", answers: ["funding", "a grant", "grant"] },
  { id: "10", answers: ["tutor"] },
] as const;

/**
 * Book §3.2 — synonyms for the italic phrases in 3.1.
 * First pair is the worked example printed on the page.
 */
export const UNIT_5_EX_3_2 = [
  {
    italic: "after graduation",
    answers: ["postgraduate"],
    example: true,
  },
  { italic: "dissertation", answers: ["thesis"] },
  {
    italic: "is easier",
    answers: ["more straightforward", "straightforward"],
  },
  { italic: "wide", answers: ["broad"] },
  {
    italic: "field of study",
    answers: ["area of specialisation", "area of specialization", "research area"],
  },
  { italic: "establish", answers: ["ascertain"] },
  { italic: "consider", answers: ["ask yourself"] },
  { italic: "think about", answers: ["take into account"] },
  { italic: "results", answers: ["findings"] },
] as const;

/**
 * Book §4 — mark the stressed syllable.
 * `answers` = 0-based syllable index (controversy accepts both UK/US).
 * `academic` is the worked example (book underlines the e in dem).
 */
export const UNIT_5_STRESS = [
  {
    id: "academic",
    label: "academic",
    syllables: ["a", "ca", "dem", "ic"],
    answers: [2],
    example: true,
  },
  {
    id: "assignment",
    label: "assignment",
    syllables: ["a", "ssign", "ment"],
    answers: [1],
  },
  {
    id: "consideration",
    label: "consideration",
    syllables: ["con", "sid", "e", "ra", "tion"],
    answers: [3],
  },
  {
    id: "concentrate",
    label: "concentrate",
    syllables: ["con", "cen", "trate"],
    answers: [0],
  },
  {
    id: "controversy",
    label: "controversy",
    syllables: ["con", "tro", "ver", "sy"],
    answers: [0, 1],
  },
  {
    id: "conduct",
    label: "conduct (v)",
    syllables: ["con", "duct"],
    answers: [1],
  },
  {
    id: "distraction",
    label: "distraction",
    syllables: ["di", "strac", "tion"],
    answers: [1],
  },
  {
    id: "dissertation",
    label: "dissertation",
    syllables: ["dis", "ser", "ta", "tion"],
    answers: [2],
  },
  {
    id: "economist",
    label: "economist",
    syllables: ["e", "con", "o", "mist"],
    answers: [1],
  },
  {
    id: "educational",
    label: "educational",
    syllables: ["e", "du", "ca", "tion", "al"],
    answers: [2],
  },
  {
    id: "educated",
    label: "educated",
    syllables: ["ed", "u", "ca", "ted"],
    answers: [0],
  },
  {
    id: "research",
    label: "research (n)",
    syllables: ["re", "search"],
    answers: [1],
  },
  {
    id: "thesis",
    label: "thesis",
    syllables: ["the", "sis"],
    answers: [0],
  },
  {
    id: "theory",
    label: "theory",
    syllables: ["the", "o", "ry"],
    answers: [0],
  },
  {
    id: "theoretical",
    label: "theoretical",
    syllables: ["the", "o", "ret", "i", "cal"],
    answers: [2],
  },
] as const;

/** Build a display form with the stressed syllable in UPPERCASE. */
export function stressOptionLabel(syllables: readonly string[], stressed: number) {
  return syllables
    .map((part, index) => (index === stressed ? part.toUpperCase() : part.toLowerCase()))
    .join("·");
}

export const UNIT_5_READING_TITLE = "Work experience and internship programs";

export const UNIT_5_READING = `Through our student work experience program, the education authority provides over 9,000 work experience placements for young people each year. Our program is designed to offer employment opportunities for students that will enrich their academic studies and help them gain valuable work-related skills thereby improving their chances of finding a good job after graduation. A placement does not need to be related to a particular field of study and so participants may even discover areas of work they have never considered before.

All secondary and post-secondary school students in full-time education are eligible to apply for the program. Individual case managers will determine the minimum level of academic achievement required for each job. During an academic term, a student may work part-time. During the summer holidays a student may work full-time or part-time. The education authority is responsible for the recruitment of all students under the work experience program. Applicants apply in person to our office and we refer candidates to the appropriate department.

Our internship program is designed specifically for post-secondary students, whether part-time or full-time. Students on the internship program are given an assignment related to their research area offering them the chance to use their academic knowledge in an actual work setting. The academic institution plays an important role in the placement of students under this program and they will determine the duration of a work assignment. These traditionally last four months but internship assignments may vary from 4 to 18 months. Students in this program normally work full-time.`;

export const UNIT_5_SENTENCE_ENDINGS = [
  {
    prompt: "You can apply for the work experience program",
    answers: ["B"],
  },
  {
    prompt: "You can work on the student work experience program full-time",
    answers: ["C"],
  },
  {
    prompt: "You can only join the internship program",
    answers: ["E"],
  },
] as const;

export const UNIT_5_ENDING_OPTIONS = [
  {
    id: "A",
    label: "if you have high academic results from your educational institution.",
  },
  { id: "B", label: "if you are a full-time student." },
  { id: "C", label: "outside of normal term time." },
  { id: "D", label: "when you have graduated from university." },
  { id: "E", label: "if you have finished your secondary education." },
] as const;

export const UNIT_5_SUMMARY = [
  {
    id: "4",
    before: "first you need to apply to the ",
    after: ".",
    answers: ["education authority"],
  },
  {
    id: "5",
    before: "Your ",
    after: " will tell you what qualifications you need.",
    answers: ["case manager"],
  },
  {
    id: "6",
    before: "The internship program allows undergraduates to gain work experience in their ",
    after: ".",
    answers: ["research area"],
  },
  {
    id: "7",
    before: "The maximum length of an internship assignment is ",
    after: ".",
    answers: ["18 months"],
  },
  {
    id: "8",
    before: "This is decided by the ",
    after: ".",
    answers: ["academic institution"],
  },
] as const;
