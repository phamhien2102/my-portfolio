"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "./course.css";

const KEY = "destination-c1-c2:unit-23";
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
  type?: "circle" | "choice" | "rewrite" | "pairs" | "correction";
};

const ex: Exercise[] = [
  {
    letter: "A",
    type: "circle",
    instruction: "Circle the correct word or phrase.",
    items: [
      {
        prompt:
          "I don't know how you could even contemplate ___ Vicky to go on holiday with her friends.",
        choices: ["to allow", "allowing"],
        answers: ["allowing"],
      },
      {
        prompt: "The interviewer somehow managed ___ the politician to admit his mistake.",
        choices: ["to get", "getting"],
        answers: ["to get"],
      },
      {
        prompt: "Did you mention ___ to book the restaurant when you saw Angie?",
        choices: ["to have", "having"],
        answers: ["having"],
      },
      {
        prompt: "We missed our flight so we ended up ___ on the floor in the airport.",
        choices: ["to sleep", "sleeping"],
        answers: ["sleeping"],
      },
      {
        prompt: "The woman demanded ___ who was in charge.",
        choices: ["to know", "knowing"],
        answers: ["to know"],
      },
      {
        prompt: "I can't help ___ that I've forgotten something.",
        choices: ["to feel", "feeling"],
        answers: ["feeling"],
      },
      {
        prompt: "The board of directors opted ___ to the bank for a loan.",
        choices: ["to apply", "applying"],
        answers: ["to apply"],
      },
      {
        prompt: "What happened when Sandra applied ___ the army?",
        choices: ["to join", "joining"],
        answers: ["to join"],
      },
      {
        prompt:
          "We don't foresee ___ to employ anyone to replace Amy when she's on maternity leave.",
        choices: ["to need", "needing"],
        answers: ["needing"],
      },
      {
        prompt: "I really wasn't expecting ___ into Ken in Birmingham.",
        choices: ["to bump", "bumping"],
        answers: ["to bump"],
      },
      {
        prompt: "I'm beginning to wish I hadn't volunteered ___ Sandra move house.",
        choices: ["to help", "helping"],
        answers: ["to help"],
      },
      {
        prompt: "Please don't hesitate ___ me if you require further information.",
        choices: ["to contact", "contacting"],
        answers: ["to contact"],
      },
    ],
  },
  {
    letter: "B",
    type: "circle",
    instruction: "Circle the correct verb form.",
    items: [
      {
        prompt: "Preston: I have to admit ___ a bit nervous. This is the first blind date I've been on.",
        choices: ["to be", "to being"],
        answers: ["to being"],
      },
      {
        prompt: "Kathy: Me too. I almost didn't come ___ you, actually.",
        choices: ["to see", "seeing"],
        answers: ["to see"],
      },
      {
        prompt: "Kathy: But then you just have to risk ___ someone you don't like, don't you?",
        choices: ["to meet", "meeting"],
        answers: ["meeting"],
      },
      {
        prompt: "Preston: Er … yeah. Do you mind ___ by the window?",
        choices: ["to sit", "sitting"],
        answers: ["sitting"],
      },
      {
        prompt: "Kathy: No, that's fine. It was my sister, Jane, who suggested ___ you.",
        choices: ["to meet", "meeting"],
        answers: ["meeting"],
      },
      {
        prompt: "Preston: Right. Did she happen ___ you anything about me?",
        choices: ["to tell", "telling"],
        answers: ["to tell"],
      },
      {
        prompt: "Kathy: She said you work together, but she refused ___ anything else.",
        choices: ["to say", "saying"],
        answers: ["to say"],
      },
      {
        prompt: "Preston: Oh. Well, I've been looking forward ___ you.",
        choices: ["to meet", "to meeting"],
        answers: ["to meeting"],
      },
      {
        prompt: "Preston: Erm … do you feel like ___? I'm starving.",
        choices: ["to order", "ordering"],
        answers: ["ordering"],
      },
      {
        prompt: "Kathy: Okay. I think I fancy ___ seafood. What about you?",
        choices: ["to have", "having"],
        answers: ["having"],
      },
    ],
  },
  {
    letter: "C",
    instruction:
      "Complete using the verbs in the box in the correct form. You may need to add a preposition.",
    bank: [
      "allow",
      "ask",
      "buy",
      "commit",
      "promote",
      "prove",
      "put",
      "recycle",
      "rob",
      "wait",
    ],
    items: [
      {
        prompt: "How can you justify ___ so many lives at risk like that?",
        answers: ["putting"],
      },
      {
        prompt: "Everyone voted ___ Mr Greenwood to join the golf club.",
        answers: ["to allow"],
      },
      {
        prompt:
          "The government have undertaken ___ more than a dozen helicopters from the US military.",
        answers: ["to buy"],
      },
      {
        prompt:
          "People who have been accused ___ serious crimes are usually sent to prison to await their trial.",
        answers: ["of committing"],
      },
      {
        prompt:
          "The man claimed ___ by two young men, but something about him made me suspicious.",
        answers: ["to have been robbed"],
      },
      {
        prompt: "We can't afford ___ for everyone to agree or we'll miss this opportunity.",
        answers: ["to wait"],
      },
      {
        prompt: "We are trying to encourage all local people ___ more of their rubbish.",
        answers: ["to recycle"],
      },
      {
        prompt: "Why do you keep ___ me about what Susan said?",
        answers: ["asking", "on asking"],
      },
      {
        prompt: "I challenge you ___ those accusations!",
        answers: ["to prove"],
      },
      {
        prompt: "The assistant manager hoped ___ before too long.",
        answers: ["to be promoted"],
      },
    ],
  },
  {
    letter: "D",
    type: "rewrite",
    instruction:
      "One verb in each sentence is in the wrong form. Underline the incorrect form and rewrite it correctly.",
    items: [
      {
        prompt:
          "You deserve to be given a medal for all the work you did when you volunteered to help Alan finish **to clear** out the attic.",
        answers: ["clearing"],
      },
      {
        prompt:
          "The company has resolved to improve performance in the coming months and plans **resisting** being forced to close any offices.",
        answers: ["to resist"],
      },
      {
        prompt:
          "Being married involves **to make** a lot of compromises and being prepared to learn to live with other people's faults.",
        answers: ["making"],
      },
      {
        prompt:
          "Alec often appears to want to join in discussions but he needs to avoid **to be** so shy or he'll never manage to get his opinion across.",
        answers: ["being"],
      },
      {
        prompt:
          "Health experts recommend taking up a sport, so consider joining a team or, if you can't face **to exercise** in front of so many people, plan to go running with a friend.",
        answers: ["exercising"],
      },
      {
        prompt:
          "I detest being kept waiting, and it tends **happening** at this hotel more than any other, so stop giving me excuses.",
        answers: ["to happen"],
      },
      {
        prompt:
          "What prompted me **applying** to join the police force was that my parents expected me to find a job which promised to offer security and good prospects.",
        answers: ["to apply"],
      },
      {
        prompt:
          "Many young people yearn to get involved in making films, but few are prepared to endure **to work** for years to perfect their acting skills.",
        answers: ["working"],
      },
      {
        prompt:
          "I dislike having to pretend **getting** on with someone when they don't attempt to get to know me.",
        answers: ["to get"],
      },
      {
        prompt:
          "If you are considering applying to become a student at Central University, we recommend you to contact the secretary, who needs **knowing** which course you are planning to follow.",
        answers: ["to know"],
      },
    ],
  },
  {
    letter: "E",
    type: "pairs",
    instruction: "Complete each sentence with a pair of verbs from the box in the correct form.",
    bank: [
      "catch / wish",
      "feel / follow",
      "find / hide",
      "glimpse / walk",
      "hear / say",
      "notice / try",
      "observe / interact",
      "see / come",
      "smell / burn",
      "watch / climb",
    ],
    items: [
      {
        prompt: "I couldn't see clearly, but I thought I ___ Lily ___ past the window.",
        answers: ["glimpsed", "walking"],
      },
      {
        prompt: "Did you ___ Nigel ___ that he was thinking of moving to France?",
        answers: ["hear", "say/saying"],
      },
      {
        prompt: "During the experiment, we ___ the animals ___ with each other.",
        answers: ["observed", "interacting"],
      },
      {
        prompt: "Did you turn the oven off? I can ___ something ___.",
        answers: ["smell", "burning"],
      },
      {
        prompt: "I looked everywhere for Johnnie and I finally ___ him ___ under the stairs.",
        answers: ["found", "hiding"],
      },
      {
        prompt: "We ___ the burglar ___ out of the window and then called the police.",
        answers: ["watched", "climb"],
      },
      {
        prompt:
          "I couldn't help ___ Simon ___ to get his car started, so I went to help him.",
        answers: ["noticing", "trying"],
      },
      {
        prompt:
          "I thought I ___ somebody ___ me, but when I turned round there was no one there.",
        answers: ["felt", "following"],
      },
      {
        prompt:
          "Patrick ___ himself ___ he had never accepted the job in the first place.",
        answers: ["caught", "wishing"],
      },
      {
        prompt:
          "I ___ Vanessa ___ towards me, so I quickly dived into the nearest shop to avoid her.",
        answers: ["saw/glimpsed", "coming/walking"],
      },
    ],
  },
  {
    letter: "F",
    type: "correction",
    instruction: "Underline twelve verbs in the wrong form and rewrite them correctly.",
    title: "Divorce",
    passage:
      "Legal and social changes in Britain have led to many more people choosing (1) **getting** divorced over the last three decades. The Divorce Reform Act (1969) let people (2) **to get** divorced far more easily and, despite promising (3) **staying** together for life, over 160,000 couples ended up (4) **to get** divorced each year during the late 80s and early 90s, compared to just over 27,000 in 1961. Towards the end of the twentieth century, divorce rates tended (5) **falling**, then started to rise again over the first years of the twenty-first century.\n\nWhen asked what motivated them (6) **getting** divorced, people usually mention things like not (7) **to feel** that the relationship was developing, or their partner making them (8) **to feel** inadequate. Whatever causes people (9) **separating**, it is often the children who have to learn (10) **living** in a different family setting. They often resent (11) **to have** to change their lives because the adults involved can't manage (12) **resolving** their difficulties. Divorce has got easier legally, but it hasn't got any easier emotionally.",
    items: [
      { prompt: "", answers: ["to get"] },
      { prompt: "", answers: ["get"] },
      { prompt: "", answers: ["to stay"] },
      { prompt: "", answers: ["getting"] },
      { prompt: "", answers: ["to fall"] },
      { prompt: "", answers: ["to get"] },
      { prompt: "", answers: ["feeling", "not feeling"] },
      { prompt: "", answers: ["feel"] },
      { prompt: "", answers: ["to separate"] },
      { prompt: "", answers: ["to live"] },
      { prompt: "", answers: ["having"] },
      { prompt: "", answers: ["to resolve"] },
    ],
  },
  {
    letter: "G",
    type: "pairs",
    instruction:
      "Complete by writing the verb in bold in the correct form in each pair of sentences.",
    items: [
      {
        stem: "tell",
        prompt:
          "I wish you'd stop ___ us you're going to get an A because it's not certain, you know.\nMiss Edwards was explaining some grammar to us but she had to stop ___ a couple of the girls to be quiet.",
        answers: ["telling", "to tell"],
      },
      {
        stem: "get",
        prompt:
          "When you're in town, remember ___ some snacks for this evening.\nI remember ___ out of the car and I think I saw the motorbike, but everything after that is a blank.",
        answers: ["to get", "getting"],
      },
      {
        stem: "announce",
        prompt:
          "We regret ___ that flight RA 721 has been cancelled.\nI regret ___ that I was going to resign because I changed my mind soon after.",
        answers: ["to announce", "announcing"],
      },
      {
        stem: "talk",
        prompt:
          "The lecturer ignored the interruption and went on ___ as if nothing had happened.\nThe lecturer described the social conditions in the 1930s and went on ___ about the effect of the war.",
        answers: ["talking", "to talk"],
      },
      {
        stem: "go",
        prompt:
          "You're going to be angry, but I forgot ___ to the bank to pay that cheque in.\nDon't tell me you've forgotten ___ to the Blue Mountains! It was only last summer.",
        answers: ["to go", "going"],
      },
      {
        stem: "change",
        prompt:
          "The air conditioner wasn't working so I tried ___ the batteries in the remote control, but it didn't make any difference.\nThere must be something wrong with the remote control because every time I try ___ channels, nothing happens.",
        answers: ["changing", "to change"],
      },
      {
        stem: "have",
        prompt:
          "We like ___ the car serviced at least once a year, just to be on the safe side.\nNo, don't! I really don't like ___ my feet tickled like that!",
        answers: ["to have", "having"],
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
          "After working for six hours, I finally managed to finish the report.\nin\nI finally ___ the report after working for six hours.",
        answers: ["succeeded in finishing"],
      },
      {
        prompt:
          "Oscar is qualified to teach Russian because he has a degree in it.\nto\nOscar's Russian degree ___ the language.",
        answers: ["qualifies him to teach"],
      },
      {
        prompt:
          "I couldn't believe it when they suggested that I should speak to the head teacher about the problem.\nnominated\nI couldn't believe it when they ___ to the head teacher about the problem.",
        answers: ["nominated me to speak"],
      },
      {
        prompt:
          "I shared a bedroom with my brothers when I was young and I quite liked it.\nlike\nI used ___ a bedroom with my brothers when I was young.",
        answers: ["to quite like sharing"],
      },
      {
        prompt:
          "Tim resolved that he would stay out of trouble when he left prison.\nto\nOn being released from prison, Tim resolved ___ trouble again.",
        answers: ["not to get into", "never to get into"],
      },
      {
        prompt:
          "Are you sorry that you invited Liam to join us on the trip?\nregret\nDo ___ Liam to join us on the trip?",
        answers: ["you regret inviting"],
      },
      {
        prompt:
          "The arrangement is that you are staying with Mr and Mrs Andrews.\nfor\nWe ___ with Mr and Mrs Andrews.",
        answers: [
          "have arranged for you to stay",
          "have made arrangements for you to stay",
        ],
      },
      {
        prompt:
          "What was your inspiration for creating such a fantastic character in your new novel?\nto\nWhat ___ such a fantastic character in your new novel?",
        answers: ["inspired you to create"],
      },
    ],
  },
  {
    letter: "I",
    type: "choice",
    instruction: "Choose the correct answer.",
    items: [
      {
        prompt: "When she suggested ___ over the weekend, I was so angry that I threatened to quit.",
        choices: ["A me to working", "B me to work", "C me work", "D me working"],
        answers: ["D"],
      },
      {
        prompt: "The manager requested that all staff ___ present at the meeting.",
        choices: ["A have been", "B be", "C are being", "D being"],
        answers: ["B"],
      },
      {
        prompt: "Didn't you ___ that Martha wasn't with Ashley?",
        choices: [
          "A think it strange",
          "B think strange",
          "C think strangely",
          "D think it strangely",
        ],
        answers: ["A"],
      },
      {
        prompt:
          "It's very important that we ___ as soon as there's any change in the patient's condition.",
        choices: ["A be it notified", "B being notified", "C were notified", "D be notified"],
        answers: ["D"],
      },
      {
        prompt:
          "I feel ___ to inform the committee that a number of members are very unhappy with the decision.",
        choices: ["A my duty", "B this my duty", "C it my duty", "D that my duty"],
        answers: ["C"],
      },
      {
        prompt:
          "After what the manager said this morning, I didn't ___ him about the problems I've been having.",
        choices: ["A dare telling", "B dare it telling", "C dare tell", "D dare to telling"],
        answers: ["C"],
      },
      {
        prompt: "Don't you ___ that Veronica and George are still together?",
        choices: [
          "A incredibly find",
          "B find incredible",
          "C find incredibly",
          "D find it incredible",
        ],
        answers: ["D"],
      },
      {
        prompt:
          "You shouldn't have let Kerry ___ without apologising for what you said to her.",
        choices: ["A leave", "B to leave", "C leaving", "D to leaving"],
        answers: ["A"],
      },
      {
        prompt: "It was a bit embarrassing when the teacher caught us ___ during the test.",
        choices: ["A to cheat", "B cheating", "C cheat", "D to cheating"],
        answers: ["B"],
      },
      {
        prompt: "It's not fair to make the dog ___ in the car on such a hot day.",
        choices: ["A to wait", "B waiting", "C wait", "D for waiting"],
        answers: ["C"],
      },
    ],
  },
  {
    letter: "J",
    instruction: "Write one word in each gap.",
    title: "Speed Dating",
    passage:
      "'You've been trying (1) [[1]] find that certain someone for far too long, Debbie,' they said. 'Can't you feel (2) [[2]] getting older? Don't you (3) [[3]] it strange to be 25 and not married yet?' they asked. They recommended (4) [[4]] to check out something called 'speed dating'. Two days later I found (5) [[5]] sitting in a club in central London with 100 other people with name badges on.\n\nThe idea with speed dating is that you have three minutes to chat, then a bell rings and you change partners. You keep (6) [[6]] going like that all night, making a note of anybody you like. So, I sat there as 50 young men passed before my eyes. I didn't (7) [[7]] tell them that I worked for a young women's magazine, so I pretended to be a hairdresser. Everyone obviously found (8) [[8]] hard to know what to say – well, what do you say to sell yourself in three minutes? The Kevins, Jonathans and Michaels came and went, and I (9) [[9]] to feel like I couldn't (10) [[10]] to hear another potted biography. Speed dating might work for some, but I think I'll stick to traditional methods to find Mr Right.",
    items: [
      { prompt: "", answers: ["to"] },
      { prompt: "", answers: ["yourself"] },
      { prompt: "", answers: ["find", "think", "consider"] },
      { prompt: "", answers: ["me"] },
      { prompt: "", answers: ["myself"] },
      { prompt: "", answers: ["on"] },
      { prompt: "", answers: ["dare"] },
      { prompt: "", answers: ["it"] },
      { prompt: "", answers: ["started", "began"] },
      { prompt: "", answers: ["stand", "bear"] },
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
  return answers.some((a) => parseAlternatives(a).some((opt) => norm(opt) === normalised));
}

export function Unit23Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Unit 23 answers?")) return;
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
    const solution = (answers.length ? answers : item.answers).join(" / ");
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

  const renderPairedGaps = (letter: string, item: Item, i: number) => {
    const lines = item.prompt.split("\n");
    return (
      <div className="c1-u5-stem" style={{ whiteSpace: "pre-line" }}>
        {item.stem && (
          <div className="c1-u5-stem">
            <strong>{item.stem}</strong>
          </div>
        )}
        {lines.map((line, lineIndex) => {
          const parts = line.split("___");
          return (
            <div key={`${letter}-${i}-line-${lineIndex}`}>
              {parts.map((part, partIndex) => {
                const blank =
                  lines.length > 1
                    ? lineIndex
                    : partIndex < parts.length - 1
                      ? partIndex
                      : lineIndex;
                const id = `${letter}-${i}-${blank}`;
                const val = saved[id] ?? "";
                const answers = parseAlternatives(item.answers[blank] ?? "");
                const correct = matchesAny(val, answers);
                const activeCheck = isChecked(letter, id);
                return (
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
                          <span className="d1-workbook-solution">
                            Answer: {answers.join(" / ")}
                          </span>
                        )}
                      </span>
                    )}
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <article
      id="c1-u23-practice"
      className="c1-u2-practice c1-u3-practice c1-u5-practice c1-u7-practice c1-u9-practice c1-u13-practice c1-u17-practice c1-u19-practice c1-u21-practice c1-u23-practice"
    >
      {ex.map((e) => (
        <section className="d1-workbook-exercise" key={e.letter}>
          <h2>
            <span className="d1-exercise-letter">{e.letter}</span> {rich(e.instruction)}
          </h2>
          {e.bank && (
            <div className="c1-u2-bank">
              {e.bank.map((word, i) => (
                <span key={word}>
                  {i > 0 && <i aria-hidden="true"> • </i>}
                  {word}
                </span>
              ))}
            </div>
          )}
          {e.passage && e.type === "correction" ? (
            <div className={`c1-u2-passage c1-u3-passage c1-u3-passage-${e.letter}`}>
              {e.title && (
                <h3 className={`c1-u3-passage-title c1-u3-passage-title-${e.letter}`}>{e.title}</h3>
              )}
              {e.passage.split(/(\(\d+\) \*\*.*?\*\*)/g).map((part, idx) => {
                const correction = part.match(/^\((\d+)\) \*\*(.*?)\*\*$/);
                if (!correction) {
                  return (
                    <span key={idx} style={{ whiteSpace: "pre-line" }}>
                      {rich(part)}
                    </span>
                  );
                }
                const i = Number(correction[1]) - 1;
                return (
                  <span className="c1-u3-correction-gap" key={idx}>
                    ({correction[1]}) <strong>{correction[2]}</strong>{" "}
                    {renderGap(e.letter, e.items[i], i)}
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
          ) : (
            <ol className="d1-workbook-list">
              {e.items.map((item, i) => (
                <li key={`${e.letter}-${i}`}>
                  {e.type === "circle" && item.choices
                    ? renderCircleChoices(e.letter, item, i)
                    : e.type === "choice" && item.choices
                      ? renderChoiceItem(e.letter, item, i)
                      : e.type === "pairs"
                        ? renderPairedGaps(e.letter, item, i)
                        : e.letter === "H"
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
