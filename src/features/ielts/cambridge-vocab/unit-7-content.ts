/** Unit 7 · On the move — Tourism, Travel, GT Reading Section 1 (book pp. 38–41). */

export const UNIT_7_PLACE_TYPES = [
  { id: "A", label: "coastal" },
  { id: "B", label: "mountainous" },
  { id: "C", label: "rural" },
  { id: "D", label: "urban" },
] as const;

export const UNIT_7_EX_1_2 = [
  {
    speaker: "1",
    answers: ["rural"],
    helpers:
      "quaint, village, countryside, scenic, peaceful, fresh air, sleepy, local produce",
  },
  {
    speaker: "2",
    answers: ["coastal"],
    helpers:
      "beach, sand, water, crystal clear, sea, surf, water sports, snorkelling, scuba diving, deep-sea fishing",
  },
  {
    speaker: "3",
    answers: ["urban"],
    helpers:
      "skyscrapers, shopping malls, cosmopolitan, traffic jams, public transport, sports stadium, polluted",
  },
  {
    speaker: "4",
    answers: ["mountainous"],
    helpers: "above sea level, overlook, valley, picturesque, crisp air, steep, breathtaking",
  },
] as const;

export const UNIT_7_EX_1_3 = [
  { id: "A", label: "by air", answers: ["3"] },
  { id: "B", label: "by rail", answers: ["4"] },
  { id: "C", label: "by road", answers: ["1"] },
  { id: "D", label: "by sea", answers: ["2"] },
] as const;

export const UNIT_7_EX_1_4_BANK = [
  "at",
  "low",
  "of",
  "peak",
  "reach",
  "trend",
  "travel",
  "trough",
] as const;

/** Book §1.4 — eight sentences; some have two gaps. Gap ids are global across the exercise. */
export const UNIT_7_EX_1_4 = [
  {
    n: 1,
    gaps: [{ id: "1", answers: ["trends", "trend"] as const }],
  },
  {
    n: 2,
    gaps: [
      { id: "2a", answers: ["of"] as const },
      { id: "2b", answers: ["of"] as const },
    ],
  },
  {
    n: 3,
    gaps: [{ id: "3", answers: ["peaked"] as const }],
  },
  {
    n: 4,
    gaps: [
      { id: "4a", answers: ["travelling", "traveling"] as const },
      { id: "4b", answers: ["reached"] as const },
    ],
  },
  {
    n: 5,
    gaps: [{ id: "5", answers: ["low"] as const }],
  },
  {
    n: 6,
    gaps: [{ id: "6", answers: ["lows", "troughs"] as const }],
  },
  {
    n: 7,
    gaps: [
      { id: "7a", answers: ["peaks"] as const },
      { id: "7b", answers: ["troughs"] as const },
    ],
  },
  {
    n: 8,
    gaps: [{ id: "8", answers: ["at"] as const }],
  },
] as const;

/**
 * Book §2.1 — continuous paragraph; `[[word]]` is the printed worked example (struck + answer 1).
 * Seven mistakes in book order.
 */
export const UNIT_7_EX_2_1_TEXT = `Thanks to modern transport people can now [[journey]] a lot more easily than in the past. However, modern-day trip also has its problems: airports can be very crowded and there are often long queues of people waiting to collect their luggages. One way to make this job easier is to tie a colourful ribbon around each of your luggage so they are easier to spot on the conveyor belt. If you are going away on a short journey of only a few days then you may be able to limit yourself to hand luggage and save even more time. For longer travels, make sure you take plenty of snacks and drinks, especially if you are trip with small children.`;

export const UNIT_7_EX_2_1 = [
  { n: 1, answers: ["travel"], example: true },
  { n: 2, answers: ["travel"] },
  { n: 3, answers: ["luggage", "suitcases"] },
  { n: 4, answers: ["suitcases", "pieces of luggage"] },
  { n: 5, answers: ["trip"] },
  { n: 6, answers: ["journeys", "trips"] },
  { n: 7, answers: ["travelling", "traveling"] },
] as const;

export const UNIT_7_TRAVEL_VOCAB = [
  {
    term: "Travel",
    body: "a verb and an uncountable noun used to talk about travelling in a general way: Air travel has become cheaper than rail travel in some places.",
  },
  {
    term: "Trip",
    body: "short holiday or time away: I have to go on a business trip to Japan. Trip can also be used to refer to a journey: The bus trip was really long.",
  },
  {
    term: "Journey",
    body: "getting from A to B: When driving a long way it is best to break your journey up into two-hour blocks.",
  },
  {
    term: "Tourism",
    body: "the industry or business of providing holiday transport, accommodation and entertainment.",
  },
] as const;

export const UNIT_7_EX_2_2 = [
  {
    before: "I gave my parents a copy of my ",
    after: " before I left so that they would know where I was.",
    answers: ["itinerary"],
  },
  {
    before: "It is difficult to get tickets at that time of year so we booked ours well ",
    after: ".",
    answers: ["in advance"],
  },
  {
    before: "My bank has a lot of branches overseas so I could ",
    after: " my own account easily.",
    answers: ["access"],
  },
  {
    before: "Driving a car during ",
    after: " periods can be horrendous.",
    answers: ["peak"],
  },
  {
    before: "Your passport, tickets and money are the only really ",
    after: " items on any trip.",
    answers: ["essential"],
  },
  {
    before: "In the duty free shop they asked to see our tickets and some form of ",
    after: ".",
    answers: ["identification"],
  },
  {
    before: "The exchange rate can ",
    after: " a great deal, so shop around for the best deal.",
    answers: ["fluctuate"],
  },
  {
    before: "When we finally reached our ",
    after: " we were very tired.",
    answers: ["destination"],
  },
] as const;

/** Book p. 40 — answers from §2.2 are printed in bold (`[[…]]`). */
export const UNIT_7_TRAVEL_ADVICE = `The price of holidays can [[fluctuate]] a great deal throughout the year so try to be flexible with your travel dates and avoid [[peak]] holiday times. It can also be cheaper if you book well [[in advance]]. Before your departure, make sure you do as much research about your [[destination]] as you can. Find out if you require any special visas or permits to travel there. Think about currency as well. Will you be able to [[access]] your own money easily enough or will you need to take cash with you? Think about eating larger lunches and smaller evening meals to help make your spending money go further, as lunch is generally cheaper. Make sure that you keep sufficient [[identification]] with you at all times. It may also help to email a copy of your passport details to yourself in case it is lost or stolen. Label your suitcases clearly so that they can be easily identified as yours. It can be useful to store a copy of your [[itinerary]] in a prominent place in your suitcase so that the airline will know where to find you if your luggage gets lost. Be sure to pack any medication or other [[essential]] items in your hand luggage. If your flight is delayed or your luggage is lost these can be difficult to obtain in an airport or foreign country.`;

export const UNIT_7_EX_2_3_BANK = [
  "affects",
  "effect",
  "eco-tourism",
  "remote",
  "transport",
  "trend",
  "tourism",
  "tourists",
] as const;

export const UNIT_7_EX_2_3_LEAD = "What are the advantages and disadvantages of tourism?";

/** Full essay with [[n]] markers for numbered gaps (1–8). */
export const UNIT_7_EX_2_3_ESSAY = `Since the aeroplane became a common form of [[1]], people have become more adventurous in their choice of holiday destination and expect to be able to fly to even the most [[2]] parts of the world. But what [[3]] do tourists have on their surrounding environment?

The arrival of a group of [[4]] in a small community can mean the end of peace and quiet as they indulge in one long party. When on holiday, away from parents, young people can sometimes change their normal standards of behaviour. Fuelled by alcohol and too much sun they can do damage to themselves as well as the community around them. This invasion [[5]] the local people in many ways, disrupting their normal routine and increasing their working hours.

However, [[6]] can also be of benefit to a small community, bringing jobs and a source of income that may not have existed before. This may mean that younger people are encouraged to stay in the community rather than seeking work in the city. There is also a growing [[7]] towards different types of holidays. Nowadays we hear a great deal about the popularity of [[8]], which I think indicates that people are more aware of the environment and wish to protect it rather than harm it.`;

export const UNIT_7_EX_2_3 = [
  { id: "1", answers: ["transport"] },
  { id: "2", answers: ["remote"] },
  { id: "3", answers: ["effect"] },
  { id: "4", answers: ["tourists"] },
  { id: "5", answers: ["affects"] },
  { id: "6", answers: ["tourism"] },
  { id: "7", answers: ["trend"] },
  { id: "8", answers: ["eco-tourism", "ecotourism"] },
] as const;

export const UNIT_7_OU_WORDS = [
  "boundary",
  "bought",
  "cough",
  "course",
  "country",
  "double",
  "doubt",
  "drought",
  "enough",
  "journal",
  "journey",
  "nought",
  "rough",
  "south",
  "southern",
  "tourism",
  "tourist",
  "trouble",
  "trough",
] as const;

export type OuSound = "er" | "pure" | "cup" | "cow" | "not" | "ball";

/** Book §3 — six pronunciation boxes; journey is the printed seed in /ɜː/. */
export const UNIT_7_OU_BOXES: readonly {
  id: OuSound;
  ipa: string;
  example: string;
  seed?: string;
  words: readonly string[];
}[] = [
  { id: "er", ipa: "ɜː", example: "bird", seed: "journey", words: ["journal"] },
  { id: "pure", ipa: "ʊə", example: "pure", words: ["tourism", "tourist"] },
  {
    id: "cup",
    ipa: "ʌ",
    example: "cup",
    words: ["country", "double", "enough", "rough", "southern", "trouble"],
  },
  { id: "cow", ipa: "aʊ", example: "cow", words: ["boundary", "doubt", "drought", "south"] },
  { id: "not", ipa: "ɒ", example: "not", words: ["cough", "trough"] },
  { id: "ball", ipa: "ɔː", example: "ball", words: ["bought", "course", "nought"] },
];

export const UNIT_7_ADS = [
  {
    id: "A",
    text: "This summer we have a fabulous range of adventure holidays climbing up mountains or flying off them! With our unique all-inclusive formula and budget accommodation, we're sure you will not find better value elsewhere. Our holidays are ideal for young people travelling by themselves as there is no single person supplement and the group lessons included are a great way to meet new people. A minimum age applies to all activities.",
  },
  {
    id: "B",
    text: "Discover the hidden beauty of a Roman town and its 21st-century delights. Experience a sumptuous countryside welcome of fine food, admire our world-class heritage and the stunning scenery that surrounds our town. Enjoy the elegance and excitement of our five-star hotel. We offer exclusive couples-only accommodation and you are sure to leave us feeling pampered and relaxed.",
  },
  {
    id: "C",
    text: "We offer the widest choice of destinations, accommodation and activities throughout the Alps. We can provide accommodation only or a fully packaged activity holiday including flights and accommodation. As a specialist company we craft tailor-made holidays to your exact needs and specifications. Mountain biking, trekking, skiing and snowboarding are just some of the many activities on offer. We can provide top-quality chalets, hotels or apartments and any combination of the above activities.",
  },
  {
    id: "D",
    text: "This Icelandic wonderland never ceases to amaze — with its diverse scenery, wealth of activities and attractions including whale watching and the famous Blue Lagoon, this destination is, not surprisingly, addictive! One of the world's last genuine wilderness areas, this breathtaking, ice-covered landscape is more accessible in the summer than you might think. Forget about hiring a car — why not try rafting along a slow-moving river?",
  },
  {
    id: "E",
    text: "This is a captivating holiday destination. There are beautiful beaches, coastal villages, unspoilt coves and bays, clear turquoise waters, breathtaking scenery, mountains that appear to rise out of the sea, cities that sparkle with life, the brilliant sunshine — all contributing to a holiday paradise. There is plenty to see and do and families are particularly well-catered for.",
  },
] as const;

export const UNIT_7_MATCH = [
  { prompt: "Offers both coast and mountains", answers: ["E"] },
  { prompt: "You can observe sea creatures", answers: ["D"] },
  { prompt: "Offers self-catering facilities", answers: ["C"] },
  { prompt: "Good for people travelling alone", answers: ["A"] },
  { prompt: "Offers winter sports", answers: ["C"] },
  { prompt: "Suitable for people with young children", answers: ["E"] },
  { prompt: "Suitable for people with not much money to spend", answers: ["A"] },
  { prompt: "Offers luxurious accommodation", answers: ["B"] },
] as const;
