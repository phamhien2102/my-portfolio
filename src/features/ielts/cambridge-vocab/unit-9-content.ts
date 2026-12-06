/** Unit 9 · The natural world — Flora and fauna, Agriculture, Academic Reading (book pp. 46–49). */

export const UNIT_9_EX_1_1 = [
  { id: "A", prompt: "five animals found in Africa?" },
  { id: "B", prompt: "five different types of flower?" },
  { id: "C", prompt: "five types of fruit?" },
  { id: "D", prompt: "five animals found in Australia?" },
  { id: "E", prompt: "five different types of tree?" },
  { id: "F", prompt: "five types of vegetable?" },
] as const;

export const UNIT_9_CLASSIFY_BANK = [
  "flora",
  "fauna",
  "vegetation",
  "branch",
  "twig",
  "root",
  "coat",
  "predator",
  "beak",
  "trunk",
  "fur",
  "hide",
  "scales",
  "feathers",
  "paw",
  "claw",
  "thorn",
  "petal",
  "horn",
] as const;

export const UNIT_9_CLASSIFY_CHOICES = ["Animals", "Plants", "Both"] as const;

/** Book §1.2 — trunk belongs in both columns. */
export const UNIT_9_CLASSIFY = [
  { word: "flora", answers: ["Plants"] },
  { word: "fauna", answers: ["Animals"] },
  { word: "vegetation", answers: ["Plants"] },
  { word: "branch", answers: ["Plants"] },
  { word: "twig", answers: ["Plants"] },
  { word: "root", answers: ["Plants"] },
  { word: "coat", answers: ["Animals"] },
  { word: "predator", answers: ["Animals"] },
  { word: "beak", answers: ["Animals"] },
  { word: "trunk", answers: ["Both"] },
  { word: "fur", answers: ["Animals"] },
  { word: "hide", answers: ["Animals"] },
  { word: "scales", answers: ["Animals"] },
  { word: "feathers", answers: ["Animals"] },
  { word: "paw", answers: ["Animals"] },
  { word: "claw", answers: ["Animals"] },
  { word: "thorn", answers: ["Plants"] },
  { word: "petal", answers: ["Plants"] },
  { word: "horn", answers: ["Animals"] },
] as const;

export const UNIT_9_SKIN_WORDS = ["coat", "feathers", "fur", "hide", "scales"] as const;

export const UNIT_9_EX_1_3_BANK = ["animal", "human", "nature", "natural"] as const;

/** Book §1.3 — Q1 is the printed worked example (`nature`). */
export const UNIT_9_EX_1_3 = [
  {
    before: "It's human ",
    after: " to want to find a solution to our problems.",
    answers: ["nature"],
    example: true,
  },
  {
    before: "Vegans do not use or eat any ",
    after: " products.",
    answers: ["animal"],
  },
  {
    before: "I would rather be served by a ",
    after: " being than by a computer.",
    answers: ["human"],
  },
  {
    before: "I am constantly amazed by how beautiful and how destructive mother ",
    after: " can be.",
    answers: ["nature"],
  },
  {
    before: "Man is said to be the most dangerous creature of all the ",
    after: " kingdom.",
    answers: ["animal"],
  },
  {
    before: "Animals are much happier living in their ",
    after: " habitat.",
    answers: ["natural"],
  },
  {
    before: "Manmade disasters such as chemical spills can destroy the ",
    after: " balance.",
    answers: ["natural"],
  },
  {
    before: "In some countries prisoners are denied basic ",
    after: " rights.",
    answers: ["human"],
  },
] as const;

/** Book §1.4 meerkat table — Habitat (1–4) then Diet (5–8). */
export const UNIT_9_MEERKAT_HABITAT = [
  {
    before: "Found in South Africa in ",
    after: " areas.",
    answers: ["semi-arid", "semiarid"],
  },
  {
    before: "Avoids woodland and thick ",
    after: ".",
    answers: ["vegetation"],
  },
  {
    before: "It sleeps in ",
    after: ".",
    answers: ["burrows", "dens", "burrows/dens"],
  },
  {
    before: "If necessary, the meerkat will make a ",
    after: " between rocks.",
    answers: ["den"],
  },
] as const;

export const UNIT_9_MEERKAT_DIET = [
  {
    before: "Meerkats mostly eat ",
    after: ",",
    answers: ["insects", "spiders", "snails"],
  },
  {
    before: "",
    after: " and",
    answers: ["spiders", "insects", "snails"],
  },
  {
    before: "",
    after: ".",
    answers: ["snails", "insects", "spiders"],
  },
  {
    before: "They occasionally eat small rodents and the ",
    after: " of certain plants.",
    answers: ["roots"],
  },
] as const;

/** Book §2.1 — Q1 is the printed worked example (weed circled + why). */
export const UNIT_9_ODD = [
  {
    words: ["rose", "tulip", "daisy", "weed"] as const,
    answers: ["weed"],
    why: "We want to grow the others.",
    example: true,
  },
  {
    words: ["plant", "grow", "cultivate", "soil"] as const,
    answers: ["soil"],
    why: "Soil is a noun; the others are verbs.",
  },
  {
    words: ["crop", "plant", "shrub", "bush"] as const,
    answers: ["crop"],
    why: "Crop is not a single plant.",
  },
  {
    words: ["organic", "natural", "chemical", "biological"] as const,
    answers: ["chemical"],
    why: "Chemical means with chemicals; the others mean without.",
  },
  {
    words: ["tropical", "subtropical", "humid", "arid"] as const,
    answers: ["arid"],
    why: "Arid is dry; the others are wet climates.",
  },
  {
    words: ["arid", "desert", "semi-arid", "tropical"] as const,
    answers: ["tropical"],
    why: "Tropical is wet; the others are dry climates.",
  },
  {
    words: ["endemic", "native", "introduced", "local"] as const,
    answers: ["introduced"],
    why: "Introduced does not naturally belong to an area.",
  },
] as const;

/** Book §2.2 reading — *Cactoblastis* italicised in print. */
export const UNIT_9_INTRODUCED_P1 = `Since the birth of agriculture, farmers have tried to avoid using pesticides by employing various biological methods to control nature. The first method involved introducing a predator that would control pests by eating them. This was used successfully in 1925 to control the prickly pear population in Australia. The prickly pear had originally been used as a divider between paddocks. However, it eventually spread from a few farms to 4 million hectares of farming land, rendering them unusable. The *Cactoblastis* moth larvae was introduced to help control the situation and within ten years, the prickly pear was virtually eradicated. Further attempts at biological control weren't so successful. When farmers tried to eliminate the cane beetle by introducing the South American cane toad, the results were catastrophic. The cane toad did not eat the cane beetle and the toad population spread rapidly leading to the decline of native species of mammals and reptiles.`;

/** Italics for §2.3 marked `[[…]]`. */
export const UNIT_9_INTRODUCED_P2 = `Other introduced species have proved similarly [[disastrous]] among native Australian animals. Since the introduction of the cat, the fox and the rabbit from Europe, 19 species of native animals have become [[extinct]] and a further 250 species are considered to be either [[endangered]] or [[vulnerable]]. The modern-day approach to the biological control of pests is through [[genetically modified]] crops. It remains to be seen whether this controversial method will have any long-term [[repercussions]], particularly in regards to the [[ecological balance]] of the environment where they are grown. Some fear that insects may [[become resistant]] to these new crops and therefore become even more difficult to control.`;

/**
 * Book §2.2 — bold targets `**…**`; optional `*…*` italics.
 * `wordAnswers` = same/opposite word(s) from the text (answer key).
 */
export const UNIT_9_EX_2_2 = [
  {
    prompt: "Farmers do not like using **chemicals to kill pests**.",
    answers: ["True", "T"],
    wordAnswers: ["pesticides"],
    wordNote: "pesticides = chemicals to kill pests",
  },
  {
    prompt: "The prickly pear was planted as a type of barrier between **fields**.",
    answers: ["True", "T"],
    wordAnswers: ["paddocks", "paddock"],
    wordNote: "paddocks = fields",
  },
  {
    prompt: "The *Cactoblastis* moth **killed off** nearly all prickly pear plants.",
    answers: ["True", "T"],
    wordAnswers: ["eradicated"],
    wordNote: "eradicated = killed off",
  },
  {
    prompt: "The cane toad was a **native** species to Australia.",
    answers: ["False", "F"],
    wordAnswers: ["introduced"],
    wordNote: "native is the opposite of introduced",
  },
  {
    prompt: "Using the cane toad was **very successful**.",
    answers: ["False", "F"],
    wordAnswers: ["catastrophic"],
    wordNote: "very successful is the opposite of catastrophic",
  },
] as const;

export const UNIT_9_EX_2_3 = [
  { prompt: "at risk", answers: ["vulnerable"] },
  { prompt: "negative effects", answers: ["repercussions"] },
  { prompt: "to stop being affected by something", answers: ["become resistant", "resistant"] },
  { prompt: "at risk of dying out", answers: ["endangered"] },
  { prompt: "no longer existing", answers: ["extinct"] },
  {
    prompt: "crops whose genes have been scientifically changed",
    answers: ["genetically modified", "genetically modified crops"],
  },
  { prompt: "extremely bad or unsuccessful", answers: ["disastrous"] },
  {
    prompt: "the relationship between plants, animals, land, air, and water",
    answers: ["ecological balance"],
  },
] as const;

/**
 * Book §2.4 — one prompt form per row (italics in the book); shaded = no form.
 * Extinction verb prints `…… extinct` (gap + fixed suffix).
 */
export type Unit9WbCell = string | "shaded";

export type Unit9WbRow = {
  noun: string;
  nounAnswers?: readonly string[];
  nounFixed?: boolean;
  adjective: string;
  adjFixed?: boolean;
  adverb: Unit9WbCell;
  verb: Unit9WbCell;
  verbFixed?: boolean;
  /** When set, verb cell is gap + fixed suffix (book: `…… extinct`). */
  verbSuffix?: string;
  verbGapAnswers?: readonly string[];
};

export const UNIT_9_WORD_BUILDING: readonly Unit9WbRow[] = [
  {
    noun: "agriculture",
    nounFixed: true,
    adjective: "agricultural",
    adjFixed: true,
    adverb: "agriculturally",
    verb: "shaded",
  },
  {
    noun: "ecology",
    nounFixed: true,
    adjective: "ecological",
    adverb: "ecologically",
    verb: "shaded",
  },
  {
    noun: "evolution",
    adjective: "evolutionary",
    adverb: "shaded",
    verb: "evolve",
    verbFixed: true,
  },
  {
    noun: "extinction",
    adjective: "extinct",
    adjFixed: true,
    adverb: "shaded",
    verb: "become extinct",
    verbSuffix: "extinct",
    verbGapAnswers: ["become", "become extinct"],
  },
  {
    noun: "nature",
    nounFixed: true,
    adjective: "natural",
    adverb: "naturally",
    verb: "shaded",
  },
  {
    noun: "genetics / genes",
    nounAnswers: ["genetics / genes", "genetics/genes", "genetics", "genes"],
    adjective: "genetic",
    adjFixed: true,
    adverb: "genetically",
    verb: "shaded",
  },
];

/** Book §3 — numbered italic phrases (`{{n}}`) + answer key. */
export const UNIT_9_EX_3 = [
  { id: "1", italic: "fruit and vegetables", answers: ["crops"] },
  {
    id: "2",
    italic: "changed so that their genes are different",
    answers: ["genetically modified", "genetically"],
  },
  { id: "3", italic: "totally stop", answers: ["eradicate"] },
  { id: "4", italic: "farming", answers: ["agriculture"] },
  {
    id: "5",
    italic: "small animals like flies and caterpillars",
    answers: ["insects"],
  },
  { id: "6", italic: "chemicals", answers: ["pesticides"] },
  { id: "7", italic: "earth", answers: ["soil"] },
  { id: "8", italic: "plants", answers: ["vegetation"] },
  { id: "9", italic: "living space", answers: ["habitat"] },
  {
    id: "10",
    italic: "stop being killed by",
    answers: ["become resistant to", "become resistant"],
  },
  {
    id: "11",
    italic: "way plants and animals live and grow together",
    answers: ["ecological balance"],
  },
  { id: "12", italic: "at risk of extinction", answers: ["endangered"] },
] as const;

export const UNIT_9_EX_3_ESSAY = `Some farmers believe that growing {{1}} that have been {{2}} is a good way to {{3}} pests and improve the quality of their produce. However, this type of {{4}} has both advantages and disadvantages.

One of the advantages is that farmers can grow plants that produce a poison that is harmful to {{5}}. This means that farmers will not have to use {{6}} to kill these animals and so this should be better for the surrounding environment and the {{7}} that plants grow in. As a result, it could help to protect other {{8}} as well as the {{9}} of any animals in the area.

On the other hand, farmers usually only spray their fields once or twice per year but these new plants would be toxic all year round. Furthermore, it is possible that over time the pests may {{10}} the toxins and so the problem would be worse than ever. The toxins may also be poisonous to other plants and animals and this would upset the {{11}} and may lead to more animals becoming {{12}}.`;

/**
 * Book §4 — underline the schwa letter(s). Indices are 0-based into `word`
 * (answer key underlines; some words have more than one).
 */
export type Unit9SchwaItem = {
  word: string;
  /** Letter indices that carry /ə/. */
  schwa: readonly number[];
};

export const UNIT_9_SCHWA: readonly Unit9SchwaItem[] = [
  { word: "adapt", schwa: [0] },
  { word: "agriculture", schwa: [8, 9, 10] },
  { word: "catastrophe", schwa: [1, 7] },
  { word: "chemical", schwa: [6] },
  { word: "climate", schwa: [4] },
  { word: "disastrous", schwa: [7, 8, 9] },
  { word: "endangered", schwa: [6, 7, 8] },
  { word: "genetically", schwa: [1] },
  { word: "human", schwa: [3] },
  { word: "natural", schwa: [3, 4, 5] },
  { word: "vulnerable", schwa: [4, 5, 6] },
];

export const UNIT_9_READING_SECTIONS = [
  {
    id: "A",
    text: "In Norwich, England, the first housing development designed for both hedgehogs and people has been built. All through the gardens and fences is a network of pathways and holes installed just for the ancient, spiny creatures. It's a paradise that Fay Vass, chief executive of the British Hedgehog Preservation Society, calls 'absolutely fantastic'. As for the developers, they have reason to think the animals will help make home sales fantastic, too. Part of the attraction is that many people simply love hedgehogs, particularly in Britain, where children's book writer Beatrix Potter introduced Mrs Tiggy-Winkle, a hedgehog character, over a century ago. But part of the attraction is also rooted in science. Studies have helped make clear that hedgehogs are good for gardens, eating vast numbers of slugs and other pests as they forage in the vegetation at night.",
  },
  {
    id: "B",
    text: "Recent scientific studies about hedgehogs have helped explain mysteries as varied as why hedgehogs apply saliva to their entire bodies, how they have survived on the planet for 30 million years, why they chew toxic toad skins and what secrets they may hold about evolution. As one of the most primitive mammals on the planet, the hedgehog has been helping geneticists understand evolutionary relationships among mammals and even uncover secrets of the human genome¹. At Duke University, for example, scientists chose the hedgehog and 14 other species to study the lineages of mammals. They determined among other things that marsupials (e.g. kangaroos) are not related to monotremes (the egg-laying platypus and echidna), which had long been a subject of debate. Such questions are not just academic. 'If you are trying to trace, for example, the evolutionary steps of foetal heart development to better understand how foetal defects occur, it helps to know which mammals are related so that you can make accurate inferences about one mammal from another mammal's development,' says researcher Keith Killian.",
  },
  {
    id: "C",
    text: "Still, much about hedgehogs remains unknown. For one thing, scientists think they haven't even discovered all the hedgehog species. 'We know of at least 14,' says hedgehog researcher Nigel Reeve of Britain's University of Surrey, Roehampton. 'It's almost certain that there are more species.' The 14 known species are native to Africa and parts of Asia as well as Europe. Some hibernate through cold winters in the north. Others tolerate desert heat near the equator. Some live in urban areas, adapting well to living in close proximity to humans. Others live in areas that rank among the most remote places on the planet.",
  },
  {
    id: "D",
    text: "Hedgehogs spend much of their time alone, but Reeve says it would be a mistake to think of them as solitary. 'Hedgehogs do approach each other and can detect the presence of others by their scent,' he says. 'It is true that they usually do not interact at close quarters, but that does not mean they are unaware of their neighbours. They may occasionally scrap over food items and rival males attracted to a female may also have aggressive interactions. Still, it's fair to say that, in adulthood, hedgehogs meet primarily to mate, producing litters of four or five hoglets as often as twice yearly.'",
  },
  {
    id: "E",
    text: "Adult hedgehogs eat just about anything they can find: insects, snakes, bird eggs, small rodents and more. Veterinarians trying to understand gum disease in domesticated hedgehogs have concluded that the varied diet of wild hedgehogs gives them more than nutrition — the hard bodies of insects also scrape the hedgehogs' teeth clean.",
  },
  {
    id: "F",
    text: "All hedgehogs also share the same defence mechanism: they retract their vulnerable parts — head, feet, belly — into a quill-covered ball, using special skin down their sides and over their heads and feet. Any perceived threat can make them roll up, including the approach of a biologist, so researchers have invented a new measurement for the animals: ball length. Young hedgehogs have a few extra defence strategies. 'One is to spring up in the air,' says Reeve. 'A fox would get a face full of bristles. They make a little squeak while they do it.' Evidence suggests that hedgehogs may also add unpleasant chemicals to their quills to make them even less appealing. In behaviour that may be unique for a vertebrate, they chew substances laden with toxins and then apply frothy saliva to their entire bodies. In one 1977 study, human volunteers pricked themselves with quills from hedgehogs that had coated themselves after chewing on venomous toad skins. The volunteers found those quills much more irritating and painful than clean ones.",
  },
  {
    id: "G",
    text: "However, every year, many thousands of the animals die on roads in Europe and elsewhere as they go about their nightly business. Along with intensive farming and pesticides, road kill has taken its toll on hedgehog populations. One 2002 study found the animal numbers had dropped by between 20 and 30 per cent in a single decade. To help combat the decline, the British have established special clinics for injured hedgehogs, urged that anyone making a bonfire check for the animals underneath first, and ensured that hedgehogs can cope with cattle grids. Recently, they even persuaded McDonald's to alter the packaging of its McFlurry ice-cream container, which had been trapping foraging hedgehogs.",
  },
  {
    id: "H",
    text: "Ironically, for centuries the English considered these animals as vermin. Even 50 years ago gamekeepers were killing as many as 10,000 a year thinking they were no more than bird-egg-eating pests. In some places today, scientists are coming to the same conclusions all over again. In the 1970s, hedgehogs were introduced to the Hebrides Islands off Scotland to help combat garden slugs. With no natural enemies there, a few hedgehogs soon turned into thousands. Wildlife researchers have watched the hedgehogs reduce the numbers of rare ground-nesting wading birds by feasting on their eggs. Efforts to cull the animals in the past two years have upset Britain's conservationists who have countered with strategies to relocate the animals.",
  },
] as const;

export const UNIT_9_MATCH_CHOICES = ["A", "B", "C", "D", "E", "F", "G", "H"] as const;

export const UNIT_9_MATCH = [
  {
    prompt: "The significance of establishing the relationship between different species",
    answers: ["B"],
  },
  { prompt: "The different habitats where hedgehogs can be found", answers: ["C"] },
  {
    prompt: "The reason why standard forms of measurement cannot be used for the hedgehog",
    answers: ["F"],
  },
  { prompt: "A problem associated with hedgehogs kept as pets", answers: ["E"] },
  { prompt: "Two reasons why hedgehogs are popular with people in the UK", answers: ["A"] },
  { prompt: "Four findings from the latest research into hedgehogs", answers: ["B"] },
  { prompt: "The social habits of the hedgehog", answers: ["D"] },
  { prompt: "The number of hedgehog species already identified", answers: ["C"] },
  { prompt: "The name given to baby hedgehogs", answers: ["D"] },
] as const;

export const UNIT_9_MCQ = [
  {
    prompt: "The study conducted in 1977 revealed a possible reason why",
    options: [
      "A hedgehogs clean their quills.",
      "B hedgehogs chew poisonous animal skins.",
      "C adult hedgehogs do not leap into the air.",
      "D young hedgehogs make a high-pitched noise.",
    ],
    answers: ["B"],
  },
  {
    prompt: "In Britain, which of the following has NOT been done to protect hedgehogs?",
    options: [
      "A The opening of hospitals just for hedgehogs.",
      "B Imposing fines for littering in areas where hedgehogs live.",
      "C The alteration of a container produced by a fast-food chain.",
      "D Alerting people to the potential dangers faced by hedgehogs.",
    ],
    answers: ["B"],
  },
  {
    prompt:
      "What are the 'conclusions' that scientists on the Hebrides Islands have reached again?",
    options: [
      "A Hedgehog numbers are declining.",
      "B Hedgehogs pose a threat to other wildlife.",
      "C Hedgehogs can safely be introduced there.",
      "D Hedgehogs can be used effectively as a natural predator.",
    ],
    answers: ["B"],
  },
  {
    prompt: "What would conservationists prefer to do on the Hebrides Islands?",
    options: [
      "A Introduce a native predator of hedgehogs.",
      "B Kill a small number of hedgehogs.",
      "C Remove ground-nesting birds.",
      "D Move the hedgehogs elsewhere.",
    ],
    answers: ["D"],
  },
] as const;
