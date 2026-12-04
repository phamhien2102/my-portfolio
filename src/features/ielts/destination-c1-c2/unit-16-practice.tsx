"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import { PairBankExercise } from "./pair-bank-exercise";

const storeKey = "destination-c1-c2:unit-16";
const emptySnapshot = () => "{}";
function readSnapshot() {
  try {
    return localStorage.getItem(storeKey) ?? "{}";
  } catch {
    return "{}";
  }
}
function subscribe(onChange: () => void) {
  window.addEventListener("destination-c1-c2:answers", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("destination-c1-c2:answers", onChange);
    window.removeEventListener("storage", onChange);
  };
}

type Item = {
  prompt: string;
  answers: string[];
  choices?: string[];
  blanks?: number;
  bankBefore?: string[];
  pairBank?: string[];
  tick?: boolean;
};
type ExerciseData = {
  letter: string;
  instruction: string;
  passage?: string;
  title?: string;
  type?: "input" | "choice" | "circle" | "tick" | "pair";
  items: Item[];
  bank?: string[];
  bankA?: string[];
  bankB?: string[];
};

const exercises: ExerciseData[] = [
  {
    letter: "A",
    type: "pair",
    instruction: "Complete using the correct form of the words in the boxes.",
    items: [
      {
        prompt: "When are you going to move that ___ of clothes in your bedroom?",
        answers: ["pile"],
        pairBank: ["blocks", "chips", "crumbs", "flakes", "grains", "lumps", "pile", "speck"],
      },
      {
        prompt: "The old man slowly put a few more ___ of coal on the dying fire.",
        answers: ["lumps"],
        pairBank: ["blocks", "chips", "crumbs", "flakes", "grains", "lumps", "pile", "speck"],
      },
      {
        prompt: "We need to redecorate. Look – there are ___ of paint coming off the walls.",
        answers: ["flakes"],
        pairBank: ["blocks", "chips", "crumbs", "flakes", "grains", "lumps", "pile", "speck"],
      },
      {
        prompt: "The building is composed of ___ of concrete held together by metal poles.",
        answers: ["blocks"],
        pairBank: ["blocks", "chips", "crumbs", "flakes", "grains", "lumps", "pile", "speck"],
      },
      {
        prompt: "When I come back, I don't want to find a single ___ of dust in here.",
        answers: ["speck"],
        pairBank: ["blocks", "chips", "crumbs", "flakes", "grains", "lumps", "pile", "speck"],
      },
      {
        prompt: "How many ___ of sand do you think there are on this beach?",
        answers: ["grains"],
        pairBank: ["blocks", "chips", "crumbs", "flakes", "grains", "lumps", "pile", "speck"],
      },
      {
        prompt: "Eat your sandwich in the kitchen, because I don't want ___ on my new sofa.",
        answers: ["crumbs"],
        pairBank: ["blocks", "chips", "crumbs", "flakes", "grains", "lumps", "pile", "speck"],
      },
      {
        prompt: "Be careful! I dropped something and there are ___ of glass all over the floor.",
        answers: ["chips"],
        pairBank: ["blocks", "chips", "crumbs", "flakes", "grains", "lumps", "pile", "speck"],
      },
      {
        prompt: "Don't ___ your mosquito bites or you'll make them worse.",
        answers: ["scratch"],
        pairBank: ["patted", "polished", "scratch", "scrub", "stroke"],
      },
      {
        prompt: "I felt great when the coach ___ me on the back and said, 'Well done'.",
        answers: ["patted"],
        pairBank: ["patted", "polished", "scratch", "scrub", "stroke"],
      },
      {
        prompt: "Martin quickly ___ his shoes and walked out the door.",
        answers: ["polished"],
        pairBank: ["patted", "polished", "scratch", "scrub", "stroke"],
      },
      {
        prompt: "Don't ___ the dog's fur the wrong way. She doesn't like it.",
        answers: ["stroke"],
        pairBank: ["patted", "polished", "scratch", "scrub", "stroke"],
      },
      {
        prompt: "I had to really ___ that wall to get the graffiti off it.",
        answers: ["scrub"],
        pairBank: ["patted", "polished", "scratch", "scrub", "stroke"],
      },
      {
        prompt: "You'll have to ___ your T-shirt to get all the water out of it.",
        answers: ["squeeze"],
        pairBank: ["cracked", "crush", "grind", "smashed", "squash", "squeeze", "Tear"],
      },
      {
        prompt: "You get the orange juice, and I'll ___ some ice.",
        answers: ["crush"],
        pairBank: ["cracked", "crush", "grind", "smashed", "squash", "squeeze", "Tear"],
      },
      {
        prompt: "I like to ___ my own coffee because it tastes so much better.",
        answers: ["grind"],
        pairBank: ["cracked", "crush", "grind", "smashed", "squash", "squeeze", "Tear"],
      },
      {
        prompt: "Don't ___ that spider! Just put it outside on the grass.",
        answers: ["squash"],
        pairBank: ["cracked", "crush", "grind", "smashed", "squash", "squeeze", "Tear"],
      },
      {
        prompt: "___ the paper in half and give half to the student next to you.",
        answers: ["Tear"],
        pairBank: ["cracked", "crush", "grind", "smashed", "squash", "squeeze", "Tear"],
      },
      {
        prompt: "You haven't broken the window, but you have ___ it.",
        answers: ["cracked"],
        pairBank: ["cracked", "crush", "grind", "smashed", "squash", "squeeze", "Tear"],
      },
      {
        prompt: "Eva was so angry she ___ a glass against the wall.",
        answers: ["smashed"],
        pairBank: ["cracked", "crush", "grind", "smashed", "squash", "squeeze", "Tear"],
      },
      {
        prompt: "Be careful with that old wedding dress – it's very ___.",
        answers: ["fragile"],
        pairBank: ["brittle", "dense", "fragile", "hollow", "opaque", "stiff", "transparent"],
      },
      {
        prompt: "Why can you see through glass, whereas concrete isn't ___ at all?",
        answers: ["transparent"],
        pairBank: ["brittle", "dense", "fragile", "hollow", "opaque", "stiff", "transparent"],
      },
      {
        prompt: "This paper isn't ___ enough to make a birthday card out of.",
        answers: ["stiff"],
        pairBank: ["brittle", "dense", "fragile", "hollow", "opaque", "stiff", "transparent"],
      },
      {
        prompt: "The windows of the limousine were ___, so I couldn't see who was inside.",
        answers: ["opaque"],
        pairBank: ["brittle", "dense", "fragile", "hollow", "opaque", "stiff", "transparent"],
      },
      {
        prompt: "After being out in the sun for a month, the plastic container became ___.",
        answers: ["brittle"],
        pairBank: ["brittle", "dense", "fragile", "hollow", "opaque", "stiff", "transparent"],
      },
      {
        prompt: "Rocks sink in water because they are ___.",
        answers: ["dense"],
        pairBank: ["brittle", "dense", "fragile", "hollow", "opaque", "stiff", "transparent"],
      },
      {
        prompt: "This wall appears solid, but when you knock on it, it sounds ___.",
        answers: ["hollow"],
        pairBank: ["brittle", "dense", "fragile", "hollow", "opaque", "stiff", "transparent"],
      },
      {
        prompt: "Alice quickly ___ a few clothes into a suitcase and ran out of the house.",
        answers: ["stuffed"],
        pairBank: ["mould", "stacking", "stuffed"],
      },
      {
        prompt: "You could help by ___ those boxes over there.",
        answers: ["stacking"],
        pairBank: ["mould", "stacking", "stuffed"],
      },
      {
        prompt: "Try to ___ the clay into the basic shape of a vase.",
        answers: ["mould"],
        pairBank: ["mould", "stacking", "stuffed"],
      },
    ],
  },
  {
    letter: "B",
    instruction: "Complete using the words in bold in the correct form.",
    items: [
      {
        prompt:
          "Why do we slip on ice, but not on wood? The answer is ___, the force that stops one object moving against another. When two ___ are in contact, tiny bumps on each surface prevent them from moving easily. The surface of ice is actually covered in ___, so your shoes slide over it. Once you slip, the force of ___ takes over, and you fall down! (**friction**, **gravity**, **liquid**, **solid**)",
        answers: ["friction", "solids", "liquid", "gravity"],
        blanks: 4,
      },
      {
        prompt:
          "Nylon was the first ___ material to be produced using coal, water and air. Since its invention in 1935, it has been used to make many products and long thin strands of it can be made into ___ for clothing. Although cheap, many people dislike the plastic ___ of nylon and prefer natural fibres, such as cotton. (**fabric**, **synthetic**, **texture**)",
        answers: ["synthetic", "fabric", "texture"],
        blanks: 3,
      },
      {
        prompt:
          // Printed key OCR lists only "compacts substance mineral"; "firm" fits gap 2 from the bank.
          "Rocks are formed in different ways. One type, metamorphic rocks, are produced by high pressure beneath the Earth's surface, which ___ the rocks and makes them ___. Most rocks are a mixture of different chemicals. When a ___ occurs in rock form but is not mixed with other chemicals, it is known as a ___. (**compact**, **firm**, **mineral**, **substance**)",
        answers: ["compacts", "firm", "substance", "mineral"],
        blanks: 4,
      },
      {
        prompt:
          "If you take a glass of water and ___ salt in it, you produce what's called a solution. If you add more water, the solution becomes more ___. You can ___ the solution by adding more salt. (**concentrate**, **dilute**, **dissolve**)",
        answers: ["dissolve", "dilute", "concentrate"],
        blanks: 3,
      },
    ],
  },
  {
    letter: "C",
    instruction: "Complete using the correct form of the words in the box.",
    bank: [
      "bypass",
      "construct",
      "district",
      "dwell",
      "inner city",
      "occupy",
      "populated",
      "suburban",
      "surroundings",
      "urban",
    ],
    title: "ROW OVER NEW ROAD INTENSIFIES",
    passage:
      "The proposed (1) ___ around the city of Rushton has run into more controversy. The local council have been attempting to (2) ___ the road for five years now in order to ease traffic in the (3) ___, which is amongst the most densely (4) ___ areas in the country. However, residents in (5) ___ areas, on the outskirts of the city, are up in arms about the plan, which they claim would spoil the (6) ___\n\n'We live in beautiful (7) ___ here,' commented Ada Fowler, one of those whose house (8) ___ a position next to the proposed route of the new road. 'The council have no real concept of (9) ___ planning.'\n\nMany of those who (10) ___ in the area agree. The council were unavailable for comment.",
    items: [
      { prompt: "1", answers: ["bypass"] },
      { prompt: "2", answers: ["construct"] },
      { prompt: "3", answers: ["inner city"] },
      { prompt: "4", answers: ["populated"] },
      { prompt: "5", answers: ["suburban"] },
      { prompt: "6", answers: ["district"] },
      { prompt: "7", answers: ["surroundings"] },
      { prompt: "8", answers: ["occupies"] },
      { prompt: "9", answers: ["urban"] },
      { prompt: "10", answers: ["dwell"] },
    ],
  },
  {
    letter: "D",
    type: "circle",
    instruction: "Circle the correct word.",
    items: [
      {
        prompt: "I'd hate to live in such a built-up / high-rise area as this.",
        answers: ["built-up"],
        choices: ["built-up", "high-rise"],
      },
      {
        prompt:
          "My grandparents have just moved into a built-up / high-rise block and they seem to like it.",
        answers: ["high-rise"],
        choices: ["built-up", "high-rise"],
      },
      {
        prompt:
          "The first skyline / skyscraper was made possible by advances in the use of metal and glass as building materials.",
        answers: ["skyscraper"],
        choices: ["skyline", "skyscraper"],
      },
      {
        prompt: "I love to look at the skyline / skyscraper of London at night, don't you?",
        answers: ["skyline"],
        choices: ["skyline", "skyscraper"],
      },
      {
        prompt:
          "The government is planning to provide low-cost estate / housing for people on low incomes.",
        answers: ["housing"],
        choices: ["estate", "housing"],
      },
      {
        prompt: "I grew up on a local estate / housing, so I know the area quite well.",
        answers: ["estate"],
        choices: ["estate", "housing"],
      },
      {
        prompt: "They're going to demolish / evict the old Town Hall today.",
        answers: ["demolish"],
        choices: ["demolish", "evict"],
      },
      {
        prompt:
          "You can't demolish / evict a poor old woman like that and just leave her homeless!",
        answers: ["evict"],
        choices: ["demolish", "evict"],
      },
      {
        prompt: "St Paul's Cathedral is a really impressive structure / infrastructure.",
        answers: ["structure"],
        choices: ["structure", "infrastructure"],
      },
      {
        prompt:
          "This country just doesn't have the structure / infrastructure to host the Olympic Games.",
        answers: ["infrastructure"],
        choices: ["structure", "infrastructure"],
      },
    ],
  },
  {
    letter: "E",
    instruction: "Write one word in each gap.",
    title: "Britain's Inner Cities",
    passage:
      "After decades of neglect, it's not unusual to see buildings which have been boarded (1) ___ in Britain's inner cities. After businesses have closed (2) ___ for the day, many city centres are depressing, no-go areas. The problems of decay have been piling (3) ___ for years and will not be solved easily. However, some councils are finally deciding to fix inner city areas (4) ___ to attract residents and investors back. The process begins by knocking (5) ___ old, ugly buildings and putting (6) ___ attractive office and apartment blocks. Advertising hoardings are taken (7) ___ and facilities to attract families, such as play areas, are put (8) ___. Urban regeneration can be a long, expensive process, but for many towns and cities it has paid off.",
    items: [
      { prompt: "1", answers: ["up"] },
      { prompt: "2", answers: ["up"] },
      { prompt: "3", answers: ["up"] },
      { prompt: "4", answers: ["up"] },
      { prompt: "5", answers: ["down"] },
      { prompt: "6", answers: ["up"] },
      { prompt: "7", answers: ["down"] },
      { prompt: "8", answers: ["in"] },
    ],
  },
  {
    letter: "F",
    instruction:
      "Complete using a phrasal verb with a word from box A in the right form and a word from box B. You need to use some words from box B more than once.",
    bankA: ["come", "cut", "prop", "put", "set", "spread", "water", "wear"],
    bankB: ["down", "out", "together", "up"],
    items: [
      {
        prompt: "The fair must be happening in town because they've ___ tents.",
        answers: ["set up", "put up"],
      },
      {
        prompt: "___ a circle ___ of the first piece of card and stick it on the second piece.",
        answers: ["Cut", "out"],
        blanks: 2,
      },
      {
        prompt: "If the juice is too strong for you, why don't you ___ it ___?",
        answers: ["water", "down"],
        blanks: 2,
      },
      {
        prompt: "That wall would fall over if it wasn't ___ with planks of wood.",
        answers: ["propped up"],
      },
      {
        prompt: "You've got blood on your collar. It won't ___, you know.",
        answers: ["come out"],
      },
      {
        prompt: "I've got a large family, but they've all ___ across the whole country.",
        answers: ["spread out"],
      },
      {
        prompt: "I hate buying furniture from that place because you have to ___ it ___ yourself.",
        answers: ["put", "together"],
        blanks: 2,
      },
      {
        prompt: "The steps were ___ after many years of use.",
        answers: ["worn down"],
      },
    ],
  },
  {
    letter: "G",
    type: "tick",
    instruction:
      "The phrasal verb *pile up* has a meaning connected to 'increase'. Tick the sentences where the phrasal verb means something like 'increase'.",
    items: [
      {
        prompt: "I see the supermarket has put its prices up again.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt: "Speed up, or we're never going to get there!",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt: "Pass me a cloth and I'll just wipe up that water on the table.",
        answers: [""],
        tick: false,
      },
      {
        prompt:
          "Work is really beginning to mount up, so I'll have to go into the office this weekend.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt: "Marianne had something stuck in her throat, but she finally coughed it up.",
        answers: [""],
        tick: false,
      },
      {
        prompt: "You'll have to speak up because I'm a little deaf, you know.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt: "You need to build up your strength if you're going to take part in the marathon.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt: "Oh, I wanted to watch this programme. Turn the TV up.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt: "Jill and I had a terrible row, but we soon made up.",
        answers: [""],
        tick: false,
      },
      {
        prompt: "Honestly, I couldn't eat another thing! What are you trying to do – fatten me up?",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
    ],
  },
  {
    letter: "H",
    instruction: "Complete using the phrases in the box.",
    bank: [
      "bricks and mortar",
      "on the house",
      "on the table",
      "out of shape",
      "precious metal",
      "raw materials",
      "smooth sailing",
      "the town of",
    ],
    items: [
      {
        prompt: "We had a few difficulties at first, but it was pretty ___ after that.",
        answers: ["smooth sailing"],
      },
      {
        prompt: "Don't worry – these drinks are ___.",
        answers: ["on the house"],
      },
      {
        prompt: "Lance built a log cabin in a Canadian forest, using ___ that were all around him.",
        answers: ["raw materials"],
      },
      {
        prompt: "Isambard Kingdom Brunel, the great engineer, was born in ___ Portsmouth in 1806.",
        answers: ["the town of"],
      },
      {
        prompt: "The offer ___ is far too low and I'm going to ask them to increase it.",
        answers: ["on the table"],
      },
      {
        prompt: "I would invest in ___, because property is usually a safe investment.",
        answers: ["bricks and mortar"],
      },
      {
        prompt:
          "Charles was so ___ that he was exhausted after just half a day on the building site.",
        answers: ["out of shape"],
      },
      {
        prompt: "A ___ such as silver is valuable because of its rarity.",
        answers: ["precious metal"],
      },
    ],
  },
  {
    letter: "I",
    instruction: "Write one word in each gap.",
    title: "Building the home of the future",
    passage:
      "I've always kept a sharp eye (1) ___ developments in building, so when it was time to plan my own home, I was determined to build the home of the future. It wasn't easy. There are rules and regulations everywhere that seem to block (2) ___ way and, to (3) ___ matters worse, not everyone agrees on the best way to go about it. It certainly gave me a window (4) ___ the world of architecture to hear my architect explain the problems he knew we were going to face. Perhaps I was crazy (that's a (5) ___ of opinion!), but I knew what I wanted. It had to look great, but (6) ___ the surface I wanted it to be high-tech and environmentally friendly. I did a lot of research, and that certainly smoothed the (7) ___ for what was to come. I did some of the physical work myself, putting up walls and bending things (8) ___ shape, and I'd like to erect a monument (9) ___ the person who invented solar-powered heating. In the end, my architect's predictions of doom (10) ___ no foundation and it all took just eight months.",
    items: [
      { prompt: "1", answers: ["on"] },
      { prompt: "2", answers: ["your", "the"] },
      { prompt: "3", answers: ["make"] },
      { prompt: "4", answers: ["on", "into", "onto"] },
      { prompt: "5", answers: ["matter"] },
      { prompt: "6", answers: ["under", "underneath", "beneath"] },
      { prompt: "7", answers: ["way"] },
      { prompt: "8", answers: ["into"] },
      { prompt: "9", answers: ["to"] },
      { prompt: "10", answers: ["had"] },
    ],
  },
  {
    letter: "J",
    instruction: "For each question, write one word which can be used in all three sentences.",
    items: [
      {
        prompt:
          "These accusations are completely without ___.\nThe ___ stone for the new hospital was laid by the Mayor.\nYou have to do a ___ course before you can start your degree.",
        answers: ["foundation"],
      },
      {
        prompt:
          "Joshua looks aggressive, but he's not such a ___ guy once you get to know him.\nIt's time this government got ___ with people exceeding the speed limit.\nThe last few years have been quite ___ on Amanda and I'm glad things seem to be getting better.",
        answers: ["tough"],
      },
      {
        prompt:
          "The building collapsed only a ___ of months after construction was completed.\nMy parents said that I have to find a flat of my own this month, no ___ what.\nWe need to install traffic lights at this junction as a ___ of some urgency.",
        answers: ["matter"],
      },
      {
        prompt:
          "There was a hush in Parliament as the Minister took the ___.\nI'd be afraid of burglars if I lived in a ground ___ flat.\nI quite enjoyed the club, but I thought the ___ show was terrible.",
        answers: ["floor"],
      },
      {
        prompt:
          "The Smiths were pretty quick off the ___ to sell when they heard house prices were falling.\nI think that what you said to Rita about her taste in furniture really hit the ___.\nPoverty and unemployment have certainly left a ___ on this area.",
        answers: ["mark"],
      },
      {
        prompt:
          "A record number of businesses are predicted to ___ in the next 12 months.\nNow carefully ___ the paper in two, and you can begin to see the shape of the paper plane.\nDon't ___ your arms and talk to me in that tone of voice!",
        answers: ["fold"],
      },
    ],
  },
  {
    letter: "K",
    instruction: "Complete using the words in the box. You have to use some words more than once.",
    bank: ["belt", "home", "jungle", "landscape", "sticks", "street", "town"],
    items: [
      {
        prompt: "That awful new office block is a real blot on the ___.",
        answers: ["landscape"],
      },
      {
        prompt: "The crime rate is soaring! It's becoming a real concrete ___ out there.",
        answers: ["jungle"],
      },
      {
        prompt:
          "Make yourself at ___ while I just put the kettle on and make us a nice cup of tea.",
        answers: ["home"],
      },
      {
        prompt:
          "It's my birthday, so I'm planning to go out on the ___ with my friends this evening.",
        answers: ["town"],
      },
      {
        prompt: "Living in the commuter ___ is okay, but I'd love to move back into the city.",
        answers: ["belt"],
      },
      {
        prompt: "I don't know how Nicole survives, living all the way out in the ___.",
        answers: ["sticks"],
      },
      {
        prompt:
          "We couldn't afford to live in London, so we ended up living in a satellite ___ about half an hour away.",
        answers: ["town"],
      },
      {
        prompt: "I love this hotel, and it's always been a kind of ___ from home for me.",
        answers: ["home"],
      },
      {
        prompt:
          "After losing his job and getting divorced, it seemed only a matter of time before Anthony was out on the ___.",
        answers: ["street"],
      },
      {
        prompt: "It's fine to travel, but there's nothing better than ___ sweet home.",
        answers: ["home"],
      },
    ],
  },
  {
    letter: "L",
    instruction: "Each of the words in bold is in the wrong form. Rewrite them correctly.",
    items: [
      {
        prompt: "The **manufacturer** industries are a major employer in this area.",
        answers: ["manufacturing"],
      },
      {
        prompt: "Dunscar and the **roundness** areas have seen a sharp increase in house prices.",
        answers: ["surrounding"],
      },
      {
        prompt: "When the mixture starts to **solidity**, put it in the freezer.",
        answers: ["solidify"],
      },
      {
        prompt: "Each **housing** is responsible for maintaining the area in front of their house.",
        answers: ["householder"],
      },
      {
        prompt: "'I'll always be here for you,' Brittany said **soften**.",
        answers: ["softly"],
      },
      {
        prompt: "Be careful – the floor's wet and it's a bit **slippage**.",
        answers: ["slippery", "slippy"],
      },
      {
        prompt: "I dropped a spanner and it made a loud, **metallurgy** sound.",
        answers: ["metallic"],
      },
      {
        prompt: "There have been **substance** improvements to the local area.",
        answers: ["substantial"],
      },
      {
        prompt: "The council apply the rules on building quite **rigidity**.",
        answers: ["rigidly"],
      },
      {
        prompt: "After the earthquake, all the buildings were checked for **structure** damage.",
        answers: ["structural"],
      },
    ],
  },
  {
    letter: "M",
    instruction:
      "Use the word given in capitals at the end of the line to form a word that fits in the space in the same line.",
    title: "Rebuilding Coventry",
    passage:
      "In the late 30s, (1 ANALYSE) ___ knew that the centre of the historic town of Coventry in the West Midlands needed to be redeveloped. Plans had to be (2 SHELF) ___ when the Second World War started in 1939. However, the architects' opportunity (3 MATERIAL) ___ when the city centre was practically destroyed during the war. Many buildings were (4 REPAIR) ___ damaged and demolition work began. Aiming to create a much more (5 SPACE) ___ area for (6 RESIDE) ___ to work and shop in, town planners came up with a radical idea. They would make the city more (7 INHABIT) ___ by pedestrianising the centre, preventing cars entering. There were (8 OBJECT) ___ from local shopkeepers, who thought that it would have an impact on trade, but the planners went ahead. What was once a (9 DENSE) ___ populated area became a pleasant, attractive place to visit. It was a real (10 ARCHITECT) ___ achievement, one that many British towns have emulated since.",
    items: [
      { prompt: "1", answers: ["analysts"] },
      { prompt: "2", answers: ["shelved"] },
      { prompt: "3", answers: ["materialised", "materialized"] },
      { prompt: "4", answers: ["irreparably"] },
      { prompt: "5", answers: ["spacious"] },
      { prompt: "6", answers: ["residents"] },
      { prompt: "7", answers: ["habitable", "inhabitable"] },
      { prompt: "8", answers: ["objections"] },
      { prompt: "9", answers: ["densely"] },
      { prompt: "10", answers: ["architectural"] },
    ],
  },
  {
    letter: "N",
    type: "tick",
    instruction:
      "The suffix *-en*, as in *soften*, can be added to nouns or adjectives to form verbs and means 'cause to become' or 'become'. Tick the nouns and adjectives below which can take *-en* to form verbs. You may have to double a final letter or remove a final *-e*.",
    items: [
      { prompt: "black", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "bright", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "broad", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "brown", answers: [""], tick: false },
      { prompt: "damp", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "deep", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "fright", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "hard", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "length", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "loose", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "narrow", answers: [""], tick: false },
      { prompt: "red", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "short", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "strength", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "tall", answers: [""], tick: false },
      { prompt: "tight", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "weak", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "wide", answers: ["✓", "✔", "tick", "yes"], tick: true },
    ],
  },
  {
    letter: "O",
    instruction: "Complete the sentences using words formed in exercise N in the correct form.",
    items: [
      {
        prompt:
          "Apparently, they're going to ___ the road here so that it can cope with the heavy traffic.",
        answers: ["widen"],
      },
      {
        prompt: "This decision by the authorities only ___ our determination to fight on.",
        answers: ["strengthens", "strengthened"],
      },
      {
        prompt: "Ryan's face ___ as he realised what a terrible mistake he'd made.",
        answers: ["reddened"],
      },
      {
        prompt: "The dress suits you, but it's a bit long. You can always ___ it.",
        answers: ["shorten"],
      },
      {
        prompt: "Could you help me ___ my seat belt? It's a bit loose.",
        answers: ["tighten"],
      },
      {
        prompt: "Some flowers in here would certainly ___ the place up, wouldn't they?",
        answers: ["brighten"],
      },
      {
        prompt: "They leave the clay in the sun to ___ and use the bricks to build houses.",
        answers: ["harden"],
      },
      {
        prompt: "We must remain strong and not ___ if we're going to stop this bypass being built.",
        answers: ["weaken"],
      },
    ],
  },
];

const categoryHeadings: Record<string, string> = {
  A: "Topic vocabulary: Materials",
  C: "Topic vocabulary: The built environment",
  E: "Phrasal verbs",
  H: "Phrases, patterns and collocations",
  K: "Idioms",
  L: "Word formation",
};

const normalise = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/\s+/g, " ")
    .replace(/[.!?]+$/, "");

function answersMatch(expected: string, actual: string) {
  if (expected.includes("|")) {
    return expected.split("|").some((option) => normalise(option) === normalise(actual));
  }
  return normalise(expected) === normalise(actual);
}

function isTickValue(value: string) {
  return ["✓", "✔", "tick", "yes"].includes(normalise(value));
}

function isCorrect(item: Item, value: string) {
  if (item.tick !== undefined) {
    const ticked = isTickValue(value);
    return item.tick ? ticked : !ticked;
  }
  if (item.blanks && item.blanks > 1) {
    const values = value.split("|");
    return item.answers.every((answer, index) => answersMatch(answer, values[index] ?? ""));
  }
  return item.answers.some((answer) => answersMatch(answer, value));
}

export function Unit16Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
  const snapshot = useSyncExternalStore(subscribe, readSnapshot, emptySnapshot);
  let saved: Record<string, string> = {};
  try {
    saved = JSON.parse(snapshot);
  } catch {
    /* empty */
  }
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  function save(id: string, value: string) {
    const next = { ...saved, [id]: value };
    setChecked((current) => ({ ...current, [id.split("-")[0]]: false }));
    try {
      localStorage.setItem(storeKey, JSON.stringify(next));
    } catch {
      /* storage may be unavailable */
    }
    window.dispatchEvent(new Event("destination-c1-c2:answers"));
  }

  const reset = useCallback(() => {
    if (!confirm("Reset Unit 16 answers?")) return;
    localStorage.removeItem(storeKey);
    setChecked({});
    setRevealed({});
    window.dispatchEvent(new Event("destination-c1-c2:answers"));
  }, []);

  useEffect(() => {
    onResetReady?.(reset);
    return () => onResetReady?.(() => {});
  }, [onResetReady, reset]);

  return (
    <article id="c1-u16-practice" className="c1-u2-practice c1-u3-practice">
      {exercises.map((exercise) => (
        <div className="c1-u2-category-group" key={exercise.letter}>
          {categoryHeadings[exercise.letter] && (
            <h3 className="c1-u2-category">{categoryHeadings[exercise.letter]}</h3>
          )}
          <section className="d1-workbook-exercise">
            <h2>
              <span className="d1-exercise-letter">{exercise.letter}</span>{" "}
              {formatPrompt(exercise.instruction)}
            </h2>
            {exercise.bank && (
              <ul className="c1-u2-bank">
                {exercise.bank.map((word) => (
                  <li key={word}>{word}</li>
                ))}
              </ul>
            )}
            {(exercise.bankA || exercise.bankB) && (
              <div className="c1-u2-bank">
                {exercise.bankA && (
                  <p>
                    <strong>A</strong>{" "}
                    {exercise.bankA.map((word, index) => (
                      <span key={word}>
                        {index > 0 && <i aria-hidden="true"> • </i>}
                        {word}
                      </span>
                    ))}
                  </p>
                )}
                {exercise.bankB && (
                  <p>
                    <strong>B</strong>{" "}
                    {exercise.bankB.map((word, index) => (
                      <span key={word}>
                        {index > 0 && <i aria-hidden="true"> • </i>}
                        {word}
                      </span>
                    ))}
                  </p>
                )}
              </div>
            )}
            {exercise.title && <h3 className="c1-u2-category">{exercise.title}</h3>}
            {exercise.letter === "C" ||
            exercise.letter === "E" ||
            exercise.letter === "I" ||
            exercise.letter === "M" ? (
              <PassageGaps
                exercise={exercise}
                saved={saved}
                save={save}
                checked={Boolean(checked[exercise.letter])}
                revealed={Boolean(revealed[exercise.letter])}
              />
            ) : exercise.type === "pair" ? (
              <PairBankExercise
                letter={exercise.letter}
                items={exercise.items}
                saved={saved}
                save={save}
                checked={Boolean(checked[exercise.letter])}
                revealed={Boolean(revealed[exercise.letter])}
                isCorrect={isCorrect}
                formatPrompt={formatPrompt}
                normalise={normalise}
              />
            ) : (
              <ol className="d1-workbook-list">
                {exercise.items.map((item, index) => {
                  const id = `${exercise.letter}-${index}`;
                  const value = saved[id] ?? "";
                  const isChecked = Boolean(checked[exercise.letter]);
                  const correct = isCorrect(item, value);
                  const hasResponse =
                    exercise.type === "tick"
                      ? isTickValue(value) || value === "no"
                      : Boolean(value);

                  return (
                    <li key={id} className="c1-u2-item">
                      {item.bankBefore && (
                        <ul className="c1-u2-bank">
                          {item.bankBefore.map((word) => (
                            <li key={word}>{word}</li>
                          ))}
                        </ul>
                      )}
                      {exercise.type === "circle" && item.choices ? (
                        <CircleItem
                          id={id}
                          item={item}
                          value={value}
                          save={save}
                          isChecked={isChecked}
                          correct={correct}
                          revealed={Boolean(revealed[exercise.letter])}
                        />
                      ) : exercise.type === "tick" ? (
                        <TickItem
                          id={id}
                          item={item}
                          index={index}
                          value={value}
                          save={save}
                          isChecked={isChecked}
                          correct={correct}
                          revealed={Boolean(revealed[exercise.letter])}
                          letter={exercise.letter}
                        />
                      ) : (
                        <>
                          <Field
                            id={id}
                            item={item}
                            value={value}
                            save={save}
                            checked={isChecked}
                            revealed={Boolean(revealed[exercise.letter])}
                            index={index}
                            letter={exercise.letter}
                          />
                          {isChecked && (
                            <AnswerFeedback
                              result={
                                correct
                                  ? "correct"
                                  : hasResponse || value
                                    ? "incorrect"
                                    : "unanswered"
                              }
                            />
                          )}
                        </>
                      )}
                    </li>
                  );
                })}
              </ol>
            )}
            <div className="d1-workbook-actions">
              <button
                type="button"
                className="d1-btn d1-workbook-action"
                aria-label={`${checked[exercise.letter] ? "Hide feedback" : "Check answers"} for exercise ${exercise.letter}`}
                data-active={Boolean(checked[exercise.letter])}
                onClick={() =>
                  setChecked((current) => ({
                    ...current,
                    [exercise.letter]: !current[exercise.letter],
                  }))
                }
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="m8 12 2.5 2.5L16 9" />
                </svg>
                <span>{checked[exercise.letter] ? "Hide feedback" : "Check answers"}</span>
              </button>
              <button
                type="button"
                className="d1-btn d1-workbook-action"
                aria-label={`${revealed[exercise.letter] ? "Hide answers" : "Show answers"} for exercise ${exercise.letter}`}
                data-active={Boolean(revealed[exercise.letter])}
                onClick={() =>
                  setRevealed((current) => ({
                    ...current,
                    [exercise.letter]: !current[exercise.letter],
                  }))
                }
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M2 12c2.2-3.5 5.6-6 10-6s7.8 2.5 10 6c-2.2 3.5-5.6 6-10 6s-7.8-2.5-10-6Z" />
                  <circle cx="12" cy="12" r="2.5" />
                  {revealed[exercise.letter] && <path d="M3 3 21 21" />}
                </svg>
                <span>{revealed[exercise.letter] ? "Hide answers" : "Show answers"}</span>
              </button>
            </div>
          </section>
        </div>
      ))}
    </article>
  );
}

function PassageGaps({
  exercise,
  saved,
  save,
  checked,
  revealed,
}: {
  exercise: ExerciseData;
  saved: Record<string, string>;
  save: (id: string, value: string) => void;
  checked: boolean;
  revealed: boolean;
}) {
  const letter = exercise.letter;
  const splitter = letter === "M" ? /(\(\d+ [A-Z]+\) ___)/ : /(\(\d+\) ___)/;
  return (
    <div className="c1-u2-passage">
      {(exercise.passage ?? "").split(splitter).map((part, index) => {
        const match =
          letter === "M" ? part.match(/^\((\d+) ([A-Z]+)\) ___$/) : part.match(/^\((\d+)\) ___$/);
        if (!match) return <span key={index}>{formatPrompt(part)}</span>;
        const itemIndex = Number(match[1]) - 1;
        const item = exercise.items[itemIndex];
        const id = `${letter}-${itemIndex}`;
        const value = saved[id] ?? "";
        const correct = isCorrect(item, value);
        const cue = letter === "M" ? match[2] : undefined;
        return (
          <span className="c1-u2-passage-gap" key={index}>
            {cue && <span className="c1-part-of-speech">({cue}) </span>}
            <input
              className="d1-workbook-field"
              aria-label={`Exercise ${letter}, item ${itemIndex + 1}`}
              value={value}
              onChange={(event) => save(id, event.target.value)}
              data-result={
                checked ? (correct ? "correct" : value ? "incorrect" : "unanswered") : undefined
              }
            />
            {revealed && <span className="d1-workbook-solution">{item.answers.join(" / ")}</span>}
          </span>
        );
      })}
    </div>
  );
}

function CircleItem({
  id,
  item,
  value,
  save,
  isChecked,
  correct,
  revealed,
}: {
  id: string;
  item: Item;
  value: string;
  save: (id: string, value: string) => void;
  isChecked: boolean;
  correct: boolean;
  revealed: boolean;
}) {
  const options = item.choices ?? [];
  const choicePair = new RegExp(
    `${options[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\/\\s*${options[1].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`,
    "i",
  );
  const [before, after = ""] = item.prompt.split(choicePair);
  return (
    <div className="c1-u2-choiceitem">
      <span className="c1-u2-prompt c1-inline-choice">
        {formatPrompt(before)}
        <span className="c1-inline-options" role="radiogroup" aria-label={`Answer for ${id}`}>
          {options.map((option, optionIndex) => {
            const selected = normalise(value) === normalise(option);
            return (
              <span className="c1-u2-option" key={option}>
                {optionIndex > 0 && <span aria-hidden="true"> / </span>}
                <label className="d1-word-choice">
                  <input
                    type="radio"
                    name={id}
                    value={option}
                    checked={selected}
                    onChange={() => save(id, option)}
                  />
                  <span
                    data-result={
                      isChecked && selected ? (correct ? "correct" : "incorrect") : undefined
                    }
                  >
                    {option}
                  </span>
                </label>
              </span>
            );
          })}
        </span>
        {formatPrompt(after)}
      </span>
      {isChecked && (
        <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
      )}
      {revealed && <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>}
    </div>
  );
}

function TickItem({
  id,
  item,
  index,
  value,
  save,
  isChecked,
  correct,
  revealed,
  letter,
}: {
  id: string;
  item: Item;
  index: number;
  value: string;
  save: (id: string, value: string) => void;
  isChecked: boolean;
  correct: boolean;
  revealed: boolean;
  letter: string;
}) {
  const ticked = isTickValue(value);
  return (
    <div className="c1-u2-fieldrow">
      <label className="c1-u2-select-line">
        <input
          type="checkbox"
          checked={ticked}
          onChange={(event) => save(id, event.target.checked ? "✓" : "")}
          aria-label={`Exercise ${letter}, item ${index + 1}: ${item.prompt}`}
        />
        <span>{formatPrompt(item.prompt)}</span>
      </label>
      {isChecked && <AnswerFeedback result={correct ? "correct" : "incorrect"} />}
      {revealed && (
        <span className="d1-workbook-solution">Answer: {item.tick ? "✓" : "(no tick)"}</span>
      )}
    </div>
  );
}

function Field({
  id,
  item,
  value,
  save,
  checked,
  revealed,
  index,
  letter,
}: {
  id: string;
  item: Item;
  value: string;
  save: (id: string, value: string) => void;
  checked: boolean;
  revealed: boolean;
  index: number;
  letter: string;
}) {
  const answers = item.answers;

  if (item.blanks && item.blanks > 1) {
    const fields = value.split("|");
    return (
      <div className="c1-u2-fieldrow">
        <span className="c1-u2-prompt">
          {item.prompt.split("___").map((segment, blankIndex, parts) => (
            <span key={blankIndex}>
              {formatPrompt(segment)}
              {blankIndex < parts.length - 1 && (
                <input
                  className="d1-workbook-field"
                  aria-label={`Exercise ${letter}, item ${index + 1}, gap ${blankIndex + 1}`}
                  value={fields[blankIndex] ?? ""}
                  data-result={
                    checked
                      ? answersMatch(answers[blankIndex] ?? "", fields[blankIndex] ?? "")
                        ? "correct"
                        : fields[blankIndex]
                          ? "incorrect"
                          : "unanswered"
                      : undefined
                  }
                  onChange={(event) => {
                    const next = value.split("|");
                    while (next.length < item.blanks!) next.push("");
                    next[blankIndex] = event.target.value;
                    save(id, next.join("|"));
                  }}
                />
              )}
            </span>
          ))}
        </span>
        {revealed && (
          <span className="d1-workbook-solution">
            Answer:{" "}
            {answers
              .map((answer) => (answer.includes("|") ? answer.replace(/\|/g, "/") : answer))
              .join(" / ")}
          </span>
        )}
      </div>
    );
  }

  const parts = item.prompt.split("___");
  const inlineGap = parts.length > 1;
  const lines = item.prompt.split("\n");

  return (
    <div className="c1-u2-fieldrow">
      <span className="c1-u2-prompt">
        {inlineGap
          ? parts.map((part, partIndex) => (
              <span key={partIndex}>
                {formatPrompt(part)}
                {partIndex < parts.length - 1 && (
                  <input
                    className="d1-workbook-field"
                    aria-label={`Exercise ${letter}, item ${index + 1}${parts.length > 2 ? `, gap ${partIndex + 1}` : ""}`}
                    value={value}
                    onChange={(event) => save(id, event.target.value)}
                    data-result={
                      checked
                        ? isCorrect(item, value)
                          ? "correct"
                          : value
                            ? "incorrect"
                            : "unanswered"
                        : undefined
                    }
                  />
                )}
              </span>
            ))
          : lines.map((line, lineIndex) => (
              <span key={lineIndex}>
                {lineIndex > 0 && <br />}
                {formatPrompt(line)}
              </span>
            ))}
      </span>
      {!inlineGap && (
        <input
          className="d1-workbook-field"
          aria-label={`Exercise ${letter}, item ${index + 1}`}
          value={value}
          onChange={(event) => save(id, event.target.value)}
          data-result={
            checked
              ? isCorrect(item, value)
                ? "correct"
                : value
                  ? "incorrect"
                  : "unanswered"
              : undefined
          }
        />
      )}
      {revealed && <span className="d1-workbook-solution">Answer: {answers.join(" / ")}</span>}
    </div>
  );
}

function formatPrompt(prompt: string) {
  return prompt.split(/(\*\*.*?\*\*|\*.*?\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    return <span key={index}>{part}</span>;
  });
}
