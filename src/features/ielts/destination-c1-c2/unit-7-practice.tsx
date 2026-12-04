"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "./course.css";

const KEY = "destination-c1-c2:unit-7";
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

const tickAnswers = ["✓", "✔", "tick"] as const;

const ex: Exercise[] = [
  {
    letter: "A",
    instruction:
      "If the verb in bold is correct, put a tick. If it is incorrect, rewrite it correctly.",
    items: [
      {
        prompt: "Could you tell me where your passport **was been issued**?",
        answers: ["was issued"],
      },
      {
        prompt: "When the winning actor **was finally announced**, a big cheer went up.",
        answers: [...tickAnswers],
      },
      {
        prompt: "Has your business trip to Calcutta next week **confirmed** by the Indian office?",
        answers: [
          "Has been confirmed",
          "has been confirmed",
          "been confirmed",
          "Has ... been confirmed",
        ],
      },
      {
        prompt: "Everyone who **was been invited** to the wedding came.",
        answers: ["had been invited"],
      },
      {
        prompt: "The wire coat hanger **invented** in 1903 by a Mr Parkhouse.",
        answers: ["was invented"],
      },
      {
        prompt: "The issue **has discussed** in Parliament yesterday, but no decisions were taken.",
        answers: ["was discussed"],
      },
      {
        prompt: "By the time we get there, the problem **should have been sorted out**.",
        answers: [...tickAnswers],
      },
      {
        prompt: "Britain **was be invaded** by the Romans under Emperor Claudius in 43 AD.",
        answers: ["was invaded"],
      },
      {
        prompt: "The party **had been planned** months in advance, but we still had problems.",
        answers: [...tickAnswers],
      },
      {
        prompt: "After **be treated**, I was allowed to leave the hospital.",
        answers: ["being treated"],
      },
      {
        prompt: "We boarded the ship and **were showing** to our cabin by a steward.",
        answers: ["were shown"],
      },
      {
        prompt: "The new supermarket **is to be opened** by an actor from a soap opera.",
        answers: [...tickAnswers],
      },
    ],
  },
  {
    letter: "B",
    instruction: "Write a verb from the box in the correct passive form in each gap.",
    bank: ["allow", "ask", "find", "give", "know", "light", "make", "meet", "show", "write"],
    items: [
      {
        prompt: "The stolen items ___ in the attic of an empty house last week.",
        answers: ["were found"],
      },
      {
        prompt: "When the open-air cinema opens, the first film ___ will be Vertigo.",
        answers: ["to be shown"],
      },
      {
        prompt: "Questions ___ in Parliament about the Minister's business interests.",
        answers: ["were asked"],
      },
      {
        prompt: "We're looking forward to ___ a guided tour of the whole factory.",
        answers: ["being given"],
      },
      {
        prompt:
          "Just imagine that when these words ___ , Europeans had not yet discovered America.",
        answers: ["were written"],
      },
      {
        prompt: "Once the barbecue ___ , we'll be able to start cooking.",
        answers: ["is lit", "has been lit"],
      },
      {
        prompt: "Before ___ to see the invention, I had to agree not to tell anyone.",
        answers: ["being allowed"],
      },
      {
        prompt: "I would really like ___ at the airport, if that's possible.",
        answers: ["to be met"],
      },
      {
        prompt: "It ___ very clear to us that we weren't welcome.",
        answers: ["was made"],
      },
      {
        prompt: "Gareth says he's always wanted ___ as someone with a good sense of humour.",
        answers: ["to be known"],
      },
    ],
  },
  {
    letter: "C",
    instruction: "Circle the correct word or phrase.",
    items: [
      {
        prompt: "Global warming is thought ___ by pollution.",
        choices: ["to be caused", "is caused"],
        answers: ["to be caused"],
      },
      {
        prompt: "There ___ to be about 5,400 different species of mammals.",
        choices: ["are to be estimated", "are estimated"],
        answers: ["are estimated"],
      },
      {
        prompt: "It ___ that gunshots have been heard in the city centre.",
        choices: ["is to be reported", "has been reported"],
        answers: ["has been reported"],
      },
      {
        prompt: "The escaped prisoner is believed ___ a rope to climb the wall.",
        choices: ["to use", "to have used"],
        answers: ["to have used"],
      },
      {
        prompt: "It ___ that about 60% of a man's body mass is water.",
        choices: ["is to be calculated", "is calculated"],
        answers: ["is calculated"],
      },
      {
        prompt: "Over 200 people ___ to have been injured in the explosion.",
        choices: ["are being understood", "are understood"],
        answers: ["are understood"],
      },
      {
        prompt: "It is considered impolite in some cultures ___ with your left hand.",
        choices: ["to be eaten", "to eat"],
        answers: ["to eat"],
      },
      {
        prompt: "There ___ to have been 60 crates of olives in the order, not 600!",
        choices: ["mean", "were meant"],
        answers: ["were meant"],
      },
      {
        prompt: "___ has been suggested that people who don't recycle should pay more tax.",
        choices: ["It", "There"],
        answers: ["It"],
      },
      {
        prompt: "Your order is guaranteed ___ within three working days.",
        choices: ["will be delivered", "to be delivered"],
        answers: ["to be delivered"],
      },
    ],
  },
  {
    letter: "D",
    instruction:
      "Each sentence contains one verb in the wrong form. Underline the incorrect word or phrase and rewrite it correctly.",
    title: "Heathrow",
    items: [
      {
        prompt:
          "Heathrow Airport, near London, **has called** the world's busiest international airport and the 68 million passengers who are processed each year would probably agree.",
        answers: ["has been called"],
      },
      {
        prompt:
          "The land on which the airport stands **sold** to Fairey Aviation by the local vicar and was used for test flights during the 1930s, under the name Great Western Aerodrome.",
        answers: ["was sold"],
      },
      {
        prompt:
          "In 1944, the airport was handed over to the government and was developed for civilian use, **was named** after a small village that was removed to create space, Heath Row.",
        answers: ["being named", "having been named"],
      },
      {
        prompt:
          "The first concrete slab of the modern runways was laid by Queen Elizabeth II in 1953, and the first terminal building, which **has later renamed** Terminal 2, was opened two years later.",
        answers: ["was", "was later renamed"],
      },
      {
        prompt:
          "The London Underground was extended to reach Heathrow in 1977, meaning that passengers could **be transport** from central London via the Piccadilly Line in just under an hour.",
        answers: ["transported", "be transported"],
      },
      {
        prompt:
          "Four passenger terminals and a cargo terminal have been constructed and permission **was been granted** for a fifth passenger terminal in 2001.",
        answers: ["was granted"],
      },
      {
        prompt:
          "It has been suggested that a new airport, which would lead to Heathrow being retired over a period of 20 years, **has been built** on a floating island in the Thames, although no firm plans have been drawn up.",
        answers: [
          "be built",
          "should be built",
          "could be built",
          "ought to be built",
          "(should/could/ought to) be built",
        ],
      },
    ],
  },
  {
    letter: "E",
    instruction: "Complete the sentences describing each situation using the phrase given.",
    items: [
      {
        stem: "I started training to be an accountant six months ago. I've got six more months to go, and then I have to take exams. *(in training)*",
        prompt: "By the time I take my exams, ___ .",
        answers: [
          "I will have been in training as an accountant for a year",
          "I will have been in training as an accountant for one year",
          "I will have been in training to be an accountant for a year",
          "I will have been in training to be an accountant for one year",
          "I'll have been in training as an accountant for a year",
          "I'll have been in training as an accountant for one year",
          "I'll have been in training to be an accountant for a year",
          "I'll have been in training to be an accountant for one year",
        ],
      },
      {
        stem: "The council have been thinking for some time of redeveloping the city centre. *(under consideration)*",
        prompt: "The redevelopment of the city centre ___ .",
        answers: [
          "has been under consideration for some time",
          "has been under consideration by the council for some time",
        ],
      },
      {
        stem: "They've been having discussions on the issue for over two weeks. *(in progress)*",
        prompt: "Discussions on the issue ___ .",
        answers: ["have been in progress for over two weeks"],
      },
      {
        stem: "This weekend, the local Art Society will be displaying their latest works at the library. *(on display)*",
        prompt: "The local Art Society's latest works ___ .",
        answers: ["will be on display at the library this weekend"],
      },
      {
        stem: "George seems to have been putting his website together for a long time. *(under construction)*",
        prompt: "George's website ___ .",
        answers: ["seems to have been under construction for a long time"],
      },
    ],
  },
  {
    letter: "F",
    instruction:
      "If the word or phrase in bold is correct, put a tick. If it is incorrect, rewrite it correctly.",
    passage:
      "Hannah: ... and that was that, really. Anyway, what about your new car? Tell me about that.\nAlison: Oh, what a nightmare! We had to (1) **have it repaired** twice!\nHannah: Oh, no! What happened?\nAlison: Well, we (2) **got delivered it** to our house on Monday morning.\nHannah: Right.\nAlison: We decided to have it (3) **check** straight away, because it had come all the way from America.\nHannah: Oh, I didn't know you'd (4) **had them do** that.\nAlison: Yeah. Anyway, we (5) **had** my dad to have a look at it. And he found that the engine wasn't running properly.\nHannah: Did you have the company (6) **to come** to fix it?\nAlison: Well, not at first. We got my brother (7) **to working** on it.\nHannah: Oh, he's very good. I bet he soon had (8) **running it** smoothly.\nAlison: Yes, but we still had to get the company (9) **come out** in the end, because the fuel pump stopped working.\nHannah: Terrible! You should (10) **get them to give** you some compensation.\nAlison: Maybe. Oh, is that the time? Listen, give me a call ...",
    items: [
      { prompt: "", answers: [...tickAnswers] },
      { prompt: "", answers: ["it delivered", "got it delivered"] },
      { prompt: "", answers: ["checked"] },
      { prompt: "", answers: [...tickAnswers] },
      { prompt: "", answers: ["got", "got my dad to have", "had my dad have"] },
      { prompt: "", answers: ["come"] },
      { prompt: "", answers: ["work", "to work"] },
      { prompt: "", answers: ["it running"] },
      { prompt: "", answers: ["to come out"] },
      { prompt: "", answers: [...tickAnswers] },
    ],
  },
  {
    letter: "G",
    instruction:
      "Complete each sentence using the noun in bold and an appropriate causative form of the verb in bold.",
    items: [
      {
        prompt:
          "If you don't understand, ___ it to you again after the lesson. (**your teacher / explain**)",
        answers: ["get your teacher to explain", "have your teacher explain"],
      },
      {
        prompt:
          "I was a bit depressed, but watching my kitten play with a ball of wool soon ___ much better. (**me / feel**)",
        answers: ["got me feeling", "had me feeling"],
      },
      {
        prompt: "Don't bother redecorating yourself — ___ it. (**a professional / do**)",
        answers: ["get a professional to do", "have a professional do"],
      },
      {
        prompt:
          "___ was so annoying because it meant I had to take the tube to work. (**our car / steal**)",
        answers: ["Having our car stolen", "Getting our car stolen"],
      },
      {
        prompt:
          "You won't learn as much if you ___ you with your homework all the time. (**your parents / help**)",
        answers: ["get your parents to help", "have your parents help"],
      },
      {
        prompt:
          "The concert started quietly, but the band soon ___ to their hit songs. (**us all / dance**)",
        answers: ["got us all dancing", "had us all dancing"],
      },
      {
        prompt: "Tell Gordon yourself! Don't try ___ your dirty work for you! (**me / do**)",
        answers: ["to get me to do", "to have me do"],
      },
      {
        prompt: "Have you thought about ___ as short as mine? (**your hair / cut**)",
        answers: ["having your hair cut"],
      },
      {
        prompt:
          "I ___ me how to juggle with five balls, but I still couldn't do it. (**Karen / show**)",
        answers: ["got Karen to show", "had Karen show"],
      },
      {
        prompt:
          "Have you heard about the problems caused by students ___ by companies on the Internet? (**their essays / write**)",
        answers: ["getting their essays written", "having their essays written"],
      },
    ],
  },
  {
    letter: "H",
    instruction:
      "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between three and eight words, including the word given.",
    items: [
      {
        prompt:
          "They made me wait for over 20 minutes on the phone!\nkept\nI ___ for over 20 minutes on the phone!",
        answers: ["was kept waiting"],
      },
      {
        prompt:
          "Although people consider Ashley to be a star, she is always friendly towards everyone.\nconsidered\nDespite ___ , Ashley's always friendly towards everyone.",
        answers: ["being considered a star"],
      },
      {
        prompt:
          "We have had reports that the Prime Minister is making a surprise visit to Syria.\nbe\nThe Prime Minister ___ a surprise visit to Syria.",
        answers: [
          "is reported to be making",
          "is said to be making",
          "has been reported to be making",
        ],
      },
      {
        prompt: "The manager provided the staff with extra training.\nby\nThe ___ the manager.",
        answers: [
          "staff were provided with extra training by",
          "staff was provided with extra training by",
        ],
      },
      {
        prompt:
          "I think someone needs to explain this computer program to me.\nexplaining\nI think I need ___ me.",
        answers: ["this computer program explaining to"],
      },
      {
        prompt:
          "They have been building the new stadium for much longer than they originally estimated.\nunder\nThe new stadium ___ for much longer than they originally estimated.",
        answers: ["has been under construction"],
      },
      {
        prompt:
          "Do you know why they made Craig stay behind after the lesson?\nto\nDo you know why ___ behind after the lesson?",
        answers: ["Craig was made to stay", "they got Craig to stay"],
      },
      {
        prompt:
          "Call Lionel and ask him to send the reports up to my office.\nhave\nCall Lionel and ___ the reports up to my office.",
        answers: ["have him send"],
      },
    ],
  },
  {
    letter: "I",
    instruction: "Choose the correct answer.",
    items: [
      {
        prompt: "When Nadine arrived, she soon ___ at all her jokes.",
        choices: [
          "A had everyone laughed",
          "B had laughing everyone",
          "C had everyone laughing",
          "D had laughed everyone",
        ],
        answers: ["C"],
      },
      {
        prompt: "The government must ___ strong measures against crime.",
        choices: [
          "A be seen be taking",
          "B see to be taking",
          "C seen to take",
          "D be seen to be taking",
        ],
        answers: ["D"],
      },
      {
        prompt: "Mrs Davies asked me to tell you that she would like ___ by Friday at the latest.",
        choices: [
          "A the orders sent",
          "B sending the orders",
          "C that you sent",
          "D sent the orders",
        ],
        answers: ["A"],
      },
      {
        prompt: "Joining a gym ___ , but I didn't really fancy the idea.",
        choices: [
          "A was suggested me",
          "B to me was suggested",
          "C was suggested to me",
          "D was suggesting me",
        ],
        answers: ["C"],
      },
      {
        prompt:
          "There ___ between 4,000 and 6,000 languages in the world, depending on how you count them.",
        choices: ["A say to be", "B are said that", "C are said to be", "D said being"],
        answers: ["C"],
      },
      {
        prompt: "I spoke to Victor last night and he says he ___ while he was on holiday.",
        choices: [
          "A had stolen his phone",
          "B got stolen his phone",
          "C was got his phone stolen",
          "D had his phone stolen",
        ],
        answers: ["D"],
      },
      {
        prompt: "Why didn't you ___ you when you moved house?",
        choices: [
          "A have Aaron help",
          "B have got Aaron help",
          "C have Aaron helped",
          "D get Aaron help",
        ],
        answers: ["A"],
      },
      {
        prompt: "Profits ___ slightly next year, although we don't predict any job losses.",
        choices: [
          "A expect to fall",
          "B are expecting to fall",
          "C are expected falling",
          "D are expected to fall",
        ],
        answers: ["D"],
      },
      {
        prompt: "It's hard to believe that this film ___ completely by computer.",
        choices: [
          "A was been generating",
          "B has generated",
          "C has been generated",
          "D was to generate",
        ],
        answers: ["C"],
      },
      {
        prompt: "As soon as Dad ___ , we can leave.",
        choices: [
          "A has the car starting",
          "B has got the car started",
          "C got started the car",
          "D was got starting the car",
        ],
        answers: ["B"],
      },
    ],
  },
  {
    letter: "J",
    instruction: "Write one word in each gap.",
    title: "The scramjet",
    passage:
      "Imagine (1) [[1]] transported around the globe in a matter of hours, rather than the 24 hours which (2) [[2]] currently required to get from London to Sydney. Such is the promise of the scramjet, a highly experimental type of engine which has been (3) [[3]] development over the past couple of decades. In a conventional jet engine, air (4) [[4]] sucked into the engine at speeds below the speed of sound, where it is mixed (5) [[5]] fuel, ignited, and the exhaust gases provide thrust. In a scramjet, which has to (6) [[6]] taken to supersonic speeds by conventional means before it will operate, the air enters at supersonic speeds. It has (7) [[7]] estimated that a scramjet might be capable of travelling at 12–24 times the speed of sound. However, the technology (8) [[8]] been found to be extremely difficult to control. Although scientists (9) [[9]] had scramjets perform short flights, commercial aircraft are still a long way in the future, and indeed may never (10) [[10]] successfully developed.",
    items: [
      { prompt: "", answers: ["being"] },
      { prompt: "", answers: ["are"] },
      { prompt: "", answers: ["in", "under"] },
      { prompt: "", answers: ["is"] },
      { prompt: "", answers: ["with"] },
      { prompt: "", answers: ["be"] },
      { prompt: "", answers: ["been"] },
      { prompt: "", answers: ["has"] },
      { prompt: "", answers: ["have"] },
      { prompt: "", answers: ["be"] },
    ],
  },
];

function parseAlternatives(raw: string) {
  return raw
    .split("/")
    .map((part) => part.trim())
    .filter(Boolean);
}

export function Unit7Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Unit 7 answers?")) return;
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
    // Multi-blank items store per-gap alternatives in one string ("a/b");
    // single-gap items keep each accepted variant as its own answers[] entry
    // so values that contain "/" (e.g. "(should/could/ought to) be built") stay intact.
    if (gapCount > 1) return parseAlternatives(item.answers[blank] ?? "");
    return item.answers;
  };
  const matchesAnswer = (item: Item, val: string, blank = 0) => {
    const answers = gapAnswers(item, blank);
    const normalised = norm(val);
    if (answers.some((a) => ["✓", "✔", "tick"].includes(norm(a)))) {
      return ["✓", "✔", "tick"].includes(normalised);
    }
    return answers.some((a) => norm(a) === normalised);
  };
  const renderGap = (letter: string, item: Item, i: number, blank = 0) => {
    const id = `${letter}-${i}-${blank}`;
    const val = saved[id] ?? "";
    const answers = gapAnswers(item, blank);
    const correct = matchesAnswer(item, val, blank);
    const activeCheck = isChecked(letter, id);
    const tickExercise = letter === "A" || letter === "F";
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
        {shown[letter] && (
          <span className="d1-workbook-solution">
            Answer:{" "}
            {answers.some((a) => a === "✓")
              ? "✓"
              : answers.filter((a) => !["✔", "tick"].includes(a)).join(" / ")}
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
    <article
      id="c1-u7-practice"
      className="c1-u2-practice c1-u3-practice c1-u5-practice c1-u7-practice"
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
          {e.passage && e.letter === "F" ? (
            <div className={`c1-u2-passage c1-u3-passage c1-u3-passage-${e.letter}`}>
              {e.passage.split(/(\(\d+\) \*\*.*?\*\*)/g).map((part, idx) => {
                const correction = part.match(/^\((\d+)\) \*\*(.*?)\*\*$/);
                if (!correction) {
                  return (
                    <span key={idx} style={{ whiteSpace: "pre-line" }}>
                      {part}
                    </span>
                  );
                }
                const i = Number(correction[1]) - 1;
                return (
                  <span className="c1-u3-correction-gap" key={idx}>
                    ({correction[1]}) <strong>{correction[2]}</strong>{" "}
                    {renderGap("F", e.items[i], i)}
                  </span>
                );
              })}
            </div>
          ) : e.passage ? (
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
          ) : null}
          {!e.passage && (
            <ol className="d1-workbook-list">
              {e.title && e.letter === "D" && (
                <li
                  className="c1-u7-passage-heading"
                  style={{ listStyle: "none", marginLeft: "-1.5rem" }}
                >
                  <h3 className="c1-u3-passage-title">{e.title}</h3>
                </li>
              )}
              {e.items.map((item, i) => (
                <li key={`${e.letter}-${i}`}>
                  {item.choices && e.letter === "C" ? (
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
