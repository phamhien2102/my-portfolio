/** Unit 7 · On the move — Tourism, Travel, GT Reading Section 1. */

export const UNIT_7_PLACE_TYPES = ["coastal", "mountainous", "rural", "urban"] as const;

export const UNIT_7_EX_1_2 = [
  {
    speaker: "Speaker 1",
    answers: ["rural"],
    helpers: "quaint, village, countryside, scenic, peaceful, fresh air, sleepy, local produce",
  },
  {
    speaker: "Speaker 2",
    answers: ["coastal"],
    helpers:
      "beach, sand, water, crystal clear, sea, surf, water sports, snorkelling, scuba diving, deep-sea fishing",
  },
  {
    speaker: "Speaker 3",
    answers: ["urban"],
    helpers:
      "skyscrapers, shopping malls, cosmopolitan, traffic jams, public transport, sports stadium, polluted",
  },
  {
    speaker: "Speaker 4",
    answers: ["mountainous"],
    helpers: "above sea level, overlook, valley, picturesque, crisp air, steep, breathtaking",
  },
] as const;

export const UNIT_7_EX_1_3 = [
  { prompt: "A by air", answers: ["3", "Speaker 3"] },
  { prompt: "B by rail", answers: ["4", "Speaker 4"] },
  { prompt: "C by road", answers: ["1", "Speaker 1"] },
  { prompt: "D by sea", answers: ["2", "Speaker 2"] },
] as const;

export const UNIT_7_EX_1_4_BANK = "at · low · of · peak · reach · trend · travel · trough";

export const UNIT_7_EX_1_4 = [
  {
    before: "The chart shows the ",
    after: " in tourism in Harbour City in 1970, 1985 and 2000.",
    answers: ["trends", "trend"],
  },
  {
    before: "Adventure tourism rose from a low ",
    after: " 20 per cent in 1970 to a peak ",
    answers: ["of"],
  },
  {
    before: "",
    after: " 50 per cent in 2000.",
    answers: ["of"],
  },
  {
    before: "The occupancy of coastal hotels ",
    after: " at close to 90 per cent in 1985.",
    answers: ["peaked"],
  },
  {
    before: "In 2000 the number of passengers ",
    after: " by air ",
    answers: ["travelling", "traveling"],
  },
  {
    before: "",
    after: " a peak of 80 per cent.",
    answers: ["reached"],
  },
  {
    before: "The number of train passengers fell to a ",
    after: " of approximately 25 per cent in 2000.",
    answers: ["low"],
  },
  {
    before: "The two greatest ",
    after: " occurred in adventure tourism in 1970 and rail travel in 2000.",
    answers: ["lows", "troughs"],
  },
  {
    before: "The percentage of coastal hotel occupancy experienced the greatest ",
    after: " and ",
    answers: ["peaks"],
  },
  {
    before: "",
    after: ".",
    answers: ["troughs"],
  },
  {
    before: "City hotel occupancy peaked ",
    after: " almost 80 per cent in 1985.",
    answers: ["at"],
  },
] as const;

export const UNIT_7_EX_2_1 = [
  {
    wrong: "Thanks to modern transport people can now journey a lot more easily than in the past.",
    answers: ["travel"],
  },
  {
    wrong: "However, modern-day trip also has its problems…",
    answers: ["travel"],
  },
  {
    wrong: "…long queues of people waiting to collect their luggages.",
    answers: ["luggage", "suitcases"],
  },
  {
    wrong: "…tie a colourful ribbon around each of your luggage so they are easier to spot…",
    answers: ["suitcases", "pieces of luggage"],
  },
  {
    wrong: "If you are going away on a short journey of only a few days…",
    answers: ["trip"],
  },
  {
    wrong: "For longer travels, make sure you take plenty of snacks and drinks…",
    answers: ["journeys", "trips"],
  },
  {
    wrong: "…especially if you are trip with small children.",
    answers: ["travelling", "traveling"],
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

export const UNIT_7_TRAVEL_ADVICE = `The price of holidays can fluctuate a great deal throughout the year so try to be flexible with your travel dates and avoid peak holiday times. It can also be cheaper if you book well in advance. Before your departure, make sure you do as much research about your destination as you can. Find out if you require any special visas or permits to travel there. Think about currency as well. Will you be able to access your own money easily enough or will you need to take cash with you? Think about eating larger lunches and smaller evening meals to help make your spending money go further, as lunch is generally cheaper. Make sure that you keep sufficient identification with you at all times. It may also help to email a copy of your passport details to yourself in case it is lost or stolen. Label your suitcases clearly so that they can be easily identified as yours.

It can be useful to store a copy of your itinerary in a prominent place in your suitcase so that the airline will know where to find you if your luggage gets lost. Be sure to pack any medication or other essential items in your hand luggage. If your flight is delayed or your luggage is lost these can be difficult to obtain in an airport or foreign country.`;

export const UNIT_7_EX_2_3_BANK =
  "affects · effect · eco-tourism · remote · transport · trend · tourism · tourists";

export const UNIT_7_EX_2_3 = [
  {
    before: "Since the aeroplane became a common form of ",
    after: ", people have become more adventurous…",
    answers: ["transport"],
  },
  {
    before: "…and expect to be able to fly to even the most ",
    after: " parts of the world.",
    answers: ["remote"],
  },
  {
    before: "But what ",
    after: " do tourists have on their surrounding environment?",
    answers: ["effect"],
  },
  {
    before: "The arrival of a group of ",
    after: " in a small community can mean the end of peace and quiet…",
    answers: ["tourists"],
  },
  {
    before: "This invasion ",
    after: " the local people in many ways…",
    answers: ["affects"],
  },
  {
    before: "However, ",
    after: " can also be of benefit to a small community…",
    answers: ["tourism"],
  },
  {
    before: "There is also a growing ",
    after: " towards different types of holidays.",
    answers: ["trend"],
  },
  {
    before: "Nowadays we hear a great deal about the popularity of ",
    after: "…",
    answers: ["eco-tourism", "ecotourism"],
  },
] as const;

export const UNIT_7_OU_WORDS = [
  "boundary",
  "bought",
  "cough",
  "country",
  "course",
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

export type OuSound = "er" | "cup" | "cow" | "not" | "ball";

export const UNIT_7_OU_BOXES: readonly { id: OuSound; label: string; words: readonly string[] }[] =
  [
    { id: "er", label: "/ɜː/ (as in bird)", words: ["journey", "tourism", "tourist", "journal"] },
    {
      id: "cup",
      label: "/ʌ/ (as in cup)",
      words: ["country", "double", "enough", "rough", "trouble", "southern"],
    },
    { id: "cow", label: "/aʊ/ (as in cow)", words: ["boundary", "doubt", "drought", "south"] },
    { id: "not", label: "/ɒ/ (as in not)", words: ["cough", "trough"] },
    { id: "ball", label: "/ɔː/ (as in ball)", words: ["bought", "course", "nought"] },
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
