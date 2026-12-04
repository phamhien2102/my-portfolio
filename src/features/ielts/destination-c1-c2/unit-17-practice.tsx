"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "./course.css";

const KEY = "destination-c1-c2:unit-17";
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
    .replace(/[.!?]+$/, "")
    .replace(/^\(+|\)+$/g, "");
function rich(text: string) {
  return text.split(/(\*\*.*?\*\*|\*.*?\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**"))
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={index}>{part.slice(1, -1)}</em>;
    return part;
  });
}

const tickAnswers = ["✓", "✔", "tick", "yes"] as const;

type Item = {
  prompt: string;
  answers: string[];
  choices?: string[];
  both?: boolean;
  stem?: string;
  tick?: boolean;
};
type Exercise = {
  letter: string;
  instruction: string;
  items: Item[];
  bank?: string[];
  passage?: string;
  title?: string;
  type?: "circle" | "choice" | "tick";
};

const ex: Exercise[] = [
  {
    letter: "A",
    instruction: "Write a relative pronoun in each gap. Do not use the word *that*.",
    items: [
      {
        prompt: "Davina, ___ kids you met last weekend, works for Cooper's in the high street.",
        answers: ["whose"],
      },
      {
        prompt: "I'll never understand the reason ___ you decided to join the army.",
        answers: ["why"],
      },
      {
        prompt: "The village ___ Alan grew up in is only a few miles from here.",
        answers: ["which"],
      },
      {
        prompt:
          "Have you spoken to that guy ___ daughter might be able to help you with the contract?",
        answers: ["whose"],
      },
      {
        prompt: "Back in the 1970s, ___ I was a teenager, no one ___ I knew had a computer.",
        answers: ["when", "who"],
      },
      {
        prompt:
          "They've just announced that Beddington youth club, ___ we all used to hang out after school, is going to be turned into a casino.",
        answers: ["where"],
      },
      {
        prompt: "Chicago's a city ___ I've always wanted to visit.",
        answers: ["which"],
      },
      {
        prompt: "Do you remember the time ___ we got totally lost?",
        answers: ["when"],
      },
      {
        prompt: "The cows ___ are in that field over there are Friesians.",
        answers: ["which"],
      },
      {
        prompt: "Our cat Tibby, ___ loves being stroked all the time, is 16 years old today!",
        answers: ["who"],
      },
      {
        prompt:
          "Bob wants to become a pop star, ___ seems like a totally unrealistic ambition to me.",
        answers: ["which"],
      },
      {
        prompt: "The official to ___ you need to address your enquiry is temporarily unavailable.",
        answers: ["whom"],
      },
      {
        prompt: "___ spoils the film for me is the ending, ___ is just ridiculous.",
        answers: ["What", "which"],
      },
      {
        prompt: "Julian was the prefect ___ we all liked the best.",
        answers: ["who", "Who"],
      },
    ],
  },
  {
    letter: "B",
    type: "tick",
    instruction: "Tick the relative pronouns in exercise A which can be replaced by *that*.",
    items: [
      { prompt: "1 · **whose**", answers: [""], tick: false },
      { prompt: "2 · **why**", answers: [...tickAnswers], tick: true },
      { prompt: "3 · **which**", answers: [...tickAnswers], tick: true },
      { prompt: "4 · **whose**", answers: [""], tick: false },
      { prompt: "5 · **when**", answers: [""], tick: false },
      { prompt: "5 · **who**", answers: [...tickAnswers], tick: true },
      { prompt: "6 · **where**", answers: [""], tick: false },
      { prompt: "7 · **which**", answers: [...tickAnswers], tick: true },
      { prompt: "8 · **when**", answers: [...tickAnswers], tick: true },
      { prompt: "9 · **which**", answers: [...tickAnswers], tick: true },
      { prompt: "10 · **who**", answers: [""], tick: false },
      { prompt: "11 · **which**", answers: [""], tick: false },
      { prompt: "12 · **whom**", answers: [""], tick: false },
      { prompt: "13 · **What**", answers: [""], tick: false },
      { prompt: "13 · **which**", answers: [""], tick: false },
      { prompt: "14 · **who**", answers: [...tickAnswers], tick: true },
    ],
  },
  {
    letter: "C",
    type: "tick",
    instruction: "Circle the relative pronouns in exercise A which can be omitted.",
    items: [
      { prompt: "1 · **whose**", answers: [""], tick: false },
      { prompt: "2 · **why**", answers: [...tickAnswers], tick: true },
      { prompt: "3 · **which**", answers: [...tickAnswers], tick: true },
      { prompt: "4 · **whose**", answers: [""], tick: false },
      { prompt: "5 · **when**", answers: [""], tick: false },
      { prompt: "5 · **who**", answers: [...tickAnswers], tick: true },
      { prompt: "6 · **where**", answers: [""], tick: false },
      { prompt: "7 · **which**", answers: [...tickAnswers], tick: true },
      { prompt: "8 · **when**", answers: [...tickAnswers], tick: true },
      { prompt: "9 · **which**", answers: [""], tick: false },
      { prompt: "10 · **who**", answers: [""], tick: false },
      { prompt: "11 · **which**", answers: [""], tick: false },
      { prompt: "12 · **whom**", answers: [""], tick: false },
      { prompt: "13 · **What**", answers: [""], tick: false },
      { prompt: "13 · **which**", answers: [""], tick: false },
      { prompt: "14 · **who**", answers: [...tickAnswers], tick: true },
    ],
  },
  {
    letter: "D",
    instruction:
      "If a word or phrase in bold is correct, put a tick. If it is incorrect, rewrite it correctly on the line.",
    items: [
      {
        prompt:
          "We took the dog **who we'd found it** abandoned in the street straight to the vet.",
        answers: ["which we'd found", "that we'd found"],
      },
      {
        prompt: "Would any boys **who's** surnames begin with M please raise your hands?",
        answers: ["whose"],
      },
      {
        prompt: "The day **which** I first met your mother was the best day of my life.",
        answers: ["when", "that", "on which"],
      },
      {
        prompt:
          "Alfredo thought for a second, and then began to write: 'To **Whom** It May Concern …'.",
        answers: [...tickAnswers],
      },
      {
        prompt: "The woman **who** I spoke to was extremely helpful.",
        answers: [...tickAnswers],
      },
      {
        prompt: "The film **which I really want to see it** is the new one with Johnny Depp.",
        answers: ["which I really want to see", "I really want to see"],
      },
      {
        prompt: "No, the hospital **where you were born there** was closed down quite a while ago.",
        answers: ["you were born"],
      },
      {
        prompt: "Could you just give me one reason **why** you would say something like that?",
        answers: [...tickAnswers],
      },
      {
        prompt: "The table **where** we sat at had a lovely view of the Acropolis.",
        answers: ["which"],
      },
      {
        prompt: "**That** bothers me is why the police took so long to charge them.",
        answers: ["What"],
      },
      {
        prompt: "The guy **whose car you just hit it** is a traffic warden!",
        answers: ["whose car you just hit", "Whose car you just hit"],
      },
    ],
  },
  {
    letter: "E",
    instruction: "Add commas to the sentences where necessary.",
    items: [
      {
        prompt: "We were staying at the hotel that you recommended to us.",
        answers: [
          ...tickAnswers,
          "We were staying at the hotel that you recommended to us.",
          "no commas",
          "none",
        ],
      },
      {
        prompt: "The film which was directed by Mel Gibson is actually in Hebrew.",
        answers: [
          "The film, which was directed by Mel Gibson, is actually in Hebrew.",
          "The film, which was directed by Mel Gibson, is actually in Hebrew",
        ],
      },
      {
        prompt: "The person who I look up to more than anyone else is my Uncle Geoffrey.",
        answers: [
          ...tickAnswers,
          "The person who I look up to more than anyone else is my Uncle Geoffrey.",
          "no commas",
          "none",
        ],
      },
      {
        prompt: "I bumped into Katherine the other day which was a strange coincidence.",
        answers: [
          "I bumped into Katherine the other day, which was a strange coincidence.",
          "I bumped into Katherine the other day, which was a strange coincidence",
        ],
      },
      {
        prompt: "Is that the book which you were telling me about the other day?",
        answers: [
          ...tickAnswers,
          "Is that the book which you were telling me about the other day?",
          "no commas",
          "none",
        ],
      },
      {
        prompt: "The best man at my wedding who used to live in Germany has just moved to China.",
        answers: [
          "The best man at my wedding, who used to live in Germany, has just moved to China.",
          "The best man at my wedding, who used to live in Germany, has just moved to China",
        ],
      },
      {
        prompt: "Have you got a suggestion which doesn't involve spending a lot of money?",
        answers: [
          ...tickAnswers,
          "Have you got a suggestion which doesn't involve spending a lot of money?",
          "no commas",
          "none",
        ],
      },
      {
        prompt:
          "Warwick University where I spent three wonderful years is one of the top ten universities in the country.",
        answers: [
          "Warwick University, where I spent three wonderful years, is one of the top ten universities in the country.",
          "Warwick University, where I spent three wonderful years, is one of the top ten universities in the country",
        ],
      },
    ],
  },
  {
    letter: "F",
    instruction: "Write one word in each gap.",
    items: [
      {
        prompt: "Do you really think the month ___ which you're born affects your character?",
        answers: ["in"],
      },
      {
        prompt: "They declared war on Austria, the reason ___ which completely escapes me now.",
        answers: ["for"],
      },
      {
        prompt: "There are five slices of pizza left, two ___ which we'd better save for Justin.",
        answers: ["of"],
      },
      {
        prompt: "Is the day ___ which you arrive a Friday?",
        answers: ["on"],
      },
      {
        prompt: "Josephine came to the rescue, of course, ___ which I'm eternally grateful.",
        answers: ["for"],
      },
      {
        prompt: "There were 20 people at the meeting, some ___ whom I'd never met before.",
        answers: ["of"],
      },
      {
        prompt:
          "The law needs to be strengthened, ___ which I mean the police need to be given new powers.",
        answers: ["by"],
      },
      {
        prompt: "___ whom did you speak?",
        answers: ["To", "With", "to", "with"],
      },
      {
        prompt: "I looked at several possible presents, none ___ which were appropriate.",
        answers: ["of"],
      },
      {
        prompt:
          "She studied in Berlin from 1916 to 1923, ___ which time many people still believed that women had no role in scientific research.",
        answers: ["at"],
      },
      {
        prompt: "The region ___ which most of the wine is produced is to the south.",
        answers: ["in"],
      },
      {
        prompt: "Jackson directed over 30 westerns, many ___ which are now available on DVD.",
        answers: ["of"],
      },
    ],
  },
  {
    letter: "G",
    instruction: "Rewrite as one sentence using a relative clause.",
    items: [
      {
        stem: "That tree is an oak. My grandfather planted it 60 years ago.",
        prompt: "___",
        answers: [
          "That tree, which my grandfather planted 60 years ago, is an oak.",
          "That tree which my grandfather planted 60 years ago is an oak.",
        ],
      },
      {
        stem: "Tina and Charlie are having a party this Saturday. They're identical twins.",
        prompt: "___",
        answers: ["Tina and Charlie, who are identical twins, are having a party this Saturday."],
      },
      {
        stem: "On the Friday, we spent most of the day sitting in the port. On the Friday, the ferry was delayed.",
        prompt: "___",
        answers: [
          "On the Friday, when the ferry was delayed, we spent most of the day sitting in the port.",
        ],
      },
      {
        stem: "Barbara used to work in the Personnel Department. You met her at Libby's last Thursday.",
        prompt: "___",
        answers: [
          "Barbara, who you met at Libby's last Thursday, used to work in the Personnel Department.",
          "Barbara, whom you met at Libby's last Thursday, used to work in the Personnel Department.",
        ],
      },
      {
        stem: "Let's go to da Vinci's. They do a great pepper steak there.",
        prompt: "___",
        answers: [
          "Let's go to da Vinci's, where they do a great pepper steak.",
          "Let's go to da Vinci's, where they do a great pepper steak there.",
        ],
      },
      {
        stem: "This book was once owned by Sir Francis Drake. It was given to me by my great aunt.",
        prompt: "___",
        answers: [
          "This book, which was given to me by my great aunt, was once owned by Sir Francis Drake.",
          "This book, which was once owned by Sir Francis Drake, was given to me by my great aunt.",
        ],
      },
      {
        stem: "Why did Danny decide to enter the marathon? Danny's totally unfit.",
        prompt: "___",
        answers: [
          "Why did Danny, who's totally unfit, decide to enter the marathon?",
          "Why did Danny, who is totally unfit, decide to enter the marathon?",
        ],
      },
      {
        stem: "Guy is now engaged to my sister. His sister is married to my brother.",
        prompt: "___",
        answers: ["Guy, whose sister is married to my brother, is now engaged to my sister."],
      },
    ],
  },
  {
    letter: "H",
    type: "circle",
    instruction: "Circle the correct word or phrase. If both are correct, circle both.",
    items: [
      {
        prompt: "After ___ three hamburgers, it's no wonder you feel sick!",
        choices: ["eating", "having eaten"],
        answers: ["eating", "having eaten"],
        both: true,
      },
      {
        prompt: "___ exactly what to do, I was pretty confident I wouldn't embarrass myself.",
        choices: ["Having been told", "Telling"],
        answers: ["Having been told"],
      },
      {
        prompt: "___ the opportunity, would you like to spend a year abroad?",
        choices: ["Given", "Giving"],
        answers: ["Given"],
      },
      {
        prompt: "Philip was the only person ___ the committee on track.",
        choices: ["keeping", "who was keeping"],
        answers: ["keeping", "who was keeping"],
        both: true,
      },
      {
        prompt: "___ an advert in the paper, we decided to write off for more information.",
        choices: ["Having seen", "Seen"],
        answers: ["Having seen"],
      },
      {
        prompt: "The zoo-keeper ___ in the incident is now in a stable condition.",
        choices: ["injured", "having injured"],
        answers: ["injured"],
      },
      {
        prompt: "___ a US citizen, Eleni knew it would be difficult to get a visa.",
        choices: ["Not being", "Not to be"],
        answers: ["Not being"],
      },
      {
        prompt: "After ___ a statement, I was allowed to leave.",
        choices: ["made", "having made"],
        answers: ["having made"],
      },
      {
        prompt: "___ how to use the software, Adrian quickly started designing his logo.",
        choices: ["Shown", "Having been shown"],
        answers: ["Shown", "Having been shown"],
        both: true,
      },
      {
        prompt: "___ from the top of the stairs, Jill and I could hear raised voices.",
        choices: ["Listening", "Having listened"],
        answers: ["Listening"],
      },
      {
        prompt: "___ onto the property ladder is the aim of most young couples.",
        choices: ["To get", "Getting"],
        answers: ["To get", "Getting"],
        both: true,
      },
      {
        prompt: "I was told that I was ___ sure that the press would be there.",
        choices: ["to make", "making"],
        answers: ["to make"],
      },
    ],
  },
  {
    letter: "I",
    instruction:
      "Write the verb in brackets in the correct form. Write only one or two words in each gap.",
    items: [
      {
        prompt: "I'd love to get some work experience in an office, ___ (**give**) the chance.",
        answers: ["given"],
      },
      {
        prompt:
          "After ___ (**get**) so bad a school report, you can't blame your parents for being angry.",
        answers: ["getting", "having got"],
      },
      {
        prompt: "The three men ___ (**arrest**) have not been named.",
        answers: ["arrested"],
      },
      {
        prompt: "We were only given a room with a balcony after ___ (**complain**) to the manager.",
        answers: ["complaining", "having complained"],
      },
      {
        prompt:
          "___ (**see**) Arctic Monkeys play live before, Josh was desperate to get tickets to their next gig.",
        answers: ["Having seen"],
      },
      {
        prompt: "___ (**swim**) along the seabed, the divers were shocked to find a sunken car.",
        answers: ["Swimming"],
      },
      {
        prompt: "___ (**apply**) for the job, I forgot all about it until the letter came.",
        answers: ["Having applied"],
      },
      {
        prompt: "Is Bentley's the only department store ___ (**start**) its sale on Boxing Day?",
        answers: ["starting"],
      },
      {
        prompt: "___ (**want**) to create trouble, Dad didn't raise any objections.",
        answers: ["Not wanting"],
      },
      {
        prompt:
          "It's Sophie's role ___ (**wait**) at the entrance on Tuesday evening to welcome the guests.",
        answers: ["to wait"],
      },
      {
        prompt: "___ (**shoot**) in the arm, the man ran bleeding into the undergrowth.",
        answers: ["Shot"],
      },
      {
        prompt: "___ (**make**) mistakes is only human!",
        answers: ["To make", "Making"],
      },
    ],
  },
  {
    letter: "J",
    type: "choice",
    instruction: "Choose the correct answer.",
    title: "Out-of-body experiences",
    passage:
      "(1) ___ most scientists dismiss tales of out-of-body experiences on the operating table as dreams and delusions, there are some cases which seem to defy rational explanation. Take Margaret Frobisher. In 2003, she was undergoing a routine operation under general anaesthetic at Sansdown Hospital in Kent. There were serious complications, (2) ___, and her heart stopped beating. Try (3) ___ they might, the surgeon and anaesthetist were unable to resuscitate her. Finally, after eight minutes, they succeeded. (4) ___ having been clinically dead, Margaret suffered no brain damage and no adverse side effects. The story doesn't stop there, (5) ___. When the anaesthetist went to visit her in her hospital bed, Margaret Frobisher recounted an amazing story. She said she vividly remembered floating above the operating table. And (6) ___ her never having been conscious in that room at any time, she described the room and the resuscitation attempt in great detail. She said that (7) ___ three of the walls were bright white, one was dark grey. This was true. She also said that, on the top of a cabinet in a corner of the operating theatre, there was an old book. (8) ___ the anaesthetist didn't – and couldn't – believe her, she checked. There, just as Margaret Frobisher had described it, was the book. (9) ___ as they tried, no one at the hospital could explain how Margaret could have known about the book. Even (10) ___ one does not believe in a 'soul' or in life after death, it is difficult to explain what happened in that operating theatre when Margaret Frobisher's heart stopped beating.",
    items: [
      {
        prompt: "1",
        choices: ["A Despite", "B While", "C However", "D In spite"],
        answers: ["B"],
      },
      {
        prompt: "2",
        choices: ["A whereas", "B although", "C however", "D despite"],
        answers: ["C"],
      },
      {
        prompt: "3",
        choices: ["A as", "B for", "C with", "D so"],
        answers: ["A"],
      },
      {
        prompt: "4",
        choices: ["A However", "B Whereas", "C Although", "D Despite"],
        answers: ["D"],
      },
      {
        prompt: "5",
        choices: ["A even if", "B even though", "C although", "D though"],
        answers: ["D"],
      },
      {
        prompt: "6",
        choices: ["A in spite of", "B although", "C however", "D while"],
        answers: ["A"],
      },
      {
        prompt: "7",
        choices: ["A nevertheless", "B whereas", "C in spite of", "D however"],
        answers: ["B"],
      },
      {
        prompt: "8",
        choices: ["A In spite", "B However", "C Even though", "D Despite"],
        answers: ["C"],
      },
      {
        prompt: "9",
        choices: ["A Most", "B More", "C Much", "D Many"],
        answers: ["C"],
      },
      {
        prompt: "10",
        choices: ["A so", "B if", "C though", "D that"],
        answers: ["B"],
      },
    ],
  },
  {
    letter: "K",
    instruction:
      "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between three and eight words, including the word given.",
    items: [
      {
        prompt:
          "Despite having looked for it everywhere, Donald never found his contact lens.\nhe\nEven ___ for it everywhere, Donald never found his contact lens.",
        answers: ["though he looked", "though he had looked", "though he'd looked"],
      },
      {
        prompt:
          "The stadium won't be ready for the Olympics whether they start building tomorrow or not.\neven\nThe stadium won't be ready for the Olympics ___ building tomorrow.",
        answers: ["even if they start"],
      },
      {
        prompt:
          "The electricians are on strike but the BBC is still broadcasting.\nspite\nThe BBC is still broadcasting ___ the electricians are on strike.",
        answers: ["in spite of the fact that", "in spite of the fact"],
      },
      {
        prompt:
          "Although no one gave us an invitation, we were still able to get into the club.\ngiven\nWe were still able to get into the club in ___ an invitation.",
        answers: [
          "spite of not being given",
          "spite of our not being given",
          "spite of not having been given",
          "spite of our not having been given",
        ],
      },
      {
        prompt:
          "Dom couldn't finish the crossword despite really trying hard.\nmight\nTry ___, Dom couldn't finish the crossword.",
        answers: ["as he might"],
      },
      {
        prompt:
          "Although Sarah shouted loudly, she wasn't able to get the audience to pay attention.\nmight\nHowever ___, Sarah wasn't able to get the audience to pay attention.",
        answers: ["loudly she might have shouted", "loudly she might shout"],
      },
      {
        prompt:
          "I couldn't persuade Tim in spite of my begging him to come with us.\nas\nMuch ___, I couldn't persuade Tim to come with us.",
        answers: ["as I begged", "as I begged him to", "as I begged him"],
      },
      {
        prompt:
          "Despite our being late, we didn't think for a second we wouldn't make it on time.\nthough\nLate ___, we didn't think for a second we wouldn't make it on time.",
        answers: ["though we were"],
      },
    ],
  },
  {
    letter: "L",
    type: "choice",
    instruction: "Choose the correct answer.",
    items: [
      {
        prompt:
          "More than 80 people came to the exhibition, many of ___ children had pictures on the walls.",
        choices: ["A who", "B whom", "C whose", "D which"],
        answers: ["C"],
      },
      {
        prompt: "The man ___ to safety was in his forties.",
        choices: ["A who was lifting", "B lifting", "C lifted", "D having been lifted"],
        answers: ["C"],
      },
      {
        prompt: "Who was the receptionist ___ the phone at the time?",
        choices: ["A answering", "B was answering", "C having answered", "D to answer"],
        answers: ["A"],
      },
      {
        prompt:
          "___ a scholarship, I entered the frightening and unknown territory of private education.",
        choices: ["A To award", "B To be awarded", "C Having awarded", "D Having been awarded"],
        answers: ["D"],
      },
      {
        prompt: "___ half a chance, I'd be there in a flash!",
        choices: ["A Giving", "B Given", "C Being given", "D To be given"],
        answers: ["B"],
      },
      {
        prompt: "___ quickly we ran, we just couldn't catch up with the van.",
        choices: ["A Although", "B Even", "C Much", "D However"],
        answers: ["D"],
      },
    ],
  },
  {
    letter: "M",
    instruction: "Write one word in each gap.",
    title: "Broken bones",
    passage:
      "Most of us will suffer from a 'fracture', (1) [[1]] is the medical term for a broken bone, at some point in our lives. A patient (2) [[2]] arm, let's say, is suspected of being broken will first be given an X-ray. (3) [[3]] determined the extent of the fracture, the orthopaedic surgeon will decide on the most effective treatment. For a fracture (4) [[4]] manipulation is required, (5) [[5]] may involve the patient being given a general anaesthetic while the bone is essentially re-broken. Patients (6) [[6]] have more serious fractures may require 'fracture fixation', (7) [[7]] which pins and rods are connected to the bone to strengthen it. (8) [[8]] , for simple fractures, a cast – often (9) [[9]] out of plaster of Paris or fibreglass – is all that is required. (10) [[10]] a broken upper leg can take anything up to twelve weeks to heal, a broken toe can heal in just three weeks. Their plaster cast (11) [[11]] off, the patient will almost certainly require physiotherapy to exercise a limb (12) [[12]] has been inactive for several weeks. (13) [[13]] advances in medical technology, (14) [[14]] get a frail elderly person's fracture to heal is still remarkably difficult. Even (15) [[15]] the fracture has been treated in the right way, it is quite possible that the bone will never fully heal.",
    items: [
      { prompt: "", answers: ["which"] },
      { prompt: "", answers: ["whose"] },
      { prompt: "", answers: ["Having"] },
      { prompt: "", answers: ["where"] },
      { prompt: "", answers: ["this"] },
      { prompt: "", answers: ["who", "that"] },
      { prompt: "", answers: ["in"] },
      { prompt: "", answers: ["However"] },
      { prompt: "", answers: ["made"] },
      { prompt: "", answers: ["Although", "Though", "Whereas"] },
      { prompt: "", answers: ["taken"] },
      { prompt: "", answers: ["which", "that"] },
      { prompt: "", answers: ["Despite"] },
      { prompt: "", answers: ["to"] },
      { prompt: "", answers: ["if", "when"] },
    ],
  },
];

function parseAlternatives(raw: string) {
  return raw
    .split("/")
    .map((part) => part.trim())
    .filter(Boolean);
}

function isTickValue(value: string) {
  return ["✓", "✔", "tick", "yes"].includes(norm(value));
}

function matchesAny(val: string, answers: string[]) {
  const normalised = norm(val);
  if (answers.some((a) => ["✓", "✔", "tick", "yes"].includes(norm(a)))) {
    return isTickValue(val);
  }
  return answers.some((a) => parseAlternatives(a).some((opt) => norm(opt) === normalised));
}

export function Unit17Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Unit 17 answers?")) return;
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
    const tickExercise = letter === "D" || letter === "E";
    return (
      <span className="c1-u3-input">
        {tickExercise && (
          <button
            type="button"
            className="c1-u3-tick-button"
            aria-label={`Enter a tick for exercise ${letter}, item ${i + 1}`}
            aria-pressed={isTickValue(val)}
            onClick={() => save(id, isTickValue(val) ? "" : "✓")}
          >
            ✓
          </button>
        )}
        <input
          className="d1-workbook-field"
          aria-label={`Exercise ${letter}, item ${i + 1}${blank ? `, gap ${blank + 1}` : ""}`}
          value={val}
          onChange={(e) => save(id, e.target.value)}
          data-result={
            activeCheck ? (correct ? "correct" : val ? "incorrect" : "unanswered") : undefined
          }
        />
        {activeCheck && (
          <AnswerFeedback result={correct ? "correct" : val ? "incorrect" : "unanswered"} />
        )}
        {shown[letter] && (
          <span className="d1-workbook-solution">
            Answer:{" "}
            {item.answers
              .filter((a) => !["✔", "tick", "yes", "no commas", "none"].includes(norm(a)))
              .filter((a, index, all) => all.findIndex((x) => norm(x) === norm(a)) === index)
              .join(" / ") || "✓"}
          </span>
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
              <label className="d1-word-choice" key={`${choice}-${j}`}>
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

  const renderTick = (letter: string, item: Item, i: number) => {
    const id = `${letter}-${i}-0`;
    const val = saved[id] ?? "";
    const ticked = isTickValue(val);
    const correct = item.tick ? ticked : !ticked;
    const activeCheck = isChecked(letter, id);
    return (
      <div className="c1-u2-fieldrow">
        <label className="c1-u2-select-line">
          <input
            type="checkbox"
            checked={ticked}
            onChange={(event) => save(id, event.target.checked ? "✓" : "")}
            aria-label={`Exercise ${letter}, item ${i + 1}: ${item.prompt.replace(/\*/g, "")}`}
          />
          <span>{rich(item.prompt)}</span>
        </label>
        {activeCheck && <AnswerFeedback result={correct ? "correct" : "incorrect"} />}
        {shown[letter] && (
          <span className="d1-workbook-solution">Answer: {item.tick ? "✓" : "(no tick)"}</span>
        )}
      </div>
    );
  };

  const renderTransform = (letter: string, item: Item, i: number) => {
    const lines = item.prompt.split("\n");
    const stem = lines[0] ?? "";
    const cue = lines[1] ?? "";
    const gapLine = lines.slice(2).join("\n");
    return (
      <>
        <div className="c1-u5-stem">{rich(stem)}</div>
        {cue && (
          <div className="c1-u5-stem">
            <strong>{cue}</strong>
          </div>
        )}
        {renderPrompt(letter, { ...item, prompt: gapLine || item.prompt }, i)}
      </>
    );
  };

  const renderChoiceItem = (letter: string, item: Item, i: number) => {
    const id = `${letter}-${i}-0`;
    const val = saved[id] ?? "";
    return (
      <>
        {item.stem && (
          <div className="c1-u5-stem" style={{ whiteSpace: "pre-line" }}>
            {rich(item.stem)}
          </div>
        )}
        {item.prompt && !/^\d+$/.test(item.prompt) ? (
          <span>{rich(item.prompt.replace("___", "……"))}</span>
        ) : item.prompt && /^\d+$/.test(item.prompt) ? (
          <span className="c1-u5-stem">
            <strong>({item.prompt})</strong>
          </span>
        ) : null}
        <div className="c1-u3-choice-list">
          {item.choices!.map((choice, choiceIndex) => {
            const value = choice.slice(0, 1);
            const selected = val === value;
            const good = item.answers.includes(value);
            return (
              <label key={`${value}-${choiceIndex}`}>
                <input
                  type="radio"
                  name={`${letter}-${i}`}
                  checked={selected}
                  onChange={() => save(id, value)}
                />
                <span
                  data-result={
                    isChecked(letter, id) && selected ? (good ? "correct" : "incorrect") : undefined
                  }
                >
                  {choice}
                </span>
              </label>
            );
          })}
        </div>
        {isChecked(letter, id) && (
          <AnswerFeedback
            result={item.answers.includes(val) ? "correct" : val ? "incorrect" : "unanswered"}
          />
        )}
        {shown[letter] && <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>}
      </>
    );
  };

  return (
    <article
      id="c1-u17-practice"
      className="c1-u2-practice c1-u3-practice c1-u5-practice c1-u7-practice c1-u9-practice c1-u13-practice c1-u17-practice"
    >
      {ex.map((e) => (
        <section className="d1-workbook-exercise" key={e.letter}>
          <h2>
            <span className="d1-exercise-letter">{e.letter}</span> {rich(e.instruction)}
          </h2>
          {e.title && <h3 className="c1-u2-category">{e.title}</h3>}
          {e.passage && e.type === "choice" ? (
            <div className="c1-u2-passage c1-u3-passage" style={{ whiteSpace: "pre-wrap" }}>
              {rich(e.passage)}
            </div>
          ) : null}
          {e.passage && e.type !== "choice" ? (
            <div className={`c1-u2-passage c1-u3-passage c1-u3-passage-${e.letter}`}>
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
                  {e.type === "tick" ? (
                    renderTick(e.letter, item, i)
                  ) : e.type === "circle" && item.choices ? (
                    renderCircleChoices(e.letter, item, i)
                  ) : e.type === "choice" && item.choices ? (
                    renderChoiceItem(e.letter, item, i)
                  ) : item.stem ? (
                    <>
                      <div className="c1-u5-stem">{rich(item.stem)}</div>
                      {renderPrompt(e.letter, item, i)}
                    </>
                  ) : e.letter === "K" ? (
                    renderTransform(e.letter, item, i)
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
