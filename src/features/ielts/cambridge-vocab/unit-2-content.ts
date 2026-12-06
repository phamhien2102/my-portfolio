/** Unit 2 · Mental and physical development — book pp. 12–15. */

export const UNIT_2_READING = `The final stage before adulthood is adolescence. This is a period of transition for teenagers and there are many crucial milestones. Socially and emotionally, teens worry that they may not be developing at the same rate as their peers. They become extremely self-conscious and may be overly sensitive about their appearance. Teens may rebel against their parents but are also more able to accept the consequences of their actions.

This is also a period of enormous physical change and adolescents experience changes in their physical development at a rate unparalleled since infancy. These changes include significant gains in height and weight. Within a year, boys and girls can gain an average of 4.1 inches and 3.5 inches in height respectively. This growth spurt typically occurs two years earlier for girls than for boys and can tend to make both sexes go through a clumsy phase. In terms of their cognitive development, adolescents have greater reasoning skills and have developed the ability to think logically and hypothetically. They are also able to discuss more abstract concepts. They should also have developed strategies to help them study.`;

export const UNIT_2_EX_1_1 = [
  "crawl",
  "walk",
  "talk",
  "ride a bike",
  "read",
  "tie a shoelace",
] as const;

/** Listening table gaps (track 2a). */
export const UNIT_2_EX_1_2 = [
  { id: "1", answers: ["behaviour", "behavior"] },
  { id: "2", answers: ["gestures"] },
  { id: "3", answers: ["Toddler", "toddler"] },
  { id: "4", answers: ["independent"] },
  { id: "5", answers: ["climb"] },
  { id: "6", answers: ["make-believe", "make believe", "imagination"] },
  { id: "7", answers: ["outside world"] },
  { id: "8", answers: ["immature"] },
  { id: "9", answers: ["rapid"] },
  { id: "10", answers: ["teeth", "eyes"] },
  { id: "11", answers: ["eyes", "teeth"] },
  { id: "12", answers: ["skills"] },
] as const;

export const UNIT_2_EX_1_3 = [
  { prompt: "learned (a skill)", answers: ["acquired"] },
  { prompt: "copying people", answers: ["imitating"] },
  { prompt: "without help", answers: ["unassisted", "without support"] },
  { prompt: "in a natural, unforced way", answers: ["spontaneously"] },
  { prompt: "developed a skill to a high level", answers: ["mastered"] },
  { prompt: "phase (2 words)", answers: ["stage, period", "stage period", "period, stage"] },
] as const;

export const UNIT_2_EX_1_4 = [
  {
    verb: "develop",
    noun: ["development"],
    adjective: ["developed", "developing", "overdeveloped"],
  },
  {
    verb: "grow",
    noun: ["growth"],
    adjective: ["fully-grown", "fully grown", "overgrown"],
    adjectiveHint: "fully-…",
  },
  {
    verb: ["mature", "reach maturity"],
    noun: ["maturity"],
    adjective: "mature" as const,
  },
] as const;

export const UNIT_2_EX_2_1 = [
  {
    before: "First-year students often struggle with the ",
    after: " from high school to university.",
    answers: ["transition"],
    example: true,
  },
  {
    before: "The ",
    after: " at which a change occurs can cause problems for both the very young and the elderly.",
    answers: ["rate"],
  },
  {
    before: "It can be less stressful to make a presentation to your ",
    after: " rather than to your teachers.",
    answers: ["peers"],
  },
  {
    before: "The increase in violence among young people may be a ",
    after:
      " of watching too much violence on TV and in video games.",
    answers: ["consequence"],
  },
  {
    before: "Petrol prices are increasing at a speed that is ",
    after: " since the oil crisis of the 70s.",
    answers: ["unparalleled"],
  },
  {
    before: "Teenagers ",
    after: " rebel against their parents between the ages of 14 and 16.",
    answers: ["may", "typically"],
  },
  {
    before: "In part three of the speaking test you are expected to be able to talk about more ",
    after: " topics.",
    answers: ["abstract"],
  },
  {
    before: "Infinity is a very difficult ",
    after: " for children to grasp.",
    answers: ["concept"],
  },
] as const;

/** Book word list order (Unit 2 · 2.2). */
export const UNIT_2_EX_2_2_BANK = [
  "crawling",
  "irresponsible",
  "overindulgent",
  "patient",
  "throw a tantrum",
  "unsteady",
  "immature",
  "nurturing",
  "overprotective",
  "rebellious",
  "tolerant",
] as const;

export const UNIT_2_EX_2_2 = {
  childhood: [
    "crawling",
    "immature",
    "irresponsible",
    "rebellious",
    "throw a tantrum",
    "unsteady",
  ],
  parenthood: ["nurturing", "overindulgent", "overprotective", "patient", "tolerant"],
  seeded: { childhood: ["clumsy"], parenthood: ["mature"] },
} as const;

export const UNIT_2_EX_2_3 = [
  {
    before: "The ",
    hint: "p………",
    after: " of greatest stability occurred between 1985 and 1990.",
    answers: ["period"],
  },
  {
    before: "The greatest period of ",
    hint: "g………",
    after: " was in 2004.",
    answers: ["growth"],
  },
  {
    before: "The figures ",
    hint: "g………",
    after: " from 2,500 to 6,000 in 2007.",
    answers: ["grew"],
  },
  {
    before: "The company ",
    hint: "g………",
    after: " an extra 2,000 employees in 2002.",
    answers: ["gained"],
  },
  {
    before: "Sales increased at a significant ",
    hint: "r………",
    after: " between 2001 and 2005.",
    answers: ["rate"],
  },
  {
    before: "The number of migrants rose ",
    hint: "s………",
    after: " from 1980 to 2000.",
    answers: ["significantly"],
  },
] as const;

export const UNIT_2_EX_3 = [
  {
    prompt: "keep an open mind",
    answers: ["E"],
    definition: "try not to judge before you know the facts",
    example: true,
  },
  { prompt: "bear in mind", answers: ["D"], definition: "remember" },
  { prompt: "have something in mind", answers: ["G"], definition: "have an idea" },
  {
    prompt: "have something on your mind",
    answers: ["F"],
    definition: "be worried about something",
  },
  {
    prompt: "my mind went blank",
    answers: ["C"],
    definition: "I couldn't remember a thing",
  },
  { prompt: "it slipped my mind", answers: ["B"], definition: "I forgot" },
  {
    prompt: "put your mind at ease",
    answers: ["H"],
    definition: "stop you from worrying",
  },
  { prompt: "broaden the mind", answers: ["A"], definition: "increase your knowledge" },
] as const;

export const UNIT_2_EX_3_DEFS = [
  { id: "A", label: "increase your knowledge" },
  { id: "B", label: "I forgot" },
  { id: "C", label: "I couldn't remember a thing" },
  { id: "D", label: "remember" },
  { id: "E", label: "try not to judge before you know the facts" },
  { id: "F", label: "be worried about something" },
  { id: "G", label: "have an idea" },
  { id: "H", label: "stop you from worrying" },
] as const;

export const UNIT_2_EX_4_1 = [
  "What do you remember about your early childhood?",
  "Do you think you have a good memory or a poor memory?",
] as const;

export const UNIT_2_EX_4_2 = [
  "remember",
  "memories",
  "reminisce",
  "look back",
  "reminds",
  "remind",
  "memory",
  "memorise",
  "memorize",
  "forget",
  "reminder",
  "visualising",
  "visualizing",
] as const;

/** Book §4.3 — mistake word stays in the sentence; correction goes on the trailing blank. */
export const UNIT_2_EX_4_3 = [
  {
    before: "I will always ",
    mistake: "memory",
    after: " how beautiful the sunset was on that day.",
    answers: ["remember"],
    example: true,
  },
  {
    before: "I have very fond ",
    mistake: "reminders",
    after: " of my school days.",
    answers: ["memories"],
  },
  {
    before: "Could you ",
    mistake: "remember",
    after: " me to buy some bread on the way home?",
    answers: ["remind"],
  },
  {
    before: "At school we always had to ",
    mistake: "memory",
    after: " long lists of vocabulary.",
    answers: ["memorise", "memorize"],
  },
  {
    before: "I ",
    mistake: "remind",
    after: " how happy our childhood was.",
    answers: ["remember"],
  },
] as const;

export const UNIT_2_SPEAKING_CARD = {
  title: "Describe a memorable period or event from your childhood.",
  prompts: [
    "what the event or period was",
    "what happened during this event or time",
    "why it was memorable and what you learned from this experience",
  ],
} as const;

export const UNIT_2_WRITING_AD =
  "Finding it hard to remember important facts and figures? Improve your memory in 10 weeks with our Memory Course. Places are limited and the course is available for only a short time.";

export const UNIT_2_WRITING_BULLETS = [
  "give some background information about yourself",
  "explain your own problems and why you would like to do the course",
  "enquire about the methods used on the course",
  "enquire about course fees and dates",
] as const;

export const UNIT_2_WRITING_MODEL = `Dear Sir or Madam

I am a student at Sheffield University and I recently saw an advertisement for your course on improving memory. I am a mature student as I began working when I finished high school, then married and looked after my three children. Having returned to studying after a break of ten years, I am finding it quite difficult to remember important facts from my course. I find that I have to concentrate very hard to memorise even small amounts of information. I have tried using acronyms to remind me of important facts, but I still find it rather difficult. I have heard about visualisation and association techniques, but I am not sure how to use these effectively and I would be very interested in learning other strategies.

I would be grateful if you could give me more detailed information about the methods that you use on the course, as well as the cost and dates of your courses. As I am a full-time mother and a part-time student I do not have a great deal of free time, so I hope you can offer flexible hours.

I think I could benefit a great deal from your course and look forward to your reply.

Yours faithfully`;
