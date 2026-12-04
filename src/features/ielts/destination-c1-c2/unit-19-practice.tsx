"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "./course.css";

const KEY = "destination-c1-c2:unit-19";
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
};
type Exercise = {
  letter: string;
  instruction: string;
  items: Item[];
  bank?: string[];
  passage?: string;
  title?: string;
  type?: "circle" | "choice" | "tick-rewrite";
};

const ex: Exercise[] = [
  {
    letter: "A",
    type: "tick-rewrite",
    instruction:
      "If a phrase in bold is correct, put a tick. If it is incorrect, rewrite it correctly.",
    items: [
      {
        prompt: "Hardly **I had sat down** when the doorbell rang.",
        answers: ["had I sat down"],
      },
      {
        prompt:
          "Scarcely **had Julian finished** writing when the teacher told the students to put their pens down.",
        answers: [...tickAnswers],
      },
      {
        prompt:
          "**We had barely set off** on our journey when the kids started asking when we would get there.",
        answers: [...tickAnswers],
      },
      {
        prompt:
          "No sooner **the government changes** the tax laws than businesses find a way around them.",
        answers: ["does the government change"],
      },
      {
        prompt: "Scarcely **they had finished** painting the house when it started to rain.",
        answers: ["had they finished"],
      },
      {
        prompt:
          "Hardly **the new computer system had been installed** when it started to go wrong.",
        answers: ["had the new computer system been installed"],
      },
      {
        prompt:
          "It's true that no sooner **we had started** eating than we realised we had forgotten the potatoes.",
        answers: ["had we started"],
      },
      {
        prompt:
          "Barely had the politician started to speak when **began the crowd** to boo.",
        answers: ["the crowd began"],
      },
      {
        prompt: "Hardly **the new park was finished** when vandals destroyed the flowerbeds.",
        answers: ["was the new park finished", "had the new park been finished"],
      },
      {
        prompt: "Scarcely **Keith had arrived** in Argentina when he was arrested.",
        answers: ["had Keith arrived"],
      },
    ],
  },
  {
    letter: "B",
    instruction: "Complete using the words and phrases in the box.",
    bank: [
      "at no point",
      "in no way",
      "little",
      "never",
      "not",
      "not only",
      "only after",
      "on no account",
      "rarely",
      "under no circumstances",
    ],
    items: [
      {
        prompt: "___ were the security guards to blame for what happened.",
        answers: ["In no way"],
      },
      {
        prompt: "___ once did the old woman thank me for helping her.",
        answers: ["Not"],
      },
      {
        prompt: "___ seeing the doctor was Theresa allowed to leave hospital.",
        answers: ["Only after"],
      },
      {
        prompt:
          "___ will passengers be allowed to carry more than 6 kg of hand luggage.",
        answers: ["On no account", "Under no circumstances"],
      },
      {
        prompt:
          "___ were you late, but you also forgot to bring the correct documents.",
        answers: ["Not only"],
      },
      {
        prompt:
          "___ during the meeting did anyone mention that the managing director was planning to leave.",
        answers: ["At no point"],
      },
      {
        prompt:
          "___ did the passengers know that the driver was really an undercover police officer.",
        answers: ["Little"],
      },
      {
        prompt: "___ do you meet anyone as charming as Mr Beeching.",
        answers: ["Rarely"],
      },
      {
        prompt: "___ should unaccompanied children be allowed to enter the area.",
        answers: ["Under no circumstances", "On no account"],
      },
      {
        prompt:
          "___ before has the company found itself facing such stiff competition.",
        answers: ["Never"],
      },
    ],
  },
  {
    letter: "C",
    instruction: "Complete using the words in bold with the verb in the correct form.",
    items: [
      {
        prompt: "Not until the area is made safe ___. (*construction / can continue*)",
        answers: ["can construction continue"],
      },
      {
        prompt:
          "In no way ___ how strongly we felt about the situation. (*the announcement / affect*)",
        answers: ["did the announcement affect"],
      },
      {
        prompt:
          "Seldom ___ a vintage car in quite such good condition these days. (*you / see*)",
        answers: ["do you see"],
      },
      {
        prompt:
          "Not only ___ my birthday, but he also forgot our wedding anniversary. (*Jerry / forget*)",
        answers: ["did Jerry forget", "has Jerry forgotten"],
      },
      {
        prompt: "At no time ___ my opinion on the subject. (*I / ask*)",
        answers: ["was I asked", "had I been asked"],
      },
      {
        prompt:
          "Only when ___ the ticket again did I realise that I had won first prize! (*I / check*)",
        answers: ["I checked", "I had checked"],
      },
      {
        prompt:
          "Little ___ that I had a big surprise planned for her. (*Caroline / realise*)",
        answers: ["did Caroline realise"],
      },
      {
        prompt:
          "Under no circumstances ___ a contract you haven't read thoroughly. (*you / should sign*)",
        answers: ["should you sign"],
      },
      {
        prompt:
          "At no stage ___ likely that Wilkinson would win the championship. (*it / appear*)",
        answers: ["did it appear"],
      },
      {
        prompt:
          "Only if the weather is clear ___ to launch. (*the space shuttle / will allow*)",
        answers: ["will the space shuttle be allowed"],
      },
    ],
  },
  {
    letter: "D",
    instruction:
      "Complete using a verb from the box in the correct form. Try to use each verb at least once.",
    bank: ["appear", "be", "come", "go", "lie", "sit", "stand"],
    title: "A neighbourly noise",
    passage:
      "'There (1) [[1]] our new neighbour now,' said Joe. I looked up and coming along the path (2) [[2]] a short, fat man. On his head (3) [[3]] a bright red baseball cap. He ignored us and went into the house next door. We waited a moment. From an upstairs window (4) [[4]] the sound of loud rock music. Joe sighed.\n\n'Every day for the past week has been the same,' he said. 'Well, today's going to be different.' In his hand (5) [[5]] a letter from the council. 'This'll stop him,' he said.\n\nWe went next door and knocked. After a moment, the door opened and the music suddenly got louder. There (6) [[6]] a little old woman, looking up at us, smiling. On the sofa behind her (7) [[7]] a fat old cat.\n\n'Erm … we've come about the noise,' mumbled Joe, confused at finding the old woman.\n\n'Eh?' she said.\n\n'About the noise. I've got a letter from the council,' shouted Joe. Suddenly, in the doorway (8) [[8]] the same fat man I had seen earlier.\n\n'She's quite deaf. That's why she plays her music so loud. Can I help you?'\n\nJoe looked at the little old woman. 'Er … no. No. That's okay.' He screwed the letter up and put it into his pocket.",
    items: [
      { prompt: "", answers: ["is", "goes"] },
      { prompt: "", answers: ["was"] },
      { prompt: "", answers: ["was", "sat"] },
      { prompt: "", answers: ["came"] },
      { prompt: "", answers: ["was"] },
      { prompt: "", answers: ["stood"] },
      { prompt: "", answers: ["lay", "was", "sat"] },
      { prompt: "", answers: ["appeared", "was", "stood"] },
    ],
  },
  {
    letter: "E",
    type: "circle",
    instruction: "Circle the correct phrase. If both are correct, circle both.",
    items: [
      {
        prompt: "Dave doesn't really trust Ian, and I have to say that neither ___.",
        choices: ["I do", "do I"],
        answers: ["do I"],
      },
      {
        prompt:
          "Such a valuable painting ___ that the public are not allowed to get close to it.",
        choices: ["it is", "is it"],
        answers: ["is it"],
      },
      {
        prompt: "So ___ watch TV while we ate, we moved the television onto the balcony.",
        choices: ["we could", "could we"],
        answers: ["we could"],
      },
      {
        prompt: "My dad's never been abroad, and nor ___.",
        choices: ["my mum has", "has my mum"],
        answers: ["has my mum"],
      },
      {
        prompt:
          "Such ___ in the wedding that there were over a dozen photographers.",
        choices: ["the media interest was", "was the media interest"],
        answers: ["was the media interest"],
      },
      {
        prompt: "It's been a hard season for the team, as ___.",
        choices: ["last season was", "was last season"],
        answers: ["last season was", "was last season"],
        both: true,
      },
      {
        prompt: "Russia is a country with vast natural resources, and so ___.",
        choices: ["China is", "is China"],
        answers: ["is China"],
      },
      {
        prompt:
          "We in this country spend more per person on fuel than ___.",
        choices: ["the French do", "do the French"],
        answers: ["the French do", "do the French"],
        both: true,
      },
      {
        prompt: "The Minister was forced to resign, such ___ on her.",
        choices: ["the pressure was", "was the pressure"],
        answers: ["was the pressure"],
      },
      {
        prompt: "So nervous ___ that I was almost certain he was lying.",
        choices: ["he was", "was he"],
        answers: ["was he"],
      },
    ],
  },
  {
    letter: "F",
    instruction: "Rewrite the sentences, starting with the words given.",
    items: [
      {
        stem: "The window was broken by a cricket ball.",
        prompt: "It ___",
        answers: [
          "was a cricket ball which broke the window",
          "was a cricket ball that broke the window",
        ],
      },
      {
        stem: "I will never forget the day I heard I'd got into my chosen university.",
        prompt: "The day on ___",
        answers: [
          "which I heard I'd got into my chosen university is one I will never forget",
          "which I heard I had got into my chosen university is one I will never forget",
        ],
      },
      {
        stem: "Glynn became a social worker to help people less fortunate than himself.",
        prompt: "The reason ___",
        answers: [
          "Glynn became a social worker was to help people less fortunate than himself",
        ],
      },
      {
        stem: "Getting through the summer without getting injured was the only thing the athlete wanted.",
        prompt: "All ___",
        answers: [
          "the athlete wanted was to get through the summer without getting injured",
        ],
      },
      {
        stem: "The driver didn't see the motorcyclist.",
        prompt: "What happened ___",
        answers: [
          "was that the driver didn't see the motorcyclist",
          "was the driver didn't see the motorcyclist",
        ],
      },
      {
        stem: "Christopher Columbus discovered America.",
        prompt: "The person ___",
        answers: ["who discovered America was Christopher Columbus"],
      },
      {
        stem: "Seeing Patricia cry like that made me feel guilty.",
        prompt: "What ___",
        answers: ["made me feel guilty was seeing Patricia cry like that"],
      },
      {
        stem: "What we had to do first was decide where to meet.",
        prompt: "The first thing ___",
        answers: [
          "we had to do was to decide where to meet",
          "we had to do was decide where to meet",
        ],
      },
      {
        stem: "There are lots of facilities where we go camping.",
        prompt: "The place ___",
        answers: ["where we go camping has lots of facilities"],
      },
      {
        stem: "Einstein proved that energy and mass are basically the same thing.",
        prompt: "What ___",
        answers: [
          "Einstein proved is that energy and mass are basically the same thing",
          "Einstein proved was that energy and mass are basically the same thing",
        ],
      },
    ],
  },
  {
    letter: "G",
    instruction: "Write *so*, *such*, *too* or *enough* in each gap.",
    items: [
      {
        prompt: "It was ___ good a meal that we left the waiter quite a large tip.",
        answers: ["so"],
      },
      {
        prompt:
          "It's becoming increasingly clear that there just aren't ___ people willing to buy our products online.",
        answers: ["enough"],
      },
      {
        prompt:
          "I'm quite enjoying my maths degree, but I just find statistics ___ boring!",
        answers: ["so"],
      },
      {
        prompt:
          "Angela seemed to be having ___ a good time at the party that I decided not to tell her how late it was.",
        answers: ["such"],
      },
      {
        prompt:
          "We've all been working ___ hard on the latest project the manager gave us a couple of extra days off.",
        answers: ["so"],
      },
      {
        prompt:
          "I worry about my grandparents because they have ___ a lot of health problems.",
        answers: ["such"],
      },
      {
        prompt:
          "It's ___ early to tell whether the business is going to succeed or not.",
        answers: ["too"],
      },
      {
        prompt:
          "Set the alarm or we'll never wake up early ___ to catch the first train.",
        answers: ["enough"],
      },
      {
        prompt: "I never knew that Andrew had ___ few friends.",
        answers: ["so"],
      },
      {
        prompt: "Everyone was surprised when Dan failed because he's ___ a good student.",
        answers: ["such"],
      },
      {
        prompt:
          "A year after losing my job, I had ___ many debts that I was really beginning to panic.",
        answers: ["so"],
      },
      {
        prompt:
          "I was hoping to have a word with Alan before he left, but it seems to be ___ late now.",
        answers: ["too"],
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
          "I had to clear the spare room before I could start decorating.\ncleared\nOnly when ___ start decorating.",
        answers: ["I had cleared the spare room could I"],
      },
      {
        prompt:
          "The phone rang again as soon as I put it down.\nhad\nHardly ___ it rang again.",
        answers: ["had I put the phone down when"],
      },
      {
        prompt:
          "The Watsons moved to London and very soon after they decided to get divorced.\nhad\nNo sooner ___ they decided to get divorced.",
        answers: ["had the Watsons moved to London than"],
      },
      {
        prompt:
          "I had no idea the manager wanted to see me to fire me.\nrealise\nLittle ___ the manager wanted to see me to fire me.",
        answers: ["did I realise that", "did I realise"],
      },
      {
        prompt:
          "I was told about the website by Charlie.\nwho\nIt ___ me about the website.",
        answers: ["was Charlie who told"],
      },
      {
        prompt:
          "Buying a plane ticket at the last minute isn't often possible.\nto\nRarely ___ a plane ticket at the last minute.",
        answers: ["is it possible to buy"],
      },
      {
        prompt:
          "They didn't ask me anything about my plans for the summer.\nquestion\nNot ___ about my plans for the summer.",
        answers: [
          "one question did they ask me",
          "one single question did they ask me",
          "a question did they ask me",
          "a single question did they ask me",
        ],
      },
      {
        prompt:
          "There is no situation in which we will allow the management to lower wages.\nno\nUnder ___ the management to lower wages.",
        answers: ["no circumstances will we allow"],
      },
    ],
  },
  {
    letter: "I",
    type: "choice",
    instruction: "Choose the correct answer.",
    items: [
      {
        prompt: "Not until we have no choice ___ the business down.",
        choices: ["A close we", "B we will close", "C will we close", "D we close"],
        answers: ["C"],
      },
      {
        prompt: "It was ___ a victory that even Smith's fans couldn't believe it.",
        choices: [
          "A such surprising",
          "B so surprising",
          "C too surprising",
          "D surprising enough",
        ],
        answers: ["B"],
      },
      {
        prompt: "At no time ___ I was going to fail the exam.",
        choices: ["A did I think", "B thought I", "C I thought", "D was I thought"],
        answers: ["A"],
      },
      {
        prompt: "So ___ that they actually finished three weeks early.",
        choices: [
          "A were the builders fast",
          "B fast the builders were",
          "C the builders were fast",
          "D fast were the builders",
        ],
        answers: ["D"],
      },
      {
        prompt: "Never ___ complete and utter rubbish!",
        choices: [
          "A have I heard so",
          "B I heard such",
          "C did I hear so",
          "D have I heard such",
        ],
        answers: ["D"],
      },
      {
        prompt:
          "In no way ___ that people will be prevented from organising peaceful protests.",
        choices: [
          "A this law means",
          "B means this law",
          "C does this law mean",
          "D this law does mean",
        ],
        answers: ["C"],
      },
      {
        prompt: "If you don't put the tent up ___, it might blow away!",
        choices: [
          "A too carefully",
          "B so carefully",
          "C such carefully",
          "D carefully enough",
        ],
        answers: ["D"],
      },
      {
        prompt: "No sooner ___ everyone started to gossip about him.",
        choices: [
          "A had Mike left than",
          "B did Mike leave when",
          "C left Mike when",
          "D Mike had left than",
        ],
        answers: ["A"],
      },
      {
        stem: "'I can't stand this hot weather!'\n'No, ___. Dreadful, isn't it?'",
        prompt: "",
        choices: ["A so can't I", "B neither can I", "C so I can't", "D nor I can"],
        answers: ["B"],
      },
      {
        stem: "'We were at the Rolling Stones concert last weekend.'\n'Were you? So ___.'",
        prompt: "",
        choices: ["A I was", "B was I being", "C I was there", "D was I"],
        answers: ["D"],
      },
    ],
  },
  {
    letter: "J",
    instruction: "Write one word in each gap.",
    title: "Problems close to home",
    passage:
      "Rarely (1) [[1]] neighbours have the best of relationships for any length of time. Of course, some people become close friends, but only if there is a lot of give and take (2) [[2]] this possible. (3) [[3]] common are disputes between neighbours that there are many laws to cover arguments over noise, property and rubbish. Before things go (4) [[4]] far for the relationship to be saved, there are a few simple things you can do. The first is (5) [[5]] speak to your neighbour. You'd be amazed at how many arguments are avoided by (6) [[6]] a simple step. Not (7) [[7]] does it give you the chance to express your complaint, it (8) [[8]] gives your neighbour the chance to explain and, perhaps, take action.\n\nSecondly, check your rights. On (9) [[9]] account should you do anything to damage your neighbours' property, or their overhanging trees if that's the problem, without knowing what your legal rights are. (10) [[10]] until you are sure you are acting within the law should you do anything. And remember – a little understanding can go a long way.",
    items: [
      { prompt: "", answers: ["do"] },
      { prompt: "", answers: ["is"] },
      { prompt: "", answers: ["So"] },
      { prompt: "", answers: ["too"] },
      { prompt: "", answers: ["to"] },
      { prompt: "", answers: ["such"] },
      { prompt: "", answers: ["only"] },
      { prompt: "", answers: ["also"] },
      { prompt: "", answers: ["no"] },
      { prompt: "", answers: ["Not"] },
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

export function Unit19Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Unit 19 answers?")) return;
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
    const solution = answers.some((a) => ["✓", "✔", "tick", "yes"].includes(norm(a)))
      ? "✓"
      : (answers.length ? answers : item.answers)
          .filter((a) => !["✔", "tick", "yes"].includes(norm(a)))
          .join(" / ");
    return (
      <span className="c1-u3-input">
        {tick && (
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
        {item.prompt ? <span>{rich(item.prompt.replace("___", "……"))}</span> : null}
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
      id="c1-u19-practice"
      className="c1-u2-practice c1-u3-practice c1-u5-practice c1-u7-practice c1-u9-practice c1-u13-practice c1-u15-practice c1-u17-practice c1-u19-practice"
    >
      {ex.map((e) => (
        <section className="d1-workbook-exercise" key={e.letter}>
          <h2>
            <span className="d1-exercise-letter">{e.letter}</span> {rich(e.instruction)}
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
                  {e.type === "tick-rewrite" ? (
                    renderPrompt(e.letter, item, i, true)
                  ) : e.type === "circle" && item.choices ? (
                    renderCircleChoices(e.letter, item, i)
                  ) : e.type === "choice" && item.choices ? (
                    renderChoiceItem(e.letter, item, i)
                  ) : item.stem ? (
                    <>
                      <div className="c1-u5-stem">{rich(item.stem)}</div>
                      {renderPrompt(e.letter, item, i)}
                    </>
                  ) : e.letter === "H" ? (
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
