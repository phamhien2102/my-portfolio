/** Unit 12 · Information technology — Telecommunications, Computers, Speaking Parts 1–3. */

export const UNIT_12_EX_1_1 = [
  "Do you have: a mobile phone; a laptop computer; a portable music device; an email address?",
  "How long have you had it/them?",
  "If you need to connect to the Internet, what do you use? How long does it take you?",
  "How would you describe the technology you use? A up-to-date  B dated  C state-of-the-art",
  "How do you prefer to stay in touch with people? A by post  B by email  C by phone",
] as const;

/** Book §1.2 — underlined spans are the paraphrase targets for §1.3. Q1 is the worked example. */
export const UNIT_12_EX_1_2 = [
  {
    parts: [{ text: "is " }, { text: "small", underline: true }, { text: "?" }],
    answers: ["A"],
    paraphrase: ["compact"],
    example: true,
  },
  {
    parts: [{ text: "is " }, { text: "easy to use", underline: true }, { text: "?" }],
    answers: ["B"],
    paraphrase: ["user-friendly", "user friendly"],
  },
  {
    parts: [{ text: "has " }, { text: "normal phone buttons", underline: true }, { text: "?" }],
    answers: ["A"],
    paraphrase: ["standard telephone keypad", "standard, telephone keypad", "standard keypad"],
  },
  {
    // Book underlines "shows" and "without being asked" — not "calendar".
    parts: [
      { text: "shows", underline: true },
      { text: " a calendar " },
      { text: "without being asked", underline: true },
      { text: "?" },
    ],
    answers: ["A"],
    paraphrase: ["displays, automatically", "displays automatically", "displays"],
  },
  {
    parts: [
      { text: "has " },
      { text: "the most up-to-date technology", underline: true },
      { text: "?" },
    ],
    answers: ["C"],
    paraphrase: ["the latest", "latest"],
  },
  {
    parts: [
      { text: "can " },
      { text: "obtain information from the Internet", underline: true },
      { text: "?" },
    ],
    answers: ["C"],
    paraphrase: ["download", "downloads"],
  },
] as const;

export const UNIT_12_PHONE_CHOICES = ["A", "B", "C"] as const;

/**
 * Book §1.4 crossword (p. 64) — letters include the hyphen cell in 1 Across.
 * Coordinates are 0-based; Across goes right, Down goes down.
 */
export const UNIT_12_CROSSWORD = [
  {
    id: "1",
    direction: "Across",
    row: 0,
    col: 0,
    answer: "USER-FRIENDLY",
    clue: "easy to use",
    example: true,
  },
  {
    id: "2",
    direction: "Down",
    row: 0,
    col: 10,
    answer: "DISPLAY",
    clue: "show on a screen",
  },
  {
    id: "3",
    direction: "Across",
    row: 2,
    col: 0,
    answer: "ACCESS",
    clue: "open a computer file",
  },
  {
    id: "4",
    direction: "Down",
    row: 2,
    col: 3,
    answer: "EQUIPPED",
    clue: "have specific tools",
  },
  {
    id: "5",
    direction: "Down",
    row: 2,
    col: 8,
    answer: "STORE",
    clue: "save or keep safe",
  },
  {
    id: "6",
    direction: "Across",
    row: 4,
    col: 5,
    answer: "SCROLL",
    clue: "move up or down on a screen",
  },
  {
    id: "7",
    direction: "Across",
    row: 6,
    col: 2,
    answer: "OPERATE",
    clue: "work a machine",
  },
  {
    id: "8",
    direction: "Down",
    row: 7,
    col: 11,
    answer: "MEMORY",
    clue: "the part of a computer that stores information",
  },
  {
    id: "9",
    direction: "Across",
    row: 8,
    col: 2,
    answer: "KEYBOARD",
    clue: "the keys on a computer, typewriter or piano",
  },
  {
    id: "10",
    direction: "Down",
    row: 8,
    col: 9,
    answer: "DATA",
    clue: "information",
  },
  {
    id: "11",
    direction: "Across",
    row: 10,
    col: 5,
    answer: "FUNCTION",
    clue: "an action or purpose something is designed for",
  },
] as const;

/** @deprecated Prefer UNIT_12_CROSSWORD — kept for clue-list fallbacks. */
export const UNIT_12_EX_1_4 = UNIT_12_CROSSWORD;

/** Book §1.5 — forgotten gadget names (gap lines as printed). */
export const UNIT_12_EX_1_5 = [
  {
    speaker: "A",
    before: "I use my",
    after: "every day.",
    answers: ["hairdryer", "hair dryer", "hair-dryer"],
  },
  {
    speaker: "B",
    before: "I use my computer as a",
    after: "",
    answers: ["word processor"],
  },
  {
    speaker: "C",
    before: "I would like to get a",
    after: "",
    answers: ["blender"],
  },
  {
    speaker: "D",
    before: "I can't imagine what it was like without",
    after: "",
    answers: ["calculators", "a calculator", "calculator"],
  },
  {
    speaker: "E",
    before: "I would love to get my mother a",
    after: "",
    answers: ["dishwasher"],
  },
] as const;

export const UNIT_12_EX_1_5_SUFFIX = ["processor", "calculator"] as const;

/**
 * Bold markers `**word**` match the book’s highlighted vocabulary for §2.2.
 * `[[…]]` is the worked underline for statement 1 in §2.1.
 */
export const UNIT_12_ARTICLE = `Has the present lived up to the expectations of the past? Throughout the ages people have tried to predict what life in the twenty-first century would be like. Many science-fiction writers did manage to predict the influence the computer would have on our world. Some even imagined that it would take over our lives, develop a personality, and turn on its creators. [[To some extent they were right, especially when it comes to children and **cyber** addiction.]] One constant prediction was that, thanks to computers and machines, the time devoted to labour would diminish. Even in 1971, in his book Future Shock, Alvin Toffler envisaged a society awash with 'free time'. The author noted that time at work had been cut in half since the turn of the previous century and wrongly **speculated** that it would be cut in half again by 2000.

However, our **gadget**-filled homes are a tribute to the various visions of the future: the microwave oven, internet fridges with ice-cube dispensers, freezers, video **monitors**, climate control, dishwashers, washing machines, personal computers, wireless connections and cupboards full of instant food. These may no longer be considered **cutting-edge** but they have matched, if not **surpassed**, visions of how we would live. The domestic robot never quite happened, but if you can phone ahead to set the heating and use a remote control to operate the garage door, they may as well be redundant.

The car, of course, has failed to live up to our expectations. It has been given turbo engines, DVD players and automatic windows, but its tyres stick stubbornly to the road. Why doesn't it take off? The past promised us a flying car in various guises. In 1947 a **prototype** circled San Diego for more than an hour but later crashed in the desert. Some 30 patents for flying cars were registered in the US patent office last century but none of these ideas has been transformed into a commercially available vehicle.

At least communication technology in this **digital** age hasn't let us down. Even in the most remote areas people have access to some form of communication **device**. The introduction of the telephone last century changed our world, but today's mobile phones and the **virtual** world of the Internet have revolutionised it.`;

/** Book §2.1 — Yes / No + underline evidence (shown with answers). Q1 is the worked example. */
export const UNIT_12_EX_2_1 = [
  {
    prompt: "A modern problem proves that computers are dominating our lives in some way.",
    answers: ["Yes", "Y"],
    evidence:
      "To some extent they were right, especially when it comes to children and cyber addiction.",
    example: true,
  },
  {
    prompt: "Alvin Toffler's predictions have been proven true.",
    answers: ["No", "N"],
    evidence: "...wrongly speculated that it would be cut in half again by 2000.",
  },
  {
    prompt: "Household gadgets today have been a disappointment.",
    answers: ["No", "N"],
    evidence: "our gadget-filled homes are a tribute to the various visions of the future.",
  },
  {
    prompt: "We have enough gadgets now to make robots unnecessary in the home.",
    answers: ["Yes", "Y"],
    evidence: "The domestic robot never quite happened ... they may as well be redundant.",
  },
  {
    prompt: "Today's cars have fulfilled all predictions.",
    answers: ["No", "N"],
    evidence: "The car, of course, has failed to live up to our expectations.",
  },
  {
    prompt: "The mobile phone and the Internet have changed our world for the better.",
    answers: ["Yes", "Y"],
    evidence:
      "...today's mobile phones and the virtual world of the Internet have revolutionised it.",
  },
] as const;

export const UNIT_12_YN = ["Yes", "No"] as const;

/** Book §2.2 — definitions for bold words in the article. */
export const UNIT_12_EX_2_2 = [
  { prompt: "guessed", answers: ["speculated"] },
  {
    prompt: "a machine invented for a specific purpose (×2)",
    answers: ["device, gadget", "gadget, device", "device / gadget", "gadget / device"],
  },
  {
    prompt: "the first working example of a machine",
    answers: ["prototype"],
  },
  { prompt: "almost real", answers: ["virtual"] },
  {
    prompt: "very modern",
    answers: ["cutting-edge", "cutting edge"],
  },
  {
    prompt: "be greater than expected",
    answers: ["surpassed"],
  },
  { prompt: "relating to computers", answers: ["digital"] },
  {
    prompt: "a screen that images can be seen on",
    answers: ["monitor", "monitors", "video monitor", "video monitors"],
  },
  {
    prompt: "an adjective used to describe anything related to computers",
    answers: ["cyber"],
  },
] as const;

export const UNIT_12_EX_2_3_A = [
  "automatic",
  "cyber",
  "labour",
  "remote",
  "silicon",
  "wireless",
] as const;

export const UNIT_12_EX_2_3_B = [
  "chip",
  "connection",
  "control",
  "pilot",
  "saving",
  "space",
] as const;

export const UNIT_12_EX_2_3 = [
  {
    before: "I can access the Internet from anywhere in my house because my laptop has a ",
    after: ".",
    answers: ["wireless connection"],
  },
  {
    before: "The invention of the ",
    after: " made watching television an even more passive experience.",
    answers: ["remote control"],
  },
  {
    before: "In my view the dishwasher is one of the greatest ",
    after: " devices.",
    answers: ["labour-saving", "labor-saving", "labour saving"],
  },
  {
    before: "People often talk about emails and text messages being lost in ",
    after: " as if it were a real place.",
    answers: ["cyberspace"],
  },
  {
    before: "Even flying a plane has been automated now. The ",
    after: " is used for most of the flight.",
    answers: ["automatic pilot"],
  },
  {
    before: "The invention of the ",
    after: " meant that computers could be much smaller.",
    answers: ["silicon chip"],
  },
] as const;

/**
 * Book §2.4 — wrong words are numbered/underlined in the text; answers go on the dotted lines.
 * Item 1 is the worked example.
 */
export const UNIT_12_EX_2_4 = [
  {
    id: "1",
    wrong: "advance",
    answers: ["advanced", "high", "modern", "state-of-the-art", "cutting-edge", "leading-edge"],
    example: true,
  },
  {
    id: "2",
    wrong: "small tools",
    answers: ["gadgets", "appliances", "devices"],
  },
  { id: "3", wrong: "with", answers: ["to"] },
  { id: "4", wrong: "connect", answers: ["connection"] },
  { id: "5", wrong: "programmes", answers: ["programs", "programmes"] },
  { id: "6", wrong: "play", answers: ["use"] },
  {
    id: "7",
    wrong: "technology",
    answers: ["technological", "digital", "computer"],
  },
  { id: "8", wrong: "last", answers: ["latest"] },
  {
    id: "9",
    wrong: "computerise",
    answers: ["computerisation", "computerization"],
  },
  { id: "10", wrong: "with computer", answers: ["by"] },
] as const;

/** Template uses `{{n}}` markers where the numbered wrong phrase sits. */
export const UNIT_12_EX_2_4_TEXT = `Today's {{1}} technology has brought many benefits. For example, nowadays we have many {{2}} that can save time in the home and, if you have access {{3}} a computer and a telephone {{4}} then you can work almost anywhere you choose. What is more, modern software {{5}} are so user-friendly that you don't even need a great deal of computer knowledge to be able to {{6}} them.

However, there are some disadvantages to the {{7}} era. For example, people today want to have the very {{8}} technology but, as new technology dates very quickly, an increasing amount of computer hardware is being dumped. This adds to our already serious pollution problems. Furthermore, {{9}} has led to fewer jobs and less human contact as many everyday transactions are now done {{10}} rather than manually.`;

export const UNIT_12_SPEAKING_PART1 = [
  "Can you tell me about your hometown?",
  "What kind of things do you do on a typical day?",
  "What form of transport do you usually use?",
  "What kind of things do you enjoy doing with your friends?",
  "What did you do last weekend?",
  "What are your plans for after this test?",
] as const;

export const UNIT_12_SPEAKING_CARD = {
  title: "Describe something you have bought recently.",
  prompts: [
    "what you bought",
    "what it looks like",
    "why you bought it",
    "and say whether you are pleased with your purchase.",
  ],
} as const;

export const UNIT_12_SPEAKING_PART3 = [
  "If you could buy any new gadget you wanted, what would you choose and why?",
  "Do you think people today spend too much money buying new things? (Why?)",
  "Do you always want to buy the latest technology or are you happy with an older model? (Why?)",
  "Why do you think older people struggle so much with new technology?",
  "Are there any ways we could help them to adapt?",
  "What changes in technology do you think we will see in the next 50 years?",
  "Do you think we should always try to improve on existing technology or are some things better as they are? (Why?)",
] as const;
