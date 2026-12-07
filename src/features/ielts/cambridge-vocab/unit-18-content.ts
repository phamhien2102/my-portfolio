/** Unit 18 · The law — Crime, Punishment, GT Writing Task 2 (book pp. 94–97). */

export const UNIT_18_EX_1_1_BANK = [
  "arson",
  "burglary",
  "fraud",
  "vandalism",
  "kidnapping",
  "murder",
  "pickpocketing",
  "smuggling",
  "swearing",
  "dumping toxic waste",
] as const;

export const UNIT_18_EX_1_1_COLUMNS = [
  {
    id: "crimes",
    label: "Crimes",
    answers: ["arson", "burglary", "fraud", "kidnapping", "murder", "smuggling"] as const,
  },
  {
    id: "petty",
    label: "Petty crimes",
    answers: ["pickpocketing", "vandalism"] as const,
  },
  {
    id: "other",
    label: "Not always / not a crime",
    answers: ["swearing", "dumping toxic waste"] as const,
  },
] as const;

export const UNIT_18_EX_1_1_NOTE =
  "Crimes: arson, burglary, fraud, kidnapping, murder, smuggling. Petty crimes: pickpocketing, vandalism. Swearing is offensive but is not a crime. Dumping toxic waste is not considered a crime in all areas. Ordering from least to most serious is a matter of opinion.";

export const UNIT_18_EX_1_1_PROMPTS = [
  "Put the words into order from least to most serious. Which do you think are considered to be crimes?",
] as const;

export const UNIT_18_CRIME_PASSAGE = `Crime is defined by society and relative to the society defining it. Traditionally, crime is considered an offence, a violation of public rules or laws. Crime is defined within each society by specific criminal laws on a national, state and local level. Actions that are offensive to an individual or group of people, but do not violate laws are not crimes. Punishment or other sanctions result from the violation of these laws, and the social system for monitoring and enforcing public rules or laws is put into action. The social system generally consists of an administrative authority that formally deals with crime and a force of representative officers to enforce the laws and act on behalf of society. Being guilty of a criminal act usually involves some form of conscious evil intent or recklessness. In unintentional cases, such as crimes committed by children or the insane, the criminal is not usually punished in the same manner as is intentional crime.

Theories of crime and criminal activity are numerous and varied, but the reasons behind crime remain elusive. Theories suggest many possible causes. One theory suggests that property crime depends on criminal motive and opportunities to perpetrate crime. It also contends that crime is influenced by the degree to which others guard over neighbourhoods and other people. This particular theory relates an increase in crime rate to an increase in crime opportunity and a decrease in protection. Research also shows that income inequality correlates to property crime.`;

export const UNIT_18_EX_1_2 = [
  {
    id: "1",
    prompt: "*Offence* is another word for crime.",
    answers: ["True", "T"] as const,
    wordAnswers: ["offence", "offense", "crime is considered an offence"] as const,
    wordNote: "True — crime is considered an offence",
    example: true,
  },
  {
    id: "2",
    prompt: "The word *offensive* is related to crime.",
    answers: ["False", "F"] as const,
    wordAnswers: ["offensive"] as const,
    wordNote:
      "False — actions that are offensive to an individual or group of people, but do not violate laws are not crimes",
  },
  {
    id: "3",
    prompt: "It is the duty of the police to *violate* the law.",
    answers: ["False", "F"] as const,
    wordAnswers: ["enforce"] as const,
    wordNote: "False — they must enforce the law; violate the law means the same as break the law",
  },
  {
    id: "4",
    prompt: "Generally, people who are guilty of a crime are *aware* of what they are doing.",
    answers: ["True", "T"] as const,
    wordAnswers: ["conscious"] as const,
    wordNote: "True — conscious = aware",
  },
  {
    id: "5",
    prompt: "The explanations for crime are *difficult to find*.",
    answers: ["True", "T"] as const,
    wordAnswers: ["elusive"] as const,
    wordNote: "True — elusive = difficult to find",
  },
  {
    id: "6",
    prompt: "Crime can increase if people *protect* their property less.",
    answers: ["True", "T"] as const,
    wordAnswers: ["guard", "protection"] as const,
    wordNote: "True — protect = guard",
  },
  {
    id: "7",
    prompt: "Crime on property *is linked* to the different amounts of money people earn.",
    answers: ["True", "T"] as const,
    wordAnswers: ["correlates", "correlate"] as const,
    wordNote: "True — is linked = correlates",
  },
] as const;

export type Unit18WbRow = {
  noun: string;
  verb: string;
  adjective: string;
  nounFixed?: boolean;
  verbFixed?: boolean;
  adjFixed?: boolean;
  /** Printed first letter before the verb gap (book: c…… a crime). */
  verbSeed?: string;
  /** Printed after the verb gap (book: …… a crime). */
  verbAfter?: string;
  verbGapAnswers?: readonly string[];
  nounAnswers?: readonly string[];
  adjAnswers?: readonly string[];
};

export const UNIT_18_WORD_BUILDING: readonly Unit18WbRow[] = [
  {
    noun: "crime",
    verb: "commit a crime",
    adjective: "criminal",
    nounFixed: true,
    verbSeed: "c",
    verbAfter: "a crime",
    verbGapAnswers: ["commit"],
  },
  {
    noun: "deterrent",
    verb: "deter",
    adjective: "deterrent",
    verbFixed: true,
  },
  {
    noun: "enforcement",
    verb: "enforce",
    adjective: "enforceable",
    verbFixed: true,
  },
  {
    noun: "offence",
    verb: "offend",
    adjective: "offensive",
    verbFixed: true,
    nounAnswers: ["offence", "offense"],
  },
  {
    noun: "prevention",
    verb: "prevent",
    adjective: "preventable",
    nounFixed: true,
  },
  {
    // Book prints the seed noun; key also accepts imprisonment / prisoner.
    noun: "prison",
    verb: "imprison",
    adjective: "imprisoned",
    nounFixed: true,
    nounAnswers: ["prison", "imprisonment", "prisoner", "prison / imprisonment / prisoner"],
  },
  {
    noun: "punishment",
    verb: "punish",
    adjective: "punishable",
    nounFixed: true,
  },
];

export const UNIT_18_ERROR_WARNING =
  "A convict is a person who is in prison. To convict someone is to find them guilty in a court of law. You commit a crime or convict a criminal, not convict a crime. We talk about criminal acts, NOT criminal actions.";

export const UNIT_18_EX_1_4 = [
  {
    id: "1",
    before: "All ",
    after: " acts should be punished.",
    answers: ["criminal"] as const,
  },
  {
    id: "2",
    before: "Every society needs a strong system of law ",
    after: ".",
    answers: ["enforcement"] as const,
  },
  {
    id: "3",
    before: "People who ",
    after: " crimes are often victims themselves.",
    answers: ["commit"] as const,
  },
  {
    id: "4a",
    before: "I think dumping toxic waste should be made a ",
    after: " offence. There is little to ",
    answers: ["criminal", "punishable"] as const,
    dual: true,
  },
  {
    id: "4b",
    before: "",
    after: " people from doing this at the moment.",
    answers: ["deter"] as const,
    dualPair: "4a",
  },
  {
    id: "5",
    before: "I think we could have ",
    after: " this crime by fitting an extra lock on the door.",
    answers: ["prevented"] as const,
  },
] as const;

export const UNIT_18_EX_2_1 = [
  { id: "1", prompt: "accept", answers: ["the consequences"], example: true },
  { id: "2", prompt: "commit", answers: ["a crime"] },
  { id: "3", prompt: "convict", answers: ["a criminal"] },
  { id: "4", prompt: "impose", answers: ["a fine"] },
  { id: "5", prompt: "pass", answers: ["a law"] },
] as const;

export const UNIT_18_EX_2_1_NOUNS = [
  "a crime",
  "a law",
  "a fine",
  "the consequences",
  "a criminal",
] as const;

export const UNIT_18_EX_2_2 = [
  {
    id: "1",
    prompt: "The accused",
    answers: ["C"],
    example: true,
    role: "the person who is on trial",
  },
  {
    id: "2",
    prompt: "The judge",
    answers: ["F"],
    role: "decides how a criminal should be punished",
  },
  {
    id: "3",
    prompt: "The jury",
    answers: ["D"],
    role: "decides whether the accused is innocent or guilty",
  },
  {
    id: "4",
    prompt: "The prosecutor",
    answers: ["A"],
    role: "tries to prove the accused is guilty",
  },
  {
    id: "5",
    prompt: "The lawyer",
    answers: ["E"],
    role: "tries to prove the accused is innocent",
  },
  {
    id: "6",
    prompt: "The victim",
    answers: ["B"],
    role: "gives evidence against the accused",
  },
] as const;

export const UNIT_18_EX_2_2_ROLES = [
  { letter: "A", text: "… tries to prove the accused is guilty." },
  { letter: "B", text: "… gives evidence against the accused." },
  { letter: "C", text: "… the person who is on trial." },
  { letter: "D", text: "… decides whether the accused is innocent or guilty." },
  { letter: "E", text: "… tries to prove the accused is innocent." },
  { letter: "F", text: "… decides how a criminal should be punished." },
] as const;

export const UNIT_18_EX_2_3_CELLS = [
  {
    id: "crime-adj",
    label: "Crime · Adjectives",
    seed: ["serious"] as const,
    answers: ["non-violent", "drug-related", "petty", "victimless", "random"] as const,
  },
  {
    id: "law-adj",
    label: "Law · Adjectives",
    seed: [] as const,
    answers: ["strict", "harsh", "tough", "existing"] as const,
  },
  {
    id: "crime-verbs",
    label: "Crime · Verbs",
    seed: [] as const,
    answers: ["commit", "combat", "solve", "be involved in a", "be tough on"] as const,
  },
  {
    id: "law-verbs",
    label: "Law · Verbs",
    seed: [] as const,
    answers: ["obey", "break", "enforce", "pass", "abolish", "abide", "introduce"] as const,
  },
] as const;

export const UNIT_18_EX_2_3_NOTE =
  "NB break (the law) and commit (a crime) are not in the recording.";

export const UNIT_18_EX_2_5 = [
  {
    id: "1",
    seed: "a",
    before: "I consider myself to be a law-",
    after: " citizen. I've never broken the law in my life.",
    answers: ["abiding"] as const,
  },
  {
    id: "2",
    seed: "s",
    before: "The laws in this country are rather ",
    after: " – even chewing gum is banned.",
    answers: ["strict", "severe"] as const,
  },
  {
    id: "3",
    seed: "a",
    before: "Arson is a crime ",
    after: " property, but sometimes people can get hurt as well.",
    answers: ["against"] as const,
  },
  {
    id: "4",
    seed: "f",
    before: "I was given a parking ",
    after: " again yesterday. It's costing me a fortune.",
    answers: ["fine"] as const,
  },
  {
    id: "5",
    seed: "c",
    before: "It is the responsibility of the police and the government to ",
    after: " crime.",
    answers: ["combat"] as const,
  },
  {
    id: "6",
    seed: "p",
    before: "More money should be spent on crime ",
    after: " than on building prisons.",
    answers: ["prevention"] as const,
  },
  {
    id: "7",
    seed: "a",
    before: "Sometimes the police feel that they are ",
    after: " the law and should not be punished for traffic offences.",
    answers: ["above"] as const,
  },
  {
    id: "8",
    seed: "a",
    before: "It used to be against the law to go fishing on Sundays, but thankfully that law was ",
    after: " years ago.",
    answers: ["abolished"] as const,
  },
] as const;

export const UNIT_18_VOCAB_NOTE =
  "Prevent = to stop something from happening or someone from doing something: I stayed away from the bully to prevent any trouble. This will prevent crimes from happening. NOT This will avoid crimes. Avoid = to stay away from someone or something: You should try to avoid dangerous situations.";

/** Book §3.1 — underlined errors in the prison-system essay (p. 96). */
export const UNIT_18_EX_3_1_TITLE =
  "‘Our prison system is clearly not working. We need to find another form of punishment.’";

export const UNIT_18_EX_3_1_PARAS: readonly {
  parts: readonly { text: string; errorId?: string }[];
}[] = [
  {
    parts: [
      { text: "If people " },
      { text: "convict", errorId: "1" },
      {
        text: " a crime then they should be punished and made to accept the consequences of their ",
      },
      { text: "acts", errorId: "2" },
      { text: ". At the moment the only form of " },
      { text: "punish", errorId: "3" },
      { text: " we have is to either " },
      { text: "find", errorId: "4" },
      { text: " people for " },
      { text: "small", errorId: "5" },
      { text: " crimes or " },
      { text: "emprison", errorId: "6" },
      { text: " them for more serious criminal " },
      { text: "offend", errorId: "7" },
      { text: "." },
    ],
  },
  {
    parts: [
      { text: "Some people feel that this system is not working. Perhaps this is because " },
      { text: "the bad people", errorId: "8" },
      { text: " mix with other " },
      { text: "crimes", errorId: "9" },
      {
        text: " when they are in jail. As a result, prisons may provide a way for young people who have been involved ",
      },
      { text: "for", errorId: "10" },
      { text: " minor offences to graduate to " },
      { text: "bigger", errorId: "11" },
      { text: " ones." },
    ],
  },
  {
    parts: [
      { text: "Rather than trying to " },
      { text: "prevent", errorId: "12" },
      {
        text: " this problem by building even more prisons, I believe the best approach is to try to ",
      },
      { text: "avoid", errorId: "13" },
      {
        text: " crime from happening in the first place. We can do this by making sure that our property is ",
      },
      { text: "protection", errorId: "14" },
      {
        text: " and also by improving the conditions for the poorer people in our society. We can also achieve this by ",
      },
      { text: "making", errorId: "15" },
      { text: " new laws that will act as a " },
      { text: "deter", errorId: "16" },
      { text: "." },
    ],
  },
];

export const UNIT_18_EX_3_1 = [
  { id: "1", answers: ["Commit"], example: true },
  { id: "2", answers: ["actions"] },
  { id: "3", answers: ["punishment"] },
  { id: "4", answers: ["fine"] },
  { id: "5", answers: ["petty"] },
  { id: "6", answers: ["imprison"] },
  { id: "7", answers: ["offences", "offenses"] },
  { id: "8", answers: ["criminals", "prisoners", "criminals / prisoners"] },
  { id: "9", answers: ["criminals"] },
  { id: "10", answers: ["in"] },
  { id: "11", answers: ["more serious"] },
  { id: "12", answers: ["solve"] },
  { id: "13", answers: ["prevent"] },
  { id: "14", answers: ["protected"] },
  { id: "15", answers: ["passing"] },
  { id: "16", answers: ["deterrent"] },
] as const;

export const UNIT_18_WRITING_TIP_1 =
  "Use the space below to make a plan before you begin to write so that you can organise your ideas logically. Do not try to learn any essays by heart. When you have finished, check your spelling and make sure you have written at least 250 words. Study the information in unit 25 before you begin.";

export const UNIT_18_WRITING_TIP_2 =
  "This essay question is also good practice for Academic Writing Task 2.";

export const UNIT_18_WRITING_PROMPT =
  "In many countries the level of crime is increasing and crimes are becoming more violent. Why do you think this is and what can be done about it?";

export const UNIT_18_WRITING_MODEL = `It is true that the crime rate is increasing in many areas of the world. Many governments react to this problem by building prisons to contain the criminals. This has proved so unsuccessful that each year bigger and tougher prisons are needed. Perhaps we need to go back to the basics of this problem and assess the possible causes.

One of the reasons that is often given is the increase in violence both on television and in computer games. While this may be responsible for making crimes more violent, I think it is unrealistic to lay the blame for all criminal activity on the media. I think the main cause of crime is the increasing gap between the rich and the poor, as well as the increasing use of drugs. The majority of crimes are being committed by people in need who are forced to take what they do not have, and by people addicted to drugs.

Solving these problems is not easy. We could try to ensure that more jobs are created so that the divide between rich and poor is reduced. However, criminals need to be trained and rehabilitated so that they can enter the workforce. Furthermore, providing employment only addresses part of this problem; so far there has been little success in the war against drugs.

I believe that crime will continue to rise, particularly in crowded and overpopulated areas, unless we can find an effective way to address these issues. Perhaps we can help to break the cycle by trying to ensure fewer young people enter a life of crime in the first place. We could do this through education and by making sure that they are able to work.`;

export const UNIT_18_WRITING_WORD_COUNT = 284;
