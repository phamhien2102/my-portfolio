/** Unit 19 · The media — The news, Fame, Academic Writing Task 2 (book pp. 98–101). */

/** Book p.98 — stem + lettered choices (Q1 stacked; Q2–Q3 inline). */
export const UNIT_19_EX_1_1 = [
  {
    id: "1",
    stem: "Are you",
    layout: "stack" as const,
    options: [
      { letter: "A", text: "well-informed about current affairs?" },
      { letter: "B", text: "not interested in current affairs?" },
    ],
  },
  {
    id: "2",
    stem: "Do you consider newspapers to be",
    layout: "inline" as const,
    options: [
      { letter: "A", text: "biased" },
      { letter: "B", text: "entertaining" },
      { letter: "C", text: "informative?" },
    ],
  },
  {
    id: "3",
    stem: "Do you prefer to get the news from",
    layout: "inline" as const,
    options: [
      { letter: "A", text: "newspapers" },
      { letter: "B", text: "the Internet" },
      { letter: "C", text: "the radio" },
      { letter: "D", text: "the television?" },
    ],
  },
] as const;

export const UNIT_19_EX_1_2 = [
  {
    id: "1",
    prompt: "The speaker believes the general public is well-informed.",
    answers: ["False"] as const,
    correction: "they are ill-informed",
    example: true,
  },
  {
    id: "2",
    prompt: "The Manly University project focused on stories about famous people.",
    answers: ["False"] as const,
    correction: "they focused on (significant) current affairs",
  },
  {
    id: "3",
    prompt: "Dan Taylor believes that the main aim of today’s mass media is to inform people.",
    answers: ["False"] as const,
    correction: "he believes they want to entertain people",
  },
  {
    id: "4",
    prompt:
      "The study revealed that newspapers avoid reporting on the gap between the rich and the poor.",
    answers: ["True"] as const,
    correction: "",
  },
  {
    id: "5",
    prompt:
      "Important news stories appear in the back pages because this highlights their importance.",
    answers: ["False"] as const,
    correction: "it is because celebrity stories occupy the front pages",
  },
] as const;

export const UNIT_19_EX_1_3 = [
  {
    id: "1",
    before:
      "a situation in which newspapers, radio and television are allowed to express opinions openly = ",
    answers: ["free press", "a free press", "the free press"],
  },
  {
    id: "2",
    before: "to send out a programme on television or radio = ",
    answers: ["broadcast"],
  },
  { id: "3", before: "written about or spoken of in the news = ", answers: ["reported"] },
  {
    id: "4",
    before:
      "large systems consisting of many similar parts all of which are centrally controlled = ",
    answers: ["networks"],
  },
  {
    id: "5",
    before: "newspapers, radio and television when seen as a group = ",
    answers: ["the media", "media"],
  },
  {
    id: "6",
    before: "the deliberate removal of sections of a text or film considered to be unsuitable = ",
    answers: ["censorship"],
  },
  {
    id: "7",
    before: "a popular newspaper with lots of pictures and short articles = ",
    answers: ["tabloid", "a tabloid"],
  },
  {
    id: "8",
    before: "words in large print at the start of a news story or the main stories in the news = ",
    answers: ["headlines", "headline"],
  },
] as const;

export const UNIT_19_EX_1_4_BANK = [
  "biased",
  "controversial",
  "exposés",
  "front page",
  "publications",
  "press",
  "safeguards",
  "sources",
] as const;

export const UNIT_19_EX_1_4 = [
  { id: "1", answers: ["press"] },
  { id: "2", answers: ["publications"] },
  { id: "3", answers: ["sources"] },
  { id: "4", answers: ["safeguards"] },
  { id: "5", answers: ["controversial"] },
  { id: "6", answers: ["front page", "front-page"] },
  { id: "7", answers: ["biased"] },
  { id: "8", answers: ["exposés", "exposes"] },
] as const;

export const UNIT_19_EX_1_4_TEXT = `In response to the study, Martin Dexter from the Associated Press said: “This study seems to be rather a harsh attack on the {{1}} and I can’t agree with its conclusions. You need to remember that we have a broad range of media sources available to us nowadays. There is an enormous amount of alternative media that provide a healthy balance to the mainstream. If people want to be informed, they are unlikely to turn to tabloid newspapers to do so. Instead, they can access a wide range of journals, magazines and smaller {{2}}. They can also search the Web for the most up-to-date information from any part of the world. On the negative side, there is a problem with editor verification with some stories reported on the internet because {{3}} can be unreliable. The {{4}} in place for traditional media just don’t exist there at the moment.”

“I’ll admit that stories about {{5}} issues are less likely to be seen by the tabloids as {{6}} news. But I would be more concerned about content which is politically {{7}} or motivated. I believe there are many publishers and broadcasters that do still have a strong tradition of {{8}} and investigative journalism. If there is an emphasis on entertainment rather than more serious issues, then this is being driven by consumer demand. Perhaps ultimately we only get the media we deserve.”`;

/** Item 4 is an open answer — shown on reveal, not scored. */
export const UNIT_19_EX_1_5 = [
  {
    id: "1",
    question: "What do we call newspapers when seen as a group?",
    answers: ["the press", "press"],
  },
  {
    id: "2",
    question: "What is the opposite of mainstream media?",
    answers: ["alternative (media)", "alternative media", "alternative"],
  },
  {
    id: "3",
    question: "What is another word for the Internet?",
    answers: ["the Web", "Web", "the World Wide Web"],
  },
  {
    id: "4",
    question: "What does Martin Dexter believe is the problem with new media?",
    answers: [
      "The stories are not always checked by an editor (editor verification) and sources can be unreliable.",
    ],
    open: true,
  },
  {
    id: "5",
    question:
      "What do we call the type of journalism that tries to discover the truth behind issues that are of public interest?",
    answers: [
      "investigative reporting",
      "investigative journalism",
      "investigative reporting / journalism",
    ],
  },
] as const;

export const UNIT_19_EX_2_1_BANK = [
  "bias",
  "exploit",
  "expose",
  "inform",
  "intrude",
  "invade",
  "investigate",
  "publish",
  "publicise",
  "sensationalise",
  "verify",
] as const;

/** Not in the book key — reference forms for the notebook reveal. */
export const UNIT_19_EX_2_1_FORMS = [
  { verb: "bias", noun: "bias", adjective: "biased / unbiased" },
  { verb: "exploit", noun: "exploitation", adjective: "exploitative" },
  { verb: "expose", noun: "exposure, exposé", adjective: "exposed" },
  { verb: "inform", noun: "information", adjective: "informative, (well-)informed" },
  { verb: "intrude", noun: "intrusion, intruder", adjective: "intrusive" },
  { verb: "invade", noun: "invasion", adjective: "invasive" },
  {
    verb: "investigate",
    noun: "investigation, investigator",
    adjective: "investigative",
  },
  { verb: "publish", noun: "publication, publisher", adjective: "published" },
  { verb: "publicise", noun: "publicity", adjective: "public" },
  {
    verb: "sensationalise",
    noun: "sensation, sensationalism",
    adjective: "sensational, sensationalist",
  },
  { verb: "verify", noun: "verification", adjective: "verifiable" },
] as const;

/** Book prints item 1 already answered (handwritten “speculation”); the key starts at 2. */
export const UNIT_19_EX_2_2 = [
  {
    id: "1",
    before: "There has been a lot of ",
    bold: "gossip",
    after: " in the media about the identity of the victim.",
    answers: ["speculation"],
    example: true,
  },
  {
    id: "2",
    before: "Not surprisingly, the reporter was unable to ",
    bold: "prove the truth behind",
    after: " the claims.",
    answers: ["verify"],
  },
  {
    id: "3",
    before: "The government has agreed to launch an official ",
    bold: "inquiry",
    after: " into the matter.",
    answers: ["investigation"],
  },
  {
    id: "4",
    before: "There has been a great deal of ",
    bold: "media hype",
    after: " about the new James Bond movie.",
    answers: ["publicity"],
  },
  {
    id: "5",
    before: "I’m not sure celebrities are being ",
    bold: "used",
    after: ", they often seem to court fame.",
    answers: ["exploited"],
  },
  {
    id: "6",
    before:
      "Most people believe that this newspaper favours the government too much to provide an ",
    bold: "impartial",
    after: " coverage of the election.",
    answers: ["unbiased"],
  },
] as const;

export const UNIT_19_EX_3_1_BANK = [
  "artificial",
  "biased",
  "distorted",
  "factual",
  "informative",
  "invasive",
  "intrusive",
  "pervasive",
  "realistic",
  "sensationalist",
  "superficial",
  "unbiased",
  "attention-grabbing",
] as const;

export const UNIT_19_EX_3_1_COLUMNS = [
  {
    id: "positive",
    label: "Positive",
    answers: ["factual", "informative", "realistic", "unbiased"] as const,
  },
  {
    id: "negative",
    label: "Negative",
    answers: [
      "artificial",
      "attention-grabbing",
      "biased",
      "distorted",
      "intrusive",
      "invasive",
      "pervasive",
      "sensationalist",
      "superficial",
    ] as const,
  },
] as const;

export const UNIT_19_EX_3_2_PROMPTS = [
  "Would you like to be famous? (Why? / Why not?)",
  "Do you think famous people have a positive or a negative influence on young people?",
  "Nowadays we have access to the news 24 hours a day. What effect does this have?",
] as const;

/** Book §3.3 — each gap prints its first letter. */
export const UNIT_19_EX_3_3 = [
  { id: "1", seed: "t", answers: ["tabloids"] },
  { id: "2", seed: "p", answers: ["paparazzi"] },
  { id: "3", seed: "i", answers: ["intrusive"] },
  { id: "4", seed: "p", answers: ["privacy"] },
  { id: "5", seed: "s", answers: ["superficial"] },
  { id: "6", seed: "a", answers: ["artificial"] },
  { id: "7", seed: "i", answers: ["influence"] },
  { id: "8", seed: "c", answers: ["celebrity"] },
  { id: "9", seed: "a", answers: ["affect"] },
  { id: "10", seed: "d", answers: ["distorted"] },
  { id: "11", seed: "s", answers: ["stories"] },
] as const;

export const UNIT_19_EX_3_3_ANSWERS = [
  "I think a lot of people want to be famous nowadays and that’s why reality TV is so popular. But I wouldn’t like to be famous at all. Being famous nowadays simply means that you’re in the {{1}} a lot and you’re followed by the {{2}} everywhere you go. I’d find that very {{3}}. Famous people have no {{4}} at all in any part of their life. Their life also seems to be very {{5}} because they spend all of their time going to parties and trying to look glamorous. It all seems very {{6}} to me – they just don’t seem to be part of the real world at all.",
  "I think they should have a positive {{7}} on young people, but many of them don’t. Some personalities are good role models and use their {{8}} status to encourage people to think about important issues, but we often see photos of famous people behaving badly.",
  "I think it can {{9}} us in both positive and negative ways. On the one hand, it’s very convenient to be able to catch up with what’s happening in the world at any time of the day or night, no matter where you are. But on the other hand, this kind of news can give you a {{10}} view of what’s happening, because even minor news {{11}} are given more importance than they perhaps should have.",
] as const;

export const UNIT_19_SOUND_CHOICES = ["s", "z", "ʒ", "ʃ"] as const;

export const UNIT_19_SOUND_KEYS = [
  { ipa: "s", before: "", mark: "s", after: "top" },
  { ipa: "z", before: "", mark: "z", after: "oo" },
  { ipa: "ʒ", before: "A", mark: "s", after: "ia" },
  { ipa: "ʃ", before: "", mark: "sh", after: "op" },
] as const;

/** Book §4.1 — the underlined letter is split out as `mark`; columns read top to bottom. */
export const UNIT_19_EX_4_1 = [
  { word: "artificial", before: "artifi", mark: "c", after: "ial", answer: "ʃ", example: true },
  { word: "attention", before: "atten", mark: "t", after: "ion", answer: "ʃ" },
  { word: "biased", before: "bia", mark: "s", after: "ed", answer: "s" },
  { word: "censor", before: "cen", mark: "s", after: "or", answer: "s" },
  { word: "exposed", before: "expo", mark: "s", after: "ed", answer: "z" },
  { word: "exposure", before: "expo", mark: "s", after: "ure", answer: "ʒ" },
  { word: "intrusive", before: "intru", mark: "s", after: "ive", answer: "s" },
  { word: "intrusion", before: "intru", mark: "s", after: "ion", answer: "ʒ" },
  { word: "invasion", before: "inva", mark: "s", after: "ion", answer: "ʒ" },
  { word: "invasive", before: "inva", mark: "s", after: "ive", answer: "s" },
  { word: "publication", before: "publica", mark: "t", after: "ion", answer: "ʃ" },
  { word: "superficial", before: "superfi", mark: "c", after: "ial", answer: "ʃ" },
] as const;

export const UNIT_19_WRITING_TIP =
  "Use the space below to make a plan before you begin to write so that you can organise your ideas logically. Do not try to learn any essays by heart. When you have finished, check your spelling and make sure you have written at least 250 words. Study the information in unit 24 before you begin.";

export const UNIT_19_WRITING_PROMPT =
  "Whoever controls the media also controls opinions and attitudes of the people and there is little that can be done to rectify this.\n\nTo what extent do you agree or disagree?";

export const UNIT_19_WRITING_MODEL = `In some countries, the media is controlled exclusively by large companies; in others it is the government that has this control. Often, in a war situation, one of the first casualties is the media, which is seized by one group or another. This gives some support to the idea that the media is a source of power and control.

Whoever controls the media also has ultimate control over what is published or broadcasted and what is omitted. They can also add a certain prejudice or bias to their coverage of certain news stories depending on their own feelings about the matter. This is not a new problem, although the issue is perhaps more pressing now that the Internet and pay-TV have enabled these messages to be disseminated even further.

However, we should remember that readers have their own ideas and opinions. You can control what is printed but you cannot control the opinions of your readers. I think the only positive here is that, nowadays, people seem to be much more cynical about what they read in the press or hear on the television. In particular, when it comes to the tabloid press, people know that they have to take what they read with a grain of salt. In other words, they read knowing they may be being lied to. Perhaps it is of even greater concern that we have become so accepting of this form of censorship.

The only thing that can be done to alter this situation is for the government to regulate the industry so that there is no longer a monopoly on media ownership. This also means that they have to allow and support a totally free press, even if this means the government may be criticised or ridiculed within its pages.`;

export const UNIT_19_WRITING_WORD_COUNT = 295;
