"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import { PairBankExercise } from "./pair-bank-exercise";

const storeKey = "destination-c1-c2:unit-8";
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
  tick?: boolean;
  pairBank?: string[];
};
type ExerciseData = {
  letter: string;
  instruction: string;
  passage?: string;
  title?: string;
  type?: "input" | "choice" | "tick" | "multi" | "pair";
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
        prompt: "I ___ my school bag from the table and rushed out of the house.",
        answers: ["grabbed"],
        pairBank: [
          "clenched",
          "clutching",
          "fumbled",
          "gestured",
          "grabbed",
          "grasped",
          "pointed",
          "punched",
          "waved",
        ],
      },
      {
        prompt: "Grace ___ in her bag for her car keys and finally found them.",
        answers: ["fumbled"],
        pairBank: [
          "clenched",
          "clutching",
          "fumbled",
          "gestured",
          "grabbed",
          "grasped",
          "pointed",
          "punched",
          "waved",
        ],
      },
      {
        prompt: "A man ran from the burning house, ___ a baby in his arms.",
        answers: ["clutching"],
        pairBank: [
          "clenched",
          "clutching",
          "fumbled",
          "gestured",
          "grabbed",
          "grasped",
          "pointed",
          "punched",
          "waved",
        ],
      },
      {
        prompt: "The old man ___ his finger straight at me and I felt a chill go down my spine.",
        answers: ["pointed"],
        pairBank: [
          "clenched",
          "clutching",
          "fumbled",
          "gestured",
          "grabbed",
          "grasped",
          "pointed",
          "punched",
          "waved",
        ],
      },
      {
        prompt: "As the train left the station, Charlie ___ goodbye.",
        answers: ["waved"],
        pairBank: [
          "clenched",
          "clutching",
          "fumbled",
          "gestured",
          "grabbed",
          "grasped",
          "pointed",
          "punched",
          "waved",
        ],
      },
      {
        prompt: "Jamie came home from school with a black eye because someone had ___ him.",
        answers: ["punched"],
        pairBank: [
          "clenched",
          "clutching",
          "fumbled",
          "gestured",
          "grabbed",
          "grasped",
          "pointed",
          "punched",
          "waved",
        ],
      },
      {
        prompt:
          "I asked Karen where the phone was and without taking her eyes off the TV she ___ lazily in the direction of the kitchen.",
        answers: ["gestured", "pointed"],
        pairBank: [
          "clenched",
          "clutching",
          "fumbled",
          "gestured",
          "grabbed",
          "grasped",
          "pointed",
          "punched",
          "waved",
        ],
      },
      {
        prompt: "Lina ___ her fists tightly in anger but managed to control herself.",
        answers: ["clenched"],
        pairBank: [
          "clenched",
          "clutching",
          "fumbled",
          "gestured",
          "grabbed",
          "grasped",
          "pointed",
          "punched",
          "waved",
        ],
      },
      {
        prompt: "He ___ my hand firmly and I could see that he was trying to thank me.",
        answers: ["grasped"],
        pairBank: [
          "clenched",
          "clutching",
          "fumbled",
          "gestured",
          "grabbed",
          "grasped",
          "pointed",
          "punched",
          "waved",
        ],
      },
      {
        prompt: "The burglar ___ very quietly along the corridor, trying not to wake anybody.",
        answers: ["crept"],
        pairBank: [
          "crawl",
          "crept",
          "dashed",
          "hop",
          "jog",
          "leaped",
          "leapt",
          "marched",
          "skipped",
          "step",
          "stepped",
          "strode",
        ],
      },
      {
        prompt: "How long do you think you could ___ on one leg?",
        answers: ["hop"],
        pairBank: [
          "crawl",
          "crept",
          "dashed",
          "hop",
          "jog",
          "leaped",
          "leapt",
          "marched",
          "skipped",
          "step",
          "stepped",
          "strode",
        ],
      },
      {
        prompt: "I ___ in the park most mornings because I like to keep myself in shape.",
        answers: ["jog"],
        pairBank: [
          "crawl",
          "crept",
          "dashed",
          "hop",
          "jog",
          "leaped",
          "leapt",
          "marched",
          "skipped",
          "step",
          "stepped",
          "strode",
        ],
      },
      {
        prompt:
          "Just ___ this way, sir, and the customer services manager will be with you in a moment.",
        answers: ["step"],
        pairBank: [
          "crawl",
          "crept",
          "dashed",
          "hop",
          "jog",
          "leaped",
          "leapt",
          "marched",
          "skipped",
          "step",
          "stepped",
          "strode",
        ],
      },
      {
        prompt:
          "When we heard the noise, we quickly ___ round the corner to see what had happened.",
        answers: ["dashed"],
        pairBank: [
          "crawl",
          "crept",
          "dashed",
          "hop",
          "jog",
          "leaped",
          "leapt",
          "marched",
          "skipped",
          "step",
          "stepped",
          "strode",
        ],
      },
      {
        prompt: "Before he learnt to walk, my younger brother used to ___ everywhere on all fours.",
        answers: ["crawl"],
        pairBank: [
          "crawl",
          "crept",
          "dashed",
          "hop",
          "jog",
          "leaped",
          "leapt",
          "marched",
          "skipped",
          "step",
          "stepped",
          "strode",
        ],
      },
      {
        prompt: "The army ___ for two days before they came to the outskirts of the city.",
        answers: ["marched"],
        pairBank: [
          "crawl",
          "crept",
          "dashed",
          "hop",
          "jog",
          "leaped",
          "leapt",
          "marched",
          "skipped",
          "step",
          "stepped",
          "strode",
        ],
      },
      {
        prompt: "The speaker ___ onto the stage and smiled confidently at the audience.",
        answers: ["strode", "stepped"],
        pairBank: [
          "crawl",
          "crept",
          "dashed",
          "hop",
          "jog",
          "leaped",
          "leapt",
          "marched",
          "skipped",
          "step",
          "stepped",
          "strode",
        ],
      },
      {
        prompt: "When he saw me coming, our dog ___ over the gate and came to greet me.",
        answers: ["leapt", "leaped"],
        pairBank: [
          "crawl",
          "crept",
          "dashed",
          "hop",
          "jog",
          "leaped",
          "leapt",
          "marched",
          "skipped",
          "step",
          "stepped",
          "strode",
        ],
      },
      {
        prompt:
          "Polly was so happy she ___ along the pavement to school, jumping from one foot to the other.",
        answers: ["skipped"],
        pairBank: [
          "crawl",
          "crept",
          "dashed",
          "hop",
          "jog",
          "leaped",
          "leapt",
          "marched",
          "skipped",
          "step",
          "stepped",
          "strode",
        ],
      },
      {
        prompt:
          "When the men were finally found, they had been ___ at sea in a tiny boat for days.",
        answers: ["drifting"],
        pairBank: ["drifting", "roam", "wandered"],
      },
      {
        prompt: "Wolves used to ___ this whole area, looking for food.",
        answers: ["roam"],
        pairBank: ["drifting", "roam", "wandered"],
      },
      {
        prompt: "I was bored so I ___ into the centre of town and did a bit of window shopping.",
        answers: ["wandered"],
        pairBank: ["drifting", "roam", "wandered"],
      },
      {
        prompt: "I didn't see the oil on the floor and I ___ on it.",
        answers: ["slipped"],
        pairBank: ["skidded", "slide", "slipped", "tripped"],
      },
      {
        prompt: "This wardrobe is really heavy, but maybe we can ___ it along the ground.",
        answers: ["slide"],
        pairBank: ["skidded", "slide", "slipped", "tripped"],
      },
      {
        prompt: "I didn't see the step and I ___ over it.",
        answers: ["tripped"],
        pairBank: ["skidded", "slide", "slipped", "tripped"],
      },
      {
        prompt: "The road was wet, so when I pressed the brakes the car ___.",
        answers: ["skidded"],
        pairBank: ["skidded", "slide", "slipped", "tripped"],
      },
    ],
  },
  {
    letter: "B",
    instruction: "Complete using the words in bold in the correct form.",
    items: [
      {
        prompt:
          "I ___ over a rock and looked down into the valley below us. We had ___ to 6,000 metres above sea level and the air was getting thin. Nick was injured, and I knew we would have to ___ soon to get medical treatment. (**ascend**, **clamber**, **descend**)",
        answers: ["clambered", "ascended", "descend"],
        blanks: 3,
      },
      {
        prompt:
          "The pilot held the controls. The engines were dead and the plane was ___ towards the airfield. She knew that if she didn't have the ___ to reach the runway, there was no way she could ___. She just hoped that the air would continue to ___ over the wings and stop her from ___ too low. She ___ the runway with her heart in her throat. (**accelerate**, **approach**, **flow**, **glide**, **sink**, **velocity**)",
        answers: ["gliding", "velocity", "accelerate", "flow", "sinking", "approached"],
        blanks: 6,
      },
      {
        prompt:
          "The arctic tern is an incredible bird. It ___ thousands of miles each year, stopping occasionally to ___ on the ocean to rest. How it remembers the ___ is still not fully understood. (**float**, **migrate**, **route**)",
        answers: ["migrates", "float", "route"],
        blanks: 3,
      },
      {
        prompt:
          "In basketball, you must ___ the ball when you are moving with it. When you take a shot, you should let the ball ___ off your fingers so that it ___ in the air. That makes it more accurate. (**bounce**, **roll**, **rotate**)",
        answers: ["bounce", "roll", "rotates"],
        blanks: 3,
      },
      {
        prompt:
          "In the 1950s, many people ___ from the West Indies to England. Life was often hard for these ___, but they eventually became part of British life. Today, Britain also welcomes ___ from parts of the world that are affected by war. (**emigrate**, **immigrant**, **refugee**)",
        answers: ["emigrated", "immigrants", "refugees"],
        blanks: 3,
      },
    ],
  },
  {
    letter: "C",
    instruction: "Complete using the correct form of the words in the box.",
    bank: [
      "airline",
      "carriage",
      "charter",
      "commute",
      "destination",
      "jet lag",
      "legroom",
      "steward",
    ],
    title: "LET THE PLANE TAKE THE STRAIN",
    passage:
      "The railways changed the way we live and work. People started to (1) ___ to work, travelling home in a crowded train (2) ___ each day. Now a new (3) ___, Officeways, plans to extend the idea and hopes to get more of us taking the plane to work!\n\nIn the past, getting to work by air was only for the very wealthy, who could afford to (4) ___ a plane or helicopter even if they didn't have their own private jet. Now, Officeways, which travels to (5) ___ throughout Europe, is offering special deals on short trips to business travellers. You might have less (6) ___ than on the train, but Officeways claims their (7) ___ are specially trained to help you relax on the way to work. And with such short journey times, there's no risk of (8) ___! So what are you waiting for? Turn to page 37 for our Officeways competition!",
    items: [
      { prompt: "1", answers: ["commute"] },
      { prompt: "2", answers: ["carriage"] },
      { prompt: "3", answers: ["airline"] },
      { prompt: "4", answers: ["charter"] },
      { prompt: "5", answers: ["destinations"] },
      { prompt: "6", answers: ["legroom"] },
      { prompt: "7", answers: ["stewards"] },
      { prompt: "8", answers: ["jet lag"] },
    ],
  },
  {
    letter: "D",
    type: "choice",
    instruction: "Circle the correct word or phrase.",
    items: [
      {
        prompt:
          "Running along the seafront, there was a short concrete pier / quay, where a dozen fishing boats bobbed in the afternoon sun.",
        answers: ["quay"],
        choices: ["pier", "quay"],
      },
      {
        prompt:
          "Quite a few resorts in Britain have long piers / quays, which stick out into the sea, and which often have shows or other forms of entertainment on them.",
        answers: ["piers"],
        choices: ["piers", "quays"],
      },
      {
        prompt: "This area is for passersby / pedestrians only and is closed to all traffic.",
        answers: ["pedestrians"],
        choices: ["passersby", "pedestrians"],
      },
      {
        prompt:
          "After the accident, passersby / pedestrians described the driver as a middle-aged man with a beard.",
        answers: ["passersby", "passers by"],
        choices: ["passersby", "pedestrians"],
      },
      {
        prompt: "Keep both hands on the wheel and you'll find it easier to pilot / steer the car.",
        answers: ["steer"],
        choices: ["pilot", "steer"],
      },
      {
        prompt: "I'm hoping to train so that I can pilot / steer commercial aircraft.",
        answers: ["pilot"],
        choices: ["pilot", "steer"],
      },
      {
        prompt:
          "As I came out of the petrol station, I saw a hiker / hitchhiker with his thumb out, trying to get a lift.",
        answers: ["hitchhiker"],
        choices: ["hiker", "hitchhiker"],
      },
      {
        prompt:
          "Local hikers / hitchhikers insist that they have the right to walk across the field, although the farmer who owns the land disagrees.",
        answers: ["hikers"],
        choices: ["hikers", "hitchhikers"],
      },
      {
        prompt:
          "It's three and a half hours each way, so the return fare / round trip takes seven hours.",
        answers: ["round trip"],
        choices: ["return fare", "round trip"],
      },
      {
        prompt: "A single is €40, but the return fare / round trip is actually only €55.",
        answers: ["return fare"],
        choices: ["return fare", "round trip"],
      },
      {
        prompt: "A lorry lost its cargo / load on the motorway and there's white paint everywhere.",
        answers: ["load"],
        choices: ["cargo", "load"],
      },
      {
        prompt:
          "The area where the cargo / load is stored on a plane can actually get extremely cold during a flight.",
        answers: ["cargo"],
        choices: ["cargo", "load"],
      },
    ],
  },
  {
    letter: "E",
    instruction: "Write one word in each gap.",
    items: [
      {
        prompt:
          "The police officer told the homeless man to move ___ and he walked slowly and painfully down the road.",
        answers: ["on"],
      },
      {
        prompt:
          "Len has already left on foot, but if we take the car then maybe we can still head him ___ before he gets home.",
        answers: ["off"],
      },
      {
        prompt: "Would you mind moving ___ so that I can sit here?",
        answers: ["over"],
      },
      {
        prompt:
          "A young man was riding his motorbike on the pavement and everyone was forced to step ___ to let him go past.",
        answers: ["aside"],
      },
      {
        prompt: "The area has been cordoned ___ following a bomb threat.",
        answers: ["off"],
      },
      {
        prompt: "As I leant on the table, it tipped ___ and I fell over.",
        answers: ["up"],
      },
      {
        prompt:
          "My mum's a bit upset because my sister's moving ___ to go to university next week.",
        answers: ["out"],
      },
      {
        prompt:
          "Daryl managed to keep up with the leader for most of the race, but eventually he started to fall ___.",
        answers: ["behind"],
      },
    ],
  },
  {
    letter: "F",
    instruction:
      "Complete using a phrasal verb with a word from box A in the right form and a word from box B.",
    bankA: ["creep", "go", "hold", "move", "pull", "slip", "stop", "walk"],
    bankB: ["astray", "away", "back", "in", "off", "out", "over", "up"],
    items: [
      {
        prompt:
          "Dimitri thought he heard a funny noise coming from the car engine, so he ___ to investigate.",
        answers: ["pulled over"],
      },
      {
        prompt:
          "The police ___ the crowd ___ so that the ambulances could get to the scene more quickly.",
        answers: ["held", "back"],
        blanks: 2,
      },
      {
        prompt: "The show was so boring that we ___ after half an hour.",
        answers: ["walked out"],
      },
      {
        prompt: "Remind me to ___ on the way to your grandma's to get her a birthday card.",
        answers: ["stop off"],
      },
      {
        prompt: "I wish you wouldn't ___ on me like that! You frightened me to death!",
        answers: ["creep up"],
      },
      {
        prompt:
          "Martha didn't want to interrupt the party, so she just ___ quietly without anyone noticing.",
        answers: ["slipped away"],
      },
      {
        prompt: "Are you really thinking of ___ with Josie? What about your own flat?",
        answers: ["moving in"],
      },
      {
        prompt:
          "It seems that the explorers ___ after losing their map and wandered in the jungle for days.",
        answers: ["went astray"],
      },
    ],
  },
  {
    letter: "G",
    type: "tick",
    instruction:
      "The phrasal verb *cordon off* means something like 'prevent people entering'. Tick the words which could be used to complete this sentence to form phrasal verbs with a similar meaning.",
    title: "The area has been ......................... off by police.",
    items: [
      { prompt: "block", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "close", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "line", answers: [""], tick: false },
      { prompt: "fence", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "put", answers: [""], tick: false },
      { prompt: "rope", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "seal", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "take", answers: [""], tick: false },
    ],
  },
  {
    letter: "H",
    instruction:
      "Complete using the phrases in the box in the correct form. Change *sb*, *sth* or *do* into something appropriate.",
    bank: [
      "back onto",
      "do sth in a rush",
      "drop sb at",
      "fall in love",
      "fly at",
      "get a move on",
      "get sth out of the way",
      "get sth wet",
      "go and do",
      "jump at the chance",
      "keep track of",
      "raise sb's hopes",
    ],
    items: [
      {
        prompt: "Look at the time! We'd better ___ or we're going to be late.",
        answers: ["get a move on"],
      },
      {
        prompt: "My parents say they ___ when they met on holiday in Turkey.",
        answers: ["fell in love"],
      },
      {
        prompt:
          "Your essay isn't good enough. It's obvious to me that you ___, rather than taking your time.",
        answers: ["did it in a rush", "wrote it in a rush"],
      },
      {
        prompt: "I've always wanted to fly and I would ___ to visit the pilot in the cockpit.",
        answers: ["jump at the chance"],
      },
      {
        prompt: "One of the things I love about this house is that it ___ the river.",
        answers: ["backs onto"],
      },
      {
        prompt: "I don't want to ___, but there's a chance we might be flying to America!",
        answers: ["raise your hopes"],
      },
      {
        prompt: "I can't believe you ___ Ben what I said about him.",
        answers: ["went and told"],
      },
      {
        prompt: "There's no need to ___ me – I wasn't the one who crashed the car!",
        answers: ["fly at"],
      },
      {
        prompt: "I've got a lot of homework, so let me ___ first and then I'll call you.",
        answers: ["get it out of the way", "get that out of the way"],
      },
      {
        prompt: "You travel so much! I can't ___ all the countries you've been to.",
        answers: ["keep track of"],
      },
      {
        prompt: "Since you're going that way, do you think you could ___ my house?",
        answers: ["drop me at"],
      },
      {
        prompt: "Those sunglasses were expensive – take them off in the pool or you'll ___.",
        answers: ["get them wet"],
      },
    ],
  },
  {
    letter: "I",
    instruction: "Write one word in each gap.",
    items: [
      {
        prompt: "In the distance, a steam train ___ slowly into view.",
        answers: ["came"],
      },
      {
        prompt: "Don't ___ your voice at me! I haven't done anything wrong!",
        answers: ["raise"],
      },
      {
        prompt: "We need to book our ferry tickets ___ some point, so remind me later.",
        answers: ["at"],
      },
      {
        prompt: "Suddenly, the door flew ___ and there stood Mrs Singh.",
        answers: ["open"],
      },
      {
        prompt: "It's the ___ hour, so there'll be a lot of traffic on the roads.",
        answers: ["rush"],
      },
      {
        prompt: "My dad's beginning to ___ grey, and he's only 35.",
        answers: ["go"],
      },
      {
        prompt: "Even when his flight was cancelled, Jake still managed to ___ a smile.",
        answers: ["raise"],
      },
      {
        prompt: "Do you know the ___ to Ed's house from here?",
        answers: ["way"],
      },
      {
        prompt: "Sam's not coming, but Isabelle's ___ the way, so she should be here soon.",
        answers: ["on"],
      },
      {
        prompt:
          "I can't believe that woman just tried to ___ the queue and get to the front first.",
        answers: ["jump"],
      },
    ],
  },
  {
    letter: "J",
    instruction: "For each question, write one word which can be used in all three sentences.",
    items: [
      {
        prompt:
          "I don't understand what ___ Michael to leave his family like that. / The kids almost ___ me crazy when we were on holiday. / I thought the journalist ___ his point home well, and the politician didn't know what to say.",
        answers: ["drove"],
      },
      {
        prompt:
          "We decided to ___ towards the small town we could see in the distance. / Joshua Reed has been appointed to ___ the committee responsible for promoting local tourism. / Which places would you say ___ the list of most popular tourist destinations in Britain?",
        answers: ["head"],
      },
      {
        prompt:
          "I'm starting to ___ to the conclusion that you don't want to go on holiday with me. / How did you ___ to lose your passport? / I know it's going to ___ as a bit of a shock to you, but I've decided to walk round the world.",
        answers: ["come"],
      },
      {
        prompt:
          "We need to keep up a ___ pace if we're going to get there before it gets dark. / Corey and Angela seem to have a very ___ relationship, and I can't imagine them splitting up, can you? / Kelly gave me a ___ look as if to say, 'I know where you've been.'",
        answers: ["steady"],
      },
      {
        prompt:
          "We always make a ___ of inviting the old woman next door to join us for Christmas dinner. / Don't mention the fact that Chris failed his driving test – it's a bit of a sore ___ with him. / I know she's your best friend, but that's beside the ___ – you had no right to invite her on the trip without asking me.",
        answers: ["point"],
      },
      {
        prompt:
          "It's hard to believe that Sandra ___ 50 this year, isn't it? / The police officer ___ her gun on the man and told him to lie down on the floor. / I ___ to say something to Connor, but he had already left.",
        answers: ["turned"],
      },
      {
        prompt:
          "Jacob ___ his doctor's advice and went away for a few days. / Hannah decided to start wearing earrings and her friends soon ___ suit. / I ___ the speaker's argument up to the final point, but I don't understand where his conclusions came from.",
        answers: ["followed"],
      },
      {
        prompt:
          "My dad's involved in ___ a campaign to stop them building the new motorway near here. / These vehicles have the advantage of ___ on electricity, rather than petrol. / You won't be able to avoid ___ into problems, so just deal with them when they arise.",
        answers: ["running"],
      },
    ],
  },
  {
    letter: "K",
    instruction: "Write one word in each gap.",
    items: [
      {
        prompt: "From our house to the centre of town is about four miles as the ___ flies.",
        answers: ["crow"],
      },
      {
        prompt:
          "I know the brochure said the villa was 'peaceful', but it was actually in the ___ of nowhere.",
        answers: ["middle"],
      },
      {
        prompt:
          "As soon as we got to the pool, the kids made a ___ for the shop selling ice creams.",
        answers: ["beeline"],
      },
      {
        prompt: "The soldier shouted 'Halt!' and I stopped dead in my ___.",
        answers: ["tracks"],
      },
      {
        prompt: "Cambodia? That's a bit off the beaten ___, isn't it?",
        answers: ["track"],
      },
      {
        prompt:
          "Take the next left, then first right, and just follow your ___ until you see the stadium on your left.",
        answers: ["nose"],
      },
      {
        prompt:
          "Wandering the streets of Prague, I lost my ___, so I had to ask the way to the castle.",
        answers: ["bearings"],
      },
      {
        prompt: "We were quite lucky because our hotel was only a ___ throw away from the beach.",
        answers: ["stone's", "stones"],
      },
      {
        prompt:
          "It's about 20 minutes longer, but if we take the scenic ___ you'll be able to take some photos.",
        answers: ["route"],
      },
      {
        prompt: "Turn right here and we'll ___ a short cut through the side roads.",
        answers: ["take"],
      },
    ],
  },
  {
    letter: "L",
    instruction:
      "Use the word given in capitals at the end of the line to form a word that fits in the space in the same line.",
    title: "The stairlift",
    passage:
      "It's ironic that the very things that are supposed to provide access to the (1 UP) ___ floors of buildings – stairs – often, in fact, make them (2 ACCESS) ___. For many elderly people and others with limited (3 MOBILE) ___, getting upstairs can be a daily problem to be (4 COME) ___. However, stairlifts have been helping people solve that problem since they first appeared in the US in the 1930s. Designs have (5 GO) ___ many changes over the years and stairlifts have become (6 PROGRESS) ___ safer and easier to use. Most consist of a seat which moves along rails that run along the wall. The user controls how (7 RAPID) ___ the seat moves along the rails as it travels from the bottom of the stairs to the (8 LAND) ___ at the top. In today's models, the (9 MOVE) ___ is controlled by computers to give a smooth ride and the components are designed to (10 STAND) ___ constant use. Many people have been given a new lease of life by the stairlift.",
    items: [
      { prompt: "1", answers: ["upper"] },
      { prompt: "2", answers: ["inaccessible"] },
      { prompt: "3", answers: ["mobility"] },
      { prompt: "4", answers: ["overcome"] },
      { prompt: "5", answers: ["undergone"] },
      { prompt: "6", answers: ["progressively"] },
      { prompt: "7", answers: ["rapidly"] },
      { prompt: "8", answers: ["landing"] },
      { prompt: "9", answers: ["movement"] },
      { prompt: "10", answers: ["withstand"] },
    ],
  },
  {
    letter: "M",
    instruction: "Each of the words in bold is in an incorrect form. Rewrite them correctly.",
    items: [
      {
        prompt: "The situation has been getting **unsteady** worse for many years now.",
        answers: ["steadily"],
      },
      {
        prompt: "The heavy snow meant that the mountain roads were **passage** for over a week.",
        answers: ["impassable"],
      },
      {
        prompt:
          "People are being advised not to travel to the area because of the **outgoing** conflict.",
        answers: ["ongoing"],
      },
      {
        prompt: "Luckily, Tyrone made a very **sped** recovery after the car accident.",
        answers: ["speedy"],
      },
      {
        prompt: "The service at the hotel was **upstanding**, and I'd definitely recommend it.",
        answers: ["outstanding"],
      },
      {
        prompt: "Every child needs security and **unstable** in their life.",
        answers: ["stability"],
      },
      {
        prompt:
          "It's not always easy to make the **transitional** from primary school to secondary school.",
        answers: ["transition"],
      },
      {
        prompt: "I sat completely **motion** as the spider crawled along my arm.",
        answers: ["motionless"],
      },
    ],
  },
  {
    letter: "N",
    type: "tick",
    instruction:
      "The prefix *de-*, as in *destabilise*, can be added to some verbs, nouns and adjectives in order to give them a negative meaning. Tick the words which can be made negative by adding *de-*.",
    items: [
      { prompt: "caffeinated", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "direct", answers: [""], tick: false },
      { prompt: "form", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "hydrate", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "motivate", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "regulate", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "satisfy", answers: [""], tick: false },
      { prompt: "sensitise", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "understand", answers: [""], tick: false },
      { prompt: "value", answers: ["✓", "✔", "tick", "yes"], tick: true },
    ],
  },
  {
    letter: "O",
    instruction: "Complete the sentences using words formed in exercise N.",
    items: [
      {
        prompt: "Drinking alcohol when it's very hot can ___ you.",
        answers: ["dehydrate"],
      },
      {
        prompt: "The government should ___ this industry.",
        answers: ["deregulate"],
      },
      {
        prompt: "I have to drink ___ coffee or I can't sleep.",
        answers: ["decaffeinated"],
      },
      {
        prompt: "If you don't tell staff how well they're doing, it can ___ them.",
        answers: ["demotivate"],
      },
      {
        prompt: "Don't you think violent films ___ people to violence in real life?",
        answers: ["desensitise", "desensitize"],
      },
      {
        prompt: "You'll ___ your feet if you don't get shoes that fit you properly.",
        answers: ["deform"],
      },
      {
        prompt: "They've decided to ___ the currency, so it'll be worth a lot less.",
        answers: ["devalue"],
      },
    ],
  },
];

const categoryHeadings: Record<string, string> = {
  A: "Topic vocabulary: Movement",
  C: "Topic vocabulary: Transport",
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
  if (item.answers.includes("✓")) {
    return item.answers.some((answer) => normalise(answer) === normalise(value));
  }
  return item.answers.some((answer) => answersMatch(answer, value));
}

export function Unit8Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!confirm("Reset Unit 8 answers?")) return;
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
    <article id="c1-u8-practice" className="c1-u2-practice c1-u3-practice">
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
            {exercise.letter === "C" || exercise.letter === "L" ? (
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
                      {exercise.type === "choice" && item.choices ? (
                        <ChoiceItem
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
  const splitter = letter === "L" ? /(\(\d+ [A-Z]+\) ___)/ : /(\(\d+\) ___)/;
  return (
    <div className="c1-u2-passage">
      {(exercise.passage ?? "").split(splitter).map((part, index) => {
        const match =
          letter === "L" ? part.match(/^\((\d+) ([A-Z]+)\) ___$/) : part.match(/^\((\d+)\) ___$/);
        if (!match) return <span key={index}>{formatPrompt(part)}</span>;
        const itemIndex = Number(match[1]) - 1;
        const item = exercise.items[itemIndex];
        const id = `${letter}-${itemIndex}`;
        const value = saved[id] ?? "";
        const correct = isCorrect(item, value);
        const cue = letter === "L" ? match[2] : undefined;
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

function ChoiceItem({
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
        <span>{item.prompt}</span>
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
