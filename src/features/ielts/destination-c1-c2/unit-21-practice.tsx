"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "./course.css";

const KEY = "destination-c1-c2:unit-21";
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
const zeroArticle = ["—", "-", "–", "no article", "zero", "none", ""] as const;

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
  type?: "circle" | "choice";
};

const ex: Exercise[] = [
  {
    letter: "A",
    type: "circle",
    instruction: "Circle the correct word. If both are correct, circle both.",
    items: [
      {
        prompt: "Are those ___ or goats in that field over there?",
        choices: ["sheep", "sheeps"],
        answers: ["sheep"],
      },
      {
        prompt: "How many ___ have you got?",
        choices: ["sister-in-laws", "sisters-in-law"],
        answers: ["sisters-in-law"],
      },
      {
        prompt: "Look at those lovely little ___!",
        choices: ["fish", "fishes"],
        answers: ["fish", "fishes"],
        both: true,
      },
      {
        prompt: "I've only got one important piece of ___ to tell you, I think.",
        choices: ["new", "news"],
        answers: ["news"],
      },
      {
        prompt: "The hairdresser quickly swept up the ___ on the floor.",
        choices: ["hair", "hairs"],
        answers: ["hair", "hairs"],
        both: true,
      },
      {
        prompt: "I'll be giving you a lot of ___, so do please take notes.",
        choices: ["information", "informations"],
        answers: ["information"],
      },
      {
        prompt: "We've bought quite a lot of ___ in the last few days.",
        choices: ["furniture", "furnitures"],
        answers: ["furniture"],
      },
      {
        prompt: "Could you give us both ___ to miss PE tomorrow?",
        choices: ["permission", "permissions"],
        answers: ["permission"],
      },
      {
        prompt: "___ is my favourite subject by far.",
        choices: ["Physic", "Physics"],
        answers: ["Physics"],
      },
      {
        prompt: "I think I've got some ___ on me.",
        choices: ["money", "monies"],
        answers: ["money"],
      },
      {
        prompt: "I'm going to give them all the ___ I can.",
        choices: ["advice", "advices"],
        answers: ["advice"],
      },
      {
        prompt: "What kind of ___ are you interested in getting?",
        choices: ["jewellery", "jewelleries"],
        answers: ["jewellery"],
      },
      {
        prompt: "Would you like some ___?",
        choices: ["chocolate", "chocolates"],
        answers: ["chocolate", "chocolates"],
        both: true,
      },
      {
        prompt:
          "You've got to have very good general ___ to go on *Who Wants To Be A Millionaire*.",
        choices: ["knowledge", "knowledges"],
        answers: ["knowledge"],
      },
      {
        prompt: "I've always been interested in ___.",
        choices: ["politic", "politics"],
        answers: ["politics"],
      },
    ],
  },
  {
    letter: "B",
    instruction: "Complete using the correct form of the verb in brackets.",
    items: [
      {
        prompt: "___ (**be**) all the furniture very expensive when you got it?",
        answers: ["Was"],
      },
      {
        prompt: "My earnings ___ (**increase**) considerably over the last two years.",
        answers: ["have increased"],
      },
      {
        prompt: "___ (**be**) all the luggage yours?",
        answers: ["Is", "Was"],
      },
      {
        prompt: "Your pyjamas ___ (**be**) on your bed, I think.",
        answers: ["are", "were"],
      },
      {
        prompt: "Politics ___ (**be**) a love of mine, as well as my profession.",
        answers: ["is", "was"],
      },
      {
        prompt: "___ (**be**) your team doing well in the league right now?",
        answers: ["Is", "Are"],
      },
      {
        prompt: "The people over there ___ (**need**) serving.",
        answers: ["need"],
      },
      {
        prompt: "___ (**be**) the news good or bad?",
        answers: ["Is", "Was"],
      },
      {
        prompt: "There ___ (**be**) blood all over the floor!",
        answers: ["is", "was"],
      },
      {
        prompt: "The cattle ___ (**eat**) at the moment.",
        answers: ["are eating"],
      },
      {
        prompt: "Diabetes ___ (**be**) very common these days.",
        answers: ["is"],
      },
      {
        prompt: "Where ___ (**be**) the scissors?",
        answers: ["are", "were"],
      },
      {
        prompt: "My work ___ (**be**) the most important thing in my life.",
        answers: ["is", "was"],
      },
      {
        prompt: "I think the milk ___ (**go off**). Shall I pour it away?",
        answers: ["has gone off", "is going off"],
      },
      {
        prompt: "The jeans I tried on in the shop yesterday ___ (**be**) far too small.",
        answers: ["were"],
      },
    ],
  },
  {
    letter: "C",
    instruction:
      "If a word in bold is correct, put a tick. If it is in the wrong sentence, write the correct word on the line.",
    items: [
      {
        prompt: "I'm off to the newsagent's to get a **pair** of chocolate. Do you want anything?",
        answers: ["bar"],
      },
      {
        prompt: "Could you get me a **flock** of chewing gum when you go to the shops?",
        answers: ["pack"],
      },
      {
        prompt: "I think I'll have another **herd** of toast.",
        answers: ["piece", "slice", "bit"],
      },
      {
        prompt: "Just add a **breath** of milk if the mixture starts to get a bit dry.",
        answers: ["drop", "bit"],
      },
      {
        prompt: "I'm popping out for a **pack** of fresh air. Do you want to come?",
        answers: ["breath", "bit"],
      },
      {
        prompt:
          "There was a **block** of cows being taken down the lane for milking, and it took us ages to get by.",
        answers: ["herd"],
      },
      {
        prompt: "You said you wanted to get a new **bar** of trousers, didn't you?",
        answers: ["pair"],
      },
      {
        prompt: "Get us a **bunch** of bread when you go to the shops, won't you?",
        answers: ["loaf"],
      },
      {
        prompt:
          "I was thinking of getting Jill a **blade** of flowers for our anniversary. Do you think that's romantic?",
        answers: ["bunch"],
      },
      {
        prompt: "There was a really strong **drop** of wind and it blew a man's wig off!",
        answers: ["gust"],
      },
      {
        prompt: "My mum's so houseproud; there's never a **gust** of dust anywhere in the house.",
        answers: ["speck", "bit"],
      },
      {
        prompt: "Could you cut me off a small **slice** of that cheese?",
        answers: [...tickAnswers],
      },
      {
        prompt: "That **speck** of birds will be migrating south for the winter, I'd imagine.",
        answers: ["flock"],
      },
      {
        prompt:
          "Since we got the goat, there's not a **loaf** of grass longer than about two centimetres!",
        answers: ["blade", "bit"],
      },
      {
        prompt: "We do like a nice **bit** of steak every now and again, don't we, Francis?",
        answers: [...tickAnswers],
      },
      {
        prompt: "How heavy's that **sheet** of concrete, would you say?",
        answers: ["block", "lump", "bit", "piece"],
      },
      {
        prompt: "We'll give you a **set** of keys and a security pass.",
        answers: [...tickAnswers],
      },
      {
        prompt: "There's not a **grain** of truth in what she said.",
        answers: [...tickAnswers],
      },
      {
        prompt: "Is one **piece** of sugar enough?",
        answers: ["lump"],
      },
      {
        prompt: "I'll tear you off a **lump** of paper if you're going to take notes.",
        answers: ["sheet", "bit", "piece"],
      },
    ],
  },
  {
    letter: "D",
    instruction: "Complete the pairs of sentences using the correct form of a word in the box.",
    bank: [
      "arm",
      "cake",
      "chicken",
      "chocolate",
      "damage",
      "glass",
      "hair",
      "help",
      "knowledge",
      "paper",
      "space",
      "time",
      "wood",
      "work",
    ],
    items: [
      {
        prompt: "Right! I'm off to ___.\nHow many ___ of art by Picasso can you actually name?",
        answers: ["work", "works"],
      },
      {
        prompt:
          "The storm did quite a lot of ___, so I hear.\nThe jury awarded them ___ of over €500,000.",
        answers: ["damage", "damages"],
      },
      {
        prompt:
          "I don't think I've ever baked three ___ from scratch in one day.\nWould you like another piece of ___?",
        answers: ["cakes", "cake"],
      },
      {
        prompt:
          "Thanks, you've been a great ___.\nWithout your ___, we don't know what we'd have done.",
        answers: ["help", "help"],
      },
      {
        prompt:
          "Ed was looking in the mirror and noticed one of his ___ had gone grey.\nI gather that long ___ is back in fashion amongst the young.",
        answers: ["hairs", "hair"],
      },
      {
        prompt:
          "Did you know that ___ is actually a kind of liquid?\nI can't find my ___. Have you seen them anywhere?",
        answers: ["glass", "glasses"],
      },
      {
        prompt:
          "Is your left ___ really longer than your right?\nThe ___ trade is an industry I'd rather have nothing to do with.",
        answers: ["arm", "arms"],
      },
      {
        prompt: "Let's have a picnic in the ___.\nThat table's not made of ___. It's plastic!",
        answers: ["wood/woods", "wood"],
      },
      {
        prompt:
          "Phil's ___ of eighteenth century pottery is astounding.\nPhil's got a great ___ of eighteenth century pottery.",
        answers: ["knowledge", "knowledge"],
      },
      {
        prompt:
          "No one can hear you scream in ___ because there's no sound.\nWhy are there no parking ___ round here at all?",
        answers: ["space", "spaces"],
      },
      {
        prompt:
          "How did people write things down before ___ was invented?\nThe story appeared in most of the Sunday ___.",
        answers: ["paper", "papers"],
      },
      {
        prompt:
          "One of our ___ is ill so we've had to call the vet out.\nThis ___ tastes delicious!",
        answers: ["chickens", "chicken"],
      },
      {
        prompt:
          "How many ___ have I told you not to do that?\nWhat ___ did you get home last night?",
        answers: ["times", "time"],
      },
      {
        prompt: "Let's get a big bar of milk ___.\nOh no! There are only two ___ left in the box!",
        answers: ["chocolate", "chocolates"],
      },
    ],
  },
  {
    letter: "E",
    instruction:
      "Complete each second sentence using one of the two words in bold and any other words you need so that it has a similar meaning to the first sentence.",
    items: [
      {
        prompt:
          "Only two boys volunteered to hand out programmes.\n*double / couple*\nOnly ___ boys volunteered to hand out programmes.",
        answers: ["a couple of"],
      },
      {
        prompt:
          "There were quite a few people at the party who I knew.\n*number / amount*\nThere were ___ people at the party who I knew.",
        answers: ["a number of"],
      },
      {
        prompt:
          "When I was small, I'd never heard of computers.\n*little / few*\nWhen I was ___ girl, I'd never heard of computers.",
        answers: ["a little"],
      },
      {
        prompt:
          "There's not much ketchup left in the bottle.\n*little / few*\nThere's only ___ ketchup left in the bottle.",
        answers: ["a little"],
      },
      {
        prompt:
          "Some kids have put their names down already.\n*little / few*\n___ kids have put their names down already.",
        answers: ["A few"],
      },
      {
        prompt:
          "I haven't got much money on me, I'm afraid.\n*number / amount*\nI've only got ___ money on me, I'm afraid.",
        answers: ["a small amount of"],
      },
      {
        prompt:
          "I didn't understand a lot of what she said, to be honest.\n*much / many*\nI didn't understand ___ what she said, to be honest.",
        answers: ["much of"],
      },
      {
        prompt:
          "Not enough British people can speak a foreign language.\n*little / few*\n___ British people can speak a foreign language.",
        answers: ["Very few", "Too few"],
      },
    ],
  },
  {
    letter: "F",
    type: "circle",
    instruction:
      "Circle the correct word or phrase. More than one option may be correct in each sentence.",
    items: [
      {
        prompt: "Would you like ___ coffee?",
        choices: ["any", "some"],
        answers: ["any", "some"],
        both: true,
      },
      {
        prompt: "I've hardly got ___ money left!",
        choices: ["any", "some"],
        answers: ["any"],
      },
      {
        prompt: "___ of the ducks have names.",
        choices: ["Only a few", "Few", "A few"],
        answers: ["Only a few", "Few", "A few"],
        both: true,
      },
      {
        prompt: "I've only got ___ time, so make it quick!",
        choices: ["a little", "little", "a small amount of"],
        answers: ["a little", "a small amount of"],
        both: true,
      },
      {
        prompt: "___ guards was injured in the attack.",
        choices: ["Neither", "Neither of the", "Both"],
        answers: ["Neither of the"],
      },
      {
        prompt: "___ of the clothes were filthy.",
        choices: ["All", "Most", "Many", "Much", "Both"],
        answers: ["All", "Most", "Many"],
        both: true,
      },
      {
        prompt: "___ of the glasses had been smashed.",
        choices: ["None", "Half", "Whole", "Each", "Every"],
        answers: ["None", "Half", "Each"],
        both: true,
      },
      {
        prompt: "___ student in the class whose surname begins with a vowel, please stand up.",
        choices: ["Each", "Every", "All"],
        answers: ["Each", "Every"],
        both: true,
      },
      {
        prompt: "There's ___ we can do about the situation, I'm afraid.",
        choices: ["a little", "little", "not much", "not many"],
        answers: ["little", "not much"],
        both: true,
      },
      {
        prompt: "We've got ___ of time, don't worry.",
        choices: ["most", "plenty", "a lot", "lots", "lot"],
        answers: ["plenty", "a lot", "lots"],
        both: true,
      },
    ],
  },
  {
    letter: "G",
    instruction:
      "Complete the sentences with *a*, *an* or *the*. If no article is required, put a dash (—).",
    items: [
      {
        prompt: "I think there's ___ chemist open in ___ main road somewhere.",
        answers: ["a", "the"],
      },
      {
        prompt:
          "One of ___ people who I met at ___ lecture last night is ___ architect for quite ___ well-known firm.",
        answers: ["the", "the", "an", "a"],
      },
      {
        prompt: "___ quality screwdriver is ___ essential part of any tool box.",
        answers: ["A", "an"],
      },
      {
        prompt: "Who designed ___ invitations for ___ wedding?",
        answers: ["the", "the"],
      },
      {
        prompt:
          "___ poor and ___ elderly are often left behind when it comes to ___ modern technology.",
        answers: ["The", "the/—/-/–/no article", "—/-/–/no article"],
      },
      {
        prompt:
          "When I was at ___ school, we had to wear ___ shorts until we were ___ 11 and then we were allowed to wear ___ pair of long trousers.",
        answers: ["—/-/–/no article", "—/-/–/no article", "—/-/–/no article", "a"],
      },
      {
        prompt:
          "I met ___ writer ___ Catherine Hawkins ___ other day. She signed ___ copy of her ___ latest book for me.",
        answers: ["the", "—/-/–/no article", "the", "a", "—/-/–/no article"],
      },
      {
        prompt:
          "I honestly believe that ___ car is one of ___ worst inventions in ___ history of ___ world.",
        answers: ["the", "the", "the", "the"],
      },
      {
        prompt: "Is that ___ ewe or ___ elk?",
        answers: ["a", "an"],
      },
      {
        prompt:
          "What's ___ difference between ___ unicorn and ___ postbox? You don't know? Then, I'm not going to ask you to post ___ letter for me!",
        answers: ["the", "a", "a", "a"],
      },
    ],
  },
  {
    letter: "H",
    type: "choice",
    instruction: "Circle the correct answer.",
    items: [
      {
        prompt: "Are these windows really not made of ___?",
        choices: ["A the glass", "B a glass", "C glass", "D glasses"],
        answers: ["C"],
      },
      {
        prompt: "I fancy playing poker. Have we got a ___ of cards anywhere?",
        choices: ["A pack", "B pair", "C bunch", "D set"],
        answers: ["A"],
      },
      {
        prompt: "Luckily, only ___ of the medicine got spilt.",
        choices: ["A little", "B a little", "C few", "D a few"],
        answers: ["B"],
      },
      {
        prompt: "The ___ on the kitchen table.",
        choices: ["A grocery is", "B grocery are", "C groceries is", "D groceries are"],
        answers: ["D"],
      },
      {
        prompt: "Hardly ___ of the paintings at the gallery were for sale.",
        choices: ["A none", "B few", "C some", "D any"],
        answers: ["D"],
      },
      {
        prompt: "It's ___ opportunity to see African wildlife in its natural environment.",
        choices: ["A an unique", "B a unique", "C the unique", "D unique"],
        answers: ["B"],
      },
      {
        prompt: "You can't just demand ___, you have to earn it.",
        choices: ["A a respect", "B the respect", "C any respect", "D respect"],
        answers: ["D"],
      },
      {
        prompt:
          "Almost ___ person I've asked says they're going on the anti-war demonstration next Saturday.",
        choices: ["A every", "B each", "C all the", "D the entire"],
        answers: ["A"],
      },
    ],
  },
  {
    letter: "I",
    instruction: "Write one word in each gap.",
    title: "Artists and money",
    passage:
      "In publishing, (1) [[1]] author will usually earn royalties on sales. For (2) [[2]] book sold, the author gets a percentage. The more successful the author, the more they are able to negotiate with their publisher, and (3) [[3]] bigger the percentage they can get. Although the 'struggling author' is still common, it is quite possible for a successful novelist to earn a (4) [[4]] deal of money. You only have to look at (5) [[5]] children's author J. K. Rowling to see that.\n\nFor a painter or sculptor, however, the situation is more difficult. A painter sells his or her work for (6) [[6]] fee. As the painter becomes more successful, the painting becomes valuable. (7) [[7]] time it is sold, its value increases. The painter doesn't receive (8) [[8]] benefit from this, though. To make money, the artist has to be continually producing new pieces. More than a (9) [[9]] artists today, however, are very aware of this, and so practise what is sometimes called 'holding back'. They produce, say, ten paintings for an exhibition, but only allow a certain (10) [[10]] of them, say eight, to be sold. The other two they keep, in (11) [[11]] hope that when they sell them in later years they will have greatly increased in value.\n\nFor musicians, there are royalties for performance (eg on CD) and for writing. However, since (12) [[12]] illegal transfer of digital music via the Internet has become widespread, (13) [[13]] songwriters and performers have become worried that their main source of income will dry up. Certainly, the (14) [[14]] music industry – be it pop, rock or classical – is in turmoil at the moment, but its future is not bleak. There is still a huge (15) [[15]] of money to be made from live performances.",
    items: [
      { prompt: "", answers: ["an", "the"] },
      { prompt: "", answers: ["every", "each"] },
      { prompt: "", answers: ["the"] },
      { prompt: "", answers: ["great"] },
      { prompt: "", answers: ["the"] },
      { prompt: "", answers: ["a"] },
      { prompt: "", answers: ["Each", "Every"] },
      { prompt: "", answers: ["any"] },
      { prompt: "", answers: ["few"] },
      { prompt: "", answers: ["number"] },
      { prompt: "", answers: ["the"] },
      { prompt: "", answers: ["the"] },
      { prompt: "", answers: ["many", "some", "several"] },
      { prompt: "", answers: ["entire", "whole"] },
      { prompt: "", answers: ["amount"] },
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

function isZeroArticle(value: string) {
  return zeroArticle.some((option) => norm(option) === norm(value));
}

function expandAnswers(answers: string[]) {
  return answers.flatMap((answer) => parseAlternatives(answer));
}

function matchesAny(val: string, answers: string[]) {
  const options = expandAnswers(answers);
  if (options.some((a) => ["✓", "✔", "tick", "yes"].includes(norm(a)))) {
    return isTickValue(val);
  }
  if (options.some((a) => zeroArticle.includes(a as (typeof zeroArticle)[number]))) {
    if (isZeroArticle(val)) return true;
  }
  const normalised = norm(val);
  return options.some((opt) => norm(opt) === normalised);
}

export function Unit21Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Unit 21 answers?")) return;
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
    return expandAnswers(item.answers);
  };

  const formatGapSolution = (answers: string[]) => {
    if (answers.some((a) => ["✓", "✔", "tick", "yes"].includes(norm(a)))) return "✓";
    if (answers.some((a) => zeroArticle.includes(a as (typeof zeroArticle)[number]))) {
      const articles = answers.filter(
        (a) => !zeroArticle.includes(a as (typeof zeroArticle)[number]),
      );
      return articles.length ? `${articles.join(" / ")} / —` : "—";
    }
    return answers.filter((a) => !["✔", "tick", "yes"].includes(norm(a))).join(" / ") || "✓";
  };

  const renderGap = (letter: string, item: Item, i: number, blank = 0) => {
    const id = `${letter}-${i}-${blank}`;
    const val = saved[id] ?? "";
    const answers = gapAnswers(item, blank);
    const correct = matchesAny(val, answers.length ? answers : item.answers);
    const activeCheck = isChecked(letter, id);
    const tickExercise = letter === "C";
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
          <span className="d1-workbook-solution">Answer: {formatGapSolution(answers)}</span>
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
            <strong>{cue.replace(/^\*|\*$/g, "").replace(/\*/g, "")}</strong>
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
        {item.prompt && !/^\d+$/.test(item.prompt) ? (
          <span>{rich(item.prompt.replace("___", "……"))}</span>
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

  const renderPairedGaps = (letter: string, item: Item, i: number) => {
    const lines = item.prompt.split("\n");
    return (
      <div className="c1-u5-stem" style={{ whiteSpace: "pre-line" }}>
        {lines.map((line, lineIndex) => {
          const parts = line.split("___");
          const blank = lineIndex;
          const id = `${letter}-${i}-${blank}`;
          const val = saved[id] ?? "";
          const answers = parseAlternatives(item.answers[blank] ?? "");
          const correct = matchesAny(val, answers);
          const activeCheck = isChecked(letter, id);
          return (
            <div key={`${letter}-${i}-line-${lineIndex}`}>
              {parts.map((part, partIndex) => (
                <span key={partIndex}>
                  {rich(part)}
                  {partIndex < parts.length - 1 && (
                    <span className="c1-u3-input">
                      <input
                        className="d1-workbook-field"
                        aria-label={`Exercise ${letter}, item ${i + 1}, gap ${blank + 1}`}
                        value={val}
                        onChange={(e) => save(id, e.target.value)}
                        data-result={
                          activeCheck
                            ? correct
                              ? "correct"
                              : val
                                ? "incorrect"
                                : "unanswered"
                            : undefined
                        }
                      />
                      {activeCheck && (
                        <AnswerFeedback
                          result={correct ? "correct" : val ? "incorrect" : "unanswered"}
                        />
                      )}
                      {shown[letter] && (
                        <span className="d1-workbook-solution">Answer: {answers.join(" / ")}</span>
                      )}
                    </span>
                  )}
                </span>
              ))}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <article
      id="c1-u21-practice"
      className="c1-u2-practice c1-u3-practice c1-u5-practice c1-u7-practice c1-u9-practice c1-u13-practice c1-u17-practice c1-u21-practice"
    >
      {ex.map((e) => (
        <section className="d1-workbook-exercise" key={e.letter}>
          <h2>
            <span className="d1-exercise-letter">{e.letter}</span> {rich(e.instruction)}
          </h2>
          {e.bank && (
            <ul className="c1-u2-bank">
              {e.bank.map((word) => (
                <li key={word}>{word}</li>
              ))}
            </ul>
          )}
          {e.title && <h3 className="c1-u2-category">{e.title}</h3>}
          {e.passage ? (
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
                  {e.type === "circle" && item.choices
                    ? renderCircleChoices(e.letter, item, i)
                    : e.type === "choice" && item.choices
                      ? renderChoiceItem(e.letter, item, i)
                      : e.letter === "D"
                        ? renderPairedGaps(e.letter, item, i)
                        : e.letter === "E"
                          ? renderTransform(e.letter, item, i)
                          : renderPrompt(e.letter, item, i)}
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
