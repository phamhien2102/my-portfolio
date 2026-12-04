"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "./course.css";

const KEY = "destination-c1-c2:unit-15";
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

const tickAnswers = ["✓", "✔", "tick"] as const;

type Item = {
  prompt: string;
  answers: string[];
  choices?: string[];
  both?: boolean;
  stem?: string;
  adverb?: string;
};
type Exercise = {
  letter: string;
  instruction: string;
  items: Item[];
  bank?: string[];
  banks?: string[][];
  passage?: string;
  title?: string;
  type?: "circle" | "choice" | "position" | "tick-rewrite";
};

const ex: Exercise[] = [
  {
    letter: "A",
    type: "tick-rewrite",
    instruction:
      "If the word in bold is correct, put a tick. If it is incorrect, rewrite it correctly.",
    items: [
      {
        prompt: "Whenever she gets home from work, Mum always seems **unhappily** about something.",
        answers: ["unhappy"],
      },
      {
        prompt: "I don't know what's in it, but it smells **strongly** of cinnamon.",
        answers: [...tickAnswers],
      },
      {
        prompt: "When Terry finally became **calmly**, I asked him what had happened.",
        answers: ["calm"],
      },
      {
        prompt:
          "I'm glad I didn't go on holiday with Efy and Graham because it sounded **dreadfully**.",
        answers: ["dreadful"],
      },
      {
        prompt: "It's hard to believe that the seeds you planted have grown so **quickly**.",
        answers: [...tickAnswers],
      },
      {
        prompt: "The car sped past me and turned **sharply** into the next street.",
        answers: [...tickAnswers],
      },
      {
        prompt: "The actors could tell that the audience were growing **restlessly**.",
        answers: ["restless"],
      },
      {
        prompt: "Why are you looking so **accusingly** at me?",
        answers: [...tickAnswers],
      },
      {
        prompt: "Add some chilli to the curry because it doesn't taste **spicily** enough.",
        answers: ["spicy"],
      },
      {
        prompt:
          "I don't think I get **angrily** very often, but one or two people do really annoy me.",
        answers: ["angry"],
      },
      {
        prompt: "In the darkness, I felt **nervously** for the light switch and finally found it.",
        answers: [...tickAnswers],
      },
      {
        prompt: "Tim appeared **tiredly** after his tennis match.",
        answers: ["tired"],
      },
    ],
  },
  {
    letter: "B",
    instruction: "Complete the sentences using the words in bold. Add any other words you need.",
    items: [
      {
        prompt: "I haven't had this ___ at work for a long time. (*day, hard*)",
        answers: ["hard a day"],
      },
      {
        prompt:
          "So ___ was it that I never went back to that country again. (*experience, frightening*)",
        answers: ["frightening an experience"],
      },
      {
        prompt:
          "If we'd known how ___ it was going to be, we wouldn't have agreed to do it. (*difficult, task*)",
        answers: ["difficult a task"],
      },
      {
        prompt: "It was as ___ as I'd seen in a long time. (*moving, performance*)",
        answers: ["moving a performance"],
      },
      {
        prompt:
          "Alex has got that ___ he never seems to have to work hard at school. (*good, memory*)",
        answers: ["good a memory"],
      },
      {
        prompt: "It was too ___ to turn down. (*offer, tempting*)",
        answers: ["tempting an offer"],
      },
      {
        prompt:
          "No matter how ___ you have, there's always the risk of failure. (*career, successful*)",
        answers: ["successful a career"],
      },
      {
        prompt: "I don't think I'll ever be as ___ as my brother. (*good, pianist*)",
        answers: ["good a pianist"],
      },
    ],
  },
  {
    letter: "C",
    instruction: "Complete the sentences using the words in bold in the correct order.",
    items: [
      {
        prompt:
          "Oh, what a/an ___ sculpture! Did you buy it when you were there? (*African, gorgeous, little*)",
        answers: ["a gorgeous little African", "gorgeous little African"],
      },
      {
        prompt:
          "Have you seen my ___ boots anywhere? I'm sure I left them here. (*black, climbing, leather*)",
        answers: ["black leather climbing"],
      },
      {
        prompt:
          "They've got some ___ shoes in the sale at Derbyshire's. (*ballet, fantastic, pink, Russian, silk*)",
        answers: ["fantastic pink Russian silk ballet"],
      },
      {
        prompt:
          "Didn't the bride look lovely in that ___ dress? (*beautiful, cotton, cream, wedding*)",
        answers: ["beautiful cream cotton wedding"],
      },
      {
        prompt: "Does Spencer still drive that ___ car of his? (*blue, foreign, ugly*)",
        answers: ["ugly blue foreign"],
      },
      {
        prompt:
          "It's hard to imagine that such a ___ frog is so important to the local environment. (*Amazonian, green, tiny*)",
        answers: ["tiny green Amazonian"],
      },
      {
        prompt:
          "Andrea has a ___ rug on the floor in her bedroom. (*long, lovely, sheepskin, white*)",
        answers: ["lovely long white sheepskin"],
      },
      {
        prompt: "The clown was wearing a ___ wig and a red nose. (*funny, plastic, red*)",
        answers: ["funny red plastic"],
      },
      {
        prompt:
          "I couldn't believe it when Sylvia turned up in the same ___ hat that she wore last time. (*horrible, wide, yellow*)",
        answers: ["horrible wide yellow"],
      },
      {
        prompt:
          "When are you going to get rid of those ___ trousers? (*dreadful, French, nylon, short*)",
        answers: ["dreadful short French nylon"],
      },
    ],
  },
  {
    letter: "D",
    type: "position",
    instruction:
      "Circle the best position for each adverb in bold. There may be more than one answer.",
    title: "The Millennium Dome",
    items: [
      {
        prompt:
          "The Millennium Dome, or the O2 as (A) it (B) is (C) called (D) now that the mobile company of that name owns the naming rights, has become a distinctive part of the London skyline.",
        adverb: "correctly",
        choices: ["A", "B", "C", "D"],
        answers: ["C"],
      },
      {
        prompt:
          "It was built for the millennium celebrations of 2000, and (A) a number of people (B) criticised (C) the high cost of construction (D).",
        adverb: "strongly",
        choices: ["A", "B", "C", "D"],
        answers: ["B"],
      },
      {
        prompt:
          "Costing £789 million to build and operate for a year, (A) it (B) failed (C) to reach (D) its target of 12 million visitors.",
        adverb: "completely",
        choices: ["A", "B", "C", "D"],
        answers: ["B", "C"],
        both: true,
      },
      {
        prompt:
          "Even Michael Heseltine, the politician who was originally in charge of the Dome, later admitted that (A) it (B) would (C) have been (D) better to build something else.",
        adverb: "probably",
        choices: ["A", "B", "C", "D"],
        answers: ["B", "C"],
        both: true,
      },
      {
        prompt:
          "Although the press were critical, (A) people who visited the Dome (B) had (C) a positive experience (D).",
        adverb: "often",
        choices: ["A", "B", "C", "D"],
        answers: ["B"],
      },
      {
        prompt:
          "Even with low visitor numbers, (A) it (B) was (C) the most popular attraction in Britain in 2000 (D).",
        adverb: "easily",
        choices: ["A", "B", "C", "D"],
        answers: ["C"],
      },
      {
        prompt:
          "Although (A) it (B) is (C) closed (D), the Dome has a bright future as a venue for pop concerts and other events.",
        adverb: "now",
        choices: ["A", "B", "C", "D"],
        answers: ["C", "D"],
        both: true,
      },
    ],
  },
  {
    letter: "E",
    instruction:
      "Complete with an appropriate comparative or superlative form of the words in the box. Add any other words you need.",
    bank: [
      "demanding",
      "few",
      "funny",
      "hard",
      "long",
      "observant",
      "reliable",
      "slight",
      "ugly",
      "valuable",
    ],
    items: [
      {
        prompt:
          "I thought this week's programme was far ___ last week's, so it's definitely improving.",
        answers: ["funnier than"],
      },
      {
        prompt:
          "My new laptop is ___ my old one, but I suppose it was quite cheap so I shouldn't be surprised.",
        answers: ["less reliable than"],
      },
      {
        prompt:
          "Jim Carter knows what he wants from employees, and I don't think I've ever worked for ___ manager.",
        answers: ["a more demanding"],
      },
      {
        prompt: "Because of its internal structure, diamond is ___ substance known.",
        answers: ["the hardest"],
      },
      {
        prompt: "Beside the house, there stood ___ tower block I had ever seen.",
        answers: ["the ugliest"],
      },
      {
        prompt: "If the conflict goes on any ___, more people are going to lose their lives.",
        answers: ["longer"],
      },
      {
        prompt: "___ his Portrait of Dr. Gachet, van Gogh's Irises still sold for $49 million.",
        answers: ["Less valuable than"],
      },
      {
        prompt:
          "Even ___ amongst us soon realise when a friend has changed their appearance in some way.",
        answers: ["the least observant"],
      },
      {
        prompt: "I'm afraid that what you're saying doesn't make ___ difference to how I feel.",
        answers: ["the slightest"],
      },
      {
        prompt: "Frankly, I think ___ people who know about this, the better.",
        answers: ["the fewer"],
      },
    ],
  },
  {
    letter: "F",
    type: "circle",
    instruction: "Circle the correct word or phrase.",
    items: [
      {
        prompt:
          "It's good to see that Rebecca has become a great ___ more independent than she used to be.",
        choices: ["lot", "deal"],
        answers: ["deal"],
      },
      {
        prompt: "The hotel was ___ from the most luxurious I've stayed in.",
        choices: ["away", "far"],
        answers: ["far"],
      },
      {
        prompt: "The new law is ___ than an attempt to divert attention from the real problems.",
        choices: ["less", "little more"],
        answers: ["little more"],
      },
      {
        prompt: "This is ___ far the worst public transport system I've ever been on.",
        choices: ["by", "from"],
        answers: ["by"],
      },
      {
        prompt: "Have you noticed that the neighbours' trees have grown ___ bigger?",
        choices: ["easily", "considerably"],
        answers: ["considerably"],
      },
      {
        prompt: "My mum's getting ___ older now, so she needs someone to look after her.",
        choices: ["a little", "little"],
        answers: ["a little"],
      },
      {
        prompt: "It was ___ the most delightful little puppy I had ever seen!",
        choices: ["quite", "somewhat"],
        answers: ["quite"],
      },
      {
        prompt: "If you have ___ further problems with your computer, don't hesitate to call me.",
        choices: ["any", "even"],
        answers: ["any"],
      },
      {
        prompt: "I'd say that the woman I saw running away from the bank was ___ taller than I am.",
        choices: ["any", "no"],
        answers: ["no"],
      },
      {
        prompt:
          "Imagen was told that she would have to work a ___ deal harder than she had been doing.",
        choices: ["better", "good"],
        answers: ["good"],
      },
    ],
  },
  {
    letter: "G",
    instruction:
      "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between three and eight words, including the word given.",
    items: [
      {
        prompt:
          "The red shoes are slightly more expensive than the green ones.\nquite\nThe green shoes ___ the red ones.",
        answers: ["are not quite as expensive as", "aren't quite as expensive as"],
      },
      {
        prompt:
          "Richard is much more committed to the project than Grant seems to be.\nlike\nGrant seems to be ___ to the project.",
        answers: [
          "nothing like as committed as Richard",
          "nothing like as committed as Richard is",
        ],
      },
      {
        prompt:
          "If you argue about it more, we'll get to Denver later.\nthe\nThe ___ we'll get to Denver.",
        answers: ["more you argue about it, the later"],
      },
      {
        prompt:
          "My new MP3 player was twice the price of yours.\nexpensive\nYour MP3 player was ___ mine.",
        answers: ["half as expensive as"],
      },
      {
        prompt: "England is much bigger than Wales.\nnowhere\nWales ___ England.",
        answers: ["is nowhere near as big as"],
      },
      {
        prompt:
          "Derek is quite a bit more adventurous than his sister, Annabelle.\nnearly\nAnnabelle ___ her brother, Derek.",
        answers: [
          "isn't nearly as adventurous as",
          "isn't nearly so adventurous as",
          "is not nearly as adventurous as",
          "is not nearly so adventurous as",
        ],
      },
      {
        prompt: "Bigger cities have higher crime rates.\nthe\nThe ___ the crime rate.",
        answers: ["bigger the city, the higher"],
      },
      {
        prompt:
          "Their first album was considerably more successful than their second.\nnear\nTheir second album ___ their first.",
        answers: ["was nowhere near as successful as"],
      },
    ],
  },
  {
    letter: "H",
    type: "circle",
    instruction: "Underline the word or phrase which cannot complete the sentence.",
    items: [
      {
        prompt: "Jackie didn't like the show so much, but I thought it was ___ perfect.",
        choices: ["absolutely", "quite", "very"],
        answers: ["very"],
      },
      {
        prompt: "You were ___ right about Laura – she is from Manchester.",
        choices: ["completely", "fairly", "totally"],
        answers: ["fairly"],
      },
      {
        prompt: "We've been ___ busy at work, so I'm looking forward to a break.",
        choices: ["absolutely", "a little", "quite"],
        answers: ["absolutely"],
      },
      {
        prompt: "It's ___ pointless trying to persuade Michael to lend you his new car.",
        choices: ["completely", "totally", "very"],
        answers: ["very"],
      },
      {
        prompt: "Anthony seems to be ___ worried about the situation.",
        choices: ["a little", "really", "utterly"],
        answers: ["utterly"],
      },
      {
        prompt: "Jackson's shot from the halfway line was ___ incredible.",
        choices: ["absolutely", "quite", "too"],
        answers: ["too"],
      },
      {
        prompt: "If you think I'm going to help you after what you did, you're ___ wrong.",
        choices: ["a bit", "completely", "quite"],
        answers: ["a bit"],
      },
      {
        prompt: "In the end, the documents that the tax office sent us were ___ useless.",
        choices: ["completely", "totally", "very"],
        answers: ["very"],
      },
    ],
  },
  {
    letter: "I",
    instruction:
      "Complete using the words in the boxes. You need to use one word in each box twice.",
    banks: [
      ["hard", "hardly"],
      ["fair", "fairly"],
      ["free", "freely"],
      ["high", "highly"],
    ],
    items: [
      {
        prompt: "Don't press the keys so ___ or you'll break the keyboard.",
        answers: ["hard"],
      },
      {
        prompt: "This is ___ the most attractive part of the city, is it?",
        answers: ["hardly"],
      },
      {
        prompt: "It's ___ to understand why Isabelle reacted in the way she did.",
        answers: ["hard"],
      },
      {
        prompt: "It's not ___! You never let me go to parties!",
        answers: ["fair"],
      },
      {
        prompt: "Divide the money between you ___.",
        answers: ["fairly"],
      },
      {
        prompt: "I'm ___ satisfied with your progress.",
        answers: ["fairly"],
      },
      {
        prompt: "They're giving away ___ tickets to the concert!",
        answers: ["free"],
      },
      {
        prompt: "This tool moves ___ in any direction.",
        answers: ["freely"],
      },
      {
        prompt: "Can we get in ___ if we're members of the club?",
        answers: ["free"],
      },
      {
        prompt: "I'm always uncomfortable in ___ places.",
        answers: ["high"],
      },
      {
        prompt: "This request is ___ unusual.",
        answers: ["highly"],
      },
      {
        prompt: "The dog jumped ___ and cleared the fence.",
        answers: ["high"],
      },
    ],
  },
  {
    letter: "J",
    instruction: "Write one word in each gap.",
    title: "Vertical living",
    passage:
      "In the 1950s and 60s, the tower block seemed to offer a solution to two problems. Firstly, houses built (1) [[1]] earlier in the century, or even in the nineteenth century, were (2) [[2]] longer suitable for people to live in. Secondly, an increasing population placed a great (3) [[3]] more strain on available space. New, vertical tower blocks, able to house more people in a relatively small space (4) [[4]] a horizontal street, started to appear. The more people got used to living in these structures, (5) [[5]] more they would form the heart of communities, or so the thinking went.\n\nInitially, these blocks were (6) [[6]] popular than the old housing they replaced. They were (7) [[7]] and away the (8) [[8]] affordable alternative for many people, and they also offered excellent views.\n\nHowever, these buildings soon became (9) [[9]] attractive to residents as crime rose. It also became clear that a tower block was (10) [[10]] like as friendly a place to live in (11) [[11]] a traditional street. More often (12) [[12]] not, residents in a tower block didn't interact with each other on a regular basis. Although modern tower blocks are making something of a comeback amongst young professionals, they still have a poor reputation in the minds of many people.",
    items: [
      { prompt: "", answers: ["much"] },
      { prompt: "", answers: ["no"] },
      { prompt: "", answers: ["deal"] },
      { prompt: "", answers: ["than"] },
      { prompt: "", answers: ["the"] },
      { prompt: "", answers: ["more"] },
      { prompt: "", answers: ["far"] },
      { prompt: "", answers: ["most"] },
      { prompt: "", answers: ["less"] },
      { prompt: "", answers: ["nothing"] },
      { prompt: "", answers: ["as"] },
      { prompt: "", answers: ["than"] },
    ],
  },
  {
    letter: "K",
    type: "choice",
    instruction: "Choose the correct answer.",
    items: [
      {
        prompt: "I ___ when Colin asked me to make him a cup of tea.",
        choices: [
          "A had sat hard down",
          "B had sat down hardly",
          "C had hardly sat down",
          "D had hard sat down",
        ],
        answers: ["C"],
      },
      {
        prompt: "Where's that ___ dress that your grandma gave you?",
        choices: [
          "A lovely, long, pink, silk",
          "B pink, long, lovely, silk",
          "C lovely, pink, long, silk",
          "D long, pink, silk, lovely",
        ],
        answers: ["A"],
      },
      {
        prompt: "Although he ___ to Ernest Hemingway, I think his books are unique.",
        choices: [
          "A often has been compared",
          "B has often been compared",
          "C has often compared",
          "D has been comparing often",
        ],
        answers: ["B"],
      },
      {
        prompt:
          "Don't you think ___ in society have a responsibility to help those less fortunate?",
        choices: ["A wealthy", "B wealthier", "C wealthiest", "D the wealthy"],
        answers: ["D"],
      },
      {
        prompt: "The rents in this area are ___ the highest in the city.",
        choices: ["A far from away", "B away by far", "C far and away", "D far to away"],
        answers: ["C"],
      },
      {
        prompt: "The coastguard boarded the ship and found",
        choices: [
          "A four injured alive men",
          "B alive four men injured",
          "C four injured men alive",
          "D injured four alive men",
        ],
        answers: ["C"],
      },
      {
        prompt: "To be honest, Harry has ___ than you have.",
        choices: [
          "A been more helpful considerably",
          "B been considerably more helpful",
          "C been more considerably helpful",
          "D considerably been more helpful",
        ],
        answers: ["B"],
      },
      {
        prompt: "I'm ___ my brother is.",
        choices: [
          "A nowhere like so ambitious",
          "B nothing near as ambitious as",
          "C nothing as ambitious than",
          "D nowhere near as ambitious as",
        ],
        answers: ["D"],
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

function matchesAny(val: string, answers: string[]) {
  const normalised = norm(val);
  if (answers.some((a) => ["✓", "✔", "tick"].includes(norm(a)))) {
    return ["✓", "✔", "tick"].includes(normalised);
  }
  return answers.some((a) => parseAlternatives(a).some((opt) => norm(opt) === normalised));
}

export function Unit15Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Unit 15 answers?")) return;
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

  const renderGap = (letter: string, item: Item, i: number, blank = 0, tick = false) => {
    const id = `${letter}-${i}-${blank}`;
    const val = saved[id] ?? "";
    const answers = gapAnswers(item, blank);
    const correct = matchesAny(val, answers.length ? answers : item.answers);
    const activeCheck = isChecked(letter, id);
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
        {tick && (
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

  const renderPrompt = (letter: string, item: Item, i: number, tick = false) => {
    const parts = item.prompt.split("___");
    if (parts.length === 1)
      return (
        <>
          {rich(item.prompt)} {renderGap(letter, item, i, 0, tick)}
        </>
      );
    return (
      <>
        {parts.map((part, j) => (
          <span key={j}>
            {rich(part)}
            {j < parts.length - 1 && renderGap(letter, item, i, j, tick)}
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

  const renderPosition = (letter: string, item: Item, i: number) => {
    const id = `${letter}-${i}-0`;
    const val = saved[id] ?? "";
    const picked = val.split(" | ").filter(Boolean);
    const both = Boolean(item.both) || item.answers.length > 1;
    const correct = both
      ? item.answers.every((answer) => picked.some((value) => norm(value) === norm(answer))) &&
        picked.length === item.answers.length
      : item.answers.some((answer) => norm(val) === norm(answer));
    const activeCheck = isChecked(letter, id);
    const parts = item.prompt.split(/\(([A-D])\)/g);
    return (
      <>
        <span>
          {parts.map((part, j) => {
            if (j % 2 === 1) {
              const choice = part;
              const selected = both
                ? picked.some((value) => norm(value) === norm(choice))
                : norm(val) === norm(choice);
              const good = item.answers.some((answer) => norm(answer) === norm(choice));
              return (
                <label className="d1-word-choice" key={`${choice}-${j}`}>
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
                    <strong>({choice})</strong>
                  </span>
                </label>
              );
            }
            return <span key={j}>{rich(part)}</span>;
          })}
        </span>{" "}
        <strong>({item.adverb})</strong>
        {activeCheck && (
          <AnswerFeedback result={correct ? "correct" : val ? "incorrect" : "unanswered"} />
        )}
        {shown[letter] && (
          <span className="d1-workbook-solution">Answer: {item.answers.join(" / ")}</span>
        )}
      </>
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

  return (
    <article
      id="c1-u15-practice"
      className="c1-u2-practice c1-u3-practice c1-u5-practice c1-u7-practice c1-u9-practice c1-u13-practice c1-u15-practice"
    >
      {ex.map((e) => (
        <section className="d1-workbook-exercise" key={e.letter}>
          <h2>
            <span className="d1-exercise-letter">{e.letter}</span> {e.instruction}
          </h2>
          {e.title && e.type === "position" && <h3 className="c1-u3-passage-title">{e.title}</h3>}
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
          {e.banks && (
            <div className="c1-u2-bank">
              {e.banks.map((box, bi) => (
                <span key={bi} style={{ display: "inline-block", marginRight: "1.5rem" }}>
                  {box.map((w, i) => (
                    <span key={w}>
                      {i > 0 && <i aria-hidden="true"> • </i>}
                      {w}
                    </span>
                  ))}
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
                  {e.type === "position" ? (
                    renderPosition(e.letter, item, i)
                  ) : e.type === "circle" && item.choices ? (
                    renderCircleChoices(e.letter, item, i)
                  ) : e.type === "choice" && item.choices ? (
                    <>
                      {item.prompt ? <span>{rich(item.prompt)}</span> : null}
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
                  ) : e.type === "tick-rewrite" ? (
                    renderPrompt(e.letter, item, i, true)
                  ) : e.letter === "G" ? (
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
