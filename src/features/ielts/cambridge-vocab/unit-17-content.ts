/** Unit 17 · Talking business — employment, management and marketing. */

export const UNIT_17_EX_1_1 = ["a shop", "a restaurant", "a hotel", "an office"] as const;

export const UNIT_17_EX_1_1_PROMPTS = [
  "Have you ever worked in a shop, restaurant, hotel or office?",
  "If not, would you like to? Why / why not?",
] as const;

/** Book §1.2 — industry bank + adjectives from Track 17a. */
export const UNIT_17_EX_1_2_BANK = ["advertising", "building", "hospitality", "retail"] as const;

export const UNIT_17_EX_1_2 = [
  {
    id: "1",
    industry: ["retail"],
    adjectives: ["unskilled, monotonous", "unskilled monotonous"],
  },
  {
    id: "2",
    industry: ["hospitality"],
    adjectives: ["demanding, exhausting", "demanding exhausting"],
  },
  {
    id: "3",
    industry: ["building"],
    adjectives: ["physical, manual", "physical manual", "manual, physical", "manual physical"],
  },
  {
    id: "4",
    industry: ["advertising"],
    adjectives: ["rewarding"],
  },
] as const;

export const UNIT_17_EX_1_3 = [
  {
    id: "1",
    before: "I'm employed on a casual basis, so my ",
    after: " are paid at the end of each week.",
    answers: ["wages"],
  },
  {
    id: "2",
    before: "Over 100 members of staff were made ",
    after: " when the new machines were installed in the factory.",
    answers: ["redundant"],
  },
  {
    id: "3",
    before: "It is important to have experience in the ",
    after: " as well as academic qualifications.",
    answers: ["workplace"],
  },
  {
    id: "4",
    before: "I do ",
    after: " so I often have to sleep during the day.",
    answers: ["shift work", "shiftwork"],
  },
  {
    id: "5",
    before: "The owners had a meeting with all of the ",
    after: " to discuss the takeover.",
    answers: ["staff"],
  },
  {
    id: "6",
    before: "The government may decide to raise the age at which people ",
    after: " from work from 65 to 70.",
    answers: ["retire"],
  },
  {
    id: "7",
    before: "My boss has asked me to work ",
    after: " tomorrow, so I won't be home until late.",
    answers: ["overtime"],
  },
  {
    id: "8",
    before: "Our junior staff ",
    after: " $12 per hour.",
    answers: ["earn", "are paid"],
  },
  {
    id: "9",
    before: "If they don't increase my ",
    after: " this year then I'm going to look for another job.",
    answers: ["salary"],
  },
  {
    id: "10",
    before: "Many young people today value ",
    after: " over a big salary.",
    answers: ["job satisfaction"],
  },
] as const;

export const UNIT_17_EX_1_4 = [
  {
    id: "1",
    before: "The ",
    after: " find it difficult to get an interview if they have not had a job for a long time.",
    answers: ["unemployed"],
  },
  {
    id: "2",
    before: "All ",
    after: " must apply in writing if they wish to request a holiday.",
    answers: ["employees"],
  },
  {
    id: "3",
    before: "",
    after: " rose by 5 per cent due to the closure of two large factories in the area.",
    answers: ["Unemployment"],
  },
  {
    id: "4",
    before: "I was only ",
    after: " as a cleaner, but the family expected me to look after their children as well.",
    answers: ["employed"],
  },
  {
    id: "5",
    before: "I couldn't work when my daughter was sick. Fortunately, my ",
    after: " is very understanding.",
    answers: ["employer"],
  },
] as const;

export const UNIT_17_VOCAB_NOTE_JOB = [
  {
    term: "A job",
    body: "the particular thing you do to earn money: I'm hoping to get a job during the holidays.",
  },
  {
    term: "Occupation",
    body: "a formal word for job.",
  },
  {
    term: "Profession",
    body: "a type of job that requires specialist knowledge: He works in the medical profession.",
  },
  {
    term: "Work",
    body: "something you do to earn money. It is a verb as well as an uncountable noun: I'm hoping to find work during the holidays. NOT find a work.",
  },
  {
    term: "Workforce",
    body: "all the people working in a company/industry/country: A company is only as good as its workforce.",
  },
  {
    term: "Workplace",
    body: "the building or room where people work: You really need experience in the workplace to get a good job.",
  },
] as const;

/** Book §2.1 — first-letter seeds; item 2 accepts consumers or customers. */
export const UNIT_17_EX_2_1 = [
  {
    id: "1",
    prompt: "The business or trade in a particular product.",
    seed: "m",
    answers: ["market"],
  },
  {
    id: "2",
    prompt: "People who buy goods.",
    seed: "c",
    answers: ["consumers", "customers"],
  },
  {
    id: "3",
    prompt: "The materials in which objects are wrapped before being sold.",
    seed: "p",
    answers: ["packaging"],
  },
  {
    id: "4",
    prompt: "A new fashion or pattern of behaviour.",
    seed: "t",
    answers: ["trend"],
  },
  {
    id: "5",
    prompt: "When someone can be believed or trusted.",
    seed: "c",
    answers: ["credibility"],
  },
  {
    id: "6",
    prompt: "Make someone do something by giving them a good reason to do it.",
    seed: "p",
    answers: ["persuade"],
  },
  {
    id: "7",
    prompt: "A means of identifying a particular company.",
    seed: "b",
    answers: ["brand"],
  },
  {
    id: "8",
    prompt: "The things a company makes to sell.",
    seed: "p",
    answers: ["products"],
  },
] as const;

/**
 * Book §2.2 — Luxury brands (p. 91). Answer words from 2.1 appear in the text
 * so learners can check; marked `**…**` for optional highlight after Show.
 */
export const UNIT_17_EX_2_2_TITLE = "Luxury brands";

export const UNIT_17_EX_2_2_TEXT = `Luxury brands dominate both the cosmetic and skincare **market**. But **consumers** are looking for more than just beauty in sophisticated **packaging**. Companies offering **products** with healthy ingredients have set the **trend** in recent years. When consumers go shopping for cosmetics, they want to know the products they are buying won't harm their skin. To gain **credibility**, many cosmetic companies have **persuaded** dermatologists and pharmacists to endorse their **brands**. The target customers of most skincare and cosmetic brands are women between the ages of 20 and 50, a segment that is only expected to grow in the coming years. Nevertheless, men are also looking for products to give their skin a healthy look. It is estimated that men account for 1 per cent of the luxury cosmetics market, a niche which saw a 50 per cent increase in sales in 2003–04. Besides men, teenagers are also trying to enhance the health and beauty of their appearance. With such a broad client base, it is not surprising that the industry shows no sign of slowing down.`;

export const UNIT_17_EX_3_1_BANK = ["income", "salary", "wages", "earnings"] as const;

export const UNIT_17_EX_3_1 = [
  {
    id: "1",
    before: "Buying larger containers of food is a more ",
    after: " way of shopping.",
    choices: ["economic", "economical"] as const,
    answers: ["economical"],
  },
  {
    id: "2",
    before: "I would like to increase my ",
    after: " so I'm going to invest in some shares.",
    choices: ["income", "money"] as const,
    answers: ["income"],
  },
  {
    id: "3",
    before: "I need to earn more ",
    after: " so that I can buy that new computer.",
    choices: ["money", "income"] as const,
    answers: ["money"],
  },
  {
    id: "4",
    before: "Nowadays people worry a great deal about ",
    after: ".",
    choices: ["earnings", "money"] as const,
    answers: ["money"],
  },
  {
    id: "5",
    before: "My ",
    after: " increased by 10 per cent last year.",
    choices: ["earnings", "money"] as const,
    answers: ["earnings"],
  },
] as const;

/**
 * Book §3.2 — numbered wrong words; item 1 is the struck example.
 * Template uses `{{n}}` where each numbered mistake sits.
 */
export const UNIT_17_EX_3_2 = [
  { id: "1", wrong: "unemployment", answers: ["unemployed"], example: true },
  { id: "2", wrong: "work", answers: ["job"] },
  { id: "3", wrong: "working place", answers: ["workplace"] },
  { id: "4", wrong: "profession", answers: ["career"] },
  { id: "5", wrong: "work", answers: ["profession", "occupation"] },
  { id: "6", wrong: "knowledge", answers: ["skills"] },
  { id: "7", wrong: "work", answers: ["career"] },
  { id: "8", wrong: "advertisement", answers: ["advertising"] },
  { id: "9", wrong: "advertising", answers: ["advertisement", "advert"] },
  { id: "10", wrong: "economical", answers: ["economic"] },
  { id: "11", wrong: "gain", answers: ["earn"] },
  { id: "12", wrong: "job", answers: ["work", "jobs"] },
  { id: "13", wrong: "earnings", answers: ["money"] },
  { id: "14", wrong: "job", answers: ["work"] },
  { id: "15", wrong: "retire", answers: ["retirement"] },
] as const;

export const UNIT_17_EX_3_2_PROMPT =
  "There is little that parents and teachers can do to help young adults to prepare themselves for the workforce. Do you agree?";

export const UNIT_17_EX_3_2_TEXT = `The number of {{1}} seems to increase each year and the competition for each {{2}} is also increasing. Consequently, young adults need to do as much as they can to prepare to enter the {{3}}. There are several things that children can do at school and at home to help them.

Firstly, once they reach 15 or 16 years of age, children should be encouraged to plan their {{4}}. No matter what {{5}} they choose, choosing early will help them to make sure they learn the appropriate {{6}} during their studies. For example, if they choose a {{7}} in the {{8}} industry, it can help if they study the arts. Teachers can also help by showing children the best way to respond to an {{9}} for a job.

At home, parents can teach children how to stick to a budget. If a country experiences an {{10}} crisis, these skills are invaluable. They can begin by making children {{11}} their pocket money by doing {{12}} in the home. They could even be paid more or less {{13}} based on the quality of their {{14}}. If children develop a strong work ethic from an early age then this should ensure that they have enough money when they reach {{15}} age.`;

/** Book §4.1 — /ɜː/ /ɑː/ /ɔː/ columns; bird / park / ball are printed seeds. */
export const UNIT_17_EX_4_1_BANK = [
  "clerk",
  "earn",
  "first",
  "floor",
  "force",
  "law",
  "market",
  "nurse",
  "perk",
  "poor",
  "purse",
  "target",
  "walk",
  "work",
] as const;

export const UNIT_17_EX_4_1 = [
  {
    id: "er",
    ipa: "/ɜː/",
    example: "bird",
    answers: ["earn", "first", "nurse", "perk", "purse", "work"] as const,
  },
  {
    id: "ar",
    ipa: "/ɑː/",
    example: "park",
    answers: ["clerk", "market", "target"] as const,
  },
  {
    id: "or",
    ipa: "/ɔː/",
    example: "ball",
    answers: ["floor", "law", "poor", "walk", "force"] as const,
  },
] as const;

export const UNIT_17_GT_TIP =
  "Make sure that you address each of the bullet points. Use your own words instead of copying from the question paper. When you have finished, check your spelling and make sure you have written at least 150 words. Study the information in unit 25 before you begin.";

export const UNIT_17_GT_SITUATION =
  "You work in a busy but poorly organised office and you are keen to be promoted. Your employer needs to find a new supervisor for your department.";

export const UNIT_17_GT_BULLETS = [
  "ask to be considered for this job",
  "explain why you would be a suitable candidate",
  "outline the current problems and the changes you would like to make",
] as const;

export const UNIT_17_GT_MODEL = `Dear Mr Smith

It is now three years since I joined this company and while I find my current position of administrative assistant very rewarding, I feel I am ready to take on a more challenging role. I would therefore like to apply for the position of office supervisor.

I have qualifications in business management and I have over ten years' experience working in this industry. I have also recently taken a course in team leadership. During my time here I have been responsible for instigating several new systems. As you are aware, many of the operating systems we currently use are outdated and are inadequate for dealing with the large number of customers we now have. If I were given the opportunity to manage this area then I would plan to gradually update these systems so that the office can run more smoothly.

I am an enthusiastic and energetic employee and I feel that I am well qualified for this role.

I would be grateful if you could consider me for this position.

Yours sincerely`;

export const UNIT_17_GT_WORD_COUNT = 175;

export const UNIT_17_TASK2_TIP =
  "Make sure that you address each of the points in the question. Use your own words instead of copying words from the question paper. When you have finished, check your spelling and make sure you have written at least 250 words. Study the information in unit 24 before you begin.";

export const UNIT_17_TASK2_PROMPT =
  "In today's job market it is far more important to have practical skills than theoretical knowledge. In the future, job applicants may not need any formal qualifications.\n\nTo what extent do you agree or disagree?";

export const UNIT_17_TASK2_MODEL = `Practical skills are very important and it could be argued that they are as important as academic qualifications when it comes to getting a job. Nevertheless, it is unlikely that academic qualifications will ever become unnecessary.

There are certain manual jobs such as cleaning and labouring where formal qualifications are less important. Employers in these industries are more likely to employ people with a good working knowledge of the job and what it entails. However, even in these jobs it is important for people to have a minimum level of education, especially if they want to rise above the lowest working level. How can a person without good writing and mathematical skills balance a budget or manage staff? How can such a person make informed decisions about which products to use or safety issues in the workplace?

Having said this, a student graduating from university with the highest level of qualifications, but limited practical skills, still has a great deal to learn. None of us would expect or want a doctor without many years of practical experience and training to perform an essential operation. Students from all disciplines need to understand that entering the job market with a degree in management, for example, does not automatically qualify them for a managerial role.

Clearly, education is important in teaching the theoretical side of any profession. This theoretical knowledge forms an important basis for practical skills which are also essential. In truth neither one nor the other is dispensable when it comes to getting a good job.`;

export const UNIT_17_TASK2_WORD_COUNT = 255;
