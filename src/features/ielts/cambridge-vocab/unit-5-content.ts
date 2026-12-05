/** Unit 5 · Student life — book pp. 26–29. */

export const UNIT_5_EX_1_2_BANK =
  "concentrate · do · learn · overcome · organise · study · take · teach · review · revise";

export const UNIT_5_EX_1_2 = [
  {
    id: "1",
    before: "the only way to ",
    after: " this problem is to go back to basics.",
    answers: ["overcome"],
  },
  {
    id: "2",
    before: "a comfortable environment to ",
    after: " in.",
    answers: ["study"],
  },
  {
    id: "3",
    before: "and can’t ",
    after: " if there are too many distractions.",
    answers: ["concentrate", "study"],
  },
  {
    id: "4",
    before: "you need to ",
    after: " this first of all.",
    answers: ["organise", "organize"],
  },
  {
    id: "5",
    before: "if you are ",
    after: " a geography course",
    answers: ["taking", "studying"],
  },
  {
    id: "6",
    before: "and you have to ",
    after: " about countries and their capital cities",
    answers: ["learn"],
  },
  {
    id: "7",
    before: "If you’re ",
    after: " your maths homework",
    answers: ["doing"],
  },
  {
    id: "8",
    before: "but are trying to ",
    after: " for an exam.",
    answers: ["revise"],
  },
  {
    id: "9",
    before: "You should also ",
    after: " your notes",
    answers: ["review"],
  },
  {
    id: "10",
    before: "what your lecturers have ",
    after: " you.",
    answers: ["taught"],
  },
] as const;

export const UNIT_5_EX_1_3 = [
  { prompt: "describes someone who studies a lot", answers: ["studious"] },
  { prompt: "things that stop you from working", answers: ["distractions"] },
  {
    prompt: "a sound you can hear, but do not actively listen to",
    answers: ["background noise"],
  },
  {
    prompt: "two different types of homework or school task (either word)",
    answers: ["project", "assignment"],
  },
  { prompt: "to study for an exam", answers: ["revise"] },
  { prompt: "another word for syllabus", answers: ["curriculum"] },
  { prompt: "to check your work", answers: ["review"] },
  { prompt: "to do something with great difficulty", answers: ["struggle"] },
] as const;

export const UNIT_5_EX_1_4 = [
  {
    prompt: "I would really like to _____ the ancient Egyptians.",
    options: ["learn about", "study about"],
    answers: ["learn about"],
  },
  {
    prompt: "We need to _____ where to buy the tickets for the concert.",
    options: ["find out", "know"],
    answers: ["find out"],
  },
  {
    prompt: "I got into trouble at school because I didn’t _____ my multiplication tables.",
    options: ["know", "find out"],
    answers: ["know"],
  },
  {
    prompt: "I did well in the test because I had _____ how to spell all of the words on the list.",
    options: ["learned", "known"],
    answers: ["learned", "learnt"],
  },
  {
    prompt: "Excuse me, do you _____ where the nearest post office is?",
    options: ["know", "find out"],
    answers: ["know"],
  },
  {
    prompt: "It was difficult for me to _____ at home, because we didn’t have a lot of space.",
    options: ["study", "learn"],
    answers: ["study"],
  },
  {
    prompt: "I want to _____ to drive a car.",
    options: ["learn how", "study how"],
    answers: ["learn how"],
  },
  {
    prompt: "I think you can only really _____ experience.",
    options: ["learn from", "learn with"],
    answers: ["learn from"],
  },
] as const;

export const UNIT_5_EX_2_1 = [
  { prompt: "a school for very young children", answers: ["kindergarten", "nursery"] },
  { prompt: "from the age of 5 to 11 school", answers: ["primary", "elementary"] },
  { prompt: "younger part of the school", answers: ["junior"] },
  { prompt: "first level", answers: ["grade"] },
  { prompt: "older part of the school", answers: ["senior"] },
  { prompt: "chance to go to school without paying fees", answers: ["scholarship", "grant"] },
  {
    prompt: "from age 11 to 18 school",
    answers: ["high", "secondary", "high school", "secondary school"],
  },
  { prompt: "not free school", answers: ["private", "public"] },
  { prompt: "only for one sex school", answers: ["single-sex", "single sex"] },
  { prompt: "for boys and girls school", answers: ["mixed"] },
] as const;

export type Unit5WordRow = {
  subject: string | readonly string[];
  subjectFixed?: boolean;
  person?: string | readonly string[];
  personFixed?: boolean;
  adjective?: string | readonly string[];
  adjectiveFixed?: boolean;
  adjectiveNote?: string;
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
    adjectiveNote: "economical = saving money/fuel",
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

export const UNIT_5_EX_2_3 = [
  {
    before: "I’ve always wanted to go on an ",
    after: " dig to try to find fossils and ancient artefacts.",
    answers: ["archaeological", "archeological"],
  },
  {
    before: "Have you seen a copy of the ",
    after: " plan for the new building?",
    answers: ["architectural"],
  },
  {
    before: "My daughter is a ",
    after: "; she speaks six different languages.",
    answers: ["linguist"],
  },
  {
    before: "The government has a good ",
    after: " policy. I’m sure the recession will be over soon.",
    answers: ["economic"],
  },
  {
    before: "I’m studying ",
    after: ". I’ve always wanted to be a political writer.",
    answers: ["journalism"],
  },
  {
    before: "I’m not very familiar with the ",
    after: " of that part of the world.",
    answers: ["geography"],
  },
] as const;

export const UNIT_5_EX_3_1 = [
  {
    id: "1",
    before: "Many students struggle to find a research ",
    after: ".",
    answers: ["topic"],
  },
  {
    id: "2",
    before: "Writing a ",
    after: " is easier if you make the right choice.",
    answers: ["thesis"],
  },
  {
    id: "3",
    before: "Study the ",
    after: ".",
    answers: ["literature", "current literature"],
  },
  {
    id: "4",
    before: "Have a wide ",
    after: " of your field of study.",
    answers: ["knowledge"],
  },
  {
    id: "5",
    before: "Establish what is ",
    after: " in your field.",
    answers: ["relevant"],
  },
  {
    id: "6",
    before: "Have a clear idea of the ",
    after: " of your study.",
    answers: ["limits", "scope", "limits / scope"],
  },
  {
    id: "7",
    before: "Consider whether there are any ",
    after: " in existing research.",
    answers: ["controversies"],
  },
  {
    id: "8",
    before: "Think about your ",
    after: " carefully.",
    answers: ["financial resources"],
  },
  {
    id: "9",
    before: "Ask about ",
    after: " from outside sources.",
    answers: ["funding", "a grant", "grant"],
  },
  {
    id: "10",
    before: "Ask your ",
    after: " to check your results.",
    answers: ["tutor"],
  },
] as const;

export const UNIT_5_EX_3_2 = [
  { prompt: "dissertation", answers: ["thesis"] },
  { prompt: "is easier", answers: ["more straightforward", "straightforward"] },
  { prompt: "wide", answers: ["broad"] },
  {
    prompt: "field of study",
    answers: ["area of specialisation", "area of specialization", "research area"],
  },
  { prompt: "establish", answers: ["ascertain"] },
  { prompt: "consider", answers: ["ask yourself"] },
  { prompt: "think about", answers: ["take into account"] },
  { prompt: "results", answers: ["findings"] },
] as const;

export const UNIT_5_STRESS = [
  "academic",
  "assignment",
  "consideration",
  "concentrate",
  "controversy",
  "conduct (v)",
  "distraction",
  "dissertation",
  "economist",
  "educational",
  "educated",
  "research (n)",
  "thesis",
  "theory",
  "theoretical",
] as const;

export const UNIT_5_STRESS_KEY =
  "aˈcademic · aˈssignment · consideˈration · ˈconcentrate · ˈcontroversy / conˈtroversy · conˈduct (v) · diˈstraction · disseˈrtation · eˈconomist · eduˈcational · ˈeducated · reˈsearch (n) · ˈthesis · ˈtheory · theoˈretical";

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
