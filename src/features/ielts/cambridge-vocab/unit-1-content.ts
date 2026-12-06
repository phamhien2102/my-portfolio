/** Unit 1 · Growing up — exercises transcribed from Cambridge Vocabulary for IELTS. */

export const UNIT_1_TOPIC = "Growing up";
export const UNIT_1_SUBTITLE = "Relationships, families and early learning";

export const UNIT_1_READING_TITLE =
  "Study links early friendships with high-quality sibling relationships";

/** Reading for §2.1 — `[[…]]` marks scan words to underline. */
export const UNIT_1_READING = `Children who experience a [[rewarding]] friendship before the birth of a [[sibling]] are likely to have a better relationship with that brother or sister that endures throughout their childhood, said Laurie Kramer in a University of Illinois study published in December’s Journal of Family Psychology.

‘When early friendships are successful, young children get the chance to master sophisticated social and emotional skills, even more than they do with a parent. When parents [[relate]] to a child, they do a lot of the work, figuring out what the child needs and then [[accommodating]] those needs,’ says Kramer. However, this is not usually the case when two children are interacting.

The research showed that the benefits of early friends are long-lasting. Children who had a positive relationship with a best friend before the birth of a [[sibling]] ultimately had a good relationship with their [[sibling]] that lasted throughout [[adolescence]], Kramer said. And children who as preschoolers were able to coordinate play with a friend, manage conflicts, and keep an [[interaction]] positive in tone were most likely as teenagers to avoid the negative sibling [[interaction]] that can sometimes launch children on a path of anti-social behavior, she added. ‘From birth, parents can [[nurture]] and help develop these social competencies (or skills) by making eye contact with their babies, offering toys and playing with them,’ she said.`;

export const UNIT_1_SCAN_WORDS = [
  "rewarding",
  "sibling",
  "relate",
  "accommodating",
  "adolescence",
  "interaction",
  "nurture",
] as const;

export const UNIT_1_EX_1_1_TOPICS = [
  "a study problem",
  "your favourite music",
  "buying something expensive",
  "the last film you saw",
] as const;

export const UNIT_1_EX_1_1_OPTIONS = [
  { id: "A", label: "your family" },
  { id: "B", label: "your friends" },
  { id: "C", label: "a teacher" },
] as const;

/** Self-check only — opinions vary; book has no fixed key for 1.1. */
export const UNIT_1_EX_1_1_SELF_CHECK = true;

export const UNIT_1_EX_1_2 = [
  {
    speaker: "A",
    topic: "4",
    words: "movies, latest releases",
    person: "classmates",
    example: true,
  },
  {
    speaker: "B",
    topic: "1",
    words: "academically, struggling with an assignment",
    person: "tutor",
  },
  {
    speaker: "C",
    topic: "3",
    words: "get a car",
    person: "big brother",
  },
  {
    speaker: "D",
    topic: "2",
    words: "violin, piano, cello, popular bands, singers, classical music",
    person: "grandad",
  },
] as const;

export const UNIT_1_EX_1_3 = [
  {
    prompt: "The relationship between my brother and me is very close.",
    answers: ["C"],
  },
  {
    prompt: "I have a lot more in common with my friends than with my family.",
    answers: ["A"],
  },
  {
    prompt: "I have established a close connection with an older member of my family.",
    answers: ["D"],
  },
  {
    prompt: "The relationship between my parents and me has broken down.",
    answers: ["B"],
  },
] as const;

export const UNIT_1_EX_1_4 = [
  {
    before: "My sister and I have totally different tastes. In fact we don’t have much ",
    after: " at all.",
    answers: ["in common"],
  },
  {
    before: "There is a very close ",
    after: " between a mother and a newborn baby.",
    answers: ["bond", "connection"],
  },
  {
    before: "It can take time to ",
    after: " a relationship with new colleagues.",
    answers: ["establish", "develop"],
  },
  {
    before: "After the argument there was a real breakdown in the ",
    after: " between them.",
    answers: ["relationship"],
  },
  {
    before: "She has always had a close ",
    after: " with her grandmother.",
    answers: ["connection", "bond", "relationship"],
  },
  {
    before: "There was a lot of ",
    after: " between the two brothers when they were teenagers.",
    answers: ["conflict"],
  },
] as const;

export const UNIT_1_EX_2_2 = [
  { prompt: "help someone/something develop and grow", answers: ["nurture"] },
  { prompt: "agreeing to a demand", answers: ["accommodating"] },
  { prompt: "brother or sister", answers: ["sibling"] },
  { prompt: "respond to somebody", answers: ["relate"] },
  {
    prompt: "the stage between childhood and adulthood",
    answers: ["adolescence"],
  },
  { prompt: "giving a lot of pleasure", answers: ["rewarding"] },
  { prompt: "communication", answers: ["interaction"] },
] as const;

export const UNIT_1_EX_2_3 = [
  {
    prompt:
      "If young children have good friends then they will have a good relationship with their brother or sister.",
    answers: ["T", "true"],
  },
  {
    prompt: "Parents help their children develop more social and emotional skills than friends do.",
    answers: ["F", "false"],
  },
  {
    prompt: "Friends will give you what you want more often than your parents do.",
    answers: ["F", "false"],
  },
  {
    prompt:
      "Teenagers who fight with their brothers or sisters may behave in a way that is socially unacceptable.",
    answers: ["T", "true"],
  },
  {
    prompt:
      "If parents play with their children more then they will learn how to be more sociable.",
    answers: ["T", "true"],
  },
] as const;

export const UNIT_1_EX_2_4_WORDS = [
  "adopt",
  "conflict",
  "family",
  "nurture",
  "related",
  "relation",
  "relationship",
  "relative",
] as const;

export const UNIT_1_EX_2_4_BANK = UNIT_1_EX_2_4_WORDS.join(" · ");

export const UNIT_1_EX_2_4 = [
  {
    before: "The wolf is a member of the dog ",
    after: ".",
    answers: ["family"],
  },
  {
    before: "The company decided to ",
    after: " a new approach to staff recruitment.",
    answers: ["adopt"],
  },
  {
    before: "The study found a strong ",
    after: " between a lack of friends and sibling rivalry.",
    answers: ["relationship", "correlation"],
  },
  {
    before: "Whether you think the price of goods is high is ",
    after: " to the amount of money you earn.",
    answers: ["relative"],
  },
  {
    before: "Studies have shown that stress in adulthood can be ",
    after: " to an unhappy childhood.",
    answers: ["related"],
  },
  {
    before: "Good teachers identify the talents of their students and ",
    after: " them.",
    answers: ["nurture"],
  },
  {
    before: "There was a lot of ",
    after: " between the marketing and sales departments.",
    answers: ["conflict"],
  },
  {
    before: "I am writing in ",
    after: " to your letter of 15 May.",
    answers: ["relation"],
  },
] as const;

export const UNIT_1_EX_3_1_A_WORDS = [
  "active",
  "family",
  "maternal",
  "sibling",
  "stable",
  "extended",
  "immediate",
  "physical",
  "striking",
] as const;

export const UNIT_1_EX_3_1_B_WORDS = [
  "family",
  "instinct",
  "rivalry",
  "upbringing",
  "gatherings",
  "resemblance",
  "role",
] as const;

export const UNIT_1_EX_3_1_A = UNIT_1_EX_3_1_A_WORDS.join(" · ");
export const UNIT_1_EX_3_1_B = UNIT_1_EX_3_1_B_WORDS.join(" · ");

/** Book answer key — order free; students fill 10 blank lines. */
export const UNIT_1_EX_3_1 = [
  { answers: ["immediate family"] },
  { answers: ["extended family"] },
  { answers: ["family gatherings"] },
  { answers: ["sibling rivalry"] },
  { answers: ["stable upbringing"] },
  { answers: ["active role"] },
  { answers: ["family resemblance"] },
  { answers: ["physical resemblance"] },
  { answers: ["striking resemblance"] },
  { answers: ["maternal instinct"] },
] as const;

export const UNIT_1_EX_3_3 = [
  { prompt: "caring and supportive", answers: ["close-knit"] },
  { prompt: "the emotional connection between people or places", answers: ["ties"] },
  { prompt: "very similar", answers: ["alike"] },
  { prompt: "a person’s nature or character", answers: ["temperament"] },
  { prompt: "determined not to change your mind", answers: ["stubborn"] },
  { prompt: "received from your parents genetically", answers: ["inherited"] },
] as const;

/** Listening Section 1 answers (book key — accept common IELTS variants). */
export const UNIT_1_TEST_PRACTICE = [
  { label: "Child’s first name", answers: ["Alex", "Alexandra"] },
  { label: "Age", answers: ["3", "three"] },
  {
    label: "Birthday",
    answers: ["8 November", "8th November", "November 8", "8.11", "11.8", "8/11", "11/8"],
  },
  { label: "Other children in the family: a brother aged", answers: ["5", "five"] },
  { label: "Address", answers: ["108 Park Road"] },
  { label: "Relationship to child", answers: ["grandmother"] },
  { label: "Has difficulty ______ during the day", answers: ["sleeping", "falling asleep"] },
  { label: "Is able to ______ herself", answers: ["dress", "get dressed"] },
  {
    label: "Days required",
    answers: ["Monday and Tuesday", "Monday Tuesday", "Monday & Tuesday"],
  },
  {
    label: "Pick-up time",
    answers: ["4:00", "4.00", "4pm", "4 pm", "4 p.m.", "four o’clock", "four o'clock"],
  },
] as const;
