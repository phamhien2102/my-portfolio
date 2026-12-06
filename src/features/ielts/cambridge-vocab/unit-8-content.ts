/** Unit 8 · Through the ages — Time, History, Listening Section 4 (book pp. 42–45). */

/** Book §1.2 — Speakers 1–3 choose A / B / C. */
export const UNIT_8_EX_1_2_CHOICES = ["A", "B", "C"] as const;

export const UNIT_8_EX_1_2_OPTIONS = [
  { id: "A", label: "punctual" },
  { id: "B", label: "always in a hurry" },
  { id: "C", label: "always late" },
] as const;

export const UNIT_8_EX_1_2 = [
  { id: "1", prompt: "Speaker 1", answers: ["C"] },
  { id: "2", prompt: "Speaker 2", answers: ["B"] },
  { id: "3", prompt: "Speaker 3", answers: ["A"] },
] as const;

export const UNIT_8_EX_1_3_BANK = [
  "on time",
  "in time",
  "took so long",
  "take my time",
  "the right time",
  "spend time",
  "save time",
  "lose track of time",
  "time-consuming",
] as const;

/** Book §1.3 — eight sentences; item 6 has two gaps. */
export const UNIT_8_EX_1_3 = [
  {
    before: "When I surf the net I often ",
    after: ". Before I know it a few hours have gone by.",
    answers: ["lose track of time", "lose all track of time"],
  },
  {
    before: "I try to make my lunch the night before to ",
    after: ".",
    answers: ["save time"],
  },
  {
    before: "At the weekend I try to ",
    after: " with my family.",
    answers: ["spend time"],
  },
  {
    before: "I find writing notes by hand very ",
    after: ".",
    answers: ["time-consuming", "time consuming"],
  },
  {
    before: "We booked a taxi but it ",
    after: " to arrive that we were 15 minutes late.",
    answers: ["took so long"],
  },
  {
    before: "Excuse me, do you have ",
    mid: "? I have an appointment at 10 o'clock and I really want to get there ",
    after: ".",
    answers: ["the right time"],
    answers2: ["on time"],
  },
  {
    before: "I ran for the bus, but I didn't get there ",
    after: ".",
    answers: ["in time"],
  },
  {
    before: "I got up very early so that I could ",
    after: " getting ready.",
    answers: ["take my time"],
  },
] as const;

export const UNIT_8_EX_1_4_CHOICES = ["before", "after"] as const;

/** Book §1.4 — full sentences; bold target marked `[[…]]`. */
export const UNIT_8_EX_1_4 = [
  {
    text: "Twenty people were injured in the accident and the tower was [[subsequently]] demolished to prevent it from happening again.",
    answers: ["after"],
  },
  {
    text: "[[Prior to]] the introduction of the steam engine, most people in the UK worked from home.",
    answers: ["before"],
  },
  {
    text: "Three years [[previously]] the government had introduced a new law allowing women to vote for the first time.",
    answers: ["before"],
  },
  {
    text: "There was a great deal of excitement in the days [[preceding]] the election.",
    answers: ["before"],
  },
  {
    text: "This is the third year [[in succession]] that a female has been chosen to manage the club.",
    answers: ["after", "one after another", "(one) after (another)"],
  },
  {
    text: "Istanbul was [[formerly]] known as Constantinople.",
    answers: ["before"],
  },
  {
    text: "I had to pay $2,000 rent [[in advance]].",
    answers: ["before"],
  },
  {
    text: "The newspapers warned that a stock market crash was [[imminent]].",
    answers: ["after", "very soon after", "(very soon) after"],
  },
] as const;

export const UNIT_8_STONEHENGE_P1 = `Stonehenge was built over a long period. If we consider only the ancient stones themselves, the work spanned seventy generations – some 1,600 years. However, the first construction at this site began in prehistoric times. True, these first artefacts were just wooden poles which have long gone, but these were raised by men in times so ancient that Britain was still recovering from the Ice Age. The timeline below shows this history, with a frenzy of activity from just before 3000 BC through to 1600 BC being responsible for most of what we now gaze upon in awe.`;

export const UNIT_8_STONEHENGE_P2 = `If we consider the structure chronologically, we can see that construction took place in several phases over more than a thousand years. Exact dates are not possible, since dates are inferred from minute changes in physical measurements, such as the radiocarbon dating method. Nevertheless, archaeologists have sketched out the following outline of events. First, the people of the Mesolithic period erected pine posts, known as the postholes, near Stonehenge. In the 1960s a car park was built over these. During the next stage, Phase 1 (c. 3100 to 2700 BC), a ditch was carved into the chalk less than 1 km from Stonehenge. This would have appeared brilliant white in the green of what had now become pastureland as the hunter-gatherers that erected the postholes gave way to farmers. Also during this time the 'henge' (the earthworks; ditch and bank) was constructed. Many visitors to Stonehenge fail to notice the 'henge' since the ditch and bank have been greatly eroded over the passing millennia. In Phase 2 of the construction (c. 2700 to c. 2500 BC), a large number of wooden posts were placed on the site. These may have served as markers for astronomical measurements. We do not know if there are more of them as excavation did not cover a large area. This was followed by Phase 3 (c. 2600 to 2500 BC). Stones began to arrive in this era and the circular shape and pattern of these enormous stones, which predate all other known structures, is still standing today. According to historians, there was no written mention of Stonehenge until 1100 AD.`;

export const UNIT_8_EX_2_1 = [
  {
    prompt: "Approximately when was the Mesolithic period?",
    answers: ["8000 BC", "8000BC", "c. 8000 BC", "about 8000 BC"],
  },
  {
    prompt: "What method was used to establish the dates of construction?",
    answers: ["radiocarbon dating", "the radiocarbon dating method"],
  },
  {
    prompt: "When did the earliest structures become permanently hidden from view?",
    answers: ["(in the) 1960s", "1960s", "in the 1960s", "the 1960s"],
  },
  {
    prompt: "What type of people lived at Stonehenge during the Mesolithic period?",
    answers: ["hunter-gatherers", "hunter gatherers"],
  },
  {
    prompt: "Why do many visitors not see the 'henge'?",
    answers: [
      "because it has eroded",
      "it has eroded",
      "the ditch and bank have eroded",
      "eroded",
      "because the ditch and bank have been greatly eroded",
    ],
  },
] as const;

export const UNIT_8_EX_2_2 = [
  { prompt: "an interval of time", answers: ["period"] },
  { prompt: "very old", answers: ["ancient"] },
  { prompt: "extended over", answers: ["spanned"] },
  { prompt: "before people made written records of events", answers: ["prehistoric"] },
  {
    prompt: "arranged in the order in which they actually happened",
    answers: ["chronologically"],
  },
  { prompt: "stage of development", answers: ["phase"] },
  { prompt: "worn away over time", answers: ["eroded"] },
  { prompt: "thousands of years", answers: ["millennia"] },
  { prompt: "digging for artefacts", answers: ["excavation"] },
  { prompt: "a period of history", answers: ["era"] },
  { prompt: "to exist earlier than something else", answers: ["predate"] },
] as const;

export const UNIT_8_EX_2_3_BANK = [
  "age",
  "ancient",
  "chronological",
  "antique",
  "antiquated",
  "consecutive",
  "era",
  "the Middle Ages",
  "middle-aged",
] as const;

export const UNIT_8_EX_2_3 = [
  {
    before: "You should organise the dates into ",
    after: " order from the oldest to the most recent.",
    answers: ["chronological"],
  },
  {
    before: "The museum has an excellent exhibition about life during ",
    after: ".",
    answers: ["the Middle Ages"],
  },
  {
    before: "I much prefer studying ",
    after: " history to modern history.",
    answers: ["ancient"],
  },
  {
    before: "The first moon landing marked the beginning of an exciting ",
    after: " in space exploration.",
    answers: ["era"],
  },
  {
    before: "My grandparents are refusing to adapt to the computer ",
    after: ".",
    answers: ["age"],
  },
  {
    before: "It would be better if the meetings were on ",
    after: " days. We'd get more done that way.",
    answers: ["consecutive"],
  },
] as const;

export const UNIT_8_EX_3_1 = [
  "Do you often think back to the past or do you prefer to concentrate on the future?",
  "Do you think it is important for children to study history? (Why? / Why not?)",
  "If you could go back in time, which period of time would you like to visit? (Why?)",
] as const;

/**
 * Book §3.2 — italic mistakes marked `[[…]]`.
 * Corrections are written in a 3-column grid under the paragraphs (book p. 44);
 * column 1 line 1 is the printed worked example.
 */
export const UNIT_8_EX_3_2 = [
  {
    text: "Yes, I do think about the past almost all [[times]], in fact. I think I am a very [[nostalgia]] person, so I often [[look backwards]] at my life and remember good times as well as bad. I definitely think about it more than the future.",
    fixes: [
      {
        answers: ["(of) the time", "the time", "of the time"],
        example: "(of) the time",
      },
      { answers: ["nostalgic"] },
      { answers: ["look back"] },
    ],
  },
  {
    text: "I didn't really enjoy studying history at school. I think teenagers are more interested in [[the modern time]] than in the past! But now that I'm older, I can see that actually it is very important. We need to know about important [[history]] events because hopefully they can stop us from making the same mistakes in the future.",
    fixes: [
      { answers: ["the modern age", "modern times", "the modern times"] },
      { answers: ["historical"] },
    ],
  },
  {
    text: "The [[stage]] of history I'd most like to visit is ancient Egypt. I think it would be amazing to [[go back in times]] and watch how they lived and how they built the pyramids. I wouldn't want to stay long though – I think I would miss the digital [[period]] too much!",
    fixes: [{ answers: ["period"] }, { answers: ["go back in time"] }, { answers: ["age"] }],
  },
] as const;

export const UNIT_8_NOTES = [
  { id: 1, answers: ["5000 BC", "5000BC"] },
  { id: 2, answers: ["worms"] },
  { id: 3, answers: ["historical evidence"] },
  { id: 4, answers: ["ancient Egypt"] },
  { id: 5, answers: ["olive oil", "onions"] },
  { id: 6, answers: ["onions", "olive oil"] },
  { id: 7, answers: ["historian"] },
  { id: 8, answers: ["extract"] },
  { id: 9, answers: ["Middle Ages", "the Middle Ages"] },
  { id: 10, answers: ["modern"] },
] as const;
