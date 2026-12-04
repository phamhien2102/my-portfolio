"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import { PairBankExercise } from "./pair-bank-exercise";
import "./course.css";

const storeKey = "destination-c1-c2:unit-24";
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
  type?: "input" | "choice" | "circle" | "tick" | "transform" | "pair" | "matching";
  items: Item[];
  bank?: string[];
  bankA?: string[];
  bankB?: string[];
};

const aBank = [
  "attach",
  "comprise",
  "confront",
  "contradict",
  "correspond",
  "disputing",
  "distinguish",
  "exclude",
  "identify",
  "integrate",
  "involves",
  "liken",
  "merge",
  "negotiate",
];

const dBank = [
  "acquaintance",
  "citizen",
  "companion",
  "extrovert",
  "guardian",
  "introvert",
  "spouse",
  "stepmother",
];

const lBank = [
  "books",
  "flesh",
  "house",
  "human",
  "peas",
  "puts",
  "same",
  "see",
  "silver",
  "terms",
];

const tickYes = ["✓", "✔", "tick", "yes"] as const;

const exercises: ExerciseData[] = [
  {
    letter: "A",
    type: "pair",
    instruction: "Complete using the correct form of the words in the box.",
    items: [
      {
        prompt: "It's not easy to ___ between Nick and Rick because they're identical twins.",
        answers: ["distinguish"],
        pairBank: aBank,
      },
      {
        prompt: "Why do you always ___ me and say that what I'm saying isn't true?",
        answers: ["contradict"],
        pairBank: aBank,
      },
      {
        prompt:
          "I love mountaineering, and I suppose I would ___ it to the excitement of winning the lottery.",
        answers: ["liken"],
        pairBank: aBank,
      },
      {
        prompt: "One of the reasons we grow to love characters in films is that we ___ with them.",
        answers: ["identify"],
        pairBank: aBank,
      },
      {
        prompt: "You need to ___ the handle to the drawer using these screws.",
        answers: ["attach"],
        pairBank: aBank,
      },
      {
        prompt: "I wouldn't ___ the possibility that you could be completely wrong on this.",
        answers: ["exclude"],
        pairBank: aBank,
      },
      {
        prompt: "Your answer to the maths problem should be the same as mine, but they don't ___.",
        answers: ["correspond"],
        pairBank: aBank,
      },
      {
        prompt: "I'm going to ___ Roy about his behaviour because I think it's unacceptable.",
        answers: ["confront"],
        pairBank: aBank,
      },
      {
        prompt:
          "Don't you think that people who come to live in this country should ___ into our culture?",
        answers: ["integrate"],
        pairBank: aBank,
      },
      {
        prompt: "In some countries, children under 16 ___ the majority of the population.",
        answers: ["comprise"],
        pairBank: aBank,
      },
      {
        prompt:
          "They say the price for the house is two hundred thousand, but I'm sure they'll ___.",
        answers: ["negotiate"],
        pairBank: aBank,
      },
      {
        prompt: "I'm not ___ the facts – I just don't agree with your interpretation of them.",
        answers: ["disputing"],
        pairBank: aBank,
      },
      {
        prompt:
          "Our office is going to ___ with the one in the next town so some people will lose their jobs.",
        answers: ["merge"],
        pairBank: aBank,
      },
      {
        prompt: "Having a successful marriage ___ learning how to keep quiet at the right time.",
        answers: ["involves"],
        pairBank: aBank,
      },
    ],
  },
  {
    letter: "B",
    type: "choice",
    instruction: "Choose the correct answer.",
    items: [
      {
        prompt: "I couldn't believe it when Marcy accused me of ___ in her relationship with Joe.",
        choices: ["A intervening", "B interacting", "C interfering", "D intercepting"],
        answers: ["C"],
      },
      {
        prompt:
          "Do you think there might be a ___ between Angie's behaviour and the accident she had?",
        choices: ["A link", "B tie", "C bond", "D junction"],
        answers: ["A"],
      },
      {
        prompt: "Suddenly, I overheard Melissa and Alex talking about me in the ___ room.",
        choices: ["A attached", "B beside", "C near", "D adjacent"],
        answers: ["D"],
      },
      {
        prompt: "It's difficult to translate because there's no ___ for that word in English.",
        choices: ["A twin", "B clone", "C copy", "D equivalent"],
        answers: ["D"],
      },
      {
        prompt: "Andrea and Theresa are so different! You couldn't have two more ___ sisters.",
        choices: ["A dislike", "B contrasting", "C conflicting", "D distinguished"],
        answers: ["B"],
      },
      {
        prompt:
          "Keeping a relationship going is hard enough, without any ___ pressure from parents.",
        choices: ["A external", "B incoming", "C outward", "D outdoor"],
        answers: ["A"],
      },
      {
        prompt: "Having your heart broken is an ___ part of growing up.",
        choices: ["A inward", "B inset", "C integral", "D internal"],
        answers: ["C"],
      },
      {
        prompt: "Getting divorced was a ___ decision, so I don't blame my ex-wife.",
        choices: ["A relative", "B related", "C cooperative", "D joint"],
        answers: ["D"],
      },
      {
        prompt: "But what you're saying now isn't ___ with what you said last week.",
        choices: ["A coherent", "B consistent", "C confirmed", "D continuous"],
        answers: ["B"],
      },
      {
        prompt: "You have to go through a number of ___ stages before you become an expert.",
        choices: ["A medium", "B average", "C moderate", "D intermediate"],
        answers: ["D"],
      },
      {
        prompt: "There's no ___ between Gary and Mark, even though they are brothers.",
        choices: ["A resemblance", "B appearance", "C correspondence", "D reflection"],
        answers: ["A"],
      },
      {
        prompt:
          "There's no reason why people of different races can't ___ quite peacefully together.",
        choices: ["A endure", "B be", "C inhabit", "D coexist"],
        answers: ["D"],
      },
    ],
  },
  {
    letter: "C",
    instruction: "Complete using the correct form of the words in the box.",
    bank: [
      "bond",
      "compatible",
      "compromise",
      "conflict",
      "cooperate",
      "diverse",
      "divorce",
      "intimate",
      "mutual",
      "relative",
    ],
    title: "Relate",
    passage:
      "When people are in (1) ___ , it can often help to talk to someone outside the relationship. When the (2) ___ that holds people together weakens and arguments break out, the (3) ___ calm of a counsellor's office can make a big difference. Relate is a registered charity in the UK that exists to give advice to couples. It started life as the Marriage Guidance Council in 1943 and was founded by Dr Herbert Gray, who was concerned at the increase in (4) ___ . They have dealt with a (5) ___ range of problems over the years, from couples who feel that their personalities aren't (6) ___ to couples who have problems being (7) ___ with each other. Getting people to (8) ___ with each other on rebuilding the relationship and encouraging (9) ___ respect often helps. Often, people need to learn that they can't have exactly what they want and that (10) ___ is necessary.",
    items: [
      { prompt: "1", answers: ["conflict"] },
      { prompt: "2", answers: ["bond"] },
      { prompt: "3", answers: ["relative"] },
      { prompt: "4", answers: ["divorce"] },
      { prompt: "5", answers: ["diverse"] },
      { prompt: "6", answers: ["compatible"] },
      { prompt: "7", answers: ["intimate"] },
      { prompt: "8", answers: ["cooperate"] },
      { prompt: "9", answers: ["mutual"] },
      { prompt: "10", answers: ["compromise"] },
    ],
  },
  {
    letter: "D",
    type: "pair",
    instruction: "Complete using the words in the box.",
    items: [
      {
        prompt:
          "I don't know Tony that well. We see each other on the way to work, and we always say hello. I wouldn't call him a friend, more of a/an ___, really.",
        answers: ["acquaintance"],
        pairBank: dBank,
      },
      {
        prompt:
          "I don't get on that well with my ___. Since my parents got divorced and Dad married her, things haven't exactly been peaceful in our house.",
        answers: ["stepmother"],
        pairBank: dBank,
      },
      {
        prompt:
          "Everyone who wants to go on the school trip needs to bring their form into class tomorrow. And remember that you have to get your legal ___ to sign it, giving you permission to go.",
        answers: ["guardian"],
        pairBank: dBank,
      },
      {
        prompt:
          "I suppose I'm something of a/an ___. I wouldn't exactly describe myself as sociable. I'm quite shy, really, and don't like meeting new people.",
        answers: ["introvert"],
        pairBank: dBank,
      },
      {
        prompt:
          "You need to write your full name at the top of the form. If you're married, write the name of your ___ in the space provided.",
        answers: ["spouse"],
        pairBank: dBank,
      },
      {
        prompt:
          "As I waited at the airport, I saw a rather strange-looking woman who didn't seem to have any luggage. Then I noticed her travelling ___, a small woman of a similar age with four suitcases.",
        answers: ["companion"],
        pairBank: dBank,
      },
      {
        prompt:
          "Guy's a real ___. He'll chat to anybody. He always seems to get into conversation wherever we go and everyone seems to find him charming.",
        answers: ["extrovert"],
        pairBank: dBank,
      },
      {
        prompt:
          "When my grandfather arrived in the States, he wanted to become an American ___ as soon as he could. It was very important to him to feel that he belonged here.",
        answers: ["citizen"],
        pairBank: dBank,
      },
    ],
  },
  {
    letter: "E",
    type: "circle",
    instruction: "Circle the correct word.",
    items: [
      {
        prompt:
          "I do empathise / sympathise with Kim, but I can't say I really understand what she's going through.",
        answers: ["sympathise", "sympathize"],
        choices: ["empathise", "sympathise"],
      },
      {
        prompt:
          "I understand you're trying to be kind, but I don't think you can really empathise / sympathise with me when you haven't experienced anything similar.",
        answers: ["empathise", "empathize"],
        choices: ["empathise", "sympathise"],
      },
      {
        prompt:
          "My parents often adopted / fostered children for a few months when I was young and they must have looked after about 50 youngsters altogether.",
        answers: ["fostered"],
        choices: ["adopted", "fostered"],
      },
      {
        prompt:
          "I was adopted / fostered by Frank and Mavis when I was just six weeks old, so they're the only parents I've ever known.",
        answers: ["adopted"],
        choices: ["adopted", "fostered"],
      },
      {
        prompt:
          "To some people, it's very important not to be different from their partners / peers and to fit in with the group.",
        answers: ["peers"],
        choices: ["partners", "peers"],
      },
      {
        prompt:
          "I thought it strange that the invitation didn't say that partners / peers were invited.",
        answers: ["partners"],
        choices: ["partners", "peers"],
      },
      {
        prompt:
          "It was a real blow when Jim lost his job because he's got a large number of dependants / siblings, including three children and a mother-in-law.",
        answers: ["dependants", "dependents"],
        choices: ["dependants", "siblings"],
      },
      {
        prompt: "I never really got on with any of my dependants / siblings as I was growing up.",
        answers: ["siblings"],
        choices: ["dependants", "siblings"],
      },
      {
        prompt: "My ancestor / predecessor in the job left things in a real mess.",
        answers: ["predecessor"],
        choices: ["ancestor", "predecessor"],
      },
      {
        prompt:
          "The family home was built by a/an ancestor / predecessor of mine and six generations of Barretts have lived in it since then.",
        answers: ["ancestor", "an ancestor"],
        choices: ["ancestor", "predecessor"],
      },
      {
        prompt:
          "I have decided to leave the company, but I'm sure my descendant / successor will carry on the good work.",
        answers: ["successor"],
        choices: ["descendant", "successor"],
      },
      {
        prompt:
          "You won't believe me, but I'm a descendant / successor of Isaac Newton, although I don't share the same name.",
        answers: ["descendant"],
        choices: ["descendant", "successor"],
      },
    ],
  },
  {
    letter: "F",
    instruction: "Write one word in each gap.",
    items: [
      {
        prompt: "I haven't seen much of Cameron since he and Nicola broke ___.",
        answers: ["up"],
      },
      {
        prompt: "She really loves him and is determined not to let anything come ___ them.",
        answers: ["between"],
      },
      {
        prompt: "Why don't we meet ___ here again on the 12th, when I get back from Germany?",
        answers: ["up"],
      },
      {
        prompt: "I didn't take ___ my stepbrother at first, but after a while we grew closer.",
        answers: ["to"],
      },
      {
        prompt:
          "We should bring everyone ___ and discuss what we're going to do for Grandpa's 80th birthday.",
        answers: ["together"],
      },
      {
        prompt:
          "Being given some responsibility really brought ___ a side of Lindsay's character I hadn't seen before.",
        answers: ["out"],
      },
      {
        prompt: "I'd like to ask Melanie ___ on a date, but I'm afraid of being rejected.",
        answers: ["out"],
      },
      {
        prompt:
          "I had a row with Elizabeth and it just cancelled ___ all the effort I'd put into getting her to like me.",
        answers: ["out"],
      },
    ],
  },
  {
    letter: "G",
    instruction:
      "Complete using a phrasal verb with a word from box A in the right form and a word from box B.",
    bankA: ["answer", "bump", "crowd", "go", "open", "pick", "sound", "take"],
    bankB: ["after", "around", "back", "into", "on", "out", "together", "up"],
    items: [
      {
        prompt: "Guess who I ___ in town. Our old physics teacher, Mr Watson.",
        answers: ["bumped into"],
      },
      {
        prompt: "After I got to know Ben a bit better, he started to ___ about his feelings.",
        answers: ["open up"],
      },
      {
        prompt: "The jeans and the top are both fine on their own, but they don't really ___.",
        answers: ["go together"],
      },
      {
        prompt: "Don't ___ the other children in your class just because you're bigger than them.",
        answers: ["pick on"],
      },
      {
        prompt:
          "I wish you would just do as you're told and not ___ every time I ask you to do something.",
        answers: ["answer back"],
      },
      {
        prompt: "You should ___ your parents ___ and see what they think of your plan.",
        answers: ["sound", "out"],
        blanks: 2,
      },
      {
        prompt:
          "When the woman fainted in the street, everyone ___ her but no one seemed to know what to do.",
        answers: ["crowded around"],
      },
      {
        prompt:
          "Michael really ___ his grandfather, doesn't he? They've both got the same red hair.",
        answers: ["takes after"],
      },
    ],
  },
  {
    letter: "H",
    instruction:
      "Some phrasal verbs with *back*, such as *answer back*, have meanings connected to 'responding to other people'. Complete the sentences using the words in the box in the correct form.",
    bank: ["call", "fight", "fire", "get", "hit", "pay", "talk", "write"],
    items: [
      {
        prompt: "I'm not aggressive, but if someone attacks me, then I'll ___ back.",
        answers: ["fight", "hit"],
      },
      {
        prompt: "The Prime Minister ___ back at his critics and accused them of being biased.",
        answers: ["hit", "fought"],
      },
      {
        prompt: "Don't be surprised if you get into trouble for ___ back to the teacher.",
        answers: ["talking"],
      },
      {
        prompt: "The robber shot at the police, who ___ back.",
        answers: ["fired", "fought"],
      },
      {
        prompt: "Nigel rang and he wants you to ___ back as soon as you can.",
        answers: ["call"],
      },
      {
        prompt:
          "Read the e-mail from Carter Brothers and ___ back to them, explaining where their order is.",
        answers: ["write", "get"],
      },
      {
        prompt: "Lend me enough money for dinner and I'll ___ you back next week.",
        answers: ["pay"],
      },
      {
        prompt:
          "I've got a good plan to ___ back at Charlotte for all the trouble she's caused me.",
        answers: ["get"],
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
          "We didn't share the same **father** tongue, but we managed to communicate in English.",
        answers: ["mother"],
      },
      {
        prompt:
          "When my brother got married, my sister-in-law very quickly became one **from** the family.",
        answers: ["of"],
      },
      {
        prompt: "I sometimes find that **born** speakers of English speak a bit too fast for me.",
        answers: ["native"],
      },
      {
        prompt: "We need to get something for Mum and Dad's **marriage** anniversary next week.",
        answers: ["wedding"],
      },
      {
        prompt:
          "Since tomorrow's a **country** holiday, I thought we might drive up into the mountains.",
        answers: ["national"],
      },
      {
        prompt:
          "I got an e-mail yesterday from a **far** relative who's researching our family tree.",
        answers: ["distant"],
      },
      {
        prompt:
          "This maths problem should be **kid's** play to someone with as much talent as you.",
        answers: ["child's"],
      },
      {
        prompt: "She's not my biological aunt, but she's my aunt **with** marriage.",
        answers: ["by"],
      },
      {
        prompt:
          "Following the train crash, people concerned about their **liked** ones were given a special number to call.",
        answers: ["loved"],
      },
      {
        prompt: "The problem of child **misuse** is much bigger than you might think.",
        answers: ["abuse"],
      },
      {
        prompt:
          "It took me a long time to **do** friends with Justine, but it was worth it in the end.",
        answers: ["make"],
      },
      {
        prompt:
          "It's only **mankind** nature to want to settle down, get married and start a family.",
        answers: ["human"],
      },
    ],
  },
  {
    letter: "J",
    instruction: "Write one word in each gap.",
    title: "Arranged marriage",
    passage:
      "The usual western idea of marriage is that you meet someone, (1) ___ in love, and then decide to marry each other. For those born (2) ___ some cultures, however, marriage may have quite a different meaning. In an arranged marriage, it is the parents who choose the partner and it's possible (3) ___ the young person getting married not to meet their future bride or groom (4) ___ person until the day of the wedding. Indeed, a young person might be promised to another (5) ___ a child, many years before the wedding day. Amongst communities that practise arranged marriage, it's not unusual for a generation (6) ___ to open up between parents and children, with many young people refusing to accept an arranged marriage. However, if the partners treat each other (7) ___ respect and recognise that they are both (8) ___ equal value, there doesn't seem to be any real barrier to having a happy married life.",
    items: [
      { prompt: "1", answers: ["fall"] },
      { prompt: "2", answers: ["into"] },
      { prompt: "3", answers: ["for"] },
      { prompt: "4", answers: ["in"] },
      { prompt: "5", answers: ["as"] },
      { prompt: "6", answers: ["gap"] },
      { prompt: "7", answers: ["with"] },
      { prompt: "8", answers: ["of"] },
    ],
  },
  {
    letter: "K",
    instruction: "For each question, write one word which can be used in all three sentences.",
    items: [
      {
        prompt:
          "Oh, tell Carrie that I send my ___ when you see her.\nWhen my mum and dad met, my mum says it was ___ at first sight.\nMy ___ for travelling comes from the fact that we moved around a lot when I was young.",
        answers: ["love"],
      },
      {
        prompt:
          "One of the reasons why Damian and I get on so well is that we have a lot in ___.\nThe architect told us that it was ___ practice to start building before getting all the permits.\nThere are some words which are ___ to a number of the languages spoken in the area.",
        answers: ["common"],
      },
      {
        prompt:
          "I don't really see myself settling down any time in the ___ future.\nPeople came from ___ and far to attend the celebrity wedding of the year.\nWe just about managed to get to the airport on time, but it was a ___ thing.",
        answers: ["near"],
      },
      {
        prompt:
          "The two countries are similar with ___ to the divorce rates.\nOf course we argue, but I don't think we're any different from other couples in that ___.\nTodd lost a lot of people's ___ when they saw how he treats his wife.",
        answers: ["respect"],
      },
      {
        prompt:
          "One of the important ___ of the law is that it recognises the rights of unmarried partners.\nIn order to find the woman's missing husband, the police asked if he had any distinguishing ___.\nI was quite impressed by the safety ___ on Bill's new car.",
        answers: ["features"],
      },
      {
        prompt:
          "We ___ our son while he was at university so he didn't have to work while he was studying.\nMy father ___ Chelsea, and so did his father before him, so it was only natural that I would too.\nWhen I saw the results of the survey, I was quite surprised by the number of people who ___ the death penalty.",
        answers: ["supported"],
      },
    ],
  },
  {
    letter: "L",
    type: "pair",
    instruction: "Write one word in each gap.",
    items: [
      {
        prompt: "Vivian and I usually agree, but we're not always on the ___ wavelength.",
        answers: ["same"],
        pairBank: lBank,
      },
      {
        prompt: "I don't know Pauline that well, but I'm on good ___ with her sister.",
        answers: ["terms"],
        pairBank: lBank,
      },
      {
        prompt: "I know I made a mistake, but I'm only ___, after all.",
        answers: ["human"],
        pairBank: lBank,
      },
      {
        prompt: "My brother and Jack got on like a ___ on fire when they first met.",
        answers: ["house"],
        pairBank: lBank,
      },
      {
        prompt: "It's a shame to fall out so badly with your own ___ and blood.",
        answers: ["flesh"],
        pairBank: lBank,
      },
      {
        prompt: "Life's very easy for you. You were born with a ___ spoon in your mouth.",
        answers: ["silver"],
        pairBank: lBank,
      },
      {
        prompt: "Jill and Emily are so alike. They're like two ___ in a pod.",
        answers: ["peas"],
        pairBank: lBank,
      },
      {
        prompt: "I don't think we're ever going to ___ eye to eye on this issue.",
        answers: ["see"],
        pairBank: lBank,
      },
      {
        prompt:
          "When something like that happens, it certainly ___ your own problems in perspective.",
        answers: ["puts"],
        pairBank: lBank,
      },
      {
        prompt: "I'm avoiding Mr Hunter because I think I'm in his bad ___.",
        answers: ["books"],
        pairBank: lBank,
      },
    ],
  },
  {
    letter: "M",
    instruction: "Complete the sentences by changing the form of the word in capitals.",
    items: [
      {
        prompt: "Theo and his brother are always together. They're completely ___. (**SEPARATE**)",
        answers: ["inseparable"],
      },
      {
        prompt: "It's very ___ of you to notice that Sean's not his usual self. (**PERCEIVE**)",
        answers: ["perceptive"],
      },
      {
        prompt:
          "There was a long legal battle over the ___, but in the end I did get quite a bit of money. (**INHERIT**)",
        answers: ["inheritance"],
      },
      {
        prompt:
          "I think saying that all black people are lazy is a very ___ remark, to be honest. (**RACE**)",
        answers: ["racist"],
      },
      {
        prompt:
          "Despite his ___ lack of concern, I think Gabriel really does care what other people think of him. (**APPEAR**)",
        answers: ["apparent"],
      },
      {
        prompt:
          "Don't feel that you're being ___ to Sharon if you tell me what's bothering you about her. (**LOYAL**)",
        answers: ["disloyal"],
      },
      {
        prompt: "James got into trouble for ___ a police officer. (**PERSON**)",
        answers: ["impersonating"],
      },
      {
        prompt:
          "If you have any complaints about a neighbour, take them to your residents' ___, where they should be able to advise you further. (**ASSOCIATE**)",
        answers: ["association"],
      },
      {
        prompt: "Marvin used to be quite wild, but he's ___ calm these days. (**RELATE**)",
        answers: ["relatively"],
      },
      {
        prompt:
          "According to Lionel, losing his job and then getting divorced were ___, but I think there's probably a link. (**CONNECT**)",
        answers: ["unconnected"],
      },
      {
        prompt: "Young animals very quickly form a strong ___ to their mothers. (**ATTACH**)",
        answers: ["attachment"],
      },
      {
        prompt:
          "What I don't like about school uniform is that it completely destroys all ___. (**INDIVIDUAL**)",
        answers: ["individuality"],
      },
    ],
  },
  {
    letter: "N",
    instruction: "Use the word given in capitals to form a word that fits in the space.",
    title: "Becoming a parent",
    passage:
      "Very little in our lives prepares us for (1 PARENT) ___ . Suddenly, your life is turned upside down and all sorts of (2 FAMILIAR) ___ demands are placed on you. How we ourselves were treated by our parents in our (3 YOUNG) ___ can have an (4 APPRECIATE) ___ effect on who we become as parents. Our own (5 OBSERVE) ___ of how our parents responded to us creates a model of parenting that is (6 INTIMATE) ___ connected to the kind of parents we become. It's not uncommon for people to show the same child-rearing (7 CHARACTER) ___ as their own parents. If your father was an (8 SYMPATHY) ___ figure who always seemed too busy to care about how you felt, then there's a chance you will repeat the same behaviour. If your mother was utterly (9 SELF) ___ in her devotion to her children, there's a chance that you too will be equally giving and do all that is (10 HUMAN) ___ possible for your offspring.",
    items: [
      { prompt: "1", answers: ["parenthood", "parenting"] },
      { prompt: "2", answers: ["unfamiliar"] },
      { prompt: "3", answers: ["youth"] },
      { prompt: "4", answers: ["appreciable"] },
      { prompt: "5", answers: ["observation", "observations"] },
      { prompt: "6", answers: ["intimately"] },
      { prompt: "7", answers: ["characteristics"] },
      { prompt: "8", answers: ["unsympathetic"] },
      { prompt: "9", answers: ["selfless"] },
      { prompt: "10", answers: ["humanly"] },
    ],
  },
  {
    letter: "O",
    type: "tick",
    instruction:
      "The prefix *re-*, as in *reappear*, can go before verbs, nouns and adjectives to mean 'again'. Tick the words below which can form words using *re-*.",
    items: [
      { prompt: "arrange", answers: [...tickYes], tick: true },
      { prompt: "build", answers: [...tickYes], tick: true },
      { prompt: "consider", answers: [...tickYes], tick: true },
      { prompt: "count", answers: [...tickYes], tick: true },
      { prompt: "create", answers: [...tickYes], tick: true },
      { prompt: "cycle", answers: [...tickYes], tick: true },
      { prompt: "develop", answers: [...tickYes], tick: true },
      { prompt: "dial", answers: [...tickYes], tick: true },
      { prompt: "do", answers: [...tickYes], tick: true },
      { prompt: "fill", answers: [...tickYes], tick: true },
      { prompt: "fresh", answers: [...tickYes], tick: true },
      { prompt: "heat", answers: [...tickYes], tick: true },
      { prompt: "join", answers: [...tickYes], tick: true },
      { prompt: "new", answers: [...tickYes], tick: true },
      { prompt: "pass", answers: [""], tick: false },
      { prompt: "print", answers: [...tickYes], tick: true },
      { prompt: "produce", answers: [...tickYes], tick: true },
      { prompt: "say", answers: [""], tick: false },
      { prompt: "think", answers: [...tickYes], tick: true },
      { prompt: "train", answers: [...tickYes], tick: true },
      { prompt: "trial", answers: [...tickYes], tick: true },
      { prompt: "use", answers: [...tickYes], tick: true },
      { prompt: "worry", answers: [""], tick: false },
      { prompt: "write", answers: [...tickYes], tick: true },
    ],
  },
  {
    letter: "P",
    instruction: "Complete the sentences using words formed in exercise O in the correct form.",
    items: [
      {
        prompt: "I'm beginning to ___ my plans for the future.",
        answers: ["reconsider", "rethink"],
      },
      {
        prompt: "Why don't you ___ the soup in the microwave?",
        answers: ["reheat"],
      },
      {
        prompt: "Don't forget to ___ your passport, or you won't be able to come on holiday!",
        answers: ["renew"],
      },
      {
        prompt: "You've spilt coffee on my notebook! Now I'm going to have to ___ my whole essay!",
        answers: ["redo", "rewrite"],
      },
      {
        prompt: "When my mum lost her job, she decided to ___ as an engineer.",
        answers: ["retrain"],
      },
      {
        prompt: "Empty that bit of Coke down the sink and then you can ___ the bottle with water.",
        answers: ["refill"],
      },
      {
        prompt: "The election result was so close that they've decided to ___ the votes.",
        answers: ["recount"],
      },
      {
        prompt:
          "I left my friends in Paris while I explored the area and then I ___ them a few days later.",
        answers: ["rejoined"],
      },
      {
        prompt:
          "Scientists are hoping to ___ the conditions that existed on Earth millions of years ago.",
        answers: ["recreate"],
      },
      {
        prompt:
          "You'll easily pass the exam if you can ___ the very good performance you put in during the mock exams.",
        answers: ["reproduce"],
      },
    ],
  },
];

const categoryHeadings: Record<string, string> = {
  A: "Topic vocabulary: Relationships",
  D: "Topic vocabulary: People",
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
    return item.answers.some((answer) => answersMatch(answer, value));
  }
  return item.answers.some((answer) => answersMatch(answer, value));
}

export function Unit24Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!confirm("Reset Unit 24 answers?")) return;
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
    <article id="c1-u24-practice" className="c1-u2-practice c1-u3-practice">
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
            {exercise.letter === "C" || exercise.letter === "J" || exercise.letter === "N" ? (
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
  const withCue = letter === "N";
  const splitter = withCue ? /(\(\d+ [A-Z]+\) ___)/ : /(\(\d+\) ___)/;
  return (
    <div className="c1-u2-passage">
      {(exercise.passage ?? "").split(splitter).map((part, index) => {
        const match = withCue
          ? part.match(/^\((\d+) ([A-Z]+)\) ___$/)
          : part.match(/^\((\d+)\) ___$/);
        if (!match) return <span key={index}>{formatPrompt(part)}</span>;
        const itemIndex = Number(match[1]) - 1;
        const item = exercise.items[itemIndex];
        const id = `${letter}-${itemIndex}`;
        const value = saved[id] ?? "";
        const correct = isCorrect(item, value);
        const cue = withCue ? match[2] : undefined;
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
  const answer = item.answers[0] ?? "";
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
