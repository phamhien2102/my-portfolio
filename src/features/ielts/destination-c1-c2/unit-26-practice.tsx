"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import { PairBankExercise } from "./pair-bank-exercise";
import "./course.css";

const storeKey = "destination-c1-c2:unit-26";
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
  categoryWords?: string[];
};
type ExerciseData = {
  letter: string;
  instruction: string;
  passage?: string;
  title?: string;
  type?:
    | "input"
    | "choice"
    | "circle"
    | "tick"
    | "tick-replace"
    | "transform"
    | "pair"
    | "matching"
    | "categories";
  items: Item[];
  bank?: string[];
  bankA?: string[];
  bankB?: string[];
};

const lBank = [
  "batteries",
  "end",
  "feet",
  "hair",
  "heart",
  "party",
  "potato",
  "spice",
  "time",
  "whim",
];

const matchLetters = ["A", "B", "C", "D", "E", "F", "G", "H"];
const tickYes = ["✓", "✔", "tick", "yes"] as const;

const anceNouns = [
  "acceptance",
  "allowance",
  "annoyance",
  "appearance",
  "assistance",
  "attendance",
  "avoidance",
  "clearance",
  "disturbance",
  "endurance",
  "guidance",
  "ignorance",
  "inheritance",
  "insurance",
  "performance",
  "reassurance",
  "reliance",
  "resemblance",
  "resistance",
  "tolerance",
  "utterance",
];

const enceNouns = [
  "correspondence",
  "dependence",
  "difference",
  "existence",
  "insistence",
  "interference",
  "occurrence",
  "persistence",
  "reference",
];

const exercises: ExerciseData[] = [
  {
    letter: "A",
    type: "choice",
    instruction: "Choose the correct answer.",
    items: [
      {
        prompt:
          "Although she would have preferred to carry on working, my mum ___ her career in order to have children.",
        choices: ["A devoted", "B repealed", "C sacrificed", "D abolished"],
        answers: ["C"],
      },
      {
        prompt: "I find the offer quite ___, but I think I'd rather study at Oxford.",
        choices: ["A tempting", "B desirous", "C inclined", "D envious"],
        answers: ["A"],
      },
      {
        prompt:
          "I don't normally like noisy clubs, but I had a sudden ___ to see what the Blue Parrot was like.",
        choices: ["A force", "B motive", "C pressure", "D impulse"],
        answers: ["D"],
      },
      {
        prompt: "Jerry loves snowboarding so much that it's almost like a drug ___.",
        choices: ["A passion", "B obsession", "C addiction", "D requirement"],
        answers: ["C"],
      },
      {
        prompt: "I don't want to do the course in applied statistics, but it's ___.",
        choices: ["A compulsory", "B inevitable", "C bound", "D indecisive"],
        answers: ["A"],
      },
      {
        prompt: "Don't worry about me – I'm quite ___ to sit here and wait for you to come back.",
        choices: ["A ecstatic", "B delighted", "C joyful", "D content"],
        answers: ["D"],
      },
      {
        prompt: "When I was pregnant, I often got a sudden ___ for tinned sardines.",
        choices: ["A preference", "B craving", "C envy", "D greed"],
        answers: ["B"],
      },
      {
        prompt:
          "Thank you for thinking of us, but I'm afraid we're going to have to ___ your kind invitation.",
        choices: ["A decline", "B deny", "C condemn", "D reject"],
        answers: ["A"],
      },
      {
        prompt: "I've never seen anyone so ___ to their job as Philip is.",
        choices: ["A eager", "B keen", "C dedicated", "D interested"],
        answers: ["C"],
      },
      {
        prompt: "Why do you have such a ___ with model railways?",
        choices: ["A desire", "B fascination", "C love", "D preference"],
        answers: ["B"],
      },
      {
        prompt:
          "I wish you would stop wasting so much time on computer games and do something a little more ___.",
        choices: ["A welcome", "B enviable", "C feasible", "D worthwhile"],
        answers: ["D"],
      },
      {
        prompt: "Olivia has always ___ to return to the country she was born in.",
        choices: ["A favoured", "B yearned", "C urged", "D inclined"],
        answers: ["B"],
      },
    ],
  },
  {
    letter: "B",
    instruction: "Complete using the correct form of the words in the box.",
    bank: [
      "adore",
      "appeal",
      "bear",
      "delight",
      "differentiate",
      "fancy",
      "favour",
      "praise",
      "resolve",
      "strive",
      "urge",
      "welcome",
    ],
    items: [
      {
        prompt: "Trisha suggested going to Indonesia, but the idea didn't really ___ to me.",
        answers: ["appeal"],
      },
      {
        prompt:
          "Young children seem to ___ in showing things they've made at school to their parents.",
        answers: ["delight"],
      },
      {
        prompt: "Francis obviously ___ his three children and will do anything for them.",
        answers: ["adores"],
      },
      {
        prompt: "I think I just ___ getting a DVD and staying in tonight.",
        answers: ["fancy"],
      },
      {
        prompt: "The firefighters ___ Mrs Collins for her quick thinking when the fire broke out.",
        answers: ["praised"],
      },
      {
        prompt: "We would ___ anyone who values personal freedom to vote against this proposal.",
        answers: ["urge"],
      },
      {
        prompt:
          "The Prime Minister ___ the suggestion from the leader of the opposition and said that the government would consider it carefully.",
        answers: ["welcomed"],
      },
      {
        prompt: "I don't know how Liz can ___ to work at that place.",
        answers: ["bear"],
      },
      {
        prompt: "It's important to have clear goals to ___ towards.",
        answers: ["strive"],
      },
      {
        prompt:
          "Parents should try to treat all their children equally and not ___ one over another.",
        answers: ["favour", "favor"],
      },
      {
        prompt:
          "It's quite easy to ___ between margarine and butter because butter has a creamier taste.",
        answers: ["differentiate"],
      },
      {
        prompt:
          "The Board of Directors has ___ to increase sales by at least 20% over the coming year.",
        answers: ["resolved"],
      },
    ],
  },
  {
    letter: "C",
    type: "circle",
    instruction: "Circle the correct word.",
    items: [
      {
        prompt: "Share your chocolate with your brother and don't be so greedy / obsessed.",
        answers: ["greedy"],
        choices: ["greedy", "obsessed"],
      },
      {
        prompt:
          "Claudia's completely greedy / obsessed with Jack and doesn't talk about anything else these days.",
        answers: ["obsessed"],
        choices: ["greedy", "obsessed"],
      },
      {
        prompt:
          "I smiled in anticipation / aspiration as the waiter brought the desserts to our table.",
        answers: ["anticipation"],
        choices: ["anticipation", "aspiration"],
      },
      {
        prompt: "Joining the Air Force has always been an anticipation / aspiration of mine.",
        answers: ["aspiration"],
        choices: ["anticipation", "aspiration"],
      },
      {
        prompt:
          "These two day trips are included in the price of the tour, while the third is arbitrary / optional and costs 50 euros extra.",
        answers: ["optional"],
        choices: ["arbitrary", "optional"],
      },
      {
        prompt:
          "We don't have any information about the hotels, so we'll just have to make an arbitrary / optional decision.",
        answers: ["arbitrary"],
        choices: ["arbitrary", "optional"],
      },
      {
        prompt: "If you look at Madeleine's house, it's obvious she has a lot of liking / taste.",
        answers: ["taste"],
        choices: ["liking", "taste"],
      },
      {
        prompt: "I've always had a liking / taste for Naomi, ever since she moved in next door.",
        answers: ["liking"],
        choices: ["liking", "taste"],
      },
      {
        prompt:
          "Life in this small town is really quite mediocre / mundane and I can't wait to move to the big city.",
        answers: ["mundane"],
        choices: ["mediocre", "mundane"],
      },
      {
        prompt:
          "I thought her latest book was mediocre / mundane compared to the others, which I really enjoyed.",
        answers: ["mediocre"],
        choices: ["mediocre", "mundane"],
      },
      {
        prompt:
          "Eva got everything she had ever envied / desired when she married a rich businessman.",
        answers: ["desired"],
        choices: ["envied", "desired"],
      },
      {
        prompt:
          "I envy / desire people who can just walk into a room full of strangers and feel at home.",
        answers: ["envy"],
        choices: ["envy", "desire"],
      },
    ],
  },
  {
    letter: "D",
    type: "tick-replace",
    instruction:
      "If the word in bold is correct, put a tick. If it is incorrect, replace it with one of the words in bold from the other sentences.",
    items: [
      {
        prompt: "It should be quite a **sedentary** event, so don't dress up too much.",
        answers: ["casual"],
      },
      {
        prompt: "Without enough leisure time, people begin to suffer from stress and **solitude**.",
        answers: ["fatigue"],
      },
      {
        prompt: "I get 25 days a year **venue**, which is probably about average.",
        answers: ["leave"],
      },
      {
        prompt: "The new Arts Centre should be a great **outing** for concerts.",
        answers: ["venue"],
      },
      {
        prompt: "Last time I had a day off, we went on a family **lifestyle** to the beach.",
        answers: ["outing"],
      },
      {
        prompt:
          "Kids just wouldn't fit in with my **fatigue**, so I don't plan to have any at the moment.",
        answers: ["lifestyle"],
      },
      {
        prompt:
          "I like to be quite active when I've got time off because my job is quite **absorbing**.",
        answers: ["sedentary"],
      },
      {
        prompt: "I find nothing so relaxing as reading a really **casual** book.",
        answers: ["absorbing"],
      },
      {
        prompt: "Work's so **tedious** that I can't wait to meet my friends in the evening.",
        answers: [...tickYes],
      },
      {
        prompt:
          "The most relaxing things about getting away to the mountains are the peace and **leave**.",
        answers: ["solitude"],
      },
    ],
  },
  {
    letter: "E",
    instruction: "Complete using the correct form of the words in the box.",
    bank: [
      "exhilarating",
      "idle",
      "indulge",
      "pastime",
      "pursue",
      "recreation",
      "respite",
      "socialise",
      "trivial",
      "unwind",
    ],
    title: "The beginnings of modern leisure",
    passage:
      "During the first half of the nineteenth century, more and more people were employed in factories, working 14- or 15-hour days that left them little time for hobbies, sport or any other form of (1) ___ and meant they weren't able to (2) ___ with friends. A key breakthrough in Britain came with the Ten Hour Act (1847), which limited the working day and ensured that workers got some (3) ___ from their jobs. People now had at least some time to (4) ___ from work at the end of the day and (5) ___ themselves. Not everyone approved. Many members of the middle class hated the idea of the workers being (6) ___ and believed that they would waste their time on (7) ___ matters instead of (8) ___ productive activities, such as education or going to church. The workers, however, found the new freedom (9) ___ and threw themselves into new (10) ___ with enthusiasm.",
    items: [
      { prompt: "1", answers: ["recreation"] },
      { prompt: "2", answers: ["socialise", "socialize"] },
      { prompt: "3", answers: ["respite"] },
      { prompt: "4", answers: ["unwind"] },
      { prompt: "5", answers: ["indulge"] },
      { prompt: "6", answers: ["idle"] },
      { prompt: "7", answers: ["trivial"] },
      { prompt: "8", answers: ["pursuing"] },
      { prompt: "9", answers: ["exhilarating"] },
      { prompt: "10", answers: ["pastimes"] },
    ],
  },
  {
    letter: "F",
    type: "matching",
    instruction: "Match to make sentences.",
    bank: [
      "A in some fantastic areas of natural beauty.",
      "B for active pastimes; I much prefer reading.",
      "C about with all the equipment all day.",
      "D a whole month off and just travel.",
      "E out with friends in the town centre.",
      "F out good spots to go windsurfing.",
      "G around fishing or my other main hobby, water polo.",
      "H up a few songs after just a couple of lessons on the guitar.",
    ],
    items: [
      {
        prompt: "I suppose I spend a lot of time just hanging ...",
        answers: ["E"],
        choices: matchLetters,
      },
      {
        prompt: "The best thing about camping is just messing ...",
        answers: ["C"],
        choices: matchLetters,
      },
      {
        prompt: "Since I'm self-employed, I'm able to take ...",
        answers: ["D"],
        choices: matchLetters,
      },
      {
        prompt: "Drew spends a lot of time seeking ...",
        answers: ["F"],
        choices: matchLetters,
      },
      {
        prompt: "Most of my leisure time seems to centre ...",
        answers: ["G"],
        choices: matchLetters,
      },
      {
        prompt: "The tour we're going on next week takes ...",
        answers: ["A"],
        choices: matchLetters,
      },
      {
        prompt: "I'm not one of those people who go in ...",
        answers: ["B"],
        choices: matchLetters,
      },
      {
        prompt: "With a bit of practice, I picked ...",
        answers: ["H"],
        choices: matchLetters,
      },
    ],
  },
  {
    letter: "G",
    instruction:
      "Complete using a phrasal verb with a word from box A in the right form and a word from box B. You need to use one word from box B more than once.",
    bankA: ["get", "go", "grow", "keep", "laze", "put", "take", "warm"],
    bankB: ["around", "in", "into", "off", "on", "out", "up"],
    items: [
      {
        prompt: "I don't have much money these days, so it's hard to ___ my music collection.",
        answers: ["keep up"],
      },
      {
        prompt: "If you're ___ Amanda ___ this weekend, why don't you go to the Popwave festival?",
        answers: ["taking", "out"],
        blanks: 2,
      },
      {
        prompt: "I didn't like this CD at first, but now I'm really ___ it.",
        answers: ["getting into"],
      },
      {
        prompt: "Carl and I just spent the whole day ___ listening to music.",
        answers: ["lazing around"],
      },
      {
        prompt: "I'm still not sure about this track, but I think it's starting to ___ me.",
        answers: ["grow on"],
      },
      {
        prompt: "Before the concert started, we could hear the band ___ off stage.",
        answers: ["warming up"],
      },
      {
        prompt: "I used to love this band, but I've ___ them since the lead singer left.",
        answers: ["gone off"],
      },
      {
        prompt:
          "You can tell they've ___ a lot of hard work when you listen to their latest album.",
        answers: ["put in"],
      },
    ],
  },
  {
    letter: "H",
    type: "tick",
    instruction:
      "The phrasal verb *get into* has a meaning connected to the idea of becoming involved in an activity or situation. Tick the sentences where the phrasal verb has a meaning connected to a similar idea.",
    items: [
      {
        prompt: "I love watching TV, but it does bite into my free time.",
        answers: [""],
        tick: false,
      },
      {
        prompt: "Jordan was relieved when she finally broke into the music business.",
        answers: [...tickYes],
        tick: true,
      },
      {
        prompt:
          "When you're flying a model aeroplane, the important thing is not to crash into anything!",
        answers: [""],
        tick: false,
      },
      {
        prompt:
          "The council have entered into discussions on building a new sports centre in town.",
        answers: [...tickYes],
        tick: true,
      },
      {
        prompt:
          "To access the online games network, key your username and password into the box below.",
        answers: [""],
        tick: false,
      },
      {
        prompt: "Think carefully before you rush into such a long-term agreement.",
        answers: [...tickYes],
        tick: true,
      },
      {
        prompt: "Kelly launched into a detailed account of her plans for the summer.",
        answers: [...tickYes],
        tick: true,
      },
      {
        prompt: "Pete is always taking up new hobbies and he really throws himself into them.",
        answers: [...tickYes],
        tick: true,
      },
    ],
  },
  {
    letter: "I",
    instruction:
      "One word in each sentence is incorrect. Underline the incorrect word and write the correct word.",
    items: [
      {
        prompt:
          "It's the boss's birthday next Wednesday, and there's a rumour we might be **taken** the day off.",
        answers: ["given"],
      },
      {
        prompt: "I know you'd rather I took up a sport, but it's not your choice to **do**.",
        answers: ["make"],
      },
      {
        prompt:
          "Some of the courses are compulsory, so we can't just pick and **select** whatever we like.",
        answers: ["choose"],
      },
      {
        prompt: "If you won't give me a pay rise, then I shall have to **think** my options.",
        answers: ["consider"],
      },
      {
        prompt: "The council said they had no option **apart** to close the sports centre.",
        answers: ["but", "except"],
      },
      {
        prompt: "Angela travels a lot and is only **very** eager to experience new places.",
        answers: ["too"],
      },
      {
        prompt: "Jake's been practising **as** mad to impress the others in the band.",
        answers: ["like"],
      },
      {
        prompt: "I can't believe the judge just let the accused **be** free like that.",
        answers: ["go"],
      },
      {
        prompt: "I've decided in favour **for** joining the local swimming team.",
        answers: ["of"],
      },
      {
        prompt:
          "You should plan things more carefully and not just act **with** impulse all the time.",
        answers: ["on"],
      },
    ],
  },
  {
    letter: "J",
    type: "circle",
    instruction: "Circle the correct word.",
    title: "The future of leisure",
    items: [
      {
        prompt:
          "There is no doubt technology and shorter working hours have got / let / set people free to enjoy their leisure time more than ever before.",
        answers: ["set"],
        choices: ["got", "let", "set"],
      },
      {
        prompt:
          "Many people do / have / make the leisure to pursue hobbies and other activities they prefer to the work routine.",
        answers: ["have"],
        choices: ["do", "have", "make"],
      },
      {
        prompt:
          "Many people have the leisure to pursue hobbies and other activities they like / prefer / want to the work routine.",
        answers: ["prefer"],
        choices: ["like", "prefer", "want"],
      },
      {
        prompt: "What leisure activities will people choose / decide / opt for in the future?",
        answers: ["opt"],
        choices: ["choose", "decide", "opt"],
      },
      {
        prompt: "We can expect to see increased personal choice / decision / option.",
        answers: ["choice"],
        choices: ["choice", "decision", "option"],
      },
      {
        prompt: "The range of leisure actions / hobbies / pursuits will expand.",
        answers: ["pursuits"],
        choices: ["actions", "hobbies", "pursuits"],
      },
      {
        prompt:
          "People will have the decision / option / preference of following up an interest in almost any activity.",
        answers: ["option"],
        choices: ["decision", "option", "preference"],
      },
      {
        prompt:
          "Whether at home or at enjoyment / leisure / relaxation centres, there will be an ever-increasing need to provide for people at play.",
        answers: ["leisure"],
        choices: ["enjoyment", "leisure", "relaxation"],
      },
      {
        prompt:
          "Whether at home or at leisure centres, there will be an ever-increasing need to provide for people at play / recreation / rest.",
        answers: ["play"],
        choices: ["play", "recreation", "rest"],
      },
      {
        prompt:
          "If the future is not one of increased leisure, then it won't be for need / desire / want of demand.",
        answers: ["want"],
        choices: ["need", "desire", "want"],
      },
    ],
  },
  {
    letter: "K",
    instruction: "For each question, write one word which can be used in all three sentences.",
    items: [
      {
        prompt:
          "To our ___, the boss said that we could have an extra day off work.\nMartin always takes great ___ in talking to anyone about fishing.\nWhen Erin finally started to move downhill on the skis for the first time, she laughed in ___.",
        answers: ["delight"],
      },
      {
        prompt:
          "It's important that people feel they can exercise ___ over their leisure activities.\nYour fee is so late that I'm afraid we have no ___ but to cancel your membership.\nThe college offers a wide ___ of evening and weekend classes.",
        answers: ["choice"],
      },
      {
        prompt:
          "The local council should start a building programme to meet the ___ for leisure facilities.\nThe Mayor said he had no ___ of advice from people who didn't understand the situation.\nThis area is badly in ___ of financial investment.",
        answers: ["need"],
      },
      {
        prompt:
          "I had dried frog when I was in Korea, and I would describe the ___ as unforgettable.\nI thought that what you said to Erica was in very bad ___.\nYou might not like sushi the first time you try it – it's a bit of an acquired ___.",
        answers: ["taste"],
      },
      {
        prompt:
          "We're quite ___ for our son to go to Cambridge University when he finishes school.\nI enjoy team sports, like basketball and volleyball, and I'm especially ___ on football.\nMy parents have always taken a ___ interest in my hobbies.",
        answers: ["keen"],
      },
      {
        prompt:
          "I was a bit of a loner when I was younger and I spent a lot of time ___ by myself.\nThe government has been accused of ___ for time because it doesn't know what to do.\nLiam never learnt to read music, but he's capable of ___ practically anything by ear.",
        answers: ["playing"],
      },
      {
        prompt:
          "The headmaster was full of ___ for the school cricket team, who had won six matches in a row.\nThe police officers involved deserve ___ for their bravery in such a difficult situation.\nIf I read one more newspaper editorial in ___ of the Prime Minister I shall scream.",
        answers: ["praise"],
      },
      {
        prompt:
          "When we finally made it out of the forest, we decided to ___ before moving on.\nJust ___ your bike against the gate and come inside.\nYou can ___ assured that I will not stop until I find the person who damaged the school gym.",
        answers: ["rest"],
      },
    ],
  },
  {
    letter: "L",
    type: "pair",
    instruction: "Complete using the words in the box.",
    items: [
      {
        prompt: "Come and put your ___ up for five minutes and I'll make a cup of tea.",
        answers: ["feet"],
        pairBank: lBank,
      },
      {
        prompt: "Yes, let's go and let our ___ down a bit, shall we?",
        answers: ["hair"],
        pairBank: lBank,
      },
      {
        prompt: "Yes, he really is the life and soul of the ___.",
        answers: ["party"],
        pairBank: lBank,
      },
      {
        prompt: "Well, they do say that variety is the ___ of life.",
        answers: ["spice"],
        pairBank: lBank,
      },
      {
        prompt: "No. He really had his ___ set on playing for them.",
        answers: ["heart"],
        pairBank: lBank,
      },
      {
        prompt: "Well, I've been at a loose ___ since I finished the book I was reading.",
        answers: ["end"],
        pairBank: lBank,
      },
      {
        prompt: "No. I got to the travel agent's and just decided to go there on a ___.",
        answers: ["whim"],
        pairBank: lBank,
      },
      {
        prompt: "I guess I must have had a lot of ___ on my hands.",
        answers: ["time"],
        pairBank: lBank,
      },
      {
        prompt: "I think she's in danger of becoming a bit of a couch ___.",
        answers: ["potato"],
        pairBank: lBank,
      },
      {
        prompt: "I went away for a few days to recharge my ___.",
        answers: ["batteries"],
        pairBank: lBank,
      },
    ],
  },
  {
    letter: "M",
    instruction: "Complete the sentences by changing the form of the word in capitals.",
    items: [
      {
        prompt:
          "The cricket ground and the theatre make this a very ___ area to live in. (**DESIRE**)",
        answers: ["desirable"],
      },
      {
        prompt:
          "My family have always gone in for traditional country ___, such as hunting, shooting and fishing. (**PURSUE**)",
        answers: ["pursuits"],
      },
      {
        prompt:
          "What I like about Stravinsky's music is the ___ complexity, which has a powerful effect on the listener. (**RHYTHM**)",
        answers: ["rhythmic", "rhythmical"],
      },
      {
        prompt:
          "After ten matches, we had the ___ record of played ten, won none, lost ten. (**ENVY**)",
        answers: ["unenviable"],
      },
      {
        prompt:
          "I know you'd rather take your holiday in August, but when the boss is offering you extra days off, I don't think you can afford to be so ___. (**CHOOSE**)",
        answers: ["choosy"],
      },
      {
        prompt:
          "You don't need to be quite so ___ in your work, and you might find you enjoy it more if you take a little time off. (**ZEAL**)",
        answers: ["zealous"],
      },
      {
        prompt:
          "You don't have time to do all the sports you'd like to, so you're going to have to be a bit ___. (**SELECT**)",
        answers: ["selective"],
      },
      {
        prompt: "After dinner, we went for a ___ stroll along the seafront. (**LEISURE**)",
        answers: ["leisurely"],
      },
      {
        prompt:
          "We're only two weeks into the school holidays and already my children are ___. (**REST**)",
        answers: ["restless", "restive"],
      },
      {
        prompt:
          "I don't mind Annabel spending time on her computer, but playing this latest game has become almost an ___. (**OBSESS**)",
        answers: ["obsession"],
      },
    ],
  },
  {
    letter: "N",
    instruction: "Write a word formed from the words in the box in each gap.",
    bank: [
      "available",
      "do",
      "motive",
      "play",
      "prefer",
      "relax",
      "satisfy",
      "sport",
      "stimulate",
      "tend",
    ],
    title: "Get Active with Marlston Council",
    passage:
      "As a local resident, you may already be aware of Marlston Council's 'Get Active' campaign. We'd like to take this opportunity to remind you of the campaign and to give you some simple tips to help you and your family get active. * It's impossible to (1) ___ the importance of getting active as a family. We all have a (2) ___ to start off with good intentions and then lose our (3) ___. Playing and exercising together as a family can help you through those moments when you are (4) ___ with your progress. * Don't (5) ___ it. Start with gentle exercise and work up to something more strenuous. Whatever your (6) ___ activity, make sure that you're all comfortable doing it at that level. If necessary, switch to a more (7) ___ activity until you're all in better shape. * Children these days get a lot of (8) ___ from the fast-moving worlds of television, the Internet and computer games. Make sure you find an activity that they'll find fun. Contact Marlston Council to find out about the (9) ___ of facilities where you live. * Playing a sport together will teach your children about fair play, (10) ___ and working with others. But remember that it has to be fun or they'll soon lose interest.",
    items: [
      { prompt: "1", answers: ["overplay"] },
      { prompt: "2", answers: ["tendency"] },
      { prompt: "3", answers: ["motivation"] },
      { prompt: "4", answers: ["dissatisfied"] },
      { prompt: "5", answers: ["overdo"] },
      { prompt: "6", answers: ["preferred"] },
      { prompt: "7", answers: ["relaxing"] },
      { prompt: "8", answers: ["stimulation"] },
      { prompt: "9", answers: ["availability"] },
      { prompt: "10", answers: ["sportsmanship"] },
    ],
  },
  {
    letter: "O",
    type: "categories",
    instruction:
      "Some verbs form nouns using *-ence*, as in *preference*. Some form nouns using *-ance*. Put nouns formed from the following words in the correct category.",
    bank: [
      "accept",
      "allow",
      "annoy",
      "appear",
      "assist",
      "attend",
      "avoid",
      "clear",
      "correspond",
      "depend",
      "differ",
      "disturb",
      "endure",
      "exist",
      "guide",
      "ignore",
      "inherit",
      "insist",
      "insure",
      "interfere",
      "occur",
      "perform",
      "persist",
      "reassure",
      "refer",
      "rely",
      "resemble",
      "resist",
      "tolerate",
      "utter",
    ],
    items: [
      {
        prompt: "-ance",
        categoryWords: anceNouns,
        answers: anceNouns,
      },
      {
        prompt: "-ence",
        categoryWords: enceNouns,
        answers: enceNouns,
      },
    ],
  },
  {
    letter: "P",
    instruction: "Complete the sentences using words formed in exercise O.",
    items: [
      {
        prompt:
          "Do you think you could help me? I'm having real problems with this and I think I need some ___.",
        answers: ["assistance", "guidance"],
      },
      {
        prompt: "There's such a close ___ between Mikey and his father, don't you think?",
        answers: ["resemblance"],
      },
      {
        prompt:
          "I use the Internet quite a bit now for looking up information and I don't really use the ___ books on my shelves.",
        answers: ["reference"],
      },
      {
        prompt:
          "The head teacher was walking past the classroom door when she heard a loud ___ coming from inside.",
        answers: ["disturbance"],
      },
      {
        prompt: "You need to be really fit to be able to complete an ___ race like the marathon.",
        answers: ["endurance"],
      },
      {
        prompt:
          "You might feel like giving up, but keep practising and you'll be amazed at what a little ___ can achieve.",
        answers: ["persistence"],
      },
      {
        prompt: "This football team has a proud tradition and has been in ___ since 1890.",
        answers: ["existence"],
      },
      {
        prompt:
          "There was a lot of ___ from local people to the government's plans to knock down the stadium.",
        answers: ["resistance"],
      },
    ],
  },
];

const categoryHeadings: Record<string, string> = {
  A: "Topic vocabulary: Preference",
  D: "Topic vocabulary: Leisure activities",
  F: "Phrasal verbs",
  I: "Phrases, patterns and collocations",
  L: "Idioms",
  M: "Word formation",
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

function parseCategoryWords(value: string) {
  return value
    .split(/[\n,;/•]+/)
    .map((word) => normalise(word))
    .filter(Boolean);
}

function categoryCorrect(item: Item, value: string) {
  const expected = (item.categoryWords ?? item.answers).map((word) => normalise(word));
  const actual = parseCategoryWords(value);
  if (actual.length === 0) return false;
  const extrasOk = actual.every((word) => expected.includes(word));
  return expected.every((word) => actual.includes(word)) && extrasOk;
}

function isCorrect(item: Item, value: string) {
  if (item.tick !== undefined) {
    const ticked = isTickValue(value);
    return item.tick ? ticked : !ticked;
  }
  if (item.categoryWords) {
    return categoryCorrect(item, value);
  }
  if (item.blanks && item.blanks > 1) {
    const values = value.split("|");
    return item.answers.every((answer, index) => answersMatch(answer, values[index] ?? ""));
  }
  if (item.answers.includes("✓")) {
    return item.answers.some((answer) => answersMatch(answer, value));
  }
  return item.answers.some((answer) => answersMatch(answer, value));
}

export function Unit26Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!confirm("Reset Unit 26 answers?")) return;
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
    <article id="c1-u26-practice" className="c1-u2-practice c1-u3-practice">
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
            {exercise.letter === "E" || exercise.letter === "N" ? (
              <PassageGaps
                exercise={exercise}
                saved={saved}
                save={save}
                checked={Boolean(checked[exercise.letter])}
                revealed={Boolean(revealed[exercise.letter])}
              />
            ) : exercise.type === "categories" ? (
              <CategoriesExercise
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
                      ) : exercise.type === "matching" && item.choices ? (
                        <MatchingItem
                          id={id}
                          item={item}
                          value={value}
                          save={save}
                          isChecked={isChecked}
                          correct={correct}
                          revealed={Boolean(revealed[exercise.letter])}
                          letter={exercise.letter}
                          index={index}
                        />
                      ) : exercise.type === "choice" && item.choices ? (
                        <McqItem
                          id={id}
                          item={item}
                          value={value}
                          save={save}
                          isChecked={isChecked}
                          correct={correct}
                          revealed={Boolean(revealed[exercise.letter])}
                          letter={exercise.letter}
                          index={index}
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
                      ) : exercise.type === "tick-replace" ? (
                        <TickReplaceItem
                          id={id}
                          item={item}
                          value={value}
                          save={save}
                          isChecked={isChecked}
                          correct={correct}
                          revealed={Boolean(revealed[exercise.letter])}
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
  return (
    <div className="c1-u2-passage">
      {(exercise.passage ?? "").split(/(\(\d+\) ___)/).map((part, index) => {
        const match = part.match(/^\((\d+)\) ___$/);
        if (!match) return <span key={index}>{formatPrompt(part)}</span>;
        const itemIndex = Number(match[1]) - 1;
        const item = exercise.items[itemIndex];
        const id = `${letter}-${itemIndex}`;
        const value = saved[id] ?? "";
        const correct = isCorrect(item, value);
        return (
          <span className="c1-u2-passage-gap" key={index}>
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

function CategoriesExercise({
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
  return (
    <div className="c1-u2-categories">
      {exercise.items.map((item, index) => {
        const id = `${exercise.letter}-${index}`;
        const value = saved[id] ?? "";
        const correct = isCorrect(item, value);
        return (
          <div className="c1-u2-item" key={id}>
            <h4 className="c1-u2-category">{item.prompt}</h4>
            <textarea
              className="d1-workbook-field"
              rows={6}
              aria-label={`Exercise ${exercise.letter}, category ${item.prompt}`}
              value={value}
              placeholder="Write nouns, separated by commas or new lines"
              onChange={(event) => save(id, event.target.value)}
              data-result={
                checked ? (correct ? "correct" : value ? "incorrect" : "unanswered") : undefined
              }
            />
            {checked && (
              <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
            )}
            {revealed && (
              <span className="d1-workbook-solution">
                Answer: {(item.categoryWords ?? item.answers).join(", ")}
              </span>
            )}
          </div>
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
  const choicePattern = options
    .map((option) => option.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("\\s*/\\s*");
  const choicePair = new RegExp(choicePattern, "i");
  const [before, after = ""] = item.prompt.split(choicePair);
  return (
    <div className="c1-u2-choiceitem">
      <span className="c1-u2-prompt c1-inline-choice">
        {formatPrompt(before)}
        <span className="c1-inline-options" role="radiogroup" aria-label={`Answer for ${id}`}>
          {options.map((option, optionIndex) => {
            const isAnswer = item.answers.some(
              (accepted) => normalise(option) === normalise(accepted),
            );
            const selected = revealed ? isAnswer : normalise(value) === normalise(option);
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
                      revealed
                        ? isAnswer
                          ? "correct"
                          : undefined
                        : isChecked && selected
                          ? correct
                            ? "correct"
                            : "incorrect"
                          : undefined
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
      {isChecked && !revealed && (
        <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
      )}
    </div>
  );
}

function MatchingItem({
  id,
  item,
  value,
  save,
  isChecked,
  correct,
  revealed,
  letter,
  index,
}: {
  id: string;
  item: Item;
  value: string;
  save: (id: string, value: string) => void;
  isChecked: boolean;
  correct: boolean;
  revealed: boolean;
  letter: string;
  index: number;
}) {
  return (
    <div className="c1-u2-match">
      <span>{item.prompt}</span>
      <select
        aria-label={`Exercise ${letter}, item ${index + 1}`}
        value={value}
        onChange={(event) => save(id, event.target.value)}
        data-result={
          isChecked ? (correct ? "correct" : value ? "incorrect" : "unanswered") : undefined
        }
      >
        <option value="">Choose an ending</option>
        {item.choices?.map((choice) => (
          <option key={choice} value={choice}>
            {choice}
          </option>
        ))}
      </select>
      {isChecked && (
        <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
      )}
      {revealed && <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>}
    </div>
  );
}

function McqItem({
  id,
  item,
  value,
  save,
  isChecked,
  correct,
  revealed,
  letter,
  index,
}: {
  id: string;
  item: Item;
  value: string;
  save: (id: string, value: string) => void;
  isChecked: boolean;
  correct: boolean;
  revealed: boolean;
  letter: string;
  index: number;
}) {
  const parts = item.prompt.split("___");
  return (
    <div className="c1-u2-choiceitem">
      <span className="c1-u2-prompt">
        {parts.map((part, partIndex) => (
          <span key={partIndex}>
            {formatPrompt(part)}
            {partIndex < parts.length - 1 && (
              <select
                aria-label={`Exercise ${letter}, item ${index + 1}`}
                value={value}
                onChange={(event) => save(id, event.target.value)}
                data-result={
                  isChecked ? (correct ? "correct" : value ? "incorrect" : "unanswered") : undefined
                }
              >
                <option value="">choose</option>
                {item.choices?.map((choice) => {
                  const [optionLetter, ...words] = choice.split(" ");
                  return (
                    <option key={optionLetter} value={optionLetter}>
                      {optionLetter} {words.join(" ")}
                    </option>
                  );
                })}
              </select>
            )}
          </span>
        ))}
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

function TickReplaceItem({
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
  const isTick = ["✓", "✔", "tick"].includes(normalise(value));
  return (
    <div className="c1-u2-fieldrow">
      <span className="c1-u2-prompt">{formatPrompt(item.prompt)}</span>
      <input
        className="d1-workbook-field"
        aria-label={`Answer for ${id}`}
        value={value}
        onChange={(event) => save(id, event.target.value)}
        data-result={
          isChecked ? (correct ? "correct" : value ? "incorrect" : "unanswered") : undefined
        }
      />
      <button
        type="button"
        className="c1-u3-tick-button"
        aria-label={`Enter a tick for ${id}`}
        aria-pressed={isTick}
        onClick={() => save(id, isTick ? "" : "✓")}
      >
        ✓
      </button>
      {isChecked && (
        <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
      )}
      {revealed && (
        <span className="d1-workbook-solution">
          Answer: {item.answers[0] === "✓" ? "✓" : item.answers[0]}
        </span>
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
        {revealed && <span className="d1-workbook-solution">Answer: {answers.join(" / ")}</span>}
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
