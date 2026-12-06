/** Unit 11 · Design and innovation — Building, Engineering, Academic Reading. */

export const UNIT_11_EX_1_1 = [
  "Which adjectives best describe your home? (A) old / traditional / modern",
  "Which adjectives best describe your home? (B) concrete / brick / steel / timber",
  "Which adjectives best describe your home? (C) single-storey / two-storey / multi-storey / high-rise",
] as const;

export const UNIT_11_EX_1_2 = [
  {
    before: "It's a ",
    after: " house. (brick, traditional)",
    answers: ["traditional brick", "a traditional brick"],
  },
  {
    before: "I live in a ",
    after: " apartment. (high-rise, lovely)",
    answers: ["lovely high-rise", "a lovely high-rise"],
  },
  {
    before: "I'd rather live in a ",
    after: " cottage. (small, country)",
    answers: ["small country", "a small country"],
  },
] as const;

export const UNIT_11_EX_2_1_COLS = [
  "Type of building",
  "Material(s) used",
  "Favourite feature",
  "Adjectives used to describe it",
] as const;

export const UNIT_11_EX_2_1 = [
  {
    speaker: "A",
    answers: [
      ["single-storey (cottage)", "single-storey", "a single-storey cottage", "cottage"],
      ["timber and stone", "timber & stone", "stone and timber"],
      ["ceilings", "the ceilings"],
      ["traditional, ornate, cosy", "traditional, ornate, cozy", "traditional ornate cosy"],
    ],
  },
  {
    speaker: "B",
    answers: [
      ["high-rise (flat)", "high-rise", "a high-rise flat", "flat", "apartment"],
      ["glass, concrete and steel", "glass, concrete, and steel", "glass concrete and steel"],
      ["balcony", "the balcony"],
      [
        "ultra-modern, state-of-the-art, functional, cramped",
        "ultra-modern, state-of-the art, functional, cramped",
        "ultra-modern state-of-the-art functional cramped",
      ],
    ],
  },
  {
    speaker: "C",
    answers: [
      ["two-storey (house)", "two-storey", "a two-storey house", "house"],
      ["brick"],
      ["staircase", "the staircase"],
      ["conventional, typical, spacious, light, airy", "conventional typical spacious light airy"],
    ],
  },
] as const;

export const UNIT_11_EX_2_2 = [
  {
    speaker: "Speaker A",
    items: [
      {
        prompt: "Where did the stone come from?",
        answers: ["the local quarry", "local quarry"],
      },
      {
        prompt: "What makes the ceilings ornate?",
        answers: [
          "pretty details",
          "lots of pretty details",
          "they have lots of pretty details",
          "(they are decorated with) pretty details",
        ],
      },
      {
        prompt: "Is the house large or small?",
        answers: ["small", "small (cosy)", "small (cozy)", "cosy", "cozy"],
      },
    ],
  },
  {
    speaker: "Speaker B",
    items: [
      {
        prompt: "Is the computer system new or old?",
        answers: ["new", "new (state-of-the-art)", "state-of-the-art", "state-of-the art"],
      },
      {
        prompt: "What makes the apartment functional?",
        answers: [
          "it has a space to suit every purpose",
          "a space to suit every purpose",
          "there's a space to suit every purpose",
        ],
      },
      {
        prompt: "Are the bedrooms large or small?",
        answers: ["small", "small (cramped)", "cramped"],
      },
      {
        prompt: "Are the buildings around it tall?",
        answers: [
          "no",
          "no (his building towers over everything else)",
          "no, his building towers over everything else",
        ],
      },
    ],
  },
  {
    speaker: "Speaker C",
    items: [
      {
        prompt: "Is this house different from those around it?",
        answers: [
          "no, it is conventional, typical",
          "no",
          "no, it is conventional / typical",
          "no, conventional, typical",
        ],
      },
      {
        prompt: "Which room does the speaker say is bright?",
        answers: ["the living room", "living room", "the living room (it is light and airy)"],
      },
      {
        prompt: "What shape is the bottom of the staircase?",
        answers: ["curved", "it curves", "curves around"],
      },
    ],
  },
] as const;

export const UNIT_11_SCAN_WORDS = [
  "invented",
  "hoisted",
  "hauling",
  "platforms",
  "trigger",
  "device",
  "internal",
  "frame",
  "storage",
  "steel",
  "lift shaft",
  "tension",
  "construction",
  "skyscrapers",
  "landmarks",
] as const;

/** Elevator reading — [[…]] marks scan words from 3.1. */
export const UNIT_11_ELEVATOR = `Next time you are in a lift, look for the name of the people who made it. Chances are it will be the Otis Elevator Company. It was Elisha Otis who [[invented]] the gadget that made the modern passenger lift possible. The concept of elevation was already well established. Louis XV of France disliked stairs so much that he was regularly [[hoisted]] skywards in a 'flying chair' by several strong men [[hauling]] on ropes. In Otis's time, warehouses commonly used moving [[platforms]] to transport goods between floors. However, elevating anything further than one floor or weighing more than 70 kilograms would have been considered far too dangerous.

Otis worked for a bed manufacturer who was keen to expand his business but needed to find a way to move his beds to an upper floor for [[storage]]. The inventive Otis soon had a solution to the safety problem: a tough [[steel]] spring system that meshed with ratchets on either side of the [[lift shaft]] so that if the rope gave way the sudden loss of [[tension]] would [[trigger]] the [[device]], stopping the lift from falling.

At the 1854 World Trade fair in New York, Otis unveiled his invention and orders began to pour in, including one from the United States Assay Office which at that time was constructing one of the first buildings with an [[internal]] steel [[frame]] to support the exterior walls. This was the same [[construction]] method that [[skyscrapers]] would use. If not for lifts, the towering [[landmarks]] which feature so prominently in today's architecture would have been impossible and the character of our cities would be entirely different.`;

export const UNIT_11_EX_3_2 = [
  {
    id: "1",
    prompt: "Elisha Otis came up with the idea that made elevators safe for people.",
    answers: ["True", "T"],
    reasonAnswers: ["invented"],
    example: true,
  },
  {
    id: "2",
    prompt: "Louis XV was lifted into the air by men pulling ropes.",
    answers: ["True", "T"],
    reasonAnswers: ["hoisted", "hauling", "hoisted / hauling"],
  },
  {
    id: "3",
    prompt: "Warehouses in Otis's time used boxes to move their goods to different levels.",
    answers: ["False", "F"],
    reasonAnswers: ["platforms"],
  },
  {
    id: "4",
    prompt: "Otis's boss wanted to move beds to a higher level for delivery.",
    answers: ["False", "F"],
    reasonAnswers: ["storage"],
  },
  {
    id: "5",
    prompt: "Otis made his springs out of plastic.",
    answers: ["False", "F"],
    reasonAnswers: ["steel"],
  },
  {
    id: "6",
    prompt: "The ratchets were located on the inside of the lift.",
    answers: ["False", "F"],
    reasonAnswers: ["lift shaft", "the lift shaft"],
  },
  {
    id: "7",
    prompt: "If a rope became slack this activated the contraption.",
    answers: ["True", "T"],
    reasonAnswers: ["tension", "trigger", "device", "tension / trigger / device"],
  },
  {
    id: "8",
    prompt: "The US Assay Office building had its support structure on the outside.",
    answers: ["False", "F"],
    reasonAnswers: ["internal", "frame", "internal / frame"],
  },
  {
    id: "9",
    prompt: "The US Assay Office used a similar building technique to today's tall buildings.",
    answers: ["True", "T"],
    reasonAnswers: ["construction", "skyscrapers", "construction / skyscrapers"],
  },
  {
    id: "10",
    prompt: "The writer believes that skyscrapers can help you find your way around a city.",
    answers: ["True", "T"],
    reasonAnswers: ["landmarks"],
  },
] as const;

export const UNIT_11_EX_3_3_DEFS = [
  { id: "A", label: "build something on a piece of land" },
  { id: "B", label: "build again" },
  { id: "C", label: "repair and make new again" },
  { id: "D", label: "knock down" },
  { id: "E", label: "live in or use a space" },
  { id: "F", label: "judge a building not to be safe" },
  { id: "G", label: "keep in good condition" },
  { id: "H", label: "invent" },
] as const;

export const UNIT_11_EX_3_3 = [
  { id: "1", prompt: "condemn", answers: ["F"], example: true },
  { id: "2", prompt: "demolish", answers: ["D"] },
  { id: "3", prompt: "develop", answers: ["A"] },
  { id: "4", prompt: "devise", answers: ["H"] },
  { id: "5", prompt: "maintain", answers: ["G"] },
  { id: "6", prompt: "occupy", answers: ["E"] },
  { id: "7", prompt: "reconstruct", answers: ["B"] },
  { id: "8", prompt: "renovate", answers: ["C"] },
] as const;

export const UNIT_11_EX_3_4 = [
  {
    before: "We can't move into the house until they have ",
    options: ["developed", "renovated"] as const,
    answers: ["renovated"],
    after: " it.",
  },
  {
    before: "No one has been allowed to occupy the building since it was ",
    options: ["condemned", "reconstructed"] as const,
    answers: ["condemned"],
    after: ".",
  },
  {
    before: "The architect ",
    options: ["devised", "demolished"] as const,
    answers: ["devised"],
    after: " a clever way of keeping the house cool in summer.",
  },
  {
    before: "The tenants were offered a reduced rent if they agreed to ",
    options: ["maintain", "occupy"] as const,
    answers: ["maintain"],
    after: " the property.",
  },
] as const;

export type Unit11WbRow = {
  /** Full key form (also used for Show answers). */
  noun: string;
  verb: string;
  adjective: string;
  nounFixed?: boolean;
  verbFixed?: boolean;
  adjFixed?: boolean;
  /** Book italic stem when it is shorter than the full key form. */
  nounStem?: string;
};

/** Accept "a / b", "a/b", or either half. */
export function slashForms(full: string): string[] {
  const compact = full.replace(/\s*\/\s*/g, "/");
  const spaced = full.replace(/\s*\/\s*/g, " / ");
  const parts = full
    .split(/\s*\/\s*/)
    .map((part) => part.trim())
    .filter(Boolean);
  return [...new Set([full, spaced, compact, ...parts])];
}

/**
 * Book stems (italic): builder/building+build; constructed; design (verb);
 * engineer; innovation; invent; occupy; structure.
 */
export const UNIT_11_WORD_BUILDING: readonly Unit11WbRow[] = [
  {
    noun: "builder / building",
    verb: "build",
    adjective: "built",
    nounFixed: true,
    verbFixed: true,
  },
  {
    noun: "construction / construction worker",
    verb: "construct",
    adjective: "constructed",
    adjFixed: true,
  },
  {
    noun: "design / designer",
    verb: "design",
    adjective: "designed",
    verbFixed: true,
  },
  {
    noun: "engineering / engineer",
    verb: "engineer",
    adjective: "engineered",
    nounFixed: true,
    nounStem: "engineer",
  },
  {
    noun: "innovation / innovator",
    verb: "innovate",
    adjective: "innovative",
    nounFixed: true,
    nounStem: "innovation",
  },
  {
    noun: "invention / inventor",
    verb: "invent",
    adjective: "inventive",
    verbFixed: true,
  },
  {
    noun: "occupancy / occupant",
    verb: "occupy",
    adjective: "occupied",
    verbFixed: true,
  },
  { noun: "structure", verb: "structure", adjective: "structured", nounFixed: true },
];

export const UNIT_11_EX_3_6_TEXT = `A group of {{1}} architecture students has won this year's Timber Bridge Competition. The students' {{2}} beat 17 others. The team used an {{3}} approach to their bridge which was {{4}} entirely out of timber. They used traditional {{5}} methods to avoid using nails or screws. The students demonstrated a good knowledge of fundamental {{6}} principles. They {{7}} a working model of the bridge which {{8}} an entire car park. This allowed them to test the bridge and ensure that the {{9}} was sound.`;

export const UNIT_11_EX_3_6 = [
  { id: "1", seed: "i", answers: ["inventive"] },
  { id: "2", seed: "d", answers: ["design"] },
  { id: "3", seed: "i", answers: ["innovative"] },
  { id: "4", seed: "b", answers: ["built"] },
  { id: "5", seed: "c", answers: ["construction"] },
  { id: "6", seed: "e", answers: ["engineering"] },
  { id: "7", seed: "c", answers: ["constructed"] },
  { id: "8", seed: "o", answers: ["occupied"] },
  { id: "9", seed: "s", answers: ["structure"] },
] as const;

/** Book §4 — `mark` is the underlined letter; answers are s/z ticks. */
export const UNIT_11_PRONUNCIATION = [
  { word: "design", mark: "s", answers: ["z"] },
  { word: "please", mark: "s", answers: ["z"] },
  { word: "device", mark: "c", answers: ["s"] },
  { word: "devise", mark: "s", answers: ["z"] },
  { word: "residence", mark: "s", answers: ["z"] },
  { word: "housing", mark: "s", answers: ["z"] },
  { word: "fasten", mark: "s", answers: ["s"] },
  { word: "destruction", mark: "s", answers: ["s"] },
  { word: "use (n)", mark: "s", answers: ["s"] },
  { word: "use (v)", mark: "s", answers: ["z"] },
] as const;

export const UNIT_11_HEADINGS = [
  { id: "i", label: "Outdoor spaces in the house of tomorrow" },
  { id: "ii", label: "The house of the future helps with the battle of the sexes" },
  { id: "iii", label: "The compact home of tomorrow" },
  { id: "iv", label: "The multipurpose home of tomorrow" },
  { id: "v", label: "Housework declines in the house of the future" },
  { id: "vi", label: "Mixed success for visions of the future" },
  { id: "vii", label: "The future lies in the past" },
  { id: "viii", label: "A change of structure in the home of tomorrow" },
] as const;

export const UNIT_11_HEADING_QS = [
  { section: "A", answers: ["vi", "VI", "6"] },
  { section: "B", answers: ["v", "V", "5"] },
  { section: "C", answers: ["ii", "II", "2"] },
  { section: "D", answers: ["vii", "VII", "7"] },
  { section: "E", answers: ["iv", "IV", "4"] },
] as const;

export const UNIT_11_READING_SECTIONS = [
  {
    id: "A",
    text: `The term 'home of tomorrow' first came into usage in the 1920s to describe the ideal house for future living (Corn and Horrigan, 1984, p. 62). It quickly emerged as a cultural symbol for the American obsession with the single-family dwelling. In the 1930s and 1940s, advertisers and promoters picked up the concept, and a number of full-scale homes of tomorrow traveled through fairs and department stores. It was in this same era that American consumer culture was consolidated. In the 1920s, there were three competing conceptions of the home of the future. The first, indebted to modernist architecture, depicted the home of tomorrow as a futuristic architectural structure. The second conception was that of the mass-produced, prefabricated house, a dwelling potentially available to every North American. These first two failed to capture the imagination and the dollars of industrialists or of the public, but the third image of the home of the future did. From World War II until the present, the evolving story of the home of the future is a story of 'the house as a wonderland of gadgets' (Horrigan, 1986, p.154).`,
  },
  {
    id: "B",
    text: `In the 1950s, the home of the future was represented in and by one room: the kitchen. Appliance manufacturers, advertisers and women's magazines teamed up to surround women with images of the technology of tomorrow that would 'automate' their lives, and automation became a synonym for reduced domestic labor. In 1958, one author predicted 'Combustion freezers and electric ovens may someday reduce the job of preparing meals to a push-button operation' (Ross, 1958, pp. 197–8). 'Before long there will also be self-propelled carpet and floor sweepers, automatic ironers that can fold and stack clothing, laundro-matic units that will wash and dry clothes even as these hang in the closet, dishwashers capable of washing and drying dinnerware and storing it in the cupboard, and many additional push-button marvels.' (Ross, 1958, p. 200)

The postwar faith in and fascination with science is very apparent in future predictions made in the 1950s. The magazine Popular Mechanics did a special feature in February 1950 entitled, 'Miracles You'll See in the Next Fifty Years'. 'Housewives in 50 years may wash dirty dishes — right down the drain! Cheap plastic would melt in hot water.' They also predicted that the housewife of the future would clean her house by simply turning the hose on everything. Furnishings, rugs, draperies and unscratchable floors would all be made of synthetic fabric or waterproof plastic. After the water had run down a drain in the middle of the floor (later concealed by a rug of synthetic fibre) you would turn on a blast of hot air and dry everything.

The overriding message of the 1950s vision of the house of the future is that one can access the wonders of the future through the purchase of domestic technology today. In an October 1957 issue of Life magazine, the built-in appliances from Westinghouse reflect the 'shape of tomorrow'. 'Put them in your home — suddenly you're living in the future.' As Corn and Horrigan (1984) noted, 'by focusing on improving technology … the future becomes strictly a matter of things, their invention, improvement, and acquisition' (p. 11).`,
  },
  {
    id: "C",
    text: `What is most striking in the 1960s home of the future is the recognition and incorporation of social and political turmoil into the representation of domestic technology. Technology moves out of the kitchen and spreads to the living room, bedroom and bathroom. While the home of the future was still a wonderland of gadgets, who was using the gadgets, why, and to what effect, was finally being opened up to possible alternatives. Whirlpool dishwashers ran an advertisement in November 1968 in Ladies' Home Journal explaining, 'How Whirlpool made my husband a man again'. Readers learned of the crisis of masculinity that can take place if a man helps with the housework. We learn that Barry is a great son, father and husband. He believed that the scrubbing of pots and pans was man's work and so he helped out at home. However, at work the men that work for him used to laugh behind his back because his hands were rough and red. The Whirlpool two-speed dishwasher stopped all that. Thus, a household appliance can preserve a man's masculinity by ensuring that he does not have to do 'women's work' in the home.`,
  },
  {
    id: "D",
    text: `The broader social context continued to be reflected in the 1970s home of the future, but now the trend was to look backwards for the future, back to a proud pioneer heritage. In stark contrast to the 1950s, 'old-fashioned' is no longer used in a pejorative way; it is seen as a cherished value. Over the 1970s, North America experienced a certain erosion of trust in science and technology and there was less utopian speculation about the technologically produced future. The previous unproblematic link between technology, the future and progress was being questioned (Corn, 1986).

From the space-age metals of the 1960s where every object had an electrical cord, we find a return to the traditional. Ideal homes featured wood, inside and out, and an increased emphasis on windows. Domestic technologies were not featured as prominently, and the modernist or ultra-modernist designs of a few years earlier were all but gone. The use of wood, combined with the use of windows, worked to blur the line between outside and inside, bringing the outside into inner or domestic space.

We also see the influence of the Green movement, such as in the deployment of technology for solar-heated homes. The energy crisis was making itself felt, reflecting fears about a future not quite as rosy as that predicted by Popular Mechanics in 1950. Whereas in the 1960s the General Electric Company was exhorting consumers to 'Live Electrically', in the 1970s, the Edison Electric Company found it necessary to address the energy crisis directly in their advertisements.`,
  },
  {
    id: "E",
    text: `In 1978, House Beautiful magazine, predicting what the homes of the 1980s would be like, suggested that self-indulgence was the wave of the future. 'Our senses are awakened, and a new technology is waiting to aid us in giving them a free rein. Bathroom spas and gyms, computerized kitchens, wide screen entertainment, even home discotheques are all on the way.' By the 1980s, the environmental and social movements of the 1970s were starting to ebb, significantly more women were working outside of the home, and computer technology was becoming more of a reality in the household. All these trends opened the door for a renewed love of technology.

The line between work and leisure became blurred in the 1980s. Forget about not being able to fit exercise into a hectic workday, in 1982, you can work and work out simultaneously. The Walking Desk, a computer workstation for the office at home, has a treadmill, stationary bike and stair climber installed underneath. On her most productive day, a worker should be able to walk four to five miles and burn as many as fifteen hundred calories while maintaining a normal workload. The desk will also come with a compact-disc player and color monitor for viewing nature scenes on a computer break. Thus, in addition to turning exercise into work, we see that nature is being brought into the home for breaks. One never has to leave the home, but the imperative is still clearly to be productive.`,
  },
] as const;

export const UNIT_11_PERIODS = [
  { id: "A", label: "1920s" },
  { id: "B", label: "1930s and 1940s" },
  { id: "C", label: "1950s" },
  { id: "D", label: "1970s" },
  { id: "E", label: "1980s" },
] as const;

export const UNIT_11_PERIOD_QS = [
  { prompt: "There was a loss of faith in automation.", answers: ["D"] },
  {
    prompt: "Advertisers believed that houses would be made in a factory.",
    answers: ["A"],
  },
  { prompt: "There were fewer housewives.", answers: ["E"] },
  {
    prompt: "One writer envisaged furniture being made from fully washable materials.",
    answers: ["C"],
  },
  { prompt: "There was an increased awareness of the environment.", answers: ["D"] },
  {
    prompt: "There was a link between our interest in the future and increased consumerism.",
    answers: ["C"],
  },
  {
    prompt: "One magazine predicted that disposable plates would be used.",
    answers: ["C"],
  },
  {
    prompt: "A new expression for ‘the perfect home’ was introduced.",
    answers: ["A"],
  },
] as const;
