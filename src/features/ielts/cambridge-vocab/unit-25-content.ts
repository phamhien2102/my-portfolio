/** Data for Cambridge Vocab · Unit 25 (General Training Writing Tasks 1 and 2). */

export const UNIT_25_SECTION_TITLES = {
  letters: "Writing Task 1",
  essays: "Writing Task 2",
} as const;

export type Unit25SortColumn = {
  id: string;
  label: string;
  words: readonly string[];
};

// ------------------------------
// Writing Task 1 · Test tip (book p.126)
// ------------------------------

export const UNIT_25_TEST_TIP_TASK_1 =
  "General Training Writing Task 1 is always a letter. You will be given a problem or a situation and you have to write a letter in response to this. Don’t copy the words from the question paper – use your own words. You must address all of the points raised and make sure that your ideas are organised in a logical way. When you have finished, check your spelling and that you have written at least 150 words. Remember to leave enough time for Task 2!";

// ------------------------------
// 1.1 / Letter-type sort (book p.126)
// ------------------------------

/** Book order, minus the printed example (`would be delighted` under Acceptance). */
export const UNIT_25_EX_1_1_POOL = [
  "apologise",
  "applicant",
  "appreciate",
  "forgive",
  "attend",
  "be considered",
  "excuse",
  "invitation",
  "confirm",
  "dissatisfied",
  "interview",
  "grateful",
  "help",
  "suggest",
  "propose",
  "sorry",
  "ask",
  "unhappy",
  "wonder",
  "complain",
] as const;

export const UNIT_25_EX_1_1_EXAMPLES: Readonly<Record<string, string>> = {
  "would be delighted": "acceptance",
};

export const UNIT_25_EX_1_1_COLUMNS: readonly Unit25SortColumn[] = [
  {
    id: "acceptance",
    label: "Acceptance",
    words: ["would be delighted", "attend", "invitation", "confirm"],
  },
  { id: "application", label: "Application", words: ["be considered", "interview", "applicant"] },
  { id: "apology", label: "Apology", words: ["sorry", "excuse", "forgive", "apologise"] },
  { id: "complaint", label: "Complaint", words: ["dissatisfied", "complain", "unhappy"] },
  { id: "enquiry", label: "Enquiry", words: ["wonder", "ask", "help"] },
  { id: "recommendation", label: "Recommendation", words: ["suggest", "propose"] },
  { id: "thanks", label: "Thanks", words: ["grateful", "appreciate"] },
];

// ------------------------------
// 1.2 / Complete with a word from 1.1 (book p.126)
// ------------------------------

export const UNIT_25_EX_1_2 = [
  {
    id: "1",
    before: "I am writing to ",
    after: " for my behaviour last night. It was inexcusable.",
    answers: ["apologise"] as const,
    example: true,
  },
  {
    id: "2",
    before: "I would like to ",
    after: " about the treatment I received at your hotel.",
    answers: ["complain"] as const,
  },
  {
    id: "3",
    before: "I hope that you will ",
    after: " me for behaving in this way.",
    answers: ["forgive", "excuse"] as const,
  },
  {
    id: "4",
    before: "I am very ",
    after: " for the amount of time you have given up to help me.",
    answers: ["grateful"] as const,
  },
  {
    id: "5",
    before: "Unfortunately, I will not be able to ",
    after: " the party.",
    answers: ["attend"] as const,
  },
  {
    id: "6",
    before: "I am writing to ",
    after: " for your help in finding a place to live.",
    answers: ["ask"] as const,
  },
] as const;

// ------------------------------
// 1.3 / Prepositions — sometimes none (book p.126)
// ------------------------------

/** Shown in the dropdown when the book offers “no preposition”. */
export const UNIT_25_NO_PREP = "–";

export const UNIT_25_EX_1_3 = [
  {
    id: "1",
    before: "I am sorry",
    after: "the damage that I caused.",
    choices: ["for", "from"],
    answer: "for",
    example: true,
  },
  {
    id: "2",
    before: "The manager told",
    after: "me that there were no rooms available.",
    choices: [UNIT_25_NO_PREP, "to"],
    answer: UNIT_25_NO_PREP,
  },
  {
    id: "3",
    before: "I was unhappy",
    after: "the way I was treated by your staff.",
    choices: ["for", "with"],
    answer: "with",
  },
  {
    id: "4",
    before: "I would like to enquire",
    after: "renting a car.",
    choices: ["about", "for"],
    answer: "about",
  },
  {
    id: "5",
    before: "I would like to be considered",
    after: "the position advertised.",
    choices: ["in", "for"],
    answer: "for",
  },
  {
    id: "6",
    before: "I am available to attend",
    after: "an interview at any time.",
    choices: [UNIT_25_NO_PREP, "to"],
    answer: UNIT_25_NO_PREP,
  },
  {
    id: "7",
    before: "I would like to explain",
    after: "what happened.",
    choices: [UNIT_25_NO_PREP, "of"],
    answer: UNIT_25_NO_PREP,
  },
  {
    id: "8",
    before: "Would you be able to help",
    after: "me?",
    choices: [UNIT_25_NO_PREP, "to"],
    answer: UNIT_25_NO_PREP,
  },
  {
    id: "9",
    before: "Thank you",
    after: "all of the help you have given me.",
    choices: ["about", "for"],
    answer: "for",
  },
  {
    id: "10",
    before: "I am looking forward",
    after: "seeing you soon.",
    choices: ["for", "to"],
    answer: "to",
  },
] as const;

// ------------------------------
// 1.4 / Letter endings A → B (book p.127)
// ------------------------------

/** Column B phrases in book order — matched by letter from column A. */
export const UNIT_25_EX_1_4_B = [
  { id: "A", text: "my CV" },
  { id: "B", text: "faithfully" },
  { id: "C", text: "in advance" },
  { id: "D", text: "sincerely" },
  { id: "E", text: "regards" },
  { id: "F", text: "grateful if you could" },
  { id: "G", text: "wishes" },
  { id: "H", text: "forward to" },
] as const;

export const UNIT_25_EX_1_4_CHOICES = ["A", "B", "C", "D", "E", "F", "G", "H"] as const;

export const UNIT_25_EX_1_4 = [
  { id: "1", prompt: "Thank you", answers: ["C"] as const, example: true },
  { id: "2", prompt: "I would be", answers: ["F"] as const },
  { id: "3", prompt: "I look", answers: ["H"] as const },
  { id: "4", prompt: "I have enclosed", answers: ["A"] as const },
  { id: "5", prompt: "Best", answers: ["G"] as const },
  { id: "6", prompt: "Kind", answers: ["E"] as const },
  /** Either closing works with either “Yours”. */
  { id: "7", prompt: "Yours", answers: ["B", "D"] as const },
  { id: "8", prompt: "Yours", answers: ["D", "B"] as const },
] as const;

// ------------------------------
// 1.5 / Begin and end a letter (book p.127)
// ------------------------------

export type Unit25Salutation = "first-name" | "title-family" | "sir-madam";

export const UNIT_25_EX_1_5 = [
  {
    id: "1",
    prompt: "a friend, or someone you know well and address by their first name",
    opening: "first-name" as Unit25Salutation,
    closings: ["best wishes"],
    key: "Dear (first name only) … Best wishes",
  },
  {
    id: "2",
    prompt: "your employer",
    opening: "title-family" as Unit25Salutation,
    closings: ["kind regards"],
    key: "Dear Mr / Ms (family name) … Kind regards",
  },
  {
    id: "3",
    prompt: "a person you have never met",
    opening: "sir-madam" as Unit25Salutation,
    closings: ["yours faithfully"],
    key: "Dear Sir or Madam … Yours faithfully",
  },
  {
    id: "4",
    prompt: "a person you have met only briefly, but whose name you know",
    opening: "title-family" as Unit25Salutation,
    closings: ["yours sincerely"],
    key: "Dear Mr / Ms (family name) … Yours sincerely",
  },
] as const;

// ------------------------------
// Writing Task 2 · Test tip + essay question (book p.127)
// ------------------------------

export const UNIT_25_TEST_TIP_TASK_2 =
  "Writing Task 2 is a discursive essay. You will be given a topic to write about. You should write a plan so that your ideas are organised logically and coherently. Try to use a wide variety of vocabulary and don’t copy words from the question paper. Try not to repeat the same words or ideas. When you have finished, check your spelling and make sure you have written at least 250 words.";

export const UNIT_25_EX_2_1_STATEMENT =
  "A lot of people find it difficult to write letters and often avoid doing so altogether. Letter writing is a dying art.";

// ------------------------------
// 2.2 / Replace the underlined words (book p.127)
// ------------------------------

export const UNIT_25_EX_2_2_BANK = [
  "writing letters",
  "gradually disappearing",
  "struggle",
  "produce",
  "this skill",
  "many",
  "frequently",
  "completely",
] as const;

export const UNIT_25_EX_2_2 = [
  { id: "1", answers: ["many"] as const },
  { id: "2", answers: ["struggle"] as const },
  { id: "3", answers: ["produce"] as const },
  { id: "4", answers: ["frequently"] as const },
  { id: "5", answers: ["writing letters"] as const },
  { id: "6", answers: ["completely"] as const },
  { id: "7", answers: ["this skill"] as const },
  { id: "8", answers: ["gradually disappearing"] as const },
] as const;

export const UNIT_25_EX_2_2_TEXT =
  "It is true that __a lot of__ {{1}} people __find it difficult__ {{2}} to __write__ {{3}} letters and __often__ {{4}} avoid __doing so__ {{5}} __altogether__ {{6}}. I don’t agree that __letter writing__ {{7}} is __a dying art__ {{8}}.";

// ------------------------------
// 3.1 / Linking-word functions (book p.128)
// ------------------------------

/** Book order, minus the printed example (`First` under Sequencing ideas). */
export const UNIT_25_EX_3_1_POOL = [
  "similarly",
  "as a result",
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
  "not only … but … also…",
  "furthermore",
  "to summarise",
  "now",
  "in other words",
  "consequently",
  "therefore",
  "because",
  "or",
  "also",
  "on the other hand",
  "for example",
] as const;

export const UNIT_25_EX_3_1_EXAMPLES: Readonly<Record<string, string>> = {
  first: "sequencing",
};

export const UNIT_25_EX_3_1_COLUMNS: readonly Unit25SortColumn[] = [
  {
    id: "sequencing",
    label: "Sequencing ideas",
    words: ["first", "now", "secondly", "finally"],
  },
  {
    id: "adding",
    label: "Adding supporting ideas",
    words: ["in addition", "and", "not only … but … also…", "furthermore", "also"],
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
  { id: "examples", label: "Giving examples", words: ["such as", "for example"] },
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
    words: ["as a result", "to summarise", "consequently", "therefore", "in conclusion"],
  },
];

// ------------------------------
// 3.2 / Underline the correct linking word (book p.128)
// ------------------------------

export const UNIT_25_EX_3_2 = [
  {
    id: "1",
    before: "It can be difficult to write an essay,",
    after: "there are several things you can do to make the job easier.",
    choices: ["because", "although"],
    answer: "although",
    example: true,
  },
  {
    id: "2",
    before: "There are several things you can do to make writing easier.",
    after: ", it can be helpful to make a rough plan of your ideas.",
    choices: ["For example", "However"],
    answer: "For example",
  },
  {
    id: "3",
    before:
      "It can be helpful to practise writing within the time limit. You can time yourself with a clock",
    after: "a stopwatch.",
    choices: ["and", "or"],
    answer: "or",
  },
  {
    id: "4",
    before: "You will not be allowed to use equipment",
    after: "a dictionary during the test.",
    choices: ["as a result", "such as"],
    answer: "such as",
  },
  {
    id: "5",
    before: "I think I did well in the test",
    after: "I did run out of time at the end.",
    choices: ["although", "in spite of"],
    answer: "although",
  },
  {
    id: "6",
    before: "I think that my vocabulary has improved",
    after: "reading this book.",
    choices: ["because", "as a result of"],
    answer: "as a result of",
  },
] as const;

// ------------------------------
// 3.3 / Improve the essay with linking words (book pp.128–129)
// ------------------------------

export const UNIT_25_EX_3_3_BANK = [
  "however",
  "firstly",
  "furthermore",
  "such as",
  "nevertheless",
  "in addition",
  "consequently",
  "because",
  "particularly",
  "because of",
  "as a result",
] as const;

export const UNIT_25_EX_3_3 = [
  { id: "1", answers: ["However", "Nevertheless"] as const, example: true },
  { id: "2", answers: ["Firstly"] as const },
  { id: "3", answers: ["Furthermore", "In addition"] as const },
  { id: "4", answers: ["As a result", "Consequently"] as const },
  { id: "5", answers: ["such as"] as const },
  { id: "6", answers: ["Nevertheless", "However"] as const },
  { id: "7", answers: ["because"] as const },
  { id: "8", answers: ["particularly"] as const },
  { id: "9", answers: ["Because of"] as const },
  { id: "10", answers: ["Consequently", "As a result"] as const },
] as const;

export const UNIT_25_EX_3_3_TEXT = `It is true that many people struggle to produce letters and often avoid writing letters completely. {{1}}, I don’t agree that this skill is gradually disappearing.

{{2}} let us consider the reasons why people find it so difficult to write. To begin with, writing letters is less frequent nowadays thanks to modern technology. These days we are much more likely to email someone than write a letter. {{3}} our business communications have become more informal than in the past. {{4}}, a less formal style of writing is more acceptable. Other forms of modern communication {{5}} text messaging have reduced our writing skills even further.

{{6}}, I still feel that letter writing is an important skill to learn {{7}} there are many parts of the world where it is very important to be formal. This is {{8}} true if you are involved in international business. {{9}} globalisation, the business world is becoming more and more international and it is not always possible to pick up the telephone to talk to people. {{10}}, I believe that letter writing will never die out completely. And, even though these letters may be written on computers rather than by hand, we still need to learn and practise this skill.`;

// ------------------------------
// 4.1 / Opinion adverbs A → B (book p.129)
// ------------------------------

export const UNIT_25_EX_4_1_MEANINGS = [
  { letter: "A", text: "it is easy to understand" },
  { letter: "B", text: "it is easy to understand" },
  { letter: "C", text: "it is well deserved" },
  { letter: "D", text: "this is my own opinion" },
  { letter: "E", text: "I believe this is a sad thing" },
  { letter: "F", text: "I believe this is a good thing" },
  { letter: "G", text: "I believe this is a good thing" },
] as const;

export const UNIT_25_EX_4_1_CHOICES = ["A", "B", "C", "D", "E", "F", "G"] as const;

export const UNIT_25_EX_4_1 = [
  { id: "1", prompt: "personally", answers: ["D"] as const, example: true },
  { id: "2", prompt: "unfortunately", answers: ["E"] as const },
  { id: "3", prompt: "clearly", answers: ["A", "B"] as const },
  { id: "4", prompt: "obviously", answers: ["A", "B"] as const },
  { id: "5", prompt: "justifiably", answers: ["C"] as const },
  { id: "6", prompt: "thankfully", answers: ["F", "G"] as const },
  { id: "7", prompt: "fortunately", answers: ["F", "G"] as const },
] as const;

// ------------------------------
// 4.2 / Complete with adverbs from 4.1 (book p.129)
// ------------------------------

export const UNIT_25_EX_4_2 = [
  {
    id: "1",
    before: "",
    after: ", I think learning vocabulary is a good idea.",
    answers: ["Personally"] as const,
    example: true,
  },
  {
    id: "2",
    before: "",
    after: ", I remembered how to spell the word correctly on the day of the exam.",
    answers: ["Fortunately", "Thankfully"] as const,
  },
  {
    id: "3",
    before: "He worked very hard, so when he received his test results he was ",
    after: " proud.",
    answers: ["justifiably"] as const,
  },
  {
    id: "4",
    before: "",
    after: ", my friend didn’t study for the test so he didn’t do very well.",
    answers: ["Unfortunately"] as const,
  },
  {
    id: "5",
    before: "",
    after: ", if you work hard then you will improve.",
    answers: ["Clearly", "Obviously"] as const,
  },
] as const;

// ------------------------------
// 5 / Register and spelling in the conclusion (book p.129)
// ------------------------------

export const UNIT_25_TEST_TIP_REGISTER_INTRO =
  "In formal essay writing you must use the correct register. This means you should avoid using informal words e.g.";

export const UNIT_25_EX_5 = [
  { id: "1", wrong: "through", answers: ["though"] as const, example: true, register: false },
  { id: "2", wrong: "guys", answers: ["people"] as const, register: true },
  { id: "3", wrong: "a bit", answers: ["quite", "rather", "somewhat"] as const, register: true },
  {
    id: "4",
    wrong: "is stuff",
    answers: ["are things", "is something", "there are things", "there is something"] as const,
    register: true,
  },
  { id: "5", wrong: "imporve", answers: ["improve"] as const, register: false },
  { id: "6", wrong: "there", answers: ["their"] as const, register: false },
  { id: "7", wrong: "to", answers: ["too"] as const, register: false },
  { id: "8", wrong: "Personaly", answers: ["Personally"] as const, register: false },
  { id: "9", wrong: "belive", answers: ["believe"] as const, register: false },
  { id: "10", wrong: "wanna", answers: ["want to"] as const, register: true },
  { id: "11", wrong: "impresion", answers: ["impression"] as const, register: false },
  { id: "12", wrong: "writting", answers: ["writing"] as const, register: false },
] as const;

/** `{{n}}` marks the underlined, numbered word from `UNIT_25_EX_5`. */
export const UNIT_25_EX_5_TEXT =
  "To sum up, even {{1}} many {{2}} think writing letters is {{3}} difficult, there {{4}} they can do to {{5}} {{6}} writing skills if they find it {{7}} difficult. {{8}}, I {{9}} that if you {{10}} make a good {{11}} in any situation, then you need good {{12}} skills.";

export const UNIT_25_EX_5_REGISTER_NOTE =
  "The following words are too informal: guys, a bit, stuff, wanna.";
