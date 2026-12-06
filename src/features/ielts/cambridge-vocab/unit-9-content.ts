/** Unit 9 · The natural world — Flora and fauna, Agriculture, Academic Reading. */

export const UNIT_9_ANIMAL_WORDS = [
  "coat",
  "claw",
  "beak",
  "fauna",
  "fur",
  "feathers",
  "hide",
  "horn",
  "paw",
  "predator",
  "scales",
  "trunk",
] as const;

export const UNIT_9_PLANT_WORDS = [
  "branch",
  "flora",
  "petal",
  "root",
  "thorn",
  "twig",
  "trunk",
  "vegetation",
] as const;

export const UNIT_9_CLASSIFY_BANK =
  "flora · fauna · vegetation · branch · twig · root · coat · predator · beak · trunk · fur · hide · scales · feathers · paw · claw · thorn · petal · horn";

export const UNIT_9_CLASSIFY = [
  ...UNIT_9_ANIMAL_WORDS.filter((w) => w !== "trunk").map((word) => ({
    word,
    answers: ["animals", "animal"] as const,
  })),
  ...UNIT_9_PLANT_WORDS.filter((w) => w !== "trunk").map((word) => ({
    word,
    answers: ["plants", "plant"] as const,
  })),
  { word: "trunk", answers: ["both", "animals/plants", "animals and plants"] as const },
] as const;

export const UNIT_9_EX_1_3 = [
  {
    before: "It's ",
    after: " to want to find a solution to our problems.",
    answers: ["human"],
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

export const UNIT_9_MEERKAT = [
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

export const UNIT_9_ODD = [
  {
    prompt: "rose · tulip · daisy · weed",
    answers: ["weed"],
    why: "Weed is not a cultivated flower.",
  },
  {
    prompt: "plant · grow · cultivate · soil",
    answers: ["soil"],
    why: "Soil is a noun; the others are verbs.",
  },
  {
    prompt: "crop · plant · shrub · bush",
    answers: ["crop"],
    why: "Crop is not a single plant.",
  },
  {
    prompt: "organic · natural · chemical · biological",
    answers: ["chemical"],
    why: "Chemical means with chemicals; the others mean without.",
  },
  {
    prompt: "tropical · subtropical · humid · arid",
    answers: ["arid"],
    why: "Arid is dry; the others are wet climates.",
  },
  {
    prompt: "arid · desert · semi-arid · tropical",
    answers: ["tropical"],
    why: "Tropical is wet; the others are dry climates.",
  },
  {
    prompt: "endemic · native · introduced · local",
    answers: ["introduced"],
    why: "Introduced does not naturally belong to an area.",
  },
] as const;

export const UNIT_9_INTRODUCED = `Since the birth of agriculture, farmers have tried to avoid using pesticides by employing various biological methods to control nature. The first method involved introducing a predator that would control pests by eating them. This was used successfully in 1925 to control the prickly pear population in Australia. The prickly pear had originally been used as a divider between paddocks. However, it eventually spread from a few farms to 4 million hectares of farming land, rendering them unusable. The Cactoblastis moth larvae was introduced to help control the situation and within ten years, the prickly pear was virtually eradicated. Further attempts at biological control weren't so successful. When farmers tried to eliminate the cane beetle by introducing the South American cane toad, the results were catastrophic. The cane toad did not eat the cane beetle and the toad population spread rapidly leading to the decline of native species of mammals and reptiles.

Other introduced species have proved similarly disastrous among native Australian animals. Since the introduction of the cat, the fox and the rabbit from Europe, 19 species of native animals have become extinct and a further 250 species are considered to be either endangered or vulnerable. The modern-day approach to the biological control of pests is through genetically modified crops. It remains to be seen whether this controversial method will have any long-term repercussions, particularly in regards to the ecological balance of the environment where they are grown. Some fear that insects may become resistant to these new crops and therefore become even more difficult to control.`;

export const UNIT_9_EX_2_2 = [
  { prompt: "Farmers do not like using chemicals to kill pests", answers: ["True", "T"] },
  {
    prompt: "The prickly pear was planted as a type of barrier between fields",
    answers: ["True", "T"],
  },
  {
    prompt: "The Cactoblastis moth killed off nearly all prickly pear plants",
    answers: ["True", "T"],
  },
  { prompt: "The cane toad was a native species to Australia", answers: ["False", "F"] },
  { prompt: "Using the cane toad was very successful", answers: ["False", "F"] },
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

export const UNIT_9_EX_3 = [
  {
    before: "Some farmers believe that growing ",
    after: " fruit and vegetables that have been ",
    answers: ["crops"],
  },
  {
    before: "",
    after: " so that their genes are different is a good way to ",
    answers: ["genetically modified", "genetically"],
  },
  {
    before: "",
    after: " pests and improve the quality of their produce.",
    answers: ["eradicate", "totally stop"],
  },
  {
    before: "However, this type of ",
    after: " has both advantages and disadvantages.",
    answers: ["agriculture", "farming"],
  },
  {
    before: "…plants that produce a poison that is harmful to ",
    after: ".",
    answers: ["insects"],
  },
  {
    before: "…farmers will not have to use ",
    after: " to kill these animals…",
    answers: ["pesticides", "chemicals"],
  },
  {
    before: "…better for the surrounding environment and the ",
    after: " that plants grow in.",
    answers: ["soil", "earth"],
  },
  {
    before: "…protect other ",
    after: " as well as the ",
    answers: ["vegetation", "plants"],
  },
  {
    before: "",
    after: " of any animals in the area.",
    answers: ["habitat", "living space"],
  },
  {
    before: "…over time the pests may ",
    after: " the toxins…",
    answers: ["become resistant to", "stop being killed by"],
  },
  {
    before: "…upset the ",
    after: " and may lead to more animals becoming ",
    answers: ["ecological balance"],
  },
  {
    before: "",
    after: ".",
    answers: ["endangered", "at risk of extinction"],
  },
] as const;

export const UNIT_9_SCHWA = [
  "adapt",
  "agriculture",
  "catastrophe",
  "chemical",
  "climate",
  "disastrous",
  "endangered",
  "genetically",
  "human",
  "natural",
  "vulnerable",
] as const;

export const UNIT_9_READING_SECTIONS = [
  {
    id: "A",
    text: "In Norwich, England, the first housing development designed for both hedgehogs and people has been built. All through the gardens and fences is a network of pathways and holes installed just for the ancient, spiny creatures. It's a paradise that Fay Vass, chief executive of the British Hedgehog Preservation Society, calls 'absolutely fantastic'. As for the developers, they have reason to think the animals will help make home sales fantastic, too. Part of the attraction is that many people simply love hedgehogs, particularly in Britain, where children's book writer Beatrix Potter introduced Mrs Tiggy-Winkle, a hedgehog character, over a century ago. But part of the attraction is also rooted in science. Studies have helped make clear that hedgehogs are good for gardens, eating vast numbers of slugs and other pests as they forage in the vegetation at night.",
  },
  {
    id: "B",
    text: "Recent scientific studies about hedgehogs have helped explain mysteries as varied as why hedgehogs apply saliva to their entire bodies, how they have survived on the planet for 30 million years, why they chew toxic toad skins and what secrets they may hold about evolution. As one of the most primitive mammals on the planet, the hedgehog has been helping geneticists understand evolutionary relationships among mammals and even uncover secrets of the human genome. At Duke University, for example, scientists chose the hedgehog and 14 other species to study the lineages of mammals. They determined among other things that marsupials (e.g. kangaroos) are not related to monotremes (the egg-laying platypus and echidna), which had long been a subject of debate. Such questions are not just academic. 'If you are trying to trace, for example, the evolutionary steps of foetal heart development to better understand how foetal defects occur, it helps to know which mammals are related so that you can make accurate inferences about one mammal from another mammal's development,' says researcher Keith Killian.",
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
