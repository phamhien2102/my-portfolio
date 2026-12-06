/** Unit 10 · Reaching for the skies — Space, The planets, Listening Section 3. */

export const UNIT_10_EX_1_1 = [
  "Would you like to travel into space? (Why? / Why not?)",
  "What do you imagine it would be like?",
  "What problems do you think you would experience in space?",
] as const;

export const UNIT_10_EX_1_2_BANK = [
  "astronauts",
  "atmosphere",
  "commercial",
  "explorers",
  "launch",
  "outer",
  "simulator",
  "weightlessness",
] as const;

/** Continuous gap-fill paragraph; `{{n}}` marks numbered gaps. */
export const UNIT_10_EX_1_2_TEXT = `If you have ever dreamed of travelling in space then our {{1}} space travel programme will make that dream a reality. Of course, passengers will need to prepare for this experience. However, unlike the months of training that {{2}} undergo, our passengers will be ready for {{3}} within two days. To prepare for a truly out-of-this-world experience, passengers will spend two days in our special training facility. There the passengers will be able to experience zero gravity in a special {{4}}; this will allow the passengers to acclimatise. During the flight itself a rocket will propel the spacecraft into suborbital space in excess of 100,000 m above the Earth's {{5}}. This will allow the passengers to experience {{6}}. Our space {{7}} will be able to float around the cabin and view the Earth and {{8}} space for approximately ten minutes prior to re-entry and landing.`;

export const UNIT_10_EX_1_2 = [
  { id: "1", answers: ["commercial"] },
  { id: "2", answers: ["astronauts"] },
  { id: "3", answers: ["launch"] },
  { id: "4", answers: ["simulator"] },
  { id: "5", answers: ["atmosphere"] },
  { id: "6", answers: ["weightlessness"] },
  { id: "7", answers: ["explorers"] },
  { id: "8", answers: ["outer"] },
] as const;

/** Book §1.3 — two columns (1–4 left, 5–8 right). */
export const UNIT_10_EX_1_3 = [
  { id: "1", prompt: "an actual event", answers: ["a reality", "reality"] },
  { id: "2", prompt: "go through an experience", answers: ["undergo"] },
  { id: "3", prompt: "the force or pull from the Earth", answers: ["gravity"] },
  {
    id: "4",
    prompt: "get used to a change in conditions",
    answers: ["acclimatise", "acclimatize"],
  },
  { id: "5", prompt: "drive something forwards", answers: ["propel"] },
  { id: "6", prompt: "more than", answers: ["in excess of"] },
  { id: "7", prompt: "stay up in the air or in water", answers: ["float"] },
  {
    id: "8",
    prompt: "entering the Earth's atmosphere again",
    answers: ["re-entry", "reentry"],
  },
] as const;

/** Book §1.4 — first letter printed, then dotted gap. */
export const UNIT_10_EX_1_4 = [
  {
    id: "1",
    before: "Some people believe that space ",
    hint: "e",
    after: " is a waste of money.",
    answers: ["exploration"],
  },
  {
    id: "2",
    before:
      "Climbing extremely high mountains is made all the more difficult because of the drop in ",
    hint: "a",
    after: " pressure.",
    answers: ["atmospheric"],
  },
  {
    id: "3",
    before: "Spacecrafts need to reach extremely high speeds in order to escape the ",
    hint: "g",
    after: " pull of the Earth.",
    answers: ["gravitational"],
  },
  {
    id: "4",
    before: "Last year the astronauts ",
    hint: "u",
    after: " a series of mental and physical tests in order to qualify for the mission.",
    answers: ["underwent"],
  },
  {
    id: "5",
    before: "This computer program ",
    hint: "s",
    after: " extremes of weather so that pilots can experience difficult flying conditions.",
    answers: ["simulates"],
  },
] as const;

/** Book §2.1 listening table — gaps numbered across cells. */
export type Unit10PlanetGap = { id: string; answers: readonly string[] };

export type Unit10PlanetCell = {
  text: string;
  gap?: Unit10PlanetGap;
  /** Optional mid-phrase text + second gap (Saturn: “has many 7 … and 8 …”). */
  after?: string;
  gap2?: Unit10PlanetGap;
};

export type Unit10PlanetRow = {
  planet: string;
  features: readonly Unit10PlanetCell[];
  disadvantages: readonly Unit10PlanetCell[];
};

export const UNIT_10_EX_2_1: readonly Unit10PlanetRow[] = [
  {
    planet: "Venus",
    features: [{ text: "same size as ", gap: { id: "1", answers: ["Earth"] } }],
    disadvantages: [
      { text: "has no ", gap: { id: "2", answers: ["oceans"] } },
      { text: "covered in ", gap: { id: "3", answers: ["cloud", "clouds"] } },
      { text: "constant ", gap: { id: "4", answers: ["thunderstorms"] } },
    ],
  },
  {
    planet: "Mercury",
    features: [
      {
        text: "smaller than all other planets except ",
        gap: { id: "5", answers: ["Pluto"] },
      },
    ],
    disadvantages: [
      {
        text: "has greatest range of temperatures of any planet in the ",
        gap: { id: "6", answers: ["solar system"] },
      },
    ],
  },
  {
    planet: "Saturn",
    features: [
      {
        text: "has many ",
        gap: { id: "7", answers: ["rings"] },
        after: " and ",
        gap2: { id: "8", answers: ["moons"] },
      },
    ],
    disadvantages: [{ text: "much too hot" }],
  },
];

export const UNIT_10_EX_2_2 = [
  {
    before: "Venus is unusual because it ",
    after: " in the opposite direction to other planets.",
    answers: ["rotates"],
  },
  {
    before: "The ",
    after: " of Venus has many craters caused by asteroids.",
    answers: ["surface"],
  },
  {
    before: "Mercury has no substantial ",
    after: ".",
    answers: ["atmosphere"],
  },
  {
    before: "Mercury does not have any water so cannot ",
    after: " life.",
    answers: ["sustain"],
  },
  {
    before: "The Voyager space ",
    after: " has provided us with pictures of Saturn's moons.",
    answers: ["shuttle"],
  },
  {
    before: "The ",
    after: " of Saturn is mainly gas.",
    answers: ["composition"],
  },
] as const;

/**
 * Book §2.3 — Noun | Adjective. Fixed prompts alternate (noun or adj given).
 * `shaded` not used; every row has both forms.
 */
export type Unit10WbRow = {
  noun: string;
  adjective: string;
  nounFixed?: boolean;
  adjFixed?: boolean;
};

export const UNIT_10_WORD_BUILDING: readonly Unit10WbRow[] = [
  { noun: "atmosphere", adjective: "atmospheric", nounFixed: true },
  { noun: "cosmos", adjective: "cosmic", adjFixed: true },
  { noun: "galaxy", adjective: "galactic", adjFixed: true },
  { noun: "gravity", adjective: "gravitational", adjFixed: true },
  { noun: "horizon", adjective: "horizontal", nounFixed: true },
  { noun: "moon", adjective: "lunar", adjFixed: true },
  { noun: "meteor", adjective: "meteoric", adjFixed: true },
  { noun: "sun", adjective: "solar", nounFixed: true },
  { noun: "star", adjective: "stellar", adjFixed: true },
  { noun: "Earth", adjective: "terrestrial", adjFixed: true },
  { noun: "universe", adjective: "universal", nounFixed: true },
];

export const UNIT_10_EX_2_4 = [
  {
    before: "The moon appears much bigger when it is close to the ",
    after: ".",
    answers: ["horizon"],
  },
  {
    before: "The North Star is the brightest star in our ",
    after: ".",
    answers: ["galaxy"],
  },
  {
    before: "Many scientists believe that dinosaurs became extinct when a ",
    after: " hit the Earth.",
    answers: ["meteor"],
  },
  {
    before: "A ",
    after: " eclipse occurs when the moon is hidden by the sun.",
    answers: ["lunar"],
  },
  {
    before: "Many people wonder if there is intelligent life elsewhere in the ",
    after: ".",
    answers: ["universe"],
  },
  {
    before: "The teacher told us to draw a ",
    after: " line across the page.",
    answers: ["horizontal"],
  },
  {
    before: "The most successful products in the world are those that have a ",
    after: " appeal.",
    answers: ["universal"],
  },
  {
    before: "",
    after: " energy is becoming more common nowadays.",
    answers: ["Solar", "solar"],
  },
] as const;

/**
 * Skylab news report — `[[…]]` = book underlines (use for §3 reasons).
 * Date fixed to book: 11 July 1979.
 */
export const UNIT_10_SKYLAB = `In May 1973 the USA launched its first [[manned]] space station. The station, called Skylab, managed to carry three different crews of astronauts over a nine-month period in spite of the fact that it lost a meteor shield on launch. In February 1974, the final crew returned to Earth and for the next five and a half years, the Skylab continued to [[orbit]] the Earth, [[unmanned]] and unused. Its low orbit gradually pulled the 77-tonne Skylab down towards the Earth making a crash landing [[inevitable]] and causing a great deal of concern around the world. On 11 July 1979 the Skylab eventually crashed into the southern ocean off Esperance, Australia. Fortunately the [[debris]] fell in mostly [[uninhabited]] areas and locals scrambled to collect a souvenir. A 17 year-old from Esperance flew to America to claim a $10,000 reward for being the first to deliver a piece of the station to a newspaper. The local council of Esperance issued the USA with a $400 fine for littering. It has never been paid. There are currently approximately 8,000 pieces of [[space junk]] floating above our heads thanks to the satellites, space shuttles and space stations out there. One example is a screwdriver lost during a space shuttle mission in 1985 which has never been recovered.`;

export const UNIT_10_EX_3 = [
  {
    id: "1",
    prompt: "In late 1974 there were people on board the space station.",
    answers: ["False", "F"],
    reasonLead: "It was ",
    reasonAfter: ".",
    reasonAnswers: ["unmanned"],
  },
  {
    id: "2",
    prompt: "The Skylab may have floated in space for ever.",
    answers: ["False", "F"],
    reasonLead: "A crash was ",
    reasonAfter: ".",
    reasonAnswers: ["inevitable"],
  },
  {
    id: "3",
    prompt: "Very few people lived in the area where it landed.",
    answers: ["True", "T"],
    reasonLead: "The area was ",
    reasonAfter: ".",
    reasonAnswers: ["uninhabited"],
  },
] as const;

/** Continuous opinion essay; `{{n}}` gaps. Book prints first letter(s) as seeds. */
export const UNIT_10_EX_4_LEAD =
  "'Space belongs to whoever gets there first.' Do you agree with this statement?";

export const UNIT_10_EX_4_TEXT = `Most of {{1}} Earth has already been mapped and explored, so it is not surprising that explorers should turn their attention to other parts of the {{2}}. The planets in our {{3}} have become the next frontier to be conquered.

We all remember the so-called {{4}} race of the 1960s when the US and USSR were each determined to be the first to {{5}} on the moon. However, I do not believe that planting a flag on the moon gives anyone the right to claim it as theirs.

With the increasing use of {{6}} to monitor activities here on Earth, as well as the very real prospect of space tourism, now is a good time to ask who owns or, more importantly, who governs the vast area of space above us? In the relatively short time that man has been travelling in space we have already left sufficient {{7}} behind to show that we are as careless in our space travels as on Earth. The broken shuttle parts have simply been left to {{8}} in the atmosphere and cause a very real threat to everyone here on Earth.

Clearly space belongs to all of us. Although there is an international {{9}}, this is currently only involved in research. I think we need to act quickly to establish a set of international laws that govern {{10}} space.`;

export type Unit10EssayGap = {
  id: string;
  /** Printed first letter(s); multi-word answers may show two seeds. */
  seed: string;
  seed2?: string;
  answers: readonly string[];
};

export const UNIT_10_EX_4: readonly Unit10EssayGap[] = [
  { id: "1", seed: "p", answers: ["planet"] },
  { id: "2", seed: "u", answers: ["universe"] },
  { id: "3", seed: "s", seed2: "s", answers: ["solar system"] },
  { id: "4", seed: "s", answers: ["space"] },
  { id: "5", seed: "l", answers: ["land"] },
  { id: "6", seed: "s", answers: ["satellites"] },
  { id: "7", seed: "d", answers: ["debris"] },
  { id: "8", seed: "f", answers: ["float"] },
  { id: "9", seed: "s", seed2: "s", answers: ["space station"] },
  { id: "10", seed: "o", answers: ["outer"] },
];

/**
 * Book §5 — underline the schwa letter(s). Indices are 0-based into `word`
 * (spaces in "solar system" count). `horizon` is the worked example on the page.
 */
export type Unit10SchwaItem = {
  word: string;
  schwa: readonly number[];
  example?: boolean;
};

export const UNIT_10_SCHWA: readonly Unit10SchwaItem[] = [
  { word: "astronaut", schwa: [4] },
  { word: "atmosphere", schwa: [4] },
  { word: "commercial", schwa: [1] },
  { word: "explorer", schwa: [6] },
  { word: "exploration", schwa: [5] },
  { word: "galaxy", schwa: [3] },
  { word: "horizon", schwa: [1], example: true },
  { word: "horizontal", schwa: [1, 7] },
  { word: "outer", schwa: [4] },
  { word: "satellite", schwa: [3] },
  { word: "solar system", schwa: [3] },
  { word: "sustain", schwa: [1] },
  { word: "universal", schwa: [7] },
];

export const UNIT_10_MCQ = [
  {
    prompt: "According to John, what is the main advantage of space exploration?",
    options: [
      "A To supply resources for use on Earth.",
      "B To find out more about the origins of our planet.",
      "C To establish a colony for humans if Earth becomes uninhabitable.",
    ],
    answers: ["B"],
  },
  {
    prompt: "According to the speakers, why can't robots be sent into space instead of humans?",
    options: [
      "A They cannot operate for long enough.",
      "B They are too expensive to build.",
      "C They are too reliant on humans.",
    ],
    answers: ["C"],
  },
  {
    prompt: "What are we told about the space technology currently used?",
    options: [
      "A It can be unreliable.",
      "B It is based on old technology.",
      "C It is becoming cheaper to produce.",
    ],
    answers: ["B"],
  },
  {
    prompt: "What is the biggest problem in sending robots to Mars?",
    options: ["A the distance", "B the atmosphere", "C the extreme temperatures"],
    answers: ["A"],
  },
] as const;

export const UNIT_10_OPINION_CHOICES = [
  { id: "A", label: "John" },
  { id: "B", label: "Susan" },
  { id: "C", label: "Both John and Susan" },
] as const;

export const UNIT_10_OPINIONS = [
  {
    prompt: "We should plan a trip to Mars even though it may not happen soon.",
    answers: ["A"],
  },
  { prompt: "We may eventually colonise Mars.", answers: ["A"] },
  { prompt: "The soil on Mars is highly toxic.", answers: ["C"] },
  {
    prompt: "The soil on Mars contains materials we could use.",
    answers: ["C"],
  },
  {
    prompt: "Spaceships cannot be totally protected from radiation.",
    answers: ["B"],
  },
  {
    prompt: "It is possible that humans could form a base on Mars.",
    answers: ["C"],
  },
] as const;
