"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "./course.css";

const KEY = "destination-c1-c2:unit-5";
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
type Item = {
  prompt: string;
  answers: string[];
  choices?: string[];
  both?: boolean;
  stem?: string;
};
type Exercise = {
  letter: string;
  instruction: string;
  items: Item[];
  bank?: string[];
  passage?: string;
  title?: string;
};

const ex: Exercise[] = [
  {
    letter: "A",
    instruction: "Circle the correct word or phrase. If both are correct, circle both.",
    items: [
      {
        prompt: "Sonia looks like she's ___ asleep any minute!",
        choices: ["falling", "going to fall"],
        answers: ["going to fall"],
      },
      {
        prompt: "When I leave school, I'm ___ a journalist.",
        choices: ["being", "going to be"],
        answers: ["going to be"],
      },
      {
        prompt: "When Jake's got his degree, he's ___ to drama school for a year.",
        choices: ["going", "going to go"],
        answers: ["going", "going to go"],
        both: true,
      },
      {
        prompt: "Watch out or you're ___ into trouble!",
        choices: ["getting", "going to get"],
        answers: ["going to get"],
      },
      {
        prompt: "When are they ___ that they have to improve their customer service?",
        choices: ["realising", "going to realise"],
        answers: ["going to realise"],
      },
      {
        prompt: "When are you ___ a branch in Littlehampton?",
        choices: ["opening", "going to open"],
        answers: ["opening", "going to open"],
        both: true,
      },
      {
        prompt: "It sounds like we're not ___ a sales conference this year.",
        choices: ["having", "going to have"],
        answers: ["having", "going to have"],
        both: true,
      },
      {
        prompt: "I think house prices are ___ in about six months.",
        choices: ["falling", "going to fall"],
        answers: ["going to fall"],
      },
      {
        prompt: "Why is Tony ___ for that position? He's not qualified at all.",
        choices: ["applying", "going to apply"],
        answers: ["applying", "going to apply"],
        both: true,
      },
      {
        prompt: "We're ___ this in detail in the next meeting.",
        choices: ["discussing", "going to discuss"],
        answers: ["discussing", "going to discuss"],
        both: true,
      },
      {
        prompt: "I'm pretty sure that building's ___ knocked down next week.",
        choices: ["being", "going to be"],
        answers: ["being", "going to be"],
        both: true,
      },
      {
        prompt:
          "There's no doubt the events of the last few days are ___ written about by future historians.",
        choices: ["being", "going to be"],
        answers: ["going to be"],
      },
      {
        prompt: "You're not ___ in your resignation tomorrow, are you?",
        choices: ["handing", "going to hand"],
        answers: ["handing", "going to hand"],
        both: true,
      },
      {
        prompt: "Fiona and Jerry aren't ___ arrogant when they release their CD, are they?",
        choices: ["becoming", "going to become"],
        answers: ["going to become"],
      },
      {
        prompt: "The airline industry's ___ to cut costs in the near future.",
        choices: ["having", "going to have"],
        answers: ["going to have"],
      },
    ],
  },
  {
    letter: "B",
    instruction: "Circle the correct word or phrase. If both are correct, circle both.",
    items: [
      {
        prompt: "I can't come to the beach this weekend, I'm afraid, as ___ my grandparents.",
        choices: ["we'll visit", "we're visiting"],
        answers: ["we're visiting"],
      },
      {
        prompt: "The Prime Minister ___ all of your questions in due course.",
        choices: ["will answer", "is answering"],
        answers: ["will answer"],
      },
      {
        prompt: "What time ___?",
        choices: ["does your plane arrive", "is your plane arriving"],
        answers: ["does your plane arrive", "is your plane arriving"],
        both: true,
      },
      {
        prompt: "___ after the neighbours' kids tomorrow evening so I can't come bowling.",
        choices: ["I'll look", "I'm looking"],
        answers: ["I'm looking"],
      },
      {
        prompt: "___ we move on to the next item on the agenda now?",
        choices: ["Shall", "Will"],
        answers: ["Shall"],
      },
      {
        prompt: "'I don't feel well at all.'\n'___ be sick?'",
        choices: ["Are you going to", "Will you"],
        answers: ["Are you going to"],
      },
      {
        prompt: "The last bus ___ at midnight.",
        choices: ["leaves", "is leaving"],
        answers: ["leaves", "is leaving"],
        both: true,
      },
      {
        prompt: "Karen, ___ I give you a hand with that report?",
        choices: ["shall", "will"],
        answers: ["shall"],
      },
      {
        prompt: "I'm afraid ___ time to finish all this work today.",
        choices: ["I'm not having", "I won't have"],
        answers: ["I won't have"],
      },
      {
        prompt: "When ___ get round to having new business cards printed?",
        choices: ["does she", "is she going to"],
        answers: ["is she going to"],
      },
    ],
  },
  {
    letter: "C",
    instruction:
      "Write a short phrase using will, be going to, present simple or present continuous on the line to complete each sentence. If more than one form is correct, write all possibilities.",
    items: [
      {
        prompt: "___ into the office on Saturday morning if you like, Pete. (**I / come**)",
        answers: ["I'll come", "I will come"],
      },
      {
        prompt: "Carol, ___ Harry how to use the photocopier, please? (**you / show**)",
        answers: ["will you show", "Will you show"],
      },
      {
        prompt: "From the look of things, ___ later today. (**it / snow**)",
        answers: ["it's going to snow", "it'll snow", "it will snow"],
      },
      {
        prompt: "Hurry up! ___ the ferry! (**We / miss**)",
        answers: ["We're going to miss", "We'll miss", "We will miss"],
      },
      {
        prompt: "___ on 14th January. (**The winner / announce**)",
        answers: [
          "The winner will be announced",
          "The winner is going to be announced",
          "The winner is being announced",
          "The winner is announced",
        ],
      },
      {
        prompt: "I can't come in to work this morning because ___ to the doctor's. (**I / go**)",
        answers: ["I'm going", "I'm going to go"],
      },
      {
        prompt: "Don't worry! ___ anyone for at least six months. (**They / sack**)",
        answers: [
          "They won't sack",
          "They're not going to sack",
          "They aren't going to sack",
          "They aren't sacking",
          "They won't be sacking",
        ],
      },
      {
        prompt: "___ a job easily when she graduates? (**Jenny / find**)",
        answers: [
          "Is Jenny going to find",
          "Isn't Jenny going to find",
          "Will Jenny find",
          "Won't Jenny find",
        ],
      },
      {
        prompt: "No, I'm afraid ___ at the meeting tomorrow. (**I / be**)",
        answers: ["I won't be", "I'm not going to be"],
      },
      {
        prompt: "___ in the spring. (**The new version / launch**)",
        answers: [
          "The new version will be launched",
          "The new version is going to be launched",
          "The new version is being launched",
          "The new version is launched",
        ],
      },
      {
        prompt: "___ a pizza, shall I? (**I / order**)",
        answers: ["I'll order", "I will order"],
      },
      {
        prompt: "It looks like ___ redundant quite soon. (**some people / make**)",
        answers: [
          "some people will be made",
          "some people are going to be made",
          "some people are being made",
        ],
      },
      {
        prompt: "What time ___ on Saturday? (**the train / leave**)",
        answers: [
          "does the train leave",
          "will the train leave",
          "is the train leaving",
          "is the train going to leave",
        ],
      },
    ],
  },
  {
    letter: "D",
    instruction:
      "If the phrase in bold is correct, put a tick. If it is incorrect, write the correct form on the line so that the sentence is in the future perfect.",
    items: [
      {
        prompt: "I think **we'll have sold** out of these by the end of the day.",
        answers: ["✓", "✔", "tick"],
      },
      {
        prompt: "On Tuesday, Toby **will have been being** with the company for exactly 35 years.",
        answers: ["will have been"],
      },
      {
        prompt: "We'll **have been becoming** the market leader by the end of the summer.",
        answers: ["We'll have become", "will have become"],
      },
      {
        prompt:
          "At the end of the summer, **I'll have taking** the same train to work every morning for 15 years.",
        answers: ["I'll have been taking", "I'll have been taken"],
      },
      {
        prompt:
          "When we meet tomorrow afternoon, **will you already have** a chance to look at the sales figures?",
        answers: ["will you already have had"],
      },
      {
        prompt:
          "**You'll have driven** for hours without a break when we get there, so you'll need a rest before we go out.",
        answers: ["You'll have been driving"],
      },
      {
        prompt: "A Managing Director **will have appointed** by the end of the month.",
        answers: ["will have been appointed"],
      },
      {
        prompt:
          "Sandra **won't have been finished** the reports by then, but she should at least have started.",
        answers: ["won't have finished"],
      },
      {
        prompt:
          "Ron's going to be very surprised when he hears the news. He definitely **will have been expecting** it.",
        answers: ["won't have been expecting", "won't have been expected"],
      },
      {
        prompt: "**Will you have managed** to put something down in writing by the end of the day?",
        answers: ["✓", "✔", "tick"],
      },
      {
        prompt:
          "Why **will they have been waiting** for hours? I thought you'd told them we were going to leave later.",
        answers: ["✓", "✔", "tick"],
      },
      {
        prompt: "It sounds like the invitations **won't all have delivering** by next Friday.",
        answers: ["won't all have been delivered"],
      },
    ],
  },
  {
    letter: "E",
    instruction:
      "Write the verb in brackets in the correct form (future perfect simple, future perfect continuous or future continuous) in each gap. If more than one form is correct, write all the possibilities.",
    items: [
      {
        prompt: "By the end of today ___ for over 17 jobs! (**Ed / apply**)",
        answers: ["Ed will have applied"],
      },
      {
        prompt: "This time next year ___ my own business. (**I / hopefully / run**)",
        answers: ["I'll hopefully be running", "I will hopefully be running"],
      },
      {
        prompt: "In three days' time ___ here for exactly two years. (**we / live**)",
        answers: [
          "we'll have lived",
          "we'll have been living",
          "we will have lived",
          "we will have been living",
        ],
      },
      {
        prompt: "___ by the time we get there? (**Gemma / already / arrive**)",
        answers: ["Will Gemma already have arrived"],
      },
      {
        prompt:
          "___ all day, will you? Surely ___ several stops on the way, won't you? (**you / travel**) (**you / have**)",
        answers: [
          "you won't have been travelling/you won't be travelling",
          "you'll have had/you'll be having",
        ],
      },
      {
        prompt: "___ for you at reception when you arrive. (**we / wait**)",
        answers: ["We'll be waiting", "We will be waiting"],
      },
      {
        prompt:
          "At the end of this sponsored jumpathon, ___ up and down on the spot non-stop for 48 hours! (**1,000 people / jump**)",
        answers: [
          "1,000 people will have been jumping",
          "1,000 people will have jumped",
          "1000 people will have been jumping",
          "1000 people will have jumped",
        ],
      },
      {
        prompt:
          "___ autographs all morning, so they'll need a couple of hours' break before the recording session. (**the boys / sign**)",
        answers: [
          "The boys will be signing",
          "The boys will have been signing",
          "the boys will be signing",
          "the boys will have been signing",
        ],
      },
      {
        prompt: "How many people ___ for the position tomorrow? (**you / interview**)",
        answers: ["will you be interviewing"],
      },
      {
        prompt:
          "___ the e-mail as he's only just got here so we'd better discuss that first. (**Terry / see**)",
        answers: ["Terry won't have seen"],
      },
      {
        prompt: "What ___ this time next week? (**you / do**)",
        answers: ["will you be doing"],
      },
      {
        prompt:
          "___ Ken and Tricia when we go to the States as they'll be away at the time, unfortunately. (**we / see**)",
        answers: ["We won't be seeing", "we won't be seeing"],
      },
    ],
  },
  {
    letter: "F",
    instruction:
      "Complete each second sentence so that it has a similar meaning to the first sentence.",
    items: [
      {
        stem: "The bell will ring and then you can all go home.",
        prompt: "You can all go home when ___",
        answers: ["the bell rings", "the bell has rung"],
      },
      {
        stem: "Ahmed will ask the questions and I'll take notes.",
        prompt: "I'll take notes while ___",
        answers: ["Ahmed asks the questions", "Ahmed is asking the questions"],
      },
      {
        stem: "You're a trainee for three months and then you become a junior employee.",
        prompt: "You become a junior employee once ___",
        answers: ["you've been a trainee for three months"],
      },
      {
        stem: "Miss Jones will be interviewing the candidates and Mr Dawkins will be recording the interviews.",
        prompt: "Miss Jones will be interviewing the candidates while ___",
        answers: ["Mr Dawkins is recording the interviews", "Mr Dawkins records the interviews"],
      },
      {
        stem: "The sales figures will come in and then we'll assess the situation again.",
        prompt: "We'll assess the situation again as ___",
        answers: ["soon as the sales figures come in"],
      },
      {
        stem: "Work for us for over a year and we'll consider promoting you.",
        prompt: "We'll only consider promoting you once ___",
        answers: [
          "you've worked for us for over a year",
          "you've been working for us for over a year",
        ],
      },
      {
        stem: "They'll start selling in much larger quantities and then they'll make a profit.",
        prompt: "They won't make a profit until ___",
        answers: ["they start selling in much larger quantities"],
      },
      {
        stem: "The publishing company will offer me a contract and then I'll know for sure that they're going to publish the book.",
        prompt: "I'll know for sure that the book is going to be published when I ___",
        answers: [
          "am offered a contract",
          "am offered a contract by the publishing company",
          "have been offered a contract",
          "have been offered a contract by the publishing company",
        ],
      },
    ],
  },
  {
    letter: "G",
    instruction: "Write a verb from the box in the correct form in each gap.",
    bank: [
      "arrive",
      "be",
      "call",
      "destroy",
      "draw up",
      "give",
      "last",
      "notify",
      "record",
      "show",
      "take",
      "wait",
    ],
    title: "Information for job applicants",
    passage:
      "• When you (1) [[1]] at the main gates, hand over the attached invitation letter to the security guard. You (2) [[2]] where to park, and how to get to reception.\n• As soon as you (3) [[3]] your name to the receptionist, you (4) [[4]] to Meeting Room 7.\n• While you (5) [[5]] in Meeting Room 7, please fill in one of the Personal Information forms which will be in the room.\n• When you (6) [[6]] for interview, please bring this form with you.\n• Your interview (7) [[7]] for approximately 45 minutes. Please note that all interviews (8) [[8]]. This is to help us with the selection process. Once the selection process (9) [[9]] over, all recordings (10) [[10]].\n• You (11) [[11]] as soon as a shortlist of candidates (12) [[12]].",
    items: [
      { prompt: "", answers: ["arrive"] },
      { prompt: "", answers: ["will be shown"] },
      { prompt: "", answers: ["have given", "give"] },
      { prompt: "", answers: ["will be taken", "will be shown"] },
      { prompt: "", answers: ["are waiting", "wait"] },
      { prompt: "", answers: ["are called"] },
      { prompt: "", answers: ["will last"] },
      { prompt: "", answers: ["will be recorded", "are recorded"] },
      { prompt: "", answers: ["is"] },
      { prompt: "", answers: ["will be destroyed", "are destroyed"] },
      { prompt: "", answers: ["will be notified"] },
      { prompt: "", answers: ["is drawn up", "has been drawn up"] },
    ],
  },
  {
    letter: "H",
    instruction:
      "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between three and eight words, including the word given.",
    items: [
      {
        prompt:
          "Shona will find out if she has been promoted very soon.\njust\nShona ___ find out if she has been promoted.",
        answers: ["is just about to"],
      },
      {
        prompt:
          "They will decide very soon whether to close the Paris office.\npoint\nThey ___ whether to close the Paris office.",
        answers: ["are just on the point of deciding", "are on the point of deciding"],
      },
      {
        prompt:
          "The plan is that I will give a presentation to the board on Friday morning.\ndue\nI ___ a presentation to the board on Friday morning.",
        answers: ["am due to give"],
      },
      {
        prompt: "Are you going home in a minute?\nabout\nAre you ___ home?",
        answers: ["just about to go", "about to go"],
      },
      {
        prompt:
          "Actually, there won't be a general election for a while.\nverge\nActually, we ___ a general election.",
        answers: [
          "aren't on the verge of having",
          "aren't on the verge of",
          "are not on the verge of having",
          "are not on the verge of",
        ],
      },
      {
        prompt: "What time do the inspectors arrive tomorrow?\ndue\nWhat time ___ tomorrow?",
        answers: ["are the inspectors due", "are the inspectors due to arrive"],
      },
      {
        prompt: "Keep this a secret.\nto\nYou are ___ anyone about this.",
        answers: ["not to tell"],
      },
    ],
  },
  {
    letter: "I",
    instruction: "Write one word in each gap.",
    items: [
      {
        prompt:
          "The company ___ going to expand, but the economic downturn has put a stop to that.",
        answers: ["was"],
      },
      {
        prompt: "No one had any idea that Dave ___ resign the next day.",
        answers: ["would"],
      },
      {
        prompt:
          "We were all standing around in front of the TV, knowing that the Minister ___ to make a statement on the emergency in the next few minutes.",
        answers: ["was"],
      },
      {
        prompt:
          "Ann ___ to find the documents soon, or her boss would find out she'd mislaid them.",
        answers: ["had"],
      },
      {
        prompt: "___ you going to apply for the post before you heard it had already been filled?",
        answers: ["Were"],
      },
      {
        prompt:
          "___ Bill ___ on a business trip the next day anyway, or did he have to pack a suitcase and get a plane ticket at the last minute?",
        answers: ["Was", "going"],
      },
      {
        prompt: "You're lucky you caught me. I ___ just on the point of leaving.",
        answers: ["was"],
      },
      {
        prompt: "We ___ due to arrive at six, so I left a message saying we ___ be there at nine.",
        answers: ["were", "would/should/might"],
      },
      {
        prompt: "I think they ___ about to fire me when I quit!",
        answers: ["were"],
      },
      {
        prompt:
          "Thompson understood the cryptic message. He was ___ get to Berlin on the first flight.",
        answers: ["to"],
      },
    ],
  },
  {
    letter: "J",
    instruction: "Write one word in each gap.",
    title: "The office of the future",
    passage:
      "What (1) [[1]] the office of 2020 be like? By then, it's highly likely that most of the western world will (2) [[2]] been connected to a WiFi network. As (3) [[3]] as that (4) [[4]], the physical restriction of phone lines (5) [[5]] disappear. Some people will (6) [[6]] have to commute to the office each day, but for many others their office will (7) [[7]] wherever they are. More and more people will be (8) [[8]] from home several days a week. It's no exaggeration to say that many businessmen and women will (9) [[9]] sending e-mails and (10) [[10]] business with clients (11) [[11]] they (12) [[12]] lying on a beach or flying across the Atlantic. In terms of technology, mobile phones and laptops will have (13) [[13]] even more lightweight and portable than they are now, and many new pieces of communication technology will have (14) [[14]] introduced to make our working lives easier. Indeed, (15) [[15]] 2020, it's quite possible that your mobile, camera, laptop and MP3 player will have been combined into one very small, but extremely powerful, business communications unit.",
    items: [
      { prompt: "", answers: ["will"] },
      { prompt: "", answers: ["have"] },
      { prompt: "", answers: ["soon", "long"] },
      { prompt: "", answers: ["happens"] },
      { prompt: "", answers: ["will"] },
      { prompt: "", answers: ["still"] },
      { prompt: "", answers: ["be"] },
      { prompt: "", answers: ["working"] },
      { prompt: "", answers: ["be"] },
      { prompt: "", answers: ["doing"] },
      { prompt: "", answers: ["while"] },
      { prompt: "", answers: ["are"] },
      { prompt: "", answers: ["become"] },
      { prompt: "", answers: ["been"] },
      { prompt: "", answers: ["by"] },
    ],
  },
  {
    letter: "K",
    instruction: "Choose the correct answer.",
    items: [
      {
        prompt:
          "We are pleased to announce that Keith Danish ___ replace Susan Williams as Operations Manager from 24th September.",
        choices: ["A does", "B is about to", "C is to", "D is due"],
        answers: ["C"],
      },
      {
        prompt: "I ___ Penny for her advice, but I'm not so sure that's such a good idea now.",
        choices: ["A am going to ask", "B was going to ask", "C was asking", "D will ask"],
        answers: ["B"],
      },
      {
        prompt: "Once ___ broadband, you won't want to go back to a dial-up connection.",
        choices: ["A you'll be using", "B you'll have used", "C you've been used", "D you've used"],
        answers: ["D"],
      },
      {
        prompt: "___ find out more about the costs before we make a final decision?",
        choices: ["A Do I", "B Will I", "C Shall I", "D Am I due to"],
        answers: ["C"],
      },
      {
        prompt: "___ to the Finance Manager or the Accounts Manager?",
        choices: [
          "A Will you be reporting",
          "B Will you have been reporting",
          "C Shall you be reporting",
          "D Are you on the verge of reporting",
        ],
        answers: ["A"],
      },
      {
        prompt: "This time tomorrow, Barry will ___ across the Pacific for exactly three months.",
        choices: ["A be rowing", "B have rowed", "C be rowing", "D have been rowing"],
        answers: ["D"],
      },
      {
        prompt: "When ___ treating me with some respect at work?",
        choices: [
          "A will they have started",
          "B are they going to start",
          "C are they starting",
          "D will they be starting",
        ],
        answers: ["B"],
      },
      {
        prompt: "Were you really just on the point ___?",
        choices: ["A of resigning", "B to resign", "C with resignation", "D of having resigned"],
        answers: ["A"],
      },
    ],
  },
];

function parseAlternatives(raw: string) {
  return raw
    .split("/")
    .map((part) => part.trim())
    .filter(Boolean);
}

export function Unit5Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Unit 5 answers?")) return;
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
    const raw = gapCount > 1 ? (item.answers[blank] ?? "") : item.answers.join("/");
    return parseAlternatives(raw);
  };
  const renderGap = (letter: string, item: Item, i: number, blank = 0) => {
    const id = `${letter}-${i}-${blank}`;
    const val = saved[id] ?? "";
    const answers = gapAnswers(item, blank);
    const correct = answers.some((a) => norm(a) === norm(val));
    const activeCheck = isChecked(letter, id);
    const tickExercise = letter === "D";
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
            aria-label={`Enter a tick for exercise D, item ${i + 1}`}
            aria-pressed={["✓", "✔", "tick"].includes(norm(val))}
            onClick={() => save(id, ["✓", "✔", "tick"].includes(norm(val)) ? "" : "✓")}
          >
            ✓
          </button>
        )}
        {activeCheck && (
          <AnswerFeedback result={correct ? "correct" : val ? "incorrect" : "unanswered"} />
        )}
        {shown[letter] && (
          <span className="d1-workbook-solution">Answer: {answers.join(" / ")}</span>
        )}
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
  const renderCircleChoices = (letter: string, item: Item, i: number) => {
    const id = `${letter}-${i}-0`;
    const val = saved[id] ?? "";
    const picked = val.split(" | ").filter(Boolean);
    const both = Boolean(item.both);
    const correct = both
      ? item.answers.every((answer) => picked.some((value) => norm(value) === norm(answer))) &&
        picked.length === item.answers.length
      : item.answers.some((answer) => norm(val) === norm(answer));
    const activeCheck = isChecked(letter, id);
    const parts = item.prompt.split("___");
    return (
      <>
        {item.stem && <div className="c1-u5-stem">{rich(item.stem)}</div>}
        <span style={{ whiteSpace: "pre-line" }}>{rich(parts[0] ?? "")}</span>
        <span
          className="c1-u3-options"
          role="group"
          aria-label={`Exercise ${letter}, item ${i + 1}`}
        >
          {item.choices!.map((choice, j) => {
            const selected = both
              ? picked.some((value) => norm(value) === norm(choice))
              : norm(val) === norm(choice);
            const good = item.answers.some((answer) => norm(answer) === norm(choice));
            return (
              <label className="d1-word-choice" key={choice}>
                {j > 0 && <span aria-hidden="true"> / </span>}
                <input
                  type={both ? "checkbox" : "radio"}
                  name={`${letter}-${i}`}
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
        <span style={{ whiteSpace: "pre-line" }}>{rich(parts[1] ?? "")}</span>
        {activeCheck && (
          <AnswerFeedback result={correct ? "correct" : val ? "incorrect" : "unanswered"} />
        )}
        {shown[letter] && (
          <span className="d1-workbook-solution">Answer: {item.answers.join(" / ")}</span>
        )}
      </>
    );
  };
  return (
    <article id="c1-u5-practice" className="c1-u2-practice c1-u3-practice c1-u5-practice">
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
          {e.passage && (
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
          )}
          {!e.passage && (
            <ol className="d1-workbook-list">
              {e.items.map((item, i) => (
                <li key={`${e.letter}-${i}`}>
                  {item.choices && (e.letter === "A" || e.letter === "B") ? (
                    renderCircleChoices(e.letter, item, i)
                  ) : item.choices ? (
                    <>
                      <span>{rich(item.prompt)}</span>
                      <div className="c1-u3-choice-list">
                        {item.choices.map((choice, choiceIndex) => {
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
                  ) : item.stem ? (
                    <>
                      <div className="c1-u5-stem">{rich(item.stem)}</div>
                      {renderPrompt(e.letter, item, i)}
                    </>
                  ) : e.letter === "H" ? (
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
