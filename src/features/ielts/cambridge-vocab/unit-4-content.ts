/** Unit 4 · Lifestyles — book pp. 22–25. */

export const UNIT_4_EX_1_1 = [
  "Do you think people work too much nowadays?",
  "What do you like to do to relax?",
  "What is your idea of a perfect day?",
  "How would you describe your attitude to life?",
] as const;

export const UNIT_4_EX_1_2 = [
  { speaker: "Speaker 1", answers: ["realist"] },
  { speaker: "Speaker 2", answers: ["risk-taker", "risk taker"] },
  { speaker: "Speaker 3", answers: ["pessimist"] },
  { speaker: "Speaker 4", answers: ["optimist"] },
] as const;

export const UNIT_4_EX_1_2_BANK = "pessimist · realist · optimist · risk-taker";

export const UNIT_4_EX_1_3 = [
  {
    speaker: "Speaker 1",
    items: [
      { before: "work hard for a ", after: "", answers: ["living"] },
      { before: "achieve ", after: " in life", answers: ["something"] },
      { before: "life has its ", after: "", answers: ["ups and downs"] },
    ],
  },
  {
    speaker: "Speaker 2",
    items: [
      { before: "live life on the ", after: "", answers: ["edge"] },
      { before: "feel ", after: "", answers: ["alive"] },
      { before: "your ", after: " of life", answers: ["quality"] },
    ],
  },
  {
    speaker: "Speaker 3",
    items: [
      { before: "have a ", after: " attitude", answers: ["negative"] },
      {
        before: "life is full of ",
        after: "",
        answers: ["disappointments"],
      },
    ],
  },
  {
    speaker: "Speaker 4",
    items: [
      { before: "have a positive ", after: " on life", answers: ["outlook"] },
      { before: "live life to the ", after: "", answers: ["full"] },
      { before: "", after: " a happy life", answers: ["lead"] },
    ],
  },
] as const;

export const UNIT_4_EX_2 = [
  {
    id: "1",
    before: "Going to Egypt and seeing the pyramids was a once in a ",
    after: " opportunity for me.",
    answers: ["lifetime"],
    oneWord: true,
  },
  {
    id: "2",
    before: "The standard of ",
    after: " in my country is very good; there are not many poor people there.",
    answers: ["living"],
  },
  {
    id: "3",
    before: "In my job as a nurse I get to meet people from all walks of ",
    after: ".",
    answers: ["life"],
  },
  {
    id: "4",
    before: "For me, being a vegetarian is not just about diet, it has become a way of ",
    after: ".",
    answers: ["life"],
  },
  {
    id: "5",
    before: "Many people only think about bills they need to pay and forget to allow for everyday ",
    after: " expenses when they calculate a budget.",
    answers: ["living"],
  },
  {
    id: "6",
    before: "It was a ",
    after: " ambition of mine to travel to the Arctic Circle and see the northern lights.",
    answers: ["lifelong"],
    oneWord: true,
  },
  {
    id: "7",
    before: "A rise in petrol prices inevitably leads to a rise in the cost of ",
    after: ".",
    answers: ["living"],
  },
  {
    id: "8",
    before: "The happiest people are those who have found a way to make a ",
    after: " from their hobby.",
    answers: ["living"],
  },
] as const;

export const UNIT_4_EX_3_1 = [
  {
    /** Parts of the prompt; `bold: true` marks book bold. */
    parts: [
      { text: "Both acting and roller-skating give people a " },
      { text: "strong feeling", bold: true },
      { text: " of being part of a team." },
    ],
    answers: ["True", "T", "true"],
    match: "intense sense of belonging",
  },
  {
    parts: [
      { text: "Taking part", bold: true },
      { text: " in sports gives you the strongest " },
      { text: "desire to win", bold: true },
      { text: "." },
    ],
    answers: ["False", "F", "false"],
    match: "sense of competition",
  },
  {
    parts: [
      { text: "Collecting things satisfies people’s desire for " },
      { text: "making things", bold: true },
      { text: "." },
    ],
    answers: ["True", "T", "true"],
    match: "creativity",
  },
  {
    parts: [
      { text: "Researchers already know why a hobby " },
      { text: "attracts", bold: true },
      { text: " a person." },
    ],
    answers: ["False", "F", "false"],
    match: "appeals to",
  },
  {
    parts: [
      { text: "Fishing allows you to show the " },
      { text: "type of person you are", bold: true },
      { text: "." },
    ],
    answers: ["True", "T", "true"],
    match: "personality / self-expression",
  },
] as const;

/**
 * Leisure reading for 3.1. Mark book underlines with [[…]].
 * Phrases: leisure activity, personal fulfilment, insight, hobby,
 * intense sense of belonging, sense of competition, Participating,
 * creativity, aspect, appeals to, recreational activity, self-expression,
 * personality, daily routine.
 */
export const UNIT_4_READING = `[[Leisure activity]] isn’t just for fun, says a University of Florida psychologist who has developed a scale that classifies hobbies based on needs they satisfy in people. The scale can help people find more [[personal fulfilment]] by giving them [[insight]] into what they really like. ‘The surprising thing is that activities you might think are very different have similar effects on people,’ said Howard E.A. Tinsley, a UF psychology professor who developed the measurement. ‘Probably no one would consider acting to have the same characteristics as roller-skating or playing baseball, but men and women who act as a [[hobby]] report feeling an [[intense sense of belonging]] to a group, much the same way others do in playing sports.’

And activities providing the strongest [[sense of competition]] are not sports, but card, arcade and computer games, he found. [[Participating]] in soccer satisfies our desire for a sense of ‘belonging’ and coin collecting and baking fulfil their need for ‘[[creativity]]’. ‘With so many people in jobs they don’t care for, leisure is a prized [[aspect]] of people’s lives,’ Tinsley said. ‘Yet it’s not something psychologists really study. Economists tell us how much money people spend skiing, but nobody explains why skiing really [[appeals to]] people.’ Or how one activity relates to another, perhaps in unexpected ways, Tinsley said. Fishing, generally considered more of an outdoor [[recreational activity]], for example, is a form of [[self-expression]] like quilting or stamp collecting, because it gives people the opportunity to express some aspect of their [[personality]] by doing something completely different from their [[daily routine]], he said.`;

export const UNIT_4_EX_3_2 = [
  {
    prompt: "a feeling of doing what you have always wanted to do",
    answers: ["personal fulfilment", "fulfilment", "fulfillment"],
  },
  { prompt: "a deep understanding", answers: ["insight"] },
  { prompt: "a feature of", answers: ["aspect"] },
  {
    prompt: "something that is done for enjoyment in your free time",
    answers: ["leisure activity", "hobby", "recreational activity"],
  },
  { prompt: "things you do every day", answers: ["daily routine"] },
] as const;

/** Noun box (two columns as printed). */
export const UNIT_4_EX_4_1_BANK = [
  ["a need", "a balance", "a choice", "a change", "a chance", "a decision"],
  ["a goal", "a living", "a role", "an opportunity", "pressure (on)"],
] as const;

type CollocVerb = {
  verb: string;
  /** Number of answer lines (book bracket). */
  slots: number;
  /** Canonical answers shown in the key / accepted for a slot. */
  answers: readonly string[];
  /** Printed example answers (not editable). Length ≤ slots. */
  example?: readonly string[];
};

/**
 * Book layout: left column then right column, noun box beside.
 * achieve is the printed worked example (a goal / a balance).
 * make takes four nouns from the box, including a living.
 */
export const UNIT_4_EX_4_1_LEFT: readonly CollocVerb[] = [
  {
    verb: "achieve",
    slots: 2,
    answers: ["a goal", "a balance"],
    example: ["a goal", "a balance"],
  },
  {
    verb: "make",
    slots: 4,
    answers: ["a living", "a decision", "a change", "a choice"],
    example: ["a living"],
  },
  { verb: "meet", slots: 1, answers: ["a need"] },
  { verb: "miss", slots: 2, answers: ["a chance", "an opportunity"] },
];

export const UNIT_4_EX_4_1_RIGHT: readonly CollocVerb[] = [
  { verb: "play", slots: 1, answers: ["a role"] },
  { verb: "put", slots: 1, answers: ["pressure (on)"] },
  { verb: "set", slots: 1, answers: ["a goal"] },
  { verb: "take", slots: 2, answers: ["a chance", "an opportunity"] },
];

export const UNIT_4_EX_4_1 = [...UNIT_4_EX_4_1_LEFT, ...UNIT_4_EX_4_1_RIGHT];

export const UNIT_4_EX_4_1_KEY =
  "achieve a goal / a balance (example) · make a living / a decision / a change / a choice · meet a need · miss a chance / an opportunity · play a role · put pressure (on) · set a goal · take a chance / an opportunity";

/** Lead sentence printed in bold italics above the error-correction text. */
export const UNIT_4_EX_4_2_LEAD =
  "Although we have a better standard of living nowadays, in many ways our quality of life is not as good as in the past because we are always too busy to enjoy what we have.";

/**
 * Body paragraphs. Mistake #1 (`take`) is marked [[take]] so the UI can strike it
 * as the worked example; the other 13 wrong forms stay unmarked in the text.
 */
export const UNIT_4_EX_4_2_TEXT = `Everyday life today is much more complicated than in the past. Even in our leisure time we have to [[take]] so many choices about what to do or even what to watch on TV. We are often spoilt for choice and this can leave us feeling confused and dissatisfied. We all know that it is important to get a balance between work and play, but many of us do not succeed. Instead, we make extra pressure for ourselves by trying to be as successful in our work life as in our personal life.

Life in the past was much simpler as many people worked to get their basic needs. Today, for many of us, our job is not just a way of making a life. For many, work is an important role in our everyday life and gives us a strong sense of personal fulfilment. What is more, we have become much more materialistic. Many people get themselves goals such as buying a new house or car and so we measure our success by the material things we own. Desiring these luxuries is what motivates us to work much harder than in the past, so in many ways we choice this way of life.

We have worked hard to improve our standard of living, but it may have come at a very high price. We need to take some changes in our priorities so that family occasions are as important as business meetings. We should also make every possible opportunity to relax and enjoy our leisure time. Once you have given the decision to do this, you should find that your quality of life also improves. My ultimate aim is to have a happy family life. If I get this goal then I know I will not regret any chances I have lost to stay longer at the office.`;

/**
 * 14 corrections in book order. #1 is the printed example (take → make).
 * #4 is for → on in “put pressure on ourselves”.
 */
export const UNIT_4_EX_4_2 = [
  { n: 1, wrong: "take", answers: ["make"], example: true },
  { n: 2, wrong: "get", answers: ["achieve"] },
  { n: 3, wrong: "make", answers: ["put"] },
  { n: 4, wrong: "for", answers: ["on"] },
  { n: 5, wrong: "get", answers: ["meet"] },
  { n: 6, wrong: "life", answers: ["living"] },
  { n: 7, wrong: "is", answers: ["plays"] },
  { n: 8, wrong: "get", answers: ["set"] },
  { n: 9, wrong: "choice", answers: ["choose"] },
  { n: 10, wrong: "take", answers: ["make"] },
  { n: 11, wrong: "make", answers: ["take"] },
  { n: 12, wrong: "given", answers: ["made"] },
  { n: 13, wrong: "get", answers: ["achieve"] },
  { n: 14, wrong: "lost", answers: ["missed"] },
] as const;

export const UNIT_4_TEST = [
  {
    id: "1",
    before: "Main problem – children do not have a traditional ",
    after: ".",
    answers: ["hobby"],
  },
  {
    id: "2",
    before: "Give children jobs, for example cleaning the ",
    after: ".",
    answers: ["car"],
  },
  {
    id: "3",
    before: "At home, ask children to help in the ",
    after: ".",
    answers: ["kitchen"],
  },
  {
    id: "4",
    before: "Get children to make ",
    after: " ahead of time.",
    answers: ["presents", "gifts"],
  },
  {
    id: "5",
    before: "Get children involved in community work such as visiting the ",
    after: ".",
    answers: ["elderly"],
  },
  {
    id: "6",
    before: "Involve older children in long-term ",
    after: " in your community.",
    answers: ["projects"],
  },
  {
    id: "7",
    before: "You may get some ideas from the ",
    after: ".",
    answers: ["Internet", "internet"],
  },
  {
    id: "8",
    before: "The local ",
    after: " is often the best place to find ideas.",
    answers: ["library"],
  },
  {
    id: "9",
    before: "Make sure children stay ",
    after: ".",
    answers: ["active", "busy"],
  },
  {
    id: "10",
    before: "Children up to the age of ",
    after: " need to be supervised by an adult.",
    answers: ["12", "twelve"],
  },
] as const;
