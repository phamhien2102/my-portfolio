"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";

const storeKey = "destination-c1-c2:unit-6";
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
  pairBank?: string[];
  stem?: string;
};
type ExerciseData = {
  letter: string;
  instruction: string;
  passage?: string;
  title?: string;
  type?: "input" | "choice" | "circle" | "multi" | "transform";
  items: Item[];
  bank?: string[];
};

const exercises: ExerciseData[] = [
  {
    letter: "A",
    instruction: "Write a word from the box in each gap.",
    bank: [
      "obsolete",
      "overdue",
      "provisional",
      "punctual",
      "seasonal",
      "simultaneous",
      "temporary",
      "timely",
    ],
    items: [
      {
        prompt: "'I'll only be working here for a couple of weeks. I'm a ___ worker.'",
        answers: ["temporary"],
      },
      {
        prompt: "'It couldn't have happened at a better time! What a ___ arrival!'",
        answers: ["timely"],
      },
      {
        prompt: "'It depends on the time of year. It's a ___ problem.'",
        answers: ["seasonal"],
      },
      {
        prompt: "'I get to work at nine o'clock on the dot every day. I try to be ___.'",
        answers: ["punctual"],
      },
      {
        prompt: "'We both said it at exactly the same time. Our answer was ___.'",
        answers: ["simultaneous"],
      },
      {
        prompt: "'We can't use that software on our new computers. It's ___!'",
        answers: ["obsolete"],
      },
      {
        prompt:
          "'It's the first draft of the text. We can change it later if we want. It's only ___.'",
        answers: ["provisional"],
      },
      {
        prompt: "'They should have sent that to us ages ago. It's long ___.'",
        answers: ["overdue"],
      },
    ],
  },
  {
    letter: "B",
    instruction: "Write a word from the box in each gap.",
    bank: ["century", "era", "frequency", "millennium", "phase", "span", "spell", "stint"],
    items: [
      {
        prompt: "We live in a/an ___ of mass communication.",
        answers: ["era"],
      },
      {
        prompt: "After a short ___ of being unemployed, I decided to set up my own business.",
        answers: ["spell"],
      },
      {
        prompt: "It was in the twentieth ___ that humans first developed nuclear weapons.",
        answers: ["century"],
      },
      {
        prompt:
          "Despite advances in technology, no human being will ever live for a ___ in my opinion.",
        answers: ["millennium"],
      },
      {
        prompt: "The council is planning to increase the ___ of buses to the city centre.",
        answers: ["frequency"],
      },
      {
        prompt: "I did a brief ___ in the navy, and then decided it wasn't for me.",
        answers: ["stint", "spell"],
      },
      {
        prompt: "I've got a very short concentration ___.",
        answers: ["span"],
      },
      {
        prompt: "It's just a ___ that most teenagers go through. Don't worry!",
        answers: ["phase"],
      },
    ],
  },
  {
    letter: "C",
    type: "choice",
    instruction: "Choose the correct word.",
    passage:
      "Dear Alan,\nI am writing to thank the organisation for the (1) ___ service I received when my membership (2) ___.\nAs you may know, I am a (3) ___ member of the Chaversham (4) ___ Car Club, having spent most of my (5) ___ working with cars built in the (6) ___ following the First World War.\nIndeed, I was under the impression that I did not have to renew my subscription each year as I had been granted the status of '(7) ___ member' for the (8) ___ I spent as Chairperson of the organisation in the 1970s. I was therefore more than a little surprised to receive a rather (9) ___ e-mail from the club saying that as three months had (10) ___ since my membership ran out I was no longer eligible to attend the (11) ___ dinner next month.\nI, of course, immediately replied, stating the facts as I saw them.\nI received a (12) ___ e-mail from the same person, apologising for the confusion, explaining that although I did not have to pay to renew my subscription, I still had to renew it. They kindly explained how I could do this online, and I must say I was most impressed with the whole thing, as the change from my being a non-member to being a member again was literally (13) ___.\nI am now looking forward to meeting up with some of my (14) ___ at the dinner next week. I hope to see you there.\nWarmest regards,\nRobert Thompson",
    items: [
      {
        prompt: "(1)",
        answers: ["B"],
        choices: ["A prior", "B prompt"],
      },
      {
        prompt: "(2)",
        answers: ["B"],
        choices: ["A postponed", "B expired"],
      },
      {
        prompt: "(3)",
        answers: ["A"],
        choices: ["A long-standing", "B timely"],
      },
      {
        prompt: "(4)",
        answers: ["A"],
        choices: ["A Vintage", "B Antique"],
      },
      {
        prompt: "(5)",
        answers: ["B"],
        choices: ["A spell", "B lifetime"],
      },
      {
        prompt: "(6)",
        answers: ["B"],
        choices: ["A duration", "B decade"],
      },
      {
        prompt: "(7)",
        answers: ["B"],
        choices: ["A chronological", "B permanent"],
      },
      {
        prompt: "(8)",
        answers: ["A"],
        choices: ["A period", "B interval"],
      },
      {
        prompt: "(9)",
        answers: ["B"],
        choices: ["A interim", "B abrupt"],
      },
      {
        prompt: "(10)",
        answers: ["B"],
        choices: ["A lapsed", "B elapsed"],
      },
      {
        prompt: "(11)",
        answers: ["A"],
        choices: ["A annual", "B eternal"],
      },
      {
        prompt: "(12)",
        answers: ["A"],
        choices: ["A subsequent", "B temporary"],
      },
      {
        prompt: "(13)",
        answers: ["B"],
        choices: ["A simultaneous", "B instantaneous"],
      },
      {
        prompt: "(14)",
        answers: ["B"],
        choices: ["A anachronisms", "B contemporaries"],
      },
    ],
  },
  {
    letter: "D",
    instruction: "Write a word from the boxes in each gap.",
    items: [
      {
        prompt: "Would you like to work for a large ___ corporation?",
        answers: ["multinational"],
        pairBank: ["marketing", "multinational"],
      },
      {
        prompt: "How much budget is there for the ___ campaign?",
        answers: ["marketing"],
        pairBank: ["marketing", "multinational"],
      },
      {
        prompt:
          "Charlene is a freelance business ___; companies hire her to solve particular problems they are facing.",
        answers: ["consultant"],
        pairBank: ["consultant", "executive"],
      },
      {
        prompt: "My dad's a senior ___ in a huge American corporation.",
        answers: ["executive"],
        pairBank: ["consultant", "executive"],
      },
      {
        prompt: "The advertising campaign was ___ in that it increased sales by over 50%.",
        answers: ["effective"],
        pairBank: ["effective", "efficient"],
      },
      {
        prompt:
          "Robots are often much more ___ than people because they can work 24 hours a day without getting tired, and they don't make mistakes!",
        answers: ["efficient"],
        pairBank: ["effective", "efficient"],
      },
      {
        prompt: "The paper had to make several journalists ___ last week due to loss of sales.",
        answers: ["redundant"],
        pairBank: ["leave", "redundant"],
      },
      {
        prompt: "Darren's home on ___ from the army at the moment.",
        answers: ["leave"],
        pairBank: ["leave", "redundant"],
      },
      {
        prompt: "How long is the union planning to ___ for?",
        answers: ["strike"],
        pairBank: ["fire", "strike"],
      },
      {
        prompt: "They wouldn't ___ someone just for stealing a bit of stationery, would they?",
        answers: ["fire"],
        pairBank: ["fire", "strike"],
      },
      {
        prompt: "Sue used to work here, but then she was ___ by a major law firm.",
        answers: ["headhunted"],
        pairBank: ["headhunted", "sacked"],
      },
      {
        prompt: "I can't believe they ___ Jack just for taking a few paperclips home with him.",
        answers: ["sacked"],
        pairBank: ["headhunted", "sacked"],
      },
    ],
  },
  {
    letter: "E",
    type: "circle",
    instruction: "Circle the correct word.",
    passage:
      "If you're about to graduate but are unsure what to do next, why not consider a career in the (1) ___ service? Working in the public (2) ___ provides job security and job satisfaction. There are excellent (3) ___ for (4) ___, and you'll know you're doing something to benefit society. You'll be working with highly experienced and professional (5) ___ in a modern, friendly working environment, and you'll receive a competitive salary too. We also respect our staff's right to be part of a (6) ___. We want to (7) ___ the brightest and the best. If you think you fit the bill, fill in an application form today.",
    items: [
      {
        prompt: "(1)",
        answers: ["civil"],
        choices: ["state", "civil"],
      },
      {
        prompt: "(2)",
        answers: ["sector"],
        choices: ["area", "sector"],
      },
      {
        prompt: "(3)",
        answers: ["prospects"],
        choices: ["prospects", "predictions"],
      },
      {
        prompt: "(4)",
        answers: ["promotion"],
        choices: ["promotion", "progress"],
      },
      {
        prompt: "(5)",
        answers: ["colleagues"],
        choices: ["colleagues", "clients"],
      },
      {
        prompt: "(6)",
        answers: ["union"],
        choices: ["club", "union"],
      },
      {
        prompt: "(7)",
        answers: ["recruit"],
        choices: ["recruit", "elect"],
      },
    ],
  },
  {
    letter: "F",
    type: "choice",
    instruction: "Choose the correct word.",
    items: [
      {
        prompt: "I'm so ___ under with work at the moment – it's awful!",
        answers: ["C"],
        choices: ["A iced", "B rained", "C snowed", "D fogged"],
      },
      {
        prompt: "The company's announced it's ___ off over 1,000 workers.",
        answers: ["B"],
        choices: ["A leaving", "B laying", "C setting", "D giving"],
      },
      {
        prompt:
          "They're planning to ___ down their operation in Greece and concentrate on Eastern Europe.",
        answers: ["A"],
        choices: ["A wind", "B tie", "C roll", "D stretch"],
      },
      {
        prompt: "I'm not sure if I'm doing it right, but I'll try to ___ ahead with it anyway.",
        answers: ["D"],
        choices: ["A drive", "B bang", "C touch", "D press"],
      },
      {
        prompt: "Something's ___ up, so I'm afraid I won't be able to make it this afternoon.",
        answers: ["C"],
        choices: ["A shown", "B pulled", "C cropped", "D cut"],
      },
      {
        prompt: "Could you lend me some money to ___ me over to the end of the month?",
        answers: ["B"],
        choices: ["A hand", "B tide", "C get", "D make"],
      },
      {
        prompt:
          "I didn't ___ out to be a millionaire – I just wanted to run a successful business.",
        answers: ["A"],
        choices: ["A set", "B go", "C begin", "D watch"],
      },
      {
        prompt:
          "Mona's going to leave early this afternoon but she says she'll ___ up the hours tomorrow.",
        answers: ["B"],
        choices: ["A find", "B make", "C catch", "D bring"],
      },
    ],
  },
  {
    letter: "G",
    instruction: "Write a phrasal verb from the box in the correct form in each gap.",
    bank: [
      "dive in",
      "end up",
      "kick off",
      "knock off",
      "knuckle down",
      "lie ahead",
      "take on",
      "while away",
    ],
    items: [
      {
        prompt:
          "If the business does well, I'll hopefully be able to ___ a part-time assistant in the spring.",
        answers: ["take on"],
      },
      {
        prompt: "We ___ having to scrap the whole advertising campaign and start again.",
        answers: ["ended up"],
      },
      {
        prompt: "Let's ___ this session by introducing ourselves, shall we?",
        answers: ["kick off"],
      },
      {
        prompt: "Josh can ___ a whole day playing online computer games with his mates.",
        answers: ["while away"],
      },
      {
        prompt: "No teenager really knows what ___ for them career-wise in the future.",
        answers: ["lies ahead"],
      },
      {
        prompt: "That's enough TV! It's time to ___ and get on with your homework now.",
        answers: ["knuckle down"],
      },
      {
        prompt: "I usually ___ work at about half five so I'm home by six thirty most nights.",
        answers: ["knock off"],
      },
      {
        prompt: "As soon as the food was brought out, everyone ___ and helped themselves.",
        answers: ["dived in"],
      },
    ],
  },
  {
    letter: "H",
    type: "multi",
    instruction:
      "Phrasal verbs with *away*, such as *while away*, are often connected to the idea of an action continuing for a long time. Which of these phrasal verbs with *away* are also connected to this idea?",
    items: [
      {
        prompt: "Mary was **beavering away** at her desk when I last popped in to see her.",
        answers: ["yes"],
      },
      {
        prompt: "Let's **break away** from the main crowd and go over there for a while.",
        answers: ["no"],
      },
      {
        prompt: "You can't **explain it away** as a simple mistake. You did it on purpose!",
        answers: ["no"],
      },
      {
        prompt:
          "I think I'll **give these old clothes away**. Do you know any charity shops around here?",
        answers: ["no"],
      },
      {
        prompt: "My fingers are tired! I've been **hammering away** at this keyboard for hours.",
        answers: ["yes"],
      },
      {
        prompt:
          "I'm sorry to tell you that your great-grandfather **passed away** during the night.",
        answers: ["no"],
      },
      {
        prompt: "Keep **plodding away** and you'll finish your novel eventually.",
        answers: ["yes"],
      },
      {
        prompt: "Can we have a break? We've been **slaving away** all morning.",
        answers: ["yes"],
      },
      {
        prompt: "We can hear Carol **typing away** at her keyboard from the living room.",
        answers: ["yes"],
      },
      {
        prompt: "Don't disturb your father. He's **working away** on some designs at the moment.",
        answers: ["yes"],
      },
    ],
  },
  {
    letter: "I",
    instruction: "Write one word in each gap.",
    items: [
      {
        prompt: "The President's just been elected to a second term ___ office.",
        answers: ["of", "in"],
      },
      {
        prompt: "I don't know how anyone can sit in front of a computer for hours ___ end.",
        answers: ["on"],
      },
      {
        prompt: "My great-grandmother used to work ___ a servant in a huge mansion.",
        answers: ["as"],
      },
      {
        prompt: "My exam results should come ___ day now.",
        answers: ["any"],
      },
      {
        prompt: "Applicants must be at least 18 years ___ age.",
        answers: ["of"],
      },
      {
        prompt: "You'd better start working a bit harder or you'll be ___ of a job!",
        answers: ["out"],
      },
      {
        prompt:
          "Never mind ___ you get paid for it or not, you can't work this weekend. We're going to a wedding!",
        answers: ["if", "whether"],
      },
      {
        prompt: "___ the time Jeremy got there, we'd already left.",
        answers: ["By"],
      },
    ],
  },
  {
    letter: "J",
    type: "transform",
    instruction:
      "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between three and eight words, including the word given.",
    items: [
      {
        prompt:
          "The government needs to stop this ridiculous bureaucratic system.\nput\nThe government needs to ___ this ridiculous bureaucratic system.",
        answers: ["put an end to", "put a stop to"],
      },
      {
        prompt:
          "No one except Jake has ever beaten me at a game of chess.\nonly\nJake ___ beat me at a game of chess.",
        answers: ["is the only person ever to", "is the only one ever to"],
      },
      {
        prompt:
          "It's time we began to sort through these cupboards.\nstart\nIt's time we ___ through these cupboards.",
        answers: ["made a start on sorting", "made a start at sorting", "made a start sorting"],
      },
      {
        prompt:
          "Julie asked for a second's thinking time before she answered.\njust\n'Could ___ think before I answer?' asked Julie.",
        answers: ["I just take a second to", "you just give me a second to"],
      },
      {
        prompt:
          "I can't really remember the last time I had a day off.\nages\nIt feels ___ I had a day off.",
        answers: [
          "like it's been ages since",
          "like it has been ages since",
          "like ages since",
          "like it was ages ago when",
        ],
      },
      {
        prompt:
          "Sorry, Alan, but right now I'm rather busy.\nin\nSorry, Alan, but at ___ I'm rather busy.",
        answers: ["this moment in time"],
      },
      {
        prompt: "They painted the wall very well.\nmade\nThey ___ the wall.",
        answers: ["made a good job of painting"],
      },
    ],
  },
  {
    letter: "K",
    instruction: "For each question, write one word which can be used in all three sentences.",
    items: [
      {
        prompt:
          "Jenny, ___ you've been here for three years, we need to start thinking about your promotion. / I'm sure Harold was here just ___, wasn't he? / You can share my computer for ___, but they'll have to get you your own quite soon.",
        answers: ["now"],
      },
      {
        prompt:
          "Thanks so much for the flowers – they really made my ___. / My grandparents love going on ___ trips to towns by the sea. / You'd think that, in this ___ and age, a 25 year old would know what a blog is.",
        answers: ["day"],
      },
      {
        prompt:
          "I was just ___ to go home, but that's okay. / It's ___ time you got home – we've been worried sick! / We're definitely going to have to do something ___ increasing our market share.",
        answers: ["about"],
      },
      {
        prompt:
          "I should get a reply from them any ___ now. / It'll only take them a ___ to update the website. / Now is the ___ of truth!",
        answers: ["moment"],
      },
      {
        prompt:
          "We're definitely living in the ___ of information. / This particular wine doesn't really mature with ___. / It's time you started acting your ___, young man!",
        answers: ["age"],
      },
      {
        prompt:
          "It's just a typical 1960s ___ block. / The media start prying into your private life when you run for public ___. / You'd better talk to Derek at head ___.",
        answers: ["office"],
      },
      {
        prompt:
          "I began to realise in the ___ of the meeting that my proposal was not going to be accepted. / We're going to have to decide on a ___ of action to take. / All they said was that they'd contact me in due ___.",
        answers: ["course"],
      },
      {
        prompt:
          "I do hope we're going to arrive ___ time. / How anyone could work in that office for years ___ end I just don't know. / Jim bet me that Doug was going to get the sack so I immediately said: 'You're ___!'",
        answers: ["on"],
      },
    ],
  },
  {
    letter: "L",
    instruction: "Each of the words in bold is incorrect. Rewrite them correctly.",
    items: [
      {
        prompt: "I haven't seen Carol in **monkey's** years. I wonder what she's doing these days.",
        answers: ["donkey's"],
      },
      {
        prompt:
          "When I started work here, we didn't have e-mail or even fax machines. That was long before your **moment**.",
        answers: ["time"],
      },
      {
        prompt:
          "I was talking to Sandra in the Personnel Department the **recent** day and she didn't mention redundancies.",
        answers: ["other"],
      },
      {
        prompt:
          "I nearly sent that e-mail to Dave by mistake, but luckily I realised in the **bill** of time.",
        answers: ["nick"],
      },
      {
        prompt:
          "Tina's happy with her job for the time **coming**, but I expect she'll start looking for a new one in a year or so.",
        answers: ["being"],
      },
      {
        prompt:
          "The boss might take you out for a meal once in a blue **planet**, but don't expect it to happen any time soon!",
        answers: ["moon"],
      },
      {
        prompt:
          "Sheila says she's given up smoking **with** good and that she'll never have another cigarette as long as she lives.",
        answers: ["for"],
      },
      {
        prompt:
          "I get to go on business trips from **once** to time, but it's certainly not a regular occurrence.",
        answers: ["time"],
      },
      {
        prompt:
          "I invited Graham to dinner on the **edge** of the moment. I'm sorry I didn't ask you first.",
        answers: ["spur"],
      },
      {
        prompt: "Let me know if you need help and I'll be there at the drop of a **pen**!",
        answers: ["hat"],
      },
      {
        prompt: "'Have you finished the reports yet?' 'Not yet. All in **nice** time!'",
        answers: ["good"],
      },
      {
        prompt:
          "The photocopier still worked, but I thought it needed a service. You know what they say: 'a **repair** in time saves nine' and all that!",
        answers: ["stitch"],
      },
    ],
  },
  {
    letter: "M",
    instruction: "Each of the words in bold is in an incorrect form. Rewrite them correctly.",
    items: [
      {
        prompt: "The salary they offered me exceeded my wildest **expecting**!",
        answers: ["expectations"],
      },
      {
        prompt: "I hope I **last** his previous secretary – she only worked here for a week!",
        answers: ["outlast"],
      },
      {
        prompt:
          "Once you've been self-employed for a while, it's very difficult to become just another company **employer** again.",
        answers: ["employee"],
      },
      {
        prompt: "Hargreaves & Son are one of our main **competitions**.",
        answers: ["competitors"],
      },
      {
        prompt: "There were over 100 **appliers** for the position, apparently.",
        answers: ["applicants"],
      },
      {
        prompt: "Your supervisor will be checking up on you **period**.",
        answers: ["periodically"],
      },
      {
        prompt: "If this project's successful, the possibilities for expansion are **unending**.",
        answers: ["endless"],
      },
      {
        prompt: "A good business suit is **timely** – it never goes out of fashion.",
        answers: ["timeless"],
      },
      {
        prompt:
          "The building looks a bit **future** from the outside but it's quite traditional inside.",
        answers: ["futuristic"],
      },
      {
        prompt: "You have to be prepared for every **event** in this line of work.",
        answers: ["eventuality"],
      },
      {
        prompt:
          "Getting angry with your boss is **productive** because it'll just make a bad situation worse.",
        answers: ["counterproductive", "unproductive"],
      },
    ],
  },
  {
    letter: "N",
    instruction:
      "The prefix *counter-*, as in *counterproductive*, is sometimes used with nouns, adjectives and verbs to suggest the idea of 'opposite'. Write each of these words with *counter-* in the correct gap.",
    bank: [
      "counteract",
      "counterattack",
      "counterbalance",
      "counterculture",
      "counterintelligence",
      "countermeasures",
      "counteroffensive",
      "counterpart",
    ],
    items: [
      {
        prompt:
          "As a spy during the war, I was often involved in ___, where we tried to stop the enemy from discovering our secrets.",
        answers: ["counterintelligence"],
      },
      {
        prompt: "The government will have to take some ___ to stop inflation from increasing.",
        answers: ["countermeasures"],
      },
      {
        prompt:
          "The reports by independent journalists will hopefully ___ the government's inaccurate propaganda.",
        answers: ["counterbalance", "counteract"],
      },
      {
        prompt: "The army's planning to mount a ___ later today.",
        answers: ["counteroffensive", "counterattack"],
      },
      {
        prompt: "You'll have to speak to my ___ in the New York office.",
        answers: ["counterpart"],
      },
      {
        prompt: "We have to ___ this rise in crime by toughening up the sentencing laws.",
        answers: ["counteract"],
      },
      {
        prompt:
          "I'm not interested in mainstream art; I'm far more concerned with art produced in the ___.",
        answers: ["counterculture"],
      },
      {
        prompt:
          "If he accuses me of lying, I'm going to ___ by saying I know he lied about the sales figures last month.",
        answers: ["counterattack"],
      },
    ],
  },
];

const categoryHeadings: Record<string, string> = {
  A: "Topic vocabulary: Time",
  D: "Topic vocabulary: Work",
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

function isCorrect(item: Item, value: string) {
  if (item.blanks && item.blanks > 1) {
    const values = value.split("|");
    return item.answers.every((answer, index) => answersMatch(answer, values[index] ?? ""));
  }
  return item.answers.some((answer) => answersMatch(answer, value));
}

export function Unit6Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!confirm("Reset Unit 6 answers?")) return;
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
    <article id="c1-u6-practice" className="c1-u2-practice c1-u3-practice">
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
            {exercise.letter === "C" ? (
              <PassageChoices
                exercise={exercise}
                saved={saved}
                save={save}
                checked={Boolean(checked.C)}
                revealed={Boolean(revealed.C)}
              />
            ) : exercise.letter === "E" ? (
              <PassageCircle
                exercise={exercise}
                saved={saved}
                save={save}
                checked={Boolean(checked.E)}
                revealed={Boolean(revealed.E)}
              />
            ) : exercise.items.some((item) => item.pairBank) ? (
              <PairBankExercise
                exercise={exercise}
                saved={saved}
                save={save}
                checked={Boolean(checked[exercise.letter])}
                revealed={Boolean(revealed[exercise.letter])}
              />
            ) : (
              <ol className="d1-workbook-list">
                {exercise.items.map((item, index) => {
                  const id = `${exercise.letter}-${index}`;
                  const value = saved[id] ?? "";
                  const isChecked = Boolean(checked[exercise.letter]);
                  const selectionStarted =
                    exercise.type === "multi" &&
                    exercise.items.some(
                      (_, itemIndex) => saved[`${exercise.letter}-${itemIndex}`] === "yes",
                    );
                  const multiAnswer = value === "yes" ? "yes" : "no";
                  const correct =
                    exercise.type === "multi"
                      ? selectionStarted && item.answers.includes(multiAnswer)
                      : isCorrect(item, value);
                  const hasResponse = exercise.type === "multi" ? selectionStarted : Boolean(value);

                  return (
                    <li key={id} className="c1-u2-item">
                      {exercise.type === "choice" && item.choices ? (
                        <ChoiceItem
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
                      ) : exercise.type === "multi" ? (
                        <div className="c1-u2-multi">
                          <label className="c1-u2-select-item">
                            <input
                              type="checkbox"
                              name={id}
                              checked={value === "yes"}
                              onChange={(event) => save(id, event.target.checked ? "yes" : "")}
                            />
                            <span
                              data-result={
                                isChecked
                                  ? !hasResponse
                                    ? "unanswered"
                                    : correct
                                      ? "correct"
                                      : "incorrect"
                                  : undefined
                              }
                            >
                              {formatPrompt(item.prompt)}
                            </span>
                          </label>
                          {isChecked && (
                            <AnswerFeedback
                              result={
                                !hasResponse ? "unanswered" : correct ? "correct" : "incorrect"
                              }
                            />
                          )}
                          {revealed[exercise.letter] && (
                            <span className="d1-workbook-solution">
                              Answer:{" "}
                              {item.answers[0] === "yes" ? "Select this item" : "Leave unselected"}
                            </span>
                          )}
                        </div>
                      ) : exercise.type === "transform" ? (
                        <TransformItem
                          id={id}
                          item={item}
                          value={value}
                          save={save}
                          checked={isChecked}
                          revealed={Boolean(revealed[exercise.letter])}
                          letter={exercise.letter}
                          index={index}
                        />
                      ) : (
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
                      )}
                      {exercise.type !== "choice" &&
                        exercise.type !== "multi" &&
                        exercise.type !== "transform" &&
                        checked[exercise.letter] && (
                          <AnswerFeedback
                            result={correct ? "correct" : value ? "incorrect" : "unanswered"}
                          />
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

function PassageChoices({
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
    <div className="c1-u2-passage" style={{ whiteSpace: "pre-wrap" }}>
      {(exercise.passage ?? "").split(/(\(\d+\) ___)/).map((part, index) => {
        const match = part.match(/^\((\d+)\) ___$/);
        if (!match) return <span key={index}>{part}</span>;
        const itemIndex = Number(match[1]) - 1;
        const item = exercise.items[itemIndex];
        const id = `C-${itemIndex}`;
        const value = saved[id] ?? "";
        const correct = isCorrect(item, value);
        return (
          <span className="c1-u2-passage-gap" key={index}>
            <select
              aria-label={`Exercise C, item ${itemIndex + 1}`}
              value={value}
              onChange={(event) => save(id, event.target.value)}
              data-result={
                checked ? (correct ? "correct" : value ? "incorrect" : "unanswered") : undefined
              }
            >
              <option value="">({itemIndex + 1}) choose</option>
              {item.choices?.map((choice) => {
                const [letter, ...words] = choice.split(" ");
                return (
                  <option key={letter} value={letter}>
                    {letter} {words.join(" ")}
                  </option>
                );
              })}
            </select>
            {revealed && <span className="d1-workbook-solution">{item.answers[0]}</span>}
          </span>
        );
      })}
    </div>
  );
}

function PassageCircle({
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
    <div className="c1-u2-passage">
      {(exercise.passage ?? "").split(/(\(\d+\) ___)/).map((part, index) => {
        const match = part.match(/^\((\d+)\) ___$/);
        if (!match) return <span key={index}>{part}</span>;
        const itemIndex = Number(match[1]) - 1;
        const item = exercise.items[itemIndex];
        const id = `E-${itemIndex}`;
        const value = saved[id] ?? "";
        const correct = isCorrect(item, value);
        const result = checked
          ? correct
            ? "correct"
            : value
              ? "incorrect"
              : "unanswered"
          : undefined;
        return (
          <span className="c1-u2-passage-gap c1-inline-choice" key={index}>
            <span
              className="c1-inline-options"
              role="radiogroup"
              aria-label={`Exercise E, item ${itemIndex + 1}`}
              data-result={result}
            >
              {item.choices?.map((choice, choiceIndex) => {
                const selected = normalise(value) === normalise(choice);
                return (
                  <label className="d1-word-choice" key={choice}>
                    {choiceIndex > 0 && <span aria-hidden="true"> / </span>}
                    <input
                      type="radio"
                      name={id}
                      value={choice}
                      checked={selected}
                      onChange={() => save(id, choice)}
                    />
                    <span data-result={selected ? result : undefined}>{choice}</span>
                  </label>
                );
              })}
            </span>
            {checked && <AnswerFeedback result={result} />}
            {revealed && <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>}
          </span>
        );
      })}
    </div>
  );
}

function PairBankExercise({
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
    <ol className="d1-workbook-list c1-u4-pair-items">
      {exercise.items.map((item, index) => {
        const id = `${exercise.letter}-${index}`;
        const value = saved[id] ?? "";
        const correct = isCorrect(item, value);
        const result = checked
          ? correct
            ? "correct"
            : value
              ? "incorrect"
              : "unanswered"
          : undefined;
        const parts = item.prompt.split("___");
        const options = item.pairBank ?? [];
        return (
          <li key={id}>
            <p className="c1-u4-pair-line c1-inline-choice">
              {parts.map((part, partIndex) => (
                <span key={partIndex}>
                  {formatPrompt(part)}
                  {partIndex < parts.length - 1 && (
                    <span
                      className="c1-inline-options"
                      role="radiogroup"
                      aria-label={`Exercise ${exercise.letter}, item ${index + 1}`}
                      data-result={result}
                    >
                      {options.map((option) => {
                        const selected = normalise(value) === normalise(option);
                        return (
                          <label className="d1-word-choice" key={option}>
                            <input
                              type="radio"
                              name={id}
                              value={option}
                              checked={selected}
                              onChange={() => save(id, option)}
                            />
                            <span data-result={selected ? result : undefined}>{option}</span>
                          </label>
                        );
                      })}
                    </span>
                  )}
                </span>
              ))}
              {checked && <AnswerFeedback result={result} />}
              {revealed && <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>}
            </p>
          </li>
        );
      })}
    </ol>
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

function TransformItem({
  id,
  item,
  value,
  save,
  checked,
  revealed,
  letter,
  index,
}: {
  id: string;
  item: Item;
  value: string;
  save: (id: string, value: string) => void;
  checked: boolean;
  revealed: boolean;
  letter: string;
  index: number;
}) {
  const lines = item.prompt.split("\n");
  const cue = lines[1] ?? "";
  const gapLine = lines[2] ?? lines[lines.length - 1] ?? "";
  const parts = gapLine.split("___");
  const correct = isCorrect(item, value);
  return (
    <div className="c1-u2-paired">
      <span>{formatPrompt(lines[0] ?? "")}</span>
      <strong className="c1-part-of-speech">{cue}</strong>
      <span>
        {parts.map((segment, blankIndex) => (
          <span key={blankIndex}>
            {formatPrompt(segment)}
            {blankIndex < parts.length - 1 && (
              <input
                className="d1-workbook-field"
                aria-label={`Exercise ${letter}, item ${index + 1}`}
                value={value}
                onChange={(event) => save(id, event.target.value)}
                data-result={
                  checked ? (correct ? "correct" : value ? "incorrect" : "unanswered") : undefined
                }
              />
            )}
          </span>
        ))}
      </span>
      {checked && (
        <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
      )}
      {revealed && <span className="d1-workbook-solution">Answer: {item.answers.join(" / ")}</span>}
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
