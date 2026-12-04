"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "./course.css";

const KEY = "destination-c1-c2:unit-9";
const EVENT = "destination-c1-c2:answers";
const empty = () => "{}";
function read() {
  try {
    return localStorage.getItem(KEY) ?? "{}";
  } catch {
    return "{}";
  }
}
function subscribe(fn: () => void) {
  window.addEventListener(EVENT, fn);
  window.addEventListener("storage", fn);
  return () => {
    window.removeEventListener(EVENT, fn);
    window.removeEventListener("storage", fn);
  };
}
const norm = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/\s+/g, " ")
    .replace(/[.!?]+$/, "");
function rich(text: string) {
  return text.split(/(\*\*.*?\*\*|\*.*?\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**"))
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={index}>{part.slice(1, -1)}</em>;
    return part;
  });
}

type CircleGap = {
  choices: string[];
  answers: string[];
  both?: boolean;
};

type Item = {
  prompt: string;
  answers: string[];
  choices?: string[];
  both?: boolean;
  gaps?: CircleGap[];
  stem?: string;
  cue?: string;
};

type Exercise = {
  letter: string;
  instruction: string;
  items: Item[];
  bank?: string[];
  passage?: string;
  title?: string;
};

const tickAnswers = ["✓", "✔", "tick"] as const;

const ex: Exercise[] = [
  {
    letter: "A",
    instruction: "Circle the correct word or phrase. If both are correct, circle both.",
    items: [
      {
        prompt: "You ___ really talk when you were one year old, ___ you?",
        answers: ["couldn't", "could"],
        gaps: [
          { choices: ["can't", "couldn't"], answers: ["couldn't"] },
          { choices: ["can", "could"], answers: ["could"] },
        ],
      },
      {
        prompt: "We ___ give you a lift home tonight, if you want.",
        choices: ["can", "could"],
        answers: ["can", "could"],
        both: true,
      },
      {
        prompt: "I wish I ___ speak Russian, then ___ read Tolstoy in the original.",
        answers: ["could", "I'd be able to / I could"],
        gaps: [
          { choices: ["can", "could"], answers: ["could"] },
          {
            choices: ["I'd be able to", "I could"],
            answers: ["I'd be able to", "I could"],
            both: true,
          },
        ],
      },
      {
        prompt: "Excuse me, ___ you tell me how to get to the leisure centre from here?",
        choices: ["could", "may"],
        answers: ["could"],
      },
      {
        prompt: "I'm afraid we ___ come to the wedding after all.",
        choices: ["can't", "won't be able to"],
        answers: ["can't", "won't be able to"],
        both: true,
      },
      {
        prompt: "Thankfully, we ___ get to the airport just in time so we didn't miss the plane.",
        choices: ["could", "managed to"],
        answers: ["managed to"],
      },
      {
        prompt: "Dawn couldn't ___ to the barbecue as she had to work.",
        choices: ["go", "have gone"],
        answers: ["go", "have gone"],
        both: true,
      },
      {
        prompt: "Would you like to ___ buy the flat you're renting?",
        choices: ["could", "be able to"],
        answers: ["be able to"],
      },
      {
        prompt: "In a thousand years, ___ travel faster than the speed of light?",
        choices: ["can humans", "will humans be able to"],
        answers: ["will humans be able to"],
      },
      {
        prompt: "'Mum, can I watch TV and do my homework later?'\n'No, you ___ not!'",
        choices: ["may", "might"],
        answers: ["may"],
      },
      {
        prompt:
          "We could ___ the last train after all, but of course we didn't know that at the time.",
        choices: ["catch", "have caught"],
        answers: ["have caught"],
      },
      {
        prompt: "___ I at least stay up till the end of the film?",
        choices: ["Mayn't", "Can't"],
        answers: ["Can't"],
      },
      {
        prompt: "Everyone ___ tell that Julie was upset about something.",
        choices: ["could", "was able to"],
        answers: ["could", "was able to"],
        both: true,
      },
      {
        prompt: "___ I open the window, please? It's a little stuffy in here.",
        choices: ["May", "Can"],
        answers: ["May", "Can"],
        both: true,
      },
      {
        prompt: "Because we had guests last Saturday, the kids ___ stay up till midnight.",
        choices: ["could", "were allowed to"],
        answers: ["were allowed to"],
      },
    ],
  },
  {
    letter: "B",
    instruction: "Write a verb from the box in the correct form in each gap.",
    bank: [
      "do",
      "eat",
      "feel",
      "go",
      "have",
      "invite",
      "provide",
      "recover",
      "sit",
      "speak",
      "stand",
      "work",
    ],
    items: [
      {
        prompt: "It seems there's nothing anybody can ___ to stop the conflict escalating further.",
        answers: ["do"],
      },
      {
        prompt:
          "She couldn't ___ anything in her left arm for about two hours. She said it was completely numb.",
        answers: ["feel"],
      },
      {
        prompt: "I don't think the Prime Minister will ever manage ___ from this scandal.",
        answers: ["to recover"],
      },
      {
        prompt: "Can I ___ Tracy round after tea? We want to play my new computer game.",
        answers: ["invite"],
      },
      {
        prompt: "Liz has had another ice cream so why can't I ___ one? It's not fair!",
        answers: ["have"],
      },
      {
        prompt:
          "When I was a child, my brothers and sisters and I weren't allowed ___ with the grown-ups except on special occasions.",
        answers: ["to sit", "to eat"],
      },
      {
        prompt: "Darren's allergic to wheat, so he can't ___ bread under any circumstances.",
        answers: ["eat", "have"],
      },
      {
        prompt:
          "Dominic had said he spoke German, but when we got there it turned out he couldn't ___ a word!",
        answers: ["speak"],
      },
      {
        prompt: "I'd love to be able ___ from home, but in my job it's just not possible.",
        answers: ["to work"],
      },
      {
        prompt:
          "James could ___ for Parliament at the last election – he had enough support – but he wasn't willing to sacrifice his privacy.",
        answers: ["have stood"],
      },
      {
        prompt: "A small cot for babies can ___ if you ask at reception.",
        answers: ["be provided"],
      },
      {
        prompt: "We couldn't ___ to the concert anyway as Jamie wasn't very well.",
        answers: ["have gone"],
      },
    ],
  },
  {
    letter: "C",
    instruction:
      "If the word in bold is correct, put a tick. If it is incorrect, rewrite it correctly.",
    items: [
      {
        prompt: "Shouldn't you **getting** planning permission before you start building?",
        answers: ["get"],
      },
      {
        prompt: "Gavin really ought not to **be worn** casual clothes to the interview last week.",
        answers: ["have", "have worn"],
      },
      {
        prompt: "She might have **gave** us a call to let us know she was all right.",
        answers: ["given"],
      },
      {
        prompt:
          "You **should** better get a second opinion before you do anything drastic like knock down a supporting wall.",
        answers: ["had"],
      },
      {
        prompt: "I don't think you **must** go to school today if you're not feeling well.",
        answers: ["should"],
      },
      {
        prompt: "We definitely **should** not judge Karen until we know exactly what happened.",
        answers: [...tickAnswers],
      },
      {
        prompt: "I probably won't get the job but I **should** as well apply for it, I suppose.",
        answers: ["might", "may"],
      },
      {
        prompt:
          "You **could** have told us you'd changed your mind about the holiday. How are we going to find a fourth person at this late stage?",
        answers: [...tickAnswers],
      },
      {
        prompt:
          "We had **rather** book the tickets now, hadn't we? They might have sold out on the day.",
        answers: ["better"],
      },
      {
        prompt:
          "Terry **would** leave his bedroom in such a mess all the time. It's just not good enough.",
        answers: ["will"],
      },
      {
        prompt: "Michael was late, but then again he **will** be.",
        answers: ["would"],
      },
      {
        prompt:
          "You **may** have asked me if I wanted to come with you! You know I need to go to the bank!",
        answers: ["might", "could", "should"],
      },
    ],
  },
  {
    letter: "D",
    instruction:
      "Write a word or short phrase in each gap so that the second sentence has a similar meaning to the first sentence.",
    items: [
      {
        stem: "I would suggest seeing a doctor if it doesn't clear up.",
        prompt: "You had ___ a doctor if it doesn't clear up.",
        answers: ["better see"],
      },
      {
        stem: "It was typical of Jerry to forget to feed the cat, wasn't it?",
        prompt: "Jerry ___ to feed the cat, ___ he?",
        answers: ["would forget", "wouldn't"],
      },
      {
        stem: "I'm annoyed Diana didn't invite us to her engagement party.",
        prompt: "Diana ___ us to her engagement party.",
        answers: [
          "might have invited",
          "could have invited",
          "ought to have invited",
          "should have invited",
        ],
      },
      {
        stem: "Buying a yellow car was a mistake – everyone thinks I drive a taxi!",
        prompt: "I ___ a yellow car – everyone thinks I drive a taxi!",
        answers: ["oughtn't to have bought", "shouldn't have bought"],
      },
      {
        stem: "Teenagers are noisy, aren't they?",
        prompt: "Teenagers ___ make so much noise, ___ they?",
        answers: ["will|do", "won't|don't"],
      },
      {
        stem: "It won't harm us to see what special offers are on at the moment.",
        prompt: "We ___ what special offers are on at the moment.",
        answers: ["might as well see", "may as well see"],
      },
      {
        stem: "Don't you think you should type that essay, rather than write it in pen?",
        prompt: "___ better type that essay, rather than write it in pen?",
        answers: ["Hadn't you"],
      },
      {
        stem: "It would probably have been a good idea if you'd asked Dad what he thought.",
        prompt: "You ___ to ___ Dad what he thought.",
        answers: ["probably ought", "have asked"],
      },
    ],
  },
  {
    letter: "E",
    instruction: "Write a word from the box in each gap. You will need two of the words twice.",
    bank: ["doesn't", "got", "had", "has", "have", "must", "needn't", "will"],
    items: [
      {
        prompt: "I ___ have bothered preparing so much food; nobody ate anything anyway.",
        answers: ["needn't"],
      },
      {
        prompt: "Do you ___ to have that music on so loud? I can't concentrate!",
        answers: ["have"],
      },
      {
        prompt: "You ___ call before you come round, as we'll definitely be in.",
        answers: ["needn't"],
      },
      {
        prompt: "It was difficult, but I knew I ___ to apologise.",
        answers: ["had"],
      },
      {
        prompt: "Trisha ___ need to get a summer job as her parents are quite well-off.",
        answers: ["doesn't"],
      },
      {
        prompt: "___ you have to be there in court yourself, or can a lawyer represent you?",
        answers: ["Will"],
      },
      {
        prompt:
          "We didn't ___ to wear a uniform to school today, so I went in jeans and a T-shirt.",
        answers: ["have"],
      },
      {
        prompt: "I think Damien ___ to stay in hospital for the next four or five weeks.",
        answers: ["has"],
      },
      {
        prompt: "Children ___ not be left unattended under any circumstances.",
        answers: ["must"],
      },
      {
        prompt:
          "We haven't ___ to move out for another six months, but we've started looking for a new place anyway.",
        answers: ["got"],
      },
    ],
  },
  {
    letter: "F",
    instruction:
      "Complete using must, have to, need or need to in the correct form and the correct form of the words in brackets.",
    items: [
      {
        prompt: "You ___ (pay) me back now, but of course you can if you like!",
        answers: ["don't have to pay", "don't need to pay", "needn't pay"],
      },
      {
        prompt: "Dogs ___ (keep) on a leash at all times.",
        answers: ["have to be kept", "need to be kept", "must be kept"],
      },
      {
        prompt:
          "If Linda ___ (pick up) from school tomorrow, maybe we could spend the afternoon in town.",
        answers: [
          "doesn't have to be picked up",
          "doesn't need to be picked up",
          "needn't be picked up",
          "doesn't need picking up",
        ],
      },
      {
        prompt:
          "We ___ (rely) on phone lines in the future as we'll all have mobile phones which connect to the Internet.",
        answers: ["won't have to rely", "won't need to rely"],
      },
      {
        prompt: "The invitations ___ (send off) soon otherwise they won't get there in time.",
        answers: [
          "must be sent off",
          "will have to be sent off",
          "need to be sent off",
          "need sending off",
        ],
      },
      {
        prompt: "Sorry I'm late. I ___ (get) a few things from the supermarket on my way here.",
        answers: ["had to get", "needed to get"],
      },
      {
        prompt:
          "___ (you / make) a fuss to get your money back, or was the manager quite reasonable?",
        answers: ["Did you have to make", "Did you need to make"],
      },
      {
        prompt: "You ___ (believe) everything Graham tells you. He's lied to me before.",
        answers: ["mustn't believe"],
      },
      {
        prompt:
          "Thankfully we ___ (put) Flossie in a cattery as our neighbours offered to feed her.",
        answers: ["didn't have to put", "didn't need to put"],
      },
      {
        prompt: "What time ___ (farmers / get up) every morning?",
        answers: ["do farmers have to get up", "do farmers need to get up", "must farmers get up"],
      },
      {
        prompt: "I'd hate ___ (commute) to work every morning and evening, wouldn't you?",
        answers: ["to have to commute"],
      },
      {
        prompt:
          "Although we took CDs with us we actually ___ (do) as there was no CD player to play them on.",
        answers: ["needn't have done"],
      },
    ],
  },
  {
    letter: "G",
    instruction: "Write one word in each gap.",
    title: "A tabloid editor speaks",
    passage:
      "As editor of the most popular British tabloid, I need (1) [[1]] make sure we give our readers what they want. And what do they want? Scandal. It is my job to tell the readers when a celebrity has done something they should not have (2) [[2]] , or when a politician (3) [[3]] to have done something but didn't. One accusation that is often levelled at tabloids is that we think we (4) [[4]] not need to worry about the truth, but that is just not true. I have (5) [[5]] be shown proof from at least two sources before I run a story. As a newspaper, you have (6) [[6]] to get your facts right and you (7) [[7]] not print a story just because you want it to be true. There are times when, in retrospect, we (8) [[8]] not have been so careful and could have broken a story days before we did, but we (9) [[9]] to have absolute proof first. I often get asked why so many celebrities sell their stories to us. The truth is that we tell them we are going to run a story about them anyway, so they realise they might as (10) [[10]] put their side of the story across. They know they (11) [[11]] definitely have to speak out at some point, so why wait? And, let's face it, celebrities need to (12) [[12]] talked about constantly or they stop being famous, so they (13) [[13]] not complain, in my view. What I would say to celebrities and politicians that do criticise tabloids is that you (14) [[14]] not fear us if you haven't done anything wrong. But if you have, you (15) [[15]] better look out, because we are going to catch you.",
    items: [
      { prompt: "", answers: ["to"] },
      { prompt: "", answers: ["done"] },
      { prompt: "", answers: ["ought", "claims"] },
      { prompt: "", answers: ["do"] },
      { prompt: "", answers: ["to"] },
      { prompt: "", answers: ["got"] },
      { prompt: "", answers: ["must", "should", "dare"] },
      { prompt: "", answers: ["need", "might"] },
      { prompt: "", answers: ["had", "needed", "wanted"] },
      { prompt: "", answers: ["well"] },
      { prompt: "", answers: ["will"] },
      { prompt: "", answers: ["be"] },
      { prompt: "", answers: ["should"] },
      { prompt: "", answers: ["should", "need"] },
      { prompt: "", answers: ["had"] },
    ],
  },
  {
    letter: "H",
    instruction: "Circle the correct word or phrase. If both are correct, circle both.",
    items: [
      {
        stem: "'Did you hear a noise?'",
        prompt: "'___ probably be the cat.'",
        choices: ["That'll", "That must"],
        answers: ["That'll"],
      },
      {
        stem: "'I had to walk all the way here.'",
        prompt: "'You must ___ exhausted. Put your feet up. I'll make us a nice cup of tea.'",
        choices: ["be", "have been"],
        answers: ["be"],
      },
      {
        stem: "'Your favourite programme's on.'",
        prompt: "'It ___ be. It's only half past five.'",
        choices: ["mustn't", "can't"],
        answers: ["can't"],
      },
      {
        stem: "'Andy made me redo every single one of the reports.'",
        prompt: "'You ___ have been furious.'",
        choices: ["must", "can"],
        answers: ["must"],
      },
      {
        stem: "'Laura walked right past me in the street without saying a word.'",
        prompt: "'She ___ have seen you.'",
        choices: ["can't", "couldn't"],
        answers: ["can't", "couldn't"],
        both: true,
      },
      {
        stem: "'I can't believe I got the final question in the pop quiz wrong.'",
        prompt: "'Don't worry. I ___ have known the answer either.'",
        choices: ["wouldn't", "won't"],
        answers: ["wouldn't"],
      },
      {
        stem: "'I can't wait to get that blue top tomorrow.'",
        prompt:
          "'I wouldn't get too excited. They only had one left, so they ___ well have sold out.'",
        choices: ["may", "might"],
        answers: ["may", "might"],
        both: true,
      },
      {
        stem: "'It's got very cold.'",
        prompt: "'Yes, I think it ___ easily snow tonight.'",
        choices: ["must", "might"],
        answers: ["might"],
      },
      {
        stem: "'I can't wait till Roger gets here!'",
        prompt: "'He should ___ by now, so he'll be here in about an hour.'",
        choices: ["land", "have landed"],
        answers: ["have landed"],
      },
      {
        stem: "'I hope they've got some tickets left.'",
        prompt: "'We ___ just be lucky and get the last two.'",
        choices: ["should", "might"],
        answers: ["might"],
      },
    ],
  },
  {
    letter: "I",
    instruction:
      "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between three and eight words, including the word given.",
    items: [
      {
        prompt:
          "It's possible that Greg didn't go to Swansea after all.\nnot\nGreg ___ to Swansea after all.",
        answers: [
          "may not have been",
          "may not have gone",
          "might not have been",
          "might not have gone",
        ],
        cue: "not",
      },
      {
        prompt:
          "It's quite likely that Sasha was lying about what Doug said.\nwell\nSasha ___ about what Doug said.",
        answers: ["may well have been lying", "might well have been lying"],
        cue: "well",
      },
      {
        prompt:
          "The most likely situation is that they awarded Grandpa the medal during the war.\nmust\nGrandpa ___ during the war.",
        answers: ["must have been awarded the medal"],
        cue: "must",
      },
      {
        prompt: "I'd be surprised if Derek has already arrived.\nought\nDerek ___ yet.",
        answers: ["ought not to have arrived"],
        cue: "ought",
      },
      {
        prompt:
          "Jake, is it definite that they haven't announced the winner yet?\nwill\nJake, ___ announced yet?",
        answers: ["will the winner definitely not have been"],
        cue: "will",
      },
      {
        prompt: "It's highly likely that Stephen was listening.\nmay\nStephen ___ listening.",
        answers: ["may well have been"],
        cue: "may",
      },
      {
        prompt: "It's not possible that Andrew is half Spanish.\nbe\nAndrew ___ half Spanish.",
        answers: ["couldn't be", "can't be"],
        cue: "be",
      },
    ],
  },
  {
    letter: "J",
    instruction: "Choose the correct answer.",
    items: [
      {
        prompt: "Even in a million years, we ___ go back in time.",
        choices: ["A couldn't", "B can't", "C won't be able to", "D aren't able to"],
        answers: ["C"],
      },
      {
        prompt: "I ___ at the exam paper lying on Mr Gregson's desk, but I didn't want to risk it.",
        choices: ["A could look", "B can look", "C can have looked", "D could have looked"],
        answers: ["D"],
      },
      {
        prompt: "___ Eliot better tell his mum what happened?",
        choices: ["A Mustn't", "B Oughtn't", "C Shouldn't", "D Hadn't"],
        answers: ["D"],
      },
      {
        prompt: "You ___ have let us know you'd changed your phone number.",
        choices: ["A may", "B could", "C would", "D will"],
        answers: ["B"],
      },
      {
        prompt: "___ lectures at your university?",
        choices: [
          "A Haven't students got to have attended",
          "B Needn't students have attended",
          "C Mustn't students to attend",
          "D Don't students have to attend",
        ],
        answers: ["D"],
      },
      {
        prompt: "We ___ as well try to sell this old sofa before throwing it out.",
        choices: ["A could", "B should", "C might", "D can"],
        answers: ["C"],
      },
      {
        prompt: "Jeremy may well not ___ about the accident yet.",
        choices: ["A tell", "B to tell", "C have told", "D have been told"],
        answers: ["D"],
      },
      {
        prompt: "It's essential that the documents ___ be destroyed immediately.",
        choices: ["A should", "B would", "C ought to", "D had better"],
        answers: ["A"],
      },
      {
        prompt: "Luckily I ___ a new pair of sunglasses as I found mine at the bottom of a bag.",
        choices: [
          "A needn't have bought",
          "B didn't need to buy",
          "C needed not to buy",
          "D hadn't to buy",
        ],
        answers: ["B"],
      },
      {
        prompt:
          "I'm thinking of going on Million Euro Spender; I'd love to ___ spend a million euros in one day!",
        choices: ["A have to", "B must", "C can", "D be able"],
        answers: ["A"],
      },
    ],
  },
];

function parseAlternatives(raw: string) {
  return raw
    .split(/[|/]/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function matchesAny(val: string, answers: string[]) {
  const normalised = norm(val);
  if (answers.some((a) => ["✓", "✔", "tick"].includes(norm(a)))) {
    return ["✓", "✔", "tick"].includes(normalised);
  }
  return answers.some((a) => parseAlternatives(a).some((opt) => norm(opt) === normalised));
}

export function Unit9Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
  const snapshot = useSyncExternalStore(subscribe, read, empty);
  let saved: Record<string, string> = {};
  try {
    saved = JSON.parse(snapshot);
  } catch {
    /* use empty */
  }
  const [checked, setChecked] = useState<Record<string, Record<string, string | null> | null>>({});
  const [shown, setShown] = useState<Record<string, boolean>>({});
  const save = (id: string, value: string) => {
    const next = { ...saved, [id]: value };
    setChecked((current) => {
      const exercise = id.slice(0, id.indexOf("-"));
      const snapshot = current[exercise];
      if (!snapshot) return current;
      return { ...current, [exercise]: { ...snapshot, [id]: null } };
    });
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage may be unavailable */
    }
    window.dispatchEvent(new Event(EVENT));
  };
  const reset = useCallback(() => {
    if (!window.confirm("Reset Unit 9 answers?")) return;
    localStorage.removeItem(KEY);
    setChecked({});
    setShown({});
    window.dispatchEvent(new Event(EVENT));
  }, []);
  const isChecked = (letter: string, id: string) => {
    const snapshot = checked[letter];
    return (
      snapshot !== null &&
      snapshot !== undefined &&
      snapshot[id] !== null &&
      snapshot[id] === saved[id]
    );
  };
  useEffect(() => {
    onResetReady?.(reset);
    return () => onResetReady?.(() => {});
  }, [onResetReady, reset]);

  const gapAnswers = (item: Item, blank: number) => {
    const gapCount = Math.max(item.prompt.split("___").length - 1, 1);
    if (gapCount > 1) return parseAlternatives(item.answers[blank] ?? "");
    return item.answers.flatMap((a) => parseAlternatives(a));
  };

  const renderGap = (letter: string, item: Item, i: number, blank = 0) => {
    const id = `${letter}-${i}-${blank}`;
    const val = saved[id] ?? "";
    const answers = gapAnswers(item, blank);
    const correct = matchesAny(val, answers.length ? answers : item.answers);
    const activeCheck = isChecked(letter, id);
    const tickExercise = letter === "C";
    const solution = answers.some((a) => a === "✓")
      ? "✓"
      : (answers.length ? answers : item.answers)
          .filter((a) => !["✔", "tick"].includes(a))
          .join(" / ");
    return (
      <span className="c1-u3-input">
        <input
          className="d1-workbook-field"
          aria-label={`Exercise ${letter}, item ${i + 1}${blank ? `, gap ${blank + 1}` : ""}`}
          value={val}
          onChange={(e) => save(id, e.target.value)}
          data-result={
            activeCheck ? (correct ? "correct" : val ? "incorrect" : "unanswered") : undefined
          }
        />
        {tickExercise && (
          <button
            type="button"
            className="c1-u3-tick-button"
            aria-label={`Enter a tick for exercise ${letter}, item ${i + 1}`}
            aria-pressed={["✓", "✔", "tick"].includes(norm(val))}
            onClick={() => save(id, ["✓", "✔", "tick"].includes(norm(val)) ? "" : "✓")}
          >
            ✓
          </button>
        )}
        {activeCheck && (
          <AnswerFeedback result={correct ? "correct" : val ? "incorrect" : "unanswered"} />
        )}
        {shown[letter] && <span className="d1-workbook-solution">Answer: {solution}</span>}
      </span>
    );
  };

  const renderPrompt = (letter: string, item: Item, i: number) => {
    const parts = item.prompt.split("___");
    if (parts.length === 1)
      return (
        <>
          {rich(item.prompt)} {renderGap(letter, item, i)}
        </>
      );
    return (
      <>
        {parts.map((part, j) => (
          <span key={j}>
            {rich(part)}
            {j < parts.length - 1 && renderGap(letter, item, i, j)}
          </span>
        ))}
      </>
    );
  };

  const renderOneCircleGroup = (
    letter: string,
    i: number,
    gapIndex: number,
    choices: string[],
    answers: string[],
    both: boolean,
  ) => {
    const id = `${letter}-${i}-${gapIndex}`;
    const val = saved[id] ?? "";
    const picked = val.split(" | ").filter(Boolean);
    const correct = both
      ? answers.every((answer) => picked.some((value) => norm(value) === norm(answer))) &&
        picked.length === answers.length
      : answers.some((answer) => norm(val) === norm(answer));
    const activeCheck = isChecked(letter, id);
    return (
      <span key={id} className="c1-u3-circle-gap">
        <span
          className="c1-u3-options"
          role="group"
          aria-label={`Exercise ${letter}, item ${i + 1}${gapIndex ? `, gap ${gapIndex + 1}` : ""}`}
        >
          {choices.map((choice, j) => {
            const selected = both
              ? picked.some((value) => norm(value) === norm(choice))
              : norm(val) === norm(choice);
            const good = answers.some((answer) => norm(answer) === norm(choice));
            return (
              <label className="d1-word-choice" key={`${choice}-${j}`}>
                {j > 0 && <span aria-hidden="true"> / </span>}
                <input
                  type={both ? "checkbox" : "radio"}
                  name={`${letter}-${i}-${gapIndex}`}
                  checked={selected}
                  onChange={() => {
                    if (!both) return save(id, choice);
                    save(
                      id,
                      selected
                        ? picked.filter((value) => norm(value) !== norm(choice)).join(" | ")
                        : [...picked, choice].join(" | "),
                    );
                  }}
                />
                <span
                  data-result={
                    activeCheck && selected ? (good ? "correct" : "incorrect") : undefined
                  }
                >
                  <strong>{choice}</strong>
                </span>
              </label>
            );
          })}
        </span>
        {activeCheck && (
          <AnswerFeedback result={correct ? "correct" : val ? "incorrect" : "unanswered"} />
        )}
        {shown[letter] && (
          <span className="d1-workbook-solution">Answer: {answers.join(" / ")}</span>
        )}
      </span>
    );
  };

  const renderCircleChoices = (letter: string, item: Item, i: number) => {
    if (item.gaps?.length) {
      const parts = item.prompt.split("___");
      return (
        <>
          {item.stem && <div className="c1-u5-stem">{rich(item.stem)}</div>}
          {parts.map((part, j) => (
            <span key={j}>
              <span style={{ whiteSpace: "pre-line" }}>{rich(part)}</span>
              {j < parts.length - 1 &&
                item.gaps![j] &&
                renderOneCircleGroup(
                  letter,
                  i,
                  j,
                  item.gaps![j].choices,
                  item.gaps![j].answers,
                  Boolean(item.gaps![j].both),
                )}
            </span>
          ))}
        </>
      );
    }
    const parts = item.prompt.split("___");
    return (
      <>
        {item.stem && <div className="c1-u5-stem">{rich(item.stem)}</div>}
        <span style={{ whiteSpace: "pre-line" }}>{rich(parts[0] ?? "")}</span>
        {renderOneCircleGroup(letter, i, 0, item.choices!, item.answers, Boolean(item.both))}
        <span style={{ whiteSpace: "pre-line" }}>{rich(parts[1] ?? "")}</span>
      </>
    );
  };

  const isCircleExercise = (letter: string) => letter === "A" || letter === "H";

  return (
    <article
      id="c1-u9-practice"
      className="c1-u2-practice c1-u3-practice c1-u5-practice c1-u9-practice"
    >
      {ex.map((e) => (
        <section className="d1-workbook-exercise" key={e.letter}>
          <h2>
            <span className="d1-exercise-letter">{e.letter}</span> {e.instruction}
          </h2>
          {e.bank && (
            <div className="c1-u2-bank">
              {e.bank.map((w, i) => (
                <span key={w}>
                  {i > 0 && <i aria-hidden="true"> • </i>}
                  {w}
                </span>
              ))}
            </div>
          )}
          {e.passage ? (
            <div className={`c1-u2-passage c1-u3-passage c1-u3-passage-${e.letter}`}>
              {e.title && (
                <h3 className={`c1-u3-passage-title c1-u3-passage-title-${e.letter}`}>{e.title}</h3>
              )}
              {e.passage.split(/(\[\[\d+\]\])/g).map((part, idx) => {
                const m = part.match(/^\[\[(\d+)\]\]$/);
                if (!m) return <span key={idx}>{rich(part)}</span>;
                const i = Number(m[1]) - 1;
                return (
                  <span className="c1-u3-passage-gap" key={idx}>
                    ({i + 1}) {renderGap(e.letter, e.items[i], i)}
                  </span>
                );
              })}
            </div>
          ) : (
            <ol className="d1-workbook-list">
              {e.items.map((item, i) => (
                <li key={`${e.letter}-${i}`}>
                  {item.choices || item.gaps ? (
                    isCircleExercise(e.letter) ? (
                      renderCircleChoices(e.letter, item, i)
                    ) : (
                      <>
                        <span style={{ whiteSpace: "pre-line" }}>{rich(item.prompt)}</span>
                        <div className="c1-u3-choice-list">
                          {item.choices!.map((choice, choiceIndex) => {
                            const id = `${e.letter}-${i}-0`;
                            const value = choice.slice(0, 1);
                            const val = saved[id] ?? "";
                            const selected = val === value;
                            const good = item.answers.includes(value);
                            return (
                              <label key={`${value}-${choiceIndex}`}>
                                <input
                                  type="radio"
                                  name={`${e.letter}-${i}`}
                                  checked={selected}
                                  onChange={() => save(id, value)}
                                />
                                <span
                                  data-result={
                                    isChecked(e.letter, id) && selected
                                      ? good
                                        ? "correct"
                                        : "incorrect"
                                      : undefined
                                  }
                                >
                                  {choice}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                        {isChecked(e.letter, `${e.letter}-${i}-0`) && (
                          <AnswerFeedback
                            result={
                              item.answers.includes(saved[`${e.letter}-${i}-0`] ?? "")
                                ? "correct"
                                : saved[`${e.letter}-${i}-0`]
                                  ? "incorrect"
                                  : "unanswered"
                            }
                          />
                        )}
                        {shown[e.letter] && (
                          <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>
                        )}
                      </>
                    )
                  ) : item.stem ? (
                    <>
                      <div className="c1-u5-stem">{rich(item.stem)}</div>
                      {renderPrompt(e.letter, item, i)}
                    </>
                  ) : e.letter === "I" ? (
                    <>
                      {item.prompt.split("\n").map((line, lineIndex, lines) => {
                        if (lineIndex === lines.length - 1) {
                          return (
                            <div key={lineIndex}>
                              {renderPrompt(e.letter, { ...item, prompt: line }, i)}
                            </div>
                          );
                        }
                        return (
                          <div key={lineIndex}>
                            {lineIndex === 1 ? <strong>{line}</strong> : rich(line)}
                          </div>
                        );
                      })}
                    </>
                  ) : (
                    renderPrompt(e.letter, item, i)
                  )}
                </li>
              ))}
            </ol>
          )}
          <div className="d1-workbook-actions">
            <button
              type="button"
              className="d1-btn d1-workbook-action"
              aria-label={`${checked[e.letter] !== undefined && checked[e.letter] !== null ? "Hide feedback" : "Check answers"} for exercise ${e.letter}`}
              data-active={checked[e.letter] !== undefined && checked[e.letter] !== null}
              onClick={() => {
                setChecked((current) => ({
                  ...current,
                  [e.letter]: current[e.letter] ? null : { ...saved },
                }));
              }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="m8 12 2.5 2.5L16 9" />
              </svg>
              <span>
                {checked[e.letter] !== undefined && checked[e.letter] !== null
                  ? "Hide feedback"
                  : "Check answers"}
              </span>
            </button>
            <button
              type="button"
              className="d1-btn d1-workbook-action"
              aria-label={`${shown[e.letter] ? "Hide answers" : "Show answers"} for exercise ${e.letter}`}
              data-active={Boolean(shown[e.letter])}
              onClick={() => setShown((s) => ({ ...s, [e.letter]: !s[e.letter] }))}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M2 12c2.2-3.5 5.6-6 10-6s7.8 2.5 10 6c-2.2 3.5-5.6 6-10 6s-7.8-2.5-10-6Z" />
                <circle cx="12" cy="12" r="2.5" />
                {shown[e.letter] && <path d="M3 3 21 21" />}
              </svg>
              <span>{shown[e.letter] ? "Hide answers" : "Show answers"}</span>
            </button>
          </div>
        </section>
      ))}
    </article>
  );
}
