/** Unit 6 · Effective communication — Language, Linguistics, Academic Reading. */

export const UNIT_6_SKILLS = [
  { id: "A", label: "vocabulary" },
  { id: "B", label: "grammar" },
  { id: "C", label: "reading" },
  { id: "D", label: "writing" },
  { id: "E", label: "pronunciation" },
  { id: "F", label: "speaking" },
  { id: "G", label: "listening" },
] as const;

/** 1.2 — three difficulties from the recording (A early on, then F and G). */
export const UNIT_6_EX_1_2 = [
  { id: "1", prompt: "First difficulty", answers: ["A", "vocabulary"] },
  { id: "2", prompt: "Second difficulty", answers: ["F", "speaking"] },
  { id: "3", prompt: "Third difficulty", answers: ["G", "listening"] },
] as const;

export const UNIT_6_EX_1_2_KEY = "A (vocabulary, at the beginning) · F speaking · G listening";

export const UNIT_6_EX_1_3 = [
  { prompt: "change words from one language to another", answers: ["translate"] },
  { prompt: "the ability to do something without making mistakes", answers: ["accuracy"] },
  {
    prompt: "something that prevents successful communication",
    answers: ["language barrier"],
  },
  {
    prompt: "a person who has spoken the language from birth",
    answers: ["native speaker"],
  },
  { prompt: "the ability to speak without hesitation", answers: ["fluency"] },
  { prompt: "work or carry out daily tasks", answers: ["function"] },
] as const;

export const UNIT_6_EX_2_1_BANK = [
  "You can say that again!",
  "having said that",
  "Needless to say",
  "That is to say",
  "There is something to be said for",
  "When all is said and done",
  "have a say",
  "to say the least",
] as const;

export const UNIT_6_EX_2_1 = [
  {
    before: "Bill: Hello, Sam, what a surprise meeting you here! Sam: ",
    after: "!",
    answers: ["You can say that again!", "You can say that again"],
  },
  {
    before: "Nuclear power has its problems. However, ",
    after: ", many people believe it is the energy source of the future.",
    answers: ["having said that"],
  },
  {
    before: "",
    after: " switching to solar energy, although it is still too expensive for many people.",
    answers: ["There is something to be said for"],
  },
  {
    before: "Life without a constant supply of water can be difficult, ",
    after: ".",
    answers: ["to say the least"],
  },
  {
    before: "",
    after:
      ", there is little we can do to save the environment without the full support of industry and the government.",
    answers: ["When all is said and done"],
  },
  {
    before: "The tanker spilled 5,000 megalitres of oil into the ocean. ",
    after: ", this had a devastating effect on marine life in the area.",
    answers: ["Needless to say"],
  },
  {
    before: "There is a clear link between humans and environmental problems — ",
    after: ", wherever humans live, they damage the environment in some way.",
    answers: ["That is to say"],
  },
  {
    before: "I think it's important for everyone to ",
    after: " in how the government is elected.",
    answers: ["have a say"],
  },
] as const;

/** Book §2.2 — mistake stays in the sentence; correction on the trailing blank. Q1 is the worked example (answer filled; mistake not struck in the print). */
export const UNIT_6_EX_2_2 = [
  {
    before: "The chart ",
    mistake: "talks",
    after: " us how many students were studying in the college in 1990.",
    answers: ["tells", "shows", "tells us", "shows us"],
    example: "tells",
  },
  {
    before: "I can't understand what he is ",
    mistake: "speaking",
    after: ". He's almost incoherent.",
    answers: ["saying"],
  },
  {
    before: "Today I'm going to ",
    mistake: "tell about",
    after: " my last holiday in America.",
    answers: ["talk about", "tell you about"],
  },
  {
    before: "I can ",
    mistake: "talk",
    after: " three languages fluently, but Italian is my mother tongue.",
    answers: ["speak"],
  },
  {
    before: "I learned English from a textbook, so I don't really understand it when it is ",
    mistake: "said",
    after: ".",
    answers: ["spoken"],
  },
  {
    before: "The table ",
    mistake: "says",
    after: " the percentage of people moving into urban areas between 1960 and 1990.",
    answers: ["shows"],
  },
] as const;

/** 2.3 — column A headword + column B group; cross out the odd word. */
export type Unit6OddRow = {
  prompt: string;
  options: readonly string[];
  answers: readonly string[];
  example?: string;
};

export const UNIT_6_EX_2_3_EXAMPLE: Unit6OddRow = {
  prompt: "communicate",
  options: ["contact", "correspond", "indicate", "interact"],
  answers: ["indicate"],
  example: "indicate",
};

export const UNIT_6_EX_2_3: readonly Unit6OddRow[] = [
  {
    prompt: "conclude",
    options: ["close", "summarise", "recap", "recall"],
    answers: ["recall"],
  },
  {
    prompt: "explain",
    options: ["clarify", "define", "express", "illustrate"],
    answers: ["express"],
  },
  {
    prompt: "mean",
    options: ["indicate", "intend", "signify", "stutter"],
    answers: ["stutter"],
  },
  {
    prompt: "meaning",
    options: ["conjecture", "connotation", "significance", "sense"],
    answers: ["conjecture"],
  },
  {
    prompt: "say",
    options: ["demonstrate", "express", "speak", "verbalise"],
    answers: ["demonstrate"],
  },
  {
    prompt: "suggest",
    options: ["imply", "intimate", "propose", "state"],
    answers: ["state"],
  },
  {
    prompt: "tell",
    options: ["gesture", "narrate", "recount", "relate"],
    answers: ["gesture"],
  },
  {
    prompt: "understand",
    options: ["appreciate", "comprehend", "contradict", "follow"],
    answers: ["contradict"],
  },
];

export const UNIT_6_NSL_TITLE = "Signs of success";
export const UNIT_6_NSL_SUB =
  "Deaf people are making a profound contribution to the study of language";

/** Bold markers (**word**) match the book vocabulary highlights. */
export const UNIT_6_NSL_READING = `Just as biologists rarely see a new species arise, **linguists** rarely get to discover an unknown **dialect** or, even better, to see a new language being born. But the past few decades have seen an exception. Academics have been able to follow the formation of a new language in Nicaragua. The catch is that it is not a spoken language but, rather, a sign language which arose **spontaneously** in deaf children.

The thing that makes language different from other **means** of communication is that it is made of units that can be combined in different ways to create different **meanings**. In a spoken language these units are words; in a sign language these units are **gestures**. Ann Senghas, of Columbia University, in New York, is one of the linguists who have been studying the way these have gradually **evolved** in Nicaraguan Sign Language (NSL).

The language **emerged** in the late 1970s, at a new school for deaf children. Initially, the children were instructed by teachers who could hear. No one taught them how to sign; they simply worked it out for themselves. By conducting experiments on people who attended the school at various points in its history, Dr Senghas has shown how NSL has become more **sophisticated** over time. For example, **concepts** that an older signer uses a single sign for, such as rolling and falling, have been unpacked into separate signs by youngsters. Early users, too, did not develop a way of **distinguishing** left from right. Dr Senghas showed this by asking signers of different ages to **converse** about a set of photographs that each could see. One signer had to pick a photograph and **describe** it. The other had to guess which photograph he was **referring** to.

When all the photographs contained the same elements, merely arranged differently, older people, who had learned the early form of the language, could neither signal which photo they meant, nor understand the signals of their younger partners. Nor could their younger partners teach them the signs that indicate left and right. The older people clearly understood the concept of left and right, they just could not **express** it. What intrigues the linguists is that, for a sign language to emerge spontaneously, deaf children must have some **inherent** tendency to link gestures to meaning.`;

export const UNIT_6_EX_3_2 = [
  {
    prompt: "Ann Senghas studies languages.",
    answers: ["True", "T", "true"],
    note: "True — she's a linguist.",
    example: "True — she's a linguist.",
  },
  {
    prompt: "Teachers taught the Nicaraguan deaf children how to use sign language.",
    answers: ["False", "F", "false"],
    note: "False — No one taught them how to sign; they simply worked it out for themselves.",
  },
  {
    prompt: "The earliest form of the sign language was very basic.",
    answers: ["True", "T", "true"],
    note: "True — NSL has become more sophisticated over time.",
  },
  {
    prompt: "The older signers were able to show the difference between left and right.",
    answers: ["False", "F", "false"],
    note: "False — Early users did not develop a way of distinguishing left from right.",
  },
  {
    prompt:
      "Linguists believe that deaf children are born with the ability to link gestures to meaning.",
    answers: ["True", "T", "true"],
    note: "True — they must have some inherent tendency to link gestures to meaning.",
  },
] as const;

export const UNIT_6_EX_4_1 = [
  "What do you need to do to be a good language learner?",
  "What do you think makes a good language teacher?",
  "What problems do people experience when they learn your language?",
] as const;

export const UNIT_6_EX_4_2 = [
  {
    before:
      "Well, you need to be able to put down your textbooks from time to time and forget about ",
    after: ".",
    answers: ["accuracy", "grammar"],
  },
  {
    before: "That's the only way to become more ",
    after: " in a language.",
    answers: ["fluent"],
  },
  {
    before: "You also need to ",
    after: " to ",
    answers: ["speak", "talk"],
  },
  {
    before: "",
    after: " speakers of the language as much as you can.",
    answers: ["native"],
  },
  {
    before: "I think the best language teachers are those who can ",
    after: " another language themselves.",
    answers: ["speak"],
  },
  {
    before: "They also need to be able to ",
    after: " things clearly",
    answers: ["explain"],
  },
  {
    before: " and in a way that is easy to ",
    after: ".",
    answers: ["follow", "understand", "comprehend"],
  },
  {
    before: "My ",
    after: " language is very difficult to learn",
    answers: ["first", "native"],
  },
  {
    before: " because of the ",
    after: ".",
    answers: ["pronunciation"],
  },
  {
    before:
      "The individual sounds are very strange to other nationalities and difficult for them to ",
    after: ".",
    answers: ["pronounce"],
  },
] as const;

export const UNIT_6_READING_TITLE = "First words";
export const UNIT_6_READING_LEAD =
  "There are over 6,000 different languages today, but how did language evolve in the first place?";

export const UNIT_6_READING = `Pinpointing the origin of language might seem like idle speculation, because sound does not fossilise. However, music, chit-chat and even humour may have been driving forces in the evolution of language, and gossip possibly freed our ancestors from sitting around wondering what to say next.

There are over 6,000 different languages today, and the main language families are thought to have arisen as modern humans wandered about the globe in four great migrations beginning 100,000 years ago. But how did language evolve in the first place? Potential indicators of early language are written in our genetic code, behaviour and culture. The genetic evidence is a gene called FOXP2, in which mutations appear to be responsible for speech defects. FOXP2 in humans differs only slightly from the gene in chimpanzees, and may be about 200,000 years old, slightly older than the earliest modern humans. Such a recent origin for language seems at first rather silly. How could our speechless Homo sapiens ancestors colonise the ancient world, spreading from Africa to Asia, and perhaps making a short sea-crossing to Indonesia, without language? Well, language can have two meanings: the infinite variety of sentences that we string together, and the pointing and grunting communication that we share with other animals.

Marc Hauser (Harvard University) and colleagues argue that the study of animal behaviour and communication can teach us how the faculty of language in the narrow human sense evolved. Other animals don't come close to understanding our sophisticated thought processes. Nevertheless, the complexity of human expression may have started off as simple stages in animal 'thinking' or problem-solving. For example, number processing (how many lions are we up against?), navigation (time to fly south for the winter), or social relations (we need teamwork to build this shelter). In other words, we can potentially track language by looking at the behaviour of other animals.

William Noble and Iain Davidson (University of New England) look for the origin of language in early symbolic behaviour and the evolutionary selection in fine motor control. For example, throwing and making stone tools could have developed into simple gestures like pointing that eventually entailed a sense of self-awareness. They argue that language is a form of symbolic communication that has its roots in behavioural evolution. Even if archaic humans were physically capable of speech (a hyoid bone for supporting the larynx and tongue has been found in a Neanderthal skeleton), we cannot assume symbolic communication. They conclude that language is a feature of anatomically modern humans, and an essential precursor of the earliest symbolic pictures in rock art, ritual burial, major sea-crossings, structured shelters and hearths — all dating, they argue, to the last 100,000 years.

But the archaeological debate of when does not really help us with what was occurring in those first chats. Robin Dunbar (University of Liverpool) believes they were probably talking about each other — in other words, gossiping. He discovered a relationship between an animal's group size and its neocortex (the thinking part of the brain), and tried to reconstruct grooming times and group sizes for early humans based on overall size of fossil skulls. Dunbar argues that gossip provides the social glue permitting humans to live in cohesive groups up to the size of about 150, found in population studies among hunter-gatherers, personal networks and corporate organisations. Apes are reliant on grooming to stick together, and that basically constrains their social complexity to groups of 50. Gelada baboons stroke and groom each other for several hours per day. Dunbar thus concludes that, if humans had no speech faculty, we would need to devote 40 per cent of the day to physical grooming, just to meet our social needs.

Humans manage large social networks by 'verbal grooming' or gossiping — chatting with friends over coffee, for example. So the 'audience' can be much bigger than for grooming or one-on-one massage. Giselle Bastion, who recently completed her PhD at Flinders University, argues that gossip has acquired a bad name, being particularly associated with women and opposed by men who are defending their supposedly objective world. Yet it's no secret that men gossip too. We are all bent on keeping track of other people and maintaining alliances. But how did we graduate from grooming to gossip? Dunbar notes that just as grooming releases opiates that create a feeling of wellbeing in monkeys and apes, so do the smiles and laughter associated with human banter.

Dean Falk (Florida State University) suggests that, before the first smattering of language there was motherese, that musical gurgling between a mother and her baby, along with a lot of eye contact and touching. Early human babies could not cling on to their mother as she walked on two feet, so motherese evolved to soothe and control infants. Motherese is a small social step up from the contact calls of primates, but at this stage grooming probably still did most of the bonding.

So when did archaic human groups get too big to groom each other? Dunbar suggests that nomadic expansion out of Africa, maybe 500,000 years ago, demanded larger group sizes and language sophistication to form the various alliances necessary for survival. Davidson and Noble, who reject Dunbar's gossip theory, suggest that there was a significant increase in brain size from about 400,000 years ago, and this may correlate with increasing infant dependence. Still, it probably took a long time before a mother delivered humanity's maiden speech. Nevertheless, once the words were out, and eventually put on paper, they acquired an existence of their own. Reading gossip magazines and newspapers today is essentially one-way communication with total strangers — a far cry from the roots of language.`;

export const UNIT_6_MCQ = [
  {
    prompt: "In paragraph 1, the writer uses the term 'idle speculation' to refer to the study of",
    options: [
      "A why people began to use music.",
      "B where language first evolved.",
      "C when people began to talk.",
      "D how humour first began.",
    ],
    answers: ["C"],
  },
  {
    prompt: "What does the writer tell us about FOXP2?",
    options: [
      "A It helps prevent speech problems.",
      "B It is the same in chimpanzees as in humans.",
      "C It could have first occurred 100,000 years ago.",
      "D It could have first occurred 200,000 years ago.",
    ],
    answers: ["D"],
  },
  {
    prompt: "In paragraph 2, what notion does the writer refer to as being 'rather silly'?",
    options: [
      "A That language began such a long time ago.",
      "B That man could travel around the world unable to talk.",
      "C That chimpanzees may have been able to talk.",
      "D That communication between chimpanzees pre-dates man.",
    ],
    answers: ["B"],
  },
  {
    prompt: "Why does the writer refer to 'lions' in paragraph 3?",
    options: [
      "A To illustrate the type of communication needs faced by early man.",
      "B To indicate how vulnerable early man was to predators.",
      "C To provide evidence of other species existing at the same time.",
      "D To show the relationship between early humans and other animals.",
    ],
    answers: ["A"],
  },
  {
    prompt: "Gelada baboons are mentioned in order to show that",
    options: [
      "A using grooming to form social bonds limits the size of a social group.",
      "B early humans would probably have lived in groups of up to 50.",
      "C baboons' social groups are larger than those of early humans.",
      "D baboons spend 40 per cent of their time grooming each other.",
    ],
    answers: ["A"],
  },
] as const;

export const UNIT_6_PEOPLE = [
  { id: "A", label: "Hauser" },
  { id: "B", label: "Noble and Davidson" },
  { id: "C", label: "Dunbar" },
  { id: "D", label: "Bastion" },
  { id: "E", label: "Falk" },
] as const;

export const UNIT_6_MATCH = [
  {
    prompt: "There is physical evidence of increased human intelligence up to 400,000 years ago.",
    answers: ["B"],
  },
  {
    prompt: "In the modern world, gossiping is seen in a negative way.",
    answers: ["D"],
  },
  {
    prompt: "Language must have developed before art and travel.",
    answers: ["B"],
  },
  {
    prompt: "The development of human language can be gauged by studying other species.",
    answers: ["A"],
  },
  {
    prompt: "Gossiping makes humans feel good.",
    answers: ["C"],
  },
  {
    prompt: "The actions of early humans could have evolved into a form of communication.",
    answers: ["B"],
  },
  {
    prompt: "The first language emerged through a parent talking to an infant.",
    answers: ["E"],
  },
  {
    prompt: "Gossip was the first purpose of human communication.",
    answers: ["C"],
  },
  {
    prompt: "Early humans used language to help them live together.",
    answers: ["C"],
  },
] as const;
