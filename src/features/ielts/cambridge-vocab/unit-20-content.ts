/** Unit 20 · The arts — Art appreciation, The performing arts, Academic Reading (book pp. 102–107). */

/** Book §1.1 — key answers first; extra variants are lenient spellings / singulars. */
export const UNIT_20_EX_1_1 = [
  {
    id: "1",
    form: ["abstract art / painting", "abstract art", "painting", "abstract painting"],
    person: ["an artist", "artist", "painter", "a painter"],
  },
  {
    id: "2",
    form: ["ballet (dancing)", "ballet", "ballet dancing"],
    person: [
      "ballet dancers or ballerinas",
      "ballet dancers",
      "ballet dancer",
      "ballerinas",
      "ballerina",
      "a ballerina",
      "a ballet dancer",
    ],
  },
  {
    id: "3",
    form: ["a portrait", "portrait", "portrait painting"],
    person: ["an artist", "artist", "painter", "a painter", "portrait painter"],
  },
  {
    id: "4",
    form: ["a play / the theatre", "a play", "play", "the theatre", "theatre", "theater", "drama"],
    person: ["actors and actresses", "actors", "actor", "actresses", "actress", "an actor"],
  },
  {
    id: "5",
    form: ["opera"],
    person: ["an opera singer", "opera singer", "opera singers", "singer"],
  },
  {
    id: "6",
    form: ["classical music"],
    person: [
      "an orchestra / (classical) musicians",
      "an orchestra",
      "orchestra",
      "musicians",
      "classical musicians",
      "musician",
    ],
  },
  {
    id: "7",
    form: ["a sculpture", "sculpture"],
    person: ["a sculptor", "sculptor"],
  },
] as const;

export const UNIT_20_EX_1_2_PROMPTS = [
  "Which of these art forms do you find the most and least appealing?",
] as const;

export const UNIT_20_EX_1_3_TITLE = "The brain of the beholder";

/** `**bold**` = bold in the book; `_italic_` = italic titles. */
export const UNIT_20_EX_1_3_TEXT = `The cave figures of Lascaux, Leonardo da Vinci’s _Mona Lisa_, a Cubist painting by Pablo Picasso and the African **artefact** that **inspired** Picasso’s work. These works of art are separated by great gulfs in time, different social and political systems, and language divides. Yet despite these variations, there is art in each place and era. That there is a seemingly **universal impulse** to express oneself this way suggests that human beings are neurologically hardwired for art.

Imagine yourself in the Louvre in Paris, pushing through the throngs to behold the Mona Lisa’s enigmatic smile. Or recall the first time you ever saw the Sydney Opera House. Most likely your skin tingled, you felt a thrill and you paused for a moment of **reflection**. Even glimpses of **mundane** objects such as the latest curvaceous kettle, can inspire something similar. Art and design critics will describe how formal qualities like proportion are **choreographed** to produce the viewer’s **rush**. But the fact that **aesthetic** experience can inspire such a biological response suggests that it’s a stimulus neuroscientists could analyse just as **deftly**.

And that’s exactly what they are doing. In laboratories and galleries around the world, researchers are showing how the organisation of the brain relates to the **conception** and experience of art. This is the **burgeoning** field of neuroaesthetics, in which scientists are discovering that – rather than **transcending** the ordinary – art and aesthetics are part of everyday experience. They’re also finding that, in some **fundamental** ways, art really is an expression of human nature.`;

export const UNIT_20_YES_NO = ["Yes", "No"] as const;

export const UNIT_20_EX_1_4 = [
  {
    id: "1",
    prompt:
      "Pablo Picasso got the idea for one of his paintings from an ancient work of art from Africa.",
    answers: ["Yes"] as const,
    words: ["artefact, inspired"] as const,
    example: true,
  },
  {
    id: "2",
    prompt: "The desire to create art is limited to certain parts of the world.",
    answers: ["No"] as const,
    words: ["universal impulse", "universal"] as const,
  },
  {
    id: "3",
    prompt: "When people look at works of art it provokes serious and careful thought.",
    answers: ["Yes"] as const,
    words: ["reflection"] as const,
  },
  {
    id: "4",
    prompt: "Ordinary objects can be aesthetically pleasing.",
    answers: ["Yes"] as const,
    words: ["mundane"] as const,
  },
  {
    id: "5",
    prompt:
      "Art critics believe that artistic elements are arranged and combined together in order to create a feeling of excitement.",
    answers: ["Yes"] as const,
    words: ["choreographed"] as const,
  },
  {
    id: "6",
    prompt: "Researchers are analysing how the brain creates the idea of art.",
    answers: ["Yes"] as const,
    words: ["conception"] as const,
  },
  {
    id: "7",
    prompt: "Neuroaesthetics is failing to catch on in the world of science.",
    answers: ["No"] as const,
    words: ["burgeoning"] as const,
  },
  {
    id: "8",
    prompt: "Scientists have discovered that art is a way of rising above everyday life.",
    answers: ["No"] as const,
    words: ["transcending"] as const,
  },
] as const;

/**
 * Book §2.1 column A — `{{n}}` marks gap n. Each block sits beside the column B
 * definitions listed in `UNIT_20_EX_2_2` with the same `block`.
 */
export const UNIT_20_EX_2_1_BLOCKS = [
  {
    id: "writers",
    heading: "Living {{1}} – Week",
    lines: [
      "Talks",
      "{{2}} lunches",
      "Book {{3}}",
      "{{4}} for children",
      "This year’s {{5}} is Island Life",
    ],
  },
  {
    id: "visual",
    heading: "The {{6}} Arts",
    lines: [
      "A painting {{7}}",
      "Discussion of the {{8}} process",
      "Workshops at local {{9}}",
      "Display of local {{10}}",
    ],
  },
  {
    id: "voices",
    heading: "",
    lines: [
      "**{{11}} of Voices**",
      "Several performances will be {{12}}",
      "{{13}} theatre",
      "Free {{14}}",
    ],
  },
] as const;

export const UNIT_20_EX_2_1 = [
  { id: "1", answers: ["Writers’", "Writers'", "Writers"] },
  { id: "2", answers: ["Literary"] },
  { id: "3", answers: ["fair"] },
  { id: "4", answers: ["Activities"] },
  { id: "5", answers: ["theme"] },
  { id: "6", answers: ["Visual"] },
  { id: "7", answers: ["exhibition"] },
  { id: "8", answers: ["creative"] },
  { id: "9", answers: ["galleries"] },
  { id: "10", answers: ["crafts"] },
  { id: "11", answers: ["Festival"] },
  { id: "12", answers: ["interactive"] },
  { id: "13", answers: ["Musical"] },
  { id: "14", answers: ["concerts"] },
] as const;

export const UNIT_20_EX_2_2 = [
  {
    id: "1",
    block: "writers",
    prompt: "the study of art in relation to its beauty",
    answers: ["aesthetics"],
  },
  { id: "2", block: "writers", prompt: "organised sets of special events", answers: ["festivals"] },
  { id: "3", block: "visual", prompt: "skilled", answers: ["accomplished"] },
  { id: "4", block: "visual", prompt: "creations", answers: ["works"] },
  {
    id: "5",
    block: "visual",
    prompt: "represent or show something in a picture or story",
    answers: ["depict"],
  },
  {
    id: "6",
    block: "visual",
    prompt: "make shapes in wood or stone with a knife",
    answers: ["carvings"],
  },
  {
    id: "7",
    block: "voices",
    prompt: "describes a show that involves the audience",
    answers: ["interactive"],
  },
  {
    id: "8",
    block: "voices",
    prompt: "the people gathered to listen to a performance",
    answers: ["audience"],
  },
  { id: "9", block: "voices", prompt: "take part in", answers: ["participate"] },
  { id: "10", block: "voices", prompt: "musical performances", answers: ["concerts"] },
] as const;

export type Unit20WbCell = {
  /** Printed in the book (italic) — no gap. */
  fixed?: string;
  /** Shaded cell — the form does not exist. */
  shaded?: boolean;
  answers?: readonly string[];
};

export const UNIT_20_WORD_BUILDING: readonly {
  noun: Unit20WbCell;
  verb: Unit20WbCell;
  adjective: Unit20WbCell;
}[] = [
  {
    noun: { answers: ["creation"] },
    verb: { answers: ["create"] },
    adjective: { fixed: "creative" },
  },
  {
    noun: { fixed: "culture" },
    verb: { shaded: true },
    adjective: { answers: ["cultural / cultured", "cultural", "cultured"] },
  },
  {
    noun: { answers: ["influence"] },
    verb: { fixed: "influence" },
    adjective: { answers: ["influential"] },
  },
  {
    noun: { answers: ["inspiration"] },
    verb: { fixed: "inspire" },
    adjective: { answers: ["inspirational"] },
  },
  {
    noun: { fixed: "imagination" },
    verb: { answers: ["imagine"] },
    adjective: { answers: ["imaginative"] },
  },
  {
    noun: {
      answers: ["participant / participation", "participant", "participation", "participants"],
    },
    verb: { fixed: "participate" },
    adjective: { answers: ["participatory"] },
  },
  {
    noun: { answers: ["richness / enrichment", "richness", "enrichment"] },
    verb: { answers: ["enrich"] },
    adjective: { fixed: "rich" },
  },
];

export const UNIT_20_CUE_CARD = {
  title: "Describe the type of music that you like.",
  prompts: [
    "why you enjoy listening to this type of music",
    "the times or places when you listen to this music",
    "your feelings about music in general and say whether you prefer live or recorded music.",
  ],
} as const;

export const UNIT_20_EX_3_2 = [
  { id: "1", answers: ["eclectic"] },
  { id: "2", answers: ["style"] },
  { id: "3", answers: ["popular"] },
  { id: "4", answers: ["classical"] },
  { id: "5", answers: ["plays"] },
  { id: "6", answers: ["role"] },
  { id: "7", answers: ["set"] },
  { id: "8", answers: ["mood"] },
  { id: "9", answers: ["stimulating"] },
  { id: "10", answers: ["relaxing"] },
  { id: "11", answers: ["inspire"] },
  { id: "12", answers: ["distracting"] },
  { id: "13", answers: ["headphones"] },
  { id: "14", answers: ["escape"] },
  { id: "15", answers: ["atmosphere"] },
  { id: "16", answers: ["concert"] },
  { id: "17", answers: ["electric"] },
  { id: "18", answers: ["venues"] },
  { id: "19", answers: ["audiences"] },
  { id: "20", answers: ["intimacy"] },
  { id: "21", answers: ["enriches"] },
  { id: "22", answers: ["magical experience"] },
  { id: "23", answers: ["the arts"] },
] as const;

export const UNIT_20_EX_3_2_TEXT =
  "My taste in music is quite {{1}} and there isn’t really one {{2}} of music that I like. I listen to everything from {{3}} music to {{4}}. Music {{5}} a very important {{6}} in my life, and I listen to it almost constantly. I find that it helps to {{7}} or to change a {{8}}. So I tend to choose my music according to who I’m with or what I’m doing. For example, if I’m driving long distances in my car I prefer to play something {{9}} to help keep me awake, but if I’m having a dinner party with friends then I play something more {{10}}. I think that music helps to {{11}} me when I’m working, although my colleagues find it {{12}} so I tend to listen with {{13}} on. In that way I can {{14}} into my own little world. When I was younger I would definitely have said that I preferred live music. The {{15}} in a live {{16}} can be {{17}}. Nowadays, though, a lot of popular groups only perform at very large {{18}} in front of {{19}} of 20,000 or more and I don’t really like that. I prefer the {{20}} of listening to recorded music, and the sound quality is better as well. Music really {{21}} our lives – it can turn a boring, monotonous period of time into a {{22}}. So I think it’s essential to have music and, in fact, all of {{23}} in your life.";

/** Book §4 — 0-based letter offsets of each schwa (key, p. 151). */
export const UNIT_20_SCHWA = [
  { word: "atmosphere", schwa: [3] },
  { word: "classical", schwa: [7] },
  { word: "edition", schwa: [5] },
  { word: "festival", schwa: [6] },
  { word: "fundamental", schwa: [4, 9] },
  { word: "imagination", schwa: [9] },
  { word: "literary", schwa: [3, 5] },
  { word: "monotonous", schwa: [1, 5, 7, 8] },
  { word: "musical", schwa: [5] },
  { word: "performance", schwa: [1, 7] },
  { word: "popular", schwa: [5] },
  { word: "visual", schwa: [4] },
] as const;

export const UNIT_20_READING_TITLE = "Storytelling";

export const UNIT_20_READING_DEK =
  "Dr Tom Sjöblom, University of Helsinki, explores the link between narratives and memories.";

export const UNIT_20_READING_PASSAGE = `Storytelling seems to be a fundamental feature of human existence. In a recent article, Paul Hernadi points out that storytelling and narratives are such widespread phenomena that they could justifiably be included in the list of human universals (Hernadi, 2001). But, our craving for narratives, or stories, goes deeper than this. It is embedded in our mental images of whatever happens around us (Boyer, 2001). In other words, creating narratives is our way of connecting and interacting with our environment (Mink, 1978).

As a species, we humans appear to have a much more active attitude towards our environment than any other species. Our bodies and minds not only adapt to the surrounding world, but we actively shape and construct our environment to better suit our needs (Plotkin, 1993). From this perspective, culture is nothing more than an environment that we create ourselves. Culture is not something in opposition to nature. Instead it is a part of it, it is – in a way – nature modified to better suit the requirements of the human life form. Thus, culture and all aspects of it are basically products of natural selection and, more specifically, the evolution of the human mind (Boyer, 2001).

Between 60,000 and 20,000 years ago the first signs of art and religion appeared and humans started to build houses and invent more sophisticated tools and weapons, such as bows and arrows. This period has been called the ‘big bang’ of human culture. There is still much controversy over how to explain this period of innovation, but a growing consensus connects the greater cultural energy and innovation of the period to the emergence of individuals as creative beings (Mellars, 1994).

The archaeologist Steven Mithen has suggested that this creativity can be explained by the emergence of a ‘cognitively fluid’ mentality, in other words, an ability to link together information from different areas of our life. Cognitive fluidity makes it possible for human beings to emerge from the concrete situational present and to adopt a more general and abstract approach (Mithen, 1996). As Gerald Edelman puts it: ‘With that ability come the abilities to model the world, to make explicit comparisons and to weigh outcomes; through such comparisons comes the possibility of reorganizing plans.’ (Edelman, 1992)

Edelman goes further than this and argues that it is the flexibility of our memory system which is the key for understanding how cognitive fluidity affects our ability to learn new things in general (Edelman, 1992). The basic idea here is that our memory does not really represent the past as it happened. In most of the cases it does not even represent it as it is stored and coded into our brains. Instead, our memory prefers creating the past from the perspective of how relevant it is to our present situation. Striving for this kind of coherence, our mind combines stored representations and blends information stored in them (Holyoak & Thagard, 1995). Thus, all things being equal, we do not remember the past, we create it.

The medieval art of memory, known as _memoria_, has interested historians for a long time, but seldom from a psychological or cognitive perspective. Recently, this has been changed through the work of Mary Carruthers. According to Carruthers, _memoria_ was the reason why literature, in a fundamental sense, existed in medieval Europe. It was the process by which a work of literature became both institutionalised by the group and learned by its individual members (Carruthers, 1990).

For those medieval experts who were educated in the art of memory there were two principal strategies for achieving their goal. The first and older of these strategies, attributed to Aristotle, relied on the concept of ‘mental images’. Supporters of this strategy argued that remembering was to see mental pictures, which are firmly imprinted upon the memory. Thus, the best way to memorise narratives is to stimulate the act of memorising by using visual aids such as emotion-provoking representations, or so-called ‘word pictures’. Descriptive language can also be used to create a kind of mental painting, although no actual pictures are present (Carruthers, 1990). As Albertus Magnus (1193–1280) puts it: ‘something is not secure enough by hearing, but it is made firm by seeing’ (Albertus I.1. II. 6–7).

The second, and more popular, strategy for memorising narratives was by rote learning. This was achieved by the frequent repetition of a text until it was accurately memorised. In this case, the process of memorising was aided by the use of rhythmic and/or formulaic expressions, and by breaking longer texts into numbered segments and then memorising them one by one (Carruthers, 1990).

The followers of this strategy criticised the use of visual imagery because of its inaccuracy. It was argued that the use of visual aids was marginally helpful at best, providing cues for recollection, but could not in itself guarantee the accuracy of the memorising process (Carruthers, 1990). The latter countered the criticism by arguing that, while in ordinary circumstances the accuracy of visual imagery could not be trusted, this problem would disappear if the visual imagery was strong enough to make a person emotionally engaged with the text. Indeed, they argued, it is the creation of strong emotional responses that makes the use of visual images such a powerful tool for memory creation (Carruthers, 1990).`;

export const UNIT_20_PEOPLE = [
  { letter: "A", name: "Hernadi" },
  { letter: "B", name: "Mink" },
  { letter: "C", name: "Plotkin" },
  { letter: "D", name: "Mithen" },
  { letter: "E", name: "Edelman" },
  { letter: "F", name: "Holyoak & Thagard" },
  { letter: "G", name: "Carruthers" },
  { letter: "H", name: "Albertus" },
] as const;

export const UNIT_20_TEST_PEOPLE = [
  {
    prompt: "Early European storytelling came about because of a traditional form of memorising.",
    answer: "G",
    evidence:
      "According to Carruthers, memoria was the reason why literature, in a fundamental sense, existed in medieval Europe.",
  },
  {
    prompt: "Cognitive fluidity allowed early humans to make and change arrangements.",
    answer: "E",
    evidence:
      "As Gerald Edelman puts it: ‘With that ability come the abilities to model the world, … through such comparisons comes the possibility of reorganizing plans.’",
  },
  {
    prompt: "Telling stories allows us to relate to our surroundings.",
    answer: "B",
    evidence:
      "In other words, creating narratives is our way of connecting and interacting with our environment (Mink, 1978).",
  },
  {
    prompt: "The brain changes our recollection of past events to match our current circumstances.",
    answer: "F",
    evidence:
      "Instead, our memory prefers creating the past from the perspective of how relevant it is to our present situation.",
  },
  {
    prompt: "Telling stories is a trait which is common to all nations.",
    answer: "A",
    evidence:
      "Paul Hernadi points out that storytelling and narratives are such widespread phenomena that they could justifiably be included in the list of human universals (Hernadi, 2001).",
  },
  {
    prompt:
      "Early humans became more inventive when they were able to make a connection between different ideas.",
    answer: "D",
    evidence:
      "The archaeologist Steven Mithen has suggested that this creativity can be explained by the emergence of a ‘cognitively fluid’ mentality, in other words, an ability to link together information from different areas of our life.",
  },
  {
    prompt:
      "Your memory of something will be improved if you visualise it rather than just listen to it.",
    answer: "H",
    evidence:
      "‘something is not secure enough by hearing, but it is made firm by seeing’ (Albertus I.1. II. 6–7).",
  },
  {
    prompt: "Humans adjust to their surroundings as well as changing them.",
    answer: "C",
    evidence:
      "Our bodies and minds not only adapt to the surrounding world, but we actively shape and construct our environment to better suit our needs (Plotkin, 1993).",
  },
] as const;

export const UNIT_20_ENDINGS = [
  { letter: "A", text: "…writing down their stories." },
  { letter: "B", text: "…using paintings aided the memory." },
  { letter: "C", text: "…visual aids were of limited help when memorising text." },
  {
    letter: "D",
    text: "…if images evoked a passionate response then the memory would be more accurate.",
  },
  { letter: "E", text: "…creating a vivid image in their mind." },
  { letter: "F", text: "…turning a long text into a series of short parts." },
] as const;

export const UNIT_20_TEST_ENDINGS = [
  {
    prompt: "Those who memorised using Aristotle’s theory were helped by",
    answer: "E",
    evidence:
      "The first and older of these strategies, attributed to Aristotle, relied on the concept of ‘mental images’… using visual aids such as emotion-provoking representations",
  },
  {
    prompt: "The experts who used rote learning were helped by",
    answer: "F",
    evidence:
      "… rote learning … breaking longer texts into numbered segments and then memorising them one by one.",
  },
  {
    prompt: "Those who supported rote learning believed that",
    answer: "C",
    evidence:
      "The followers of this strategy criticised the use of visual imagery because of its inaccuracy. It was argued that the use of visual aids was marginally helpful at best",
  },
  {
    prompt: "Supporters of Aristotle’s method of memorising believed that",
    answer: "D",
    evidence:
      "The latter countered the criticism by arguing that … this problem would disappear if the visual imagery was strong enough to make a person emotionally engaged with the text.",
  },
] as const;
