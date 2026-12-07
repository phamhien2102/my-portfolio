/** Data for Cambridge Vocab · Unit 24 (Academic Writing Task 2). */

export const UNIT_24_SECTION_TITLES = {
  linking: "Linking words",
  opinion: "Opinion words",
  register: "Finishing off and register",
} as const;

// ------------------------------
// Getting started · 1.1 / Essay question (book p.122)
// ------------------------------

export const UNIT_24_TEST_TIP_START =
  "Before you start writing, read the question very carefully and be sure to address all of the points raised. Use your introduction to rephrase the question. Don’t repeat words and phrases from the question.";

export const UNIT_24_ESSAY_QUESTION = [
  "A lot of students find it difficult to write good essays. There is little that you can do to make your essays better or to make the job easier.",
  "To what extent do you agree or disagree?",
] as const;

// ------------------------------
// 1.2 / Replace the underlined words (book p.122)
// ------------------------------

export const UNIT_24_EX_1_2_BANK = [
  "task",
  "less difficult",
  "struggle",
  "produce",
  "high-quality",
  "many",
  "improve",
] as const;

/** Underlined phrases in reading order; `{{id}}` marks them in the text below. */
export const UNIT_24_EX_1_2 = [
  { id: "1", underlined: "a lot of", answers: ["many"] as const },
  { id: "2", underlined: "find it difficult", answers: ["struggle"] as const },
  { id: "3", underlined: "write", answers: ["produce"] as const },
  { id: "4", underlined: "good", answers: ["high-quality", "high quality"] as const },
  {
    id: "5",
    underlined: "make your essays better",
    answers: ["improve your essays", "improve"] as const,
  },
  { id: "6", underlined: "job", answers: ["task"] as const },
  { id: "7", underlined: "easier", answers: ["less difficult"] as const },
] as const;

export const UNIT_24_EX_1_2_TEXT =
  "It is true that {{1}} students {{2}} to {{3}} {{4}} essays. I don’t agree that there is little you can do to {{5}} or to make the {{6}} {{7}}.";

export const UNIT_24_EX_1_2_MODEL =
  "It is true that many students struggle to produce high-quality essays. I don’t agree that there is little you can do to improve your essays or to make the task less difficult.";

// ------------------------------
// Linking words · 2.1 / Sort by function (book p.122)
// ------------------------------

/** Book box order, read down each of the three printed columns. */
export const UNIT_24_LINK_POOL = [
  "similarly",
  "as a result",
  "indeed",
  "nonetheless",
  "finally",
  "however",
  "although",
  "secondly",
  "despite",
  "in addition",
  "such as",
  "that is",
  "alternatively",
  "and",
  "while",
  "whereas",
  "in conclusion",
  "but",
  "because of",
  "not only ... but ... also",
  "furthermore",
  "to summarise",
  "now",
  "in other words",
  "consequently",
  "to illustrate this",
  "firstly",
  "therefore",
  "because",
  "or",
  "also",
  "on the other hand",
  "for example",
] as const;

export type Unit24LinkColumnId =
  | "sequencing"
  | "adding"
  | "contrasting"
  | "examples"
  | "alternative"
  | "explanation"
  | "conclusion";

export const UNIT_24_LINK_EXAMPLE = { word: "firstly", column: "sequencing" } as const;

export const UNIT_24_LINK_COLUMNS: readonly {
  id: Unit24LinkColumnId;
  label: string;
  words: readonly string[];
}[] = [
  {
    id: "sequencing",
    label: "Sequencing ideas",
    words: ["firstly", "now", "secondly", "finally"],
  },
  {
    id: "adding",
    label: "Adding supporting ideas",
    words: ["in addition", "indeed", "and", "not only ... but ... also", "furthermore", "also"],
  },
  {
    id: "contrasting",
    label: "Introducing a contrasting idea",
    words: [
      "nonetheless",
      "however",
      "although",
      "despite",
      "while",
      "whereas",
      "but",
      "on the other hand",
    ],
  },
  {
    id: "examples",
    label: "Giving examples",
    words: ["such as", "to illustrate this", "for example"],
  },
  {
    id: "alternative",
    label: "Giving an alternative",
    words: ["similarly", "alternatively", "or"],
  },
  {
    id: "explanation",
    label: "Giving an explanation",
    words: ["that is", "in other words", "because", "because of"],
  },
  {
    id: "conclusion",
    label: "Drawing a conclusion",
    words: ["as a result", "consequently", "therefore", "to summarise", "in conclusion"],
  },
];

// ------------------------------
// 2.2 / Underline the correct linking word (book p.123)
// ------------------------------

export const UNIT_24_TEST_TIP_LINKING =
  "Support your ideas with evidence and relevant examples. Make sure that your ideas are well organised and easy to follow by using the correct linking words.";

export const UNIT_24_EX_2_2 = [
  {
    id: "1",
    before: "It can be difficult to write an essay,",
    choices: ["because", "although"] as const,
    after: "there are several things you can do to make the job easier.",
    answers: ["although"] as const,
    example: true,
  },
  {
    id: "2",
    before: "There are several things you can do to make writing easier.",
    choices: ["For example", "However"] as const,
    after: ", it can be helpful to make a rough plan of your ideas.",
    answers: ["For example"] as const,
  },
  {
    id: "3",
    before:
      "It can be helpful to practise writing within the time limit. You can time yourself with a clock",
    choices: ["and", "or"] as const,
    after: "a stopwatch.",
    answers: ["or"] as const,
  },
  {
    id: "4",
    before: "You will not be allowed to use equipment",
    choices: ["as a result", "such as"] as const,
    after: "a dictionary during the test.",
    answers: ["such as"] as const,
  },
  {
    id: "5",
    before: "I think I did well in the test",
    choices: ["although", "in spite of"] as const,
    after: "I did run out of time at the end.",
    answers: ["although"] as const,
  },
  {
    id: "6",
    before: "I think that my vocabulary has improved",
    choices: ["because", "as a result of"] as const,
    after: "reading this book.",
    answers: ["as a result of"] as const,
  },
] as const;

// ------------------------------
// 2.3 / Improve the essay (book p.123)
// ------------------------------

export const UNIT_24_EX_2_3_BANK = [
  "however",
  "firstly",
  "in other words",
  "furthermore",
  "also",
  "such as",
  "alternatively",
  "now",
  "nevertheless",
  "in addition",
  "because",
  "similarly",
] as const;

export const UNIT_24_EX_2_3 = [
  { id: "1", answers: ["However / Nevertheless"] as const, example: true },
  { id: "2", answers: ["Firstly"] as const },
  { id: "3", answers: ["in other words"] as const },
  { id: "4", answers: ["Furthermore", "In addition"] as const },
  { id: "5", answers: ["also"] as const },
  { id: "6", answers: ["such as"] as const },
  { id: "7", answers: ["Alternatively"] as const },
  { id: "8", answers: ["Furthermore", "In addition"] as const },
  { id: "9", answers: ["Now"] as const },
  { id: "10", answers: ["Nevertheless", "However"] as const },
  { id: "11", answers: ["because"] as const },
  { id: "12", answers: ["Similarly"] as const },
] as const;

export const UNIT_24_EX_2_3_TEXT = `It is true that many students struggle to produce high-quality essays. {{1}}, I don’t agree that there is little you can do to improve your essays or to make the task less difficult.

{{2}}, let us examine what an essay needs in order to be considered ‘good’. To begin with, a good essay must answer the question fully, {{3}}, it must address each of the points raised in the essay title. {{4}}, it must present these points in an organised and logical way. A good writer will {{5}} avoid using the same words and phrases. This can be easily achieved by using techniques {{6}} paraphrasing. {{7}}, you can use synonyms of words rather than repeating the same ones. {{8}}, all of the ideas presented in your essay must be relevant and supported by examples.

{{9}}, let us consider what students can do in order to improve their essay-writing skills. Clearly, a good knowledge of the language is required to be able to write an essay that has few errors and communicates well. {{10}}, writing a good essay requires more than good language skills {{11}} people often find it difficult to write essays even in their own language. As with any skill, the best way to learn is from our mistakes. To learn how to ride a bike you need to get on one and fall off a few times. {{12}}, students can improve their essay writing through making and correcting mistakes and through constant practice.`;

// ------------------------------
// Opinion words · 3.1 / Match adverbs (book p.124)
// ------------------------------

/** Column B — A/B and F/G are printed with identical meanings, so either letter scores. */
export const UNIT_24_EX_3_1_MEANINGS = [
  { id: "A", text: "it is easy to understand" },
  { id: "B", text: "it is easy to understand" },
  { id: "C", text: "it is well deserved" },
  { id: "D", text: "this is my own opinion" },
  { id: "E", text: "I believe this is a sad thing" },
  { id: "F", text: "I believe this is a good thing" },
  { id: "G", text: "I believe this is a good thing" },
] as const;

export const UNIT_24_EX_3_1_CHOICES = ["A", "B", "C", "D", "E", "F", "G"] as const;

export const UNIT_24_EX_3_1 = [
  { id: "1", prompt: "personally", answers: ["D"] as const, example: true },
  { id: "2", prompt: "unfortunately", answers: ["E"] as const },
  { id: "3", prompt: "clearly", answers: ["A", "B"] as const },
  { id: "4", prompt: "obviously", answers: ["A", "B"] as const },
  { id: "5", prompt: "justifiably", answers: ["C"] as const },
  { id: "6", prompt: "thankfully", answers: ["F", "G"] as const },
  { id: "7", prompt: "fortunately", answers: ["F", "G"] as const },
] as const;

// ------------------------------
// 3.2 / Adverbs + punctuation (book p.124)
// ------------------------------

export const UNIT_24_EX_3_2 = [
  {
    id: "1",
    before: "",
    after: " I think learning vocabulary is a good idea.",
    answers: ["Personally,"] as const,
    example: true,
  },
  {
    id: "2",
    before: "",
    after: " I remembered how to spell the word correctly on the day of the exam.",
    answers: ["Fortunately,", "Thankfully,"] as const,
  },
  {
    id: "3",
    before: "When I received my results I was ",
    after: " proud.",
    answers: ["justifiably"] as const,
  },
  {
    id: "4",
    before: "",
    after: " my friend didn’t study for the test so he didn’t do very well.",
    answers: ["Unfortunately,"] as const,
  },
  {
    id: "5",
    before: "",
    after: " if you work hard then you will improve.",
    answers: ["Clearly,", "Obviously,"] as const,
  },
] as const;

// ------------------------------
// Finishing off and register · 4.1 / Spelling (book p.125)
// ------------------------------

export const UNIT_24_TEST_TIP_FINISH =
  "Use your conclusion to summarise your main points. When you have finished, carefully edit your work and check your spelling.";

export const UNIT_24_EX_4_1_SCRAMBLED =
  "Recnet resaerch at an Engilsh uinervtisy sugegsts taht it deosn’t mttaer waht oredr the ltteers in a wrod are, the olny impotarnt tihng is that the frist and lsat ltteers are in the rghit pclae. Eevn thuogh the mddile ltteers mghit be mxied up, people dno’t hvae a prolbem raeding the wrods. Tihs is becuase we raed the wrod as a wohle rahter tahn eevry ltteer by iteslf.";

export const UNIT_24_EX_4_1_MODEL =
  "Recent research at an English university suggests that it doesn’t matter what order the letters in a word are, the only important thing is that the first and last letters are in the right place. Even though the middle letters might be mixed up, people don’t have a problem reading the words. This is because we read the word as a whole rather than every letter by itself.";

// ------------------------------
// 4.2 / Register + spelling in a conclusion (book p.125)
// ------------------------------

export const UNIT_24_EX_4_2 = [
  { id: "1", underlined: "through", answers: ["though"] as const, example: true },
  { id: "2", underlined: "guys", answers: ["people"] as const },
  { id: "3", underlined: "a bit", answers: ["quite", "rather", "somewhat"] as const },
  {
    id: "4",
    underlined: "is stuff",
    answers: ["are things", "is something", "there are things", "there is something"] as const,
  },
  { id: "5", underlined: "imporve", answers: ["improve"] as const },
  { id: "6", underlined: "there", answers: ["their"] as const },
  { id: "7", underlined: "Personaly,", answers: ["Personally,", "Personally"] as const },
  { id: "8", underlined: "belive", answers: ["believe"] as const },
  { id: "9", underlined: "wanna", answers: ["want to"] as const },
  { id: "10", underlined: "aproach", answers: ["approach"] as const },
  { id: "11", underlined: "too", answers: ["to"] as const },
  { id: "12", underlined: "throughly", answers: ["thoroughly"] as const },
] as const;

export const UNIT_24_EX_4_2_TEXT =
  "To sum up, even {{1}} many {{2}} think writing essays is {{3}} difficult, there {{4}} they can do to {{5}} {{6}} writing skills. {{7}} I {{8}} that if you {{9}} get a good score in an exam situation then you need to make sure that you {{10}} the essay question in a logical and organised way. Finally, you need {{11}} leave enough time to check over your work {{12}} at the end.";

/** Underlined items that change because of register (key: guys, a bit, stuff, wanna). */
export const UNIT_24_EX_4_2_REGISTER = ["2", "3", "4", "9"] as const;
