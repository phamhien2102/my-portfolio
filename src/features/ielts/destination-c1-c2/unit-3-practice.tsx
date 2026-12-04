"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "./course.css";

const KEY = "destination-c1-c2:unit-3";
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
type Item = { prompt: string; answers: string[]; choices?: string[] };
type Exercise = {
  letter: string;
  instruction: string;
  items: Item[];
  bank?: string[];
  passage?: string;
  title?: string;
  paired?: boolean;
};

const ex: Exercise[] = [
  {
    letter: "A",
    instruction: "Circle the correct word or phrase.",
    items: [
      {
        prompt: "Rick should know about the meeting because ___ him about it yesterday.",
        choices: ["I told", "I have told"],
        answers: ["I told"],
      },
      {
        prompt: "___ last July while you were both backpacking around Europe?",
        choices: ["Did you meet", "Have you met"],
        answers: ["Did you meet"],
      },
      {
        prompt: "I’m resigning because the pressure at work ___ too much for me.",
        choices: ["has become", "became"],
        answers: ["has become"],
      },
      {
        prompt: "A month ago, I ___ a letter from Neil, but I haven’t replied.",
        choices: ["got", "have got"],
        answers: ["got"],
      },
      {
        prompt: "Julie ___ anxious to speak to you since she heard about your accident.",
        choices: ["was", "has been"],
        answers: ["has been"],
      },
      {
        prompt: "I ___ no idea you were such a good chess player.",
        choices: ["had", "have had"],
        answers: ["had"],
      },
      {
        prompt: "If you ___, put your hand up and I’ll collect your exam paper.",
        choices: ["finished", "have finished"],
        answers: ["have finished"],
      },
      {
        prompt: "There ___ a number of different reasons for our divorce.",
        choices: ["were", "have been"],
        answers: ["were"],
      },
      {
        prompt: "It was my birthday last week and my grandad ___ me a new laptop.",
        choices: ["gave", "has given"],
        answers: ["gave"],
      },
      {
        prompt: "I don’t know who’s responsible because I ___ here long.",
        choices: ["didn’t work", "haven’t worked"],
        answers: ["haven’t worked"],
      },
      {
        prompt: "My brother and I ___ to chew gum when we were young.",
        choices: ["were never allowed", "have never been allowed"],
        answers: ["were never allowed"],
      },
      {
        prompt: "My parents ___ me to a private school until I was 12.",
        choices: ["sent", "have sent"],
        answers: ["sent"],
      },
    ],
  },
  {
    letter: "B",
    instruction:
      "Write the verb in brackets in the correct form, past simple or past continuous, in each gap. You may have to use the passive form.",
    items: [
      {
        prompt:
          "When the explosion happened, hundreds of people ___ (**pass**) through the airport.",
        answers: ["were passing"],
      },
      {
        prompt: "When I heard the phone ring, I ___ (**stop**) writing to answer it.",
        answers: ["stopped"],
      },
      {
        prompt: "Amy ___ (**read**), so she didn’t see me walking past.",
        answers: ["was reading"],
      },
      {
        prompt: "I ___ (**have**) piano lessons every week from the age of six onwards.",
        answers: ["had"],
      },
      {
        prompt:
          "We decided to leave the beach because it ___ (**get**) dark and we wanted to get home while there was still some light.",
        answers: ["was getting"],
      },
      {
        prompt:
          "___ Jessica already ___ (**think**) of leaving university before she failed her first year exams?",
        answers: ["Was", "thinking"],
      },
      {
        prompt: "Since the hotel had a pool, ___ you ___ (**swim**) every day?",
        answers: ["did", "swim"],
      },
      {
        prompt:
          "The Industrial Revolution ___ (**attract**) many people from the country to the city.",
        answers: ["attracted"],
      },
      {
        prompt: "The Hubble Space Telescope ___ (**put**) into orbit around the Earth in 1990.",
        answers: ["was put"],
      },
      {
        prompt: "Sorry I couldn’t come on Friday, but I ___ (**work**) on my project.",
        answers: ["was working"],
      },
      {
        prompt: "By the time we ___ (**arrive**), the party was almost over.",
        answers: ["arrived"],
      },
      {
        prompt: "The national park ___ (**create**) to protect local wildlife.",
        answers: ["was created"],
      },
    ],
  },
  {
    letter: "C",
    instruction: "Write a verb from the box in the correct form in each gap.",
    bank: [
      "appear",
      "check",
      "complete",
      "disappear",
      "get",
      "go",
      "kidnap",
      "look",
      "make",
      "mean",
      "open",
      "press",
      "race",
      "rain",
      "remind",
      "see",
      "start",
      "take",
      "travel",
      "wait",
      "wear",
      "work",
    ],
    title: "High-tech trouble",
    passage:
      "It all [[1]] as I made my way home from work. We [[2]] on a top secret computer program, and everyone [[3]] pretty nervous about finishing on time, so it was good to get away from the office. It [[4]] and it seemed like everyone [[5]] home at the same time, anxious to avoid getting wet. I [[6]] down into the underground station and [[7]] for the train when I [[8]] her at the end of the platform. She [[9]] a red leather jacket that [[10]] me of something I’d seen in a film, although I couldn’t remember when. As I watched, she [[11]] her handbag and [[12]] out what looked like a hand-held computer. She [[13]] something on the screen, then [[14]] in my direction. Suddenly, my mobile phone [[15]] a sound that [[16]] a text message. Frowning, I [[17]] a key and the message [[18]]: ‘We [[19]] your daughter. We know you [[20]] the program. Follow the woman in red.’ I looked up just as she [[21]] around the corner. I [[22]] after her.",
    items: [
      ...[
        "started",
        "were/had been working",
        "was getting",
        "was raining",
        "was travelling",
        "went",
        "was waiting",
        "saw",
        "was wearing",
        "reminded",
        "opened",
        "took",
        "checked",
        "looked",
        "made",
        "meant",
        "pressed",
        "appeared",
        "have kidnapped",
        "have completed",
        "disappeared/was disappearing",
        "raced",
      ].map((a) => ({ prompt: "", answers: a.split("/") })),
    ],
  },
  {
    letter: "D",
    instruction:
      "One verb in each sentence is in the wrong tense. Underline the incorrect word or phrase and write it in the correct tense.",
    items: [
      {
        prompt:
          "I’ve been having a lot of problems with my computer recently and so I got a technician to come and have a look at it, but she **has told** me that it was because I wasn’t using it properly.",
        answers: ["told"],
      },
      {
        prompt:
          "It **was** a few days since I heard from Roger, but he left Russia last Monday and he was planning to arrive in China yesterday, so I called his mum to see if she had heard anything.",
        answers: ["is", "has been"],
      },
      {
        prompt:
          "Patricia and I were having a really good discussion when Jason suddenly appeared and decided that he wanted to join in, even though he **has known** absolutely nothing about what we were talking about.",
        answers: ["knew"],
      },
      {
        prompt:
          "I had never **been visiting** a working prison before, so when the opportunity came up I was really eager to have a look around and I certainly wasn’t disappointed.",
        answers: ["had never visited"],
      },
      {
        prompt:
          "Charlie didn’t know what Callum had said to Imogen, but he could see immediately that she had been crying and he **was putting his arm around her** to comfort her, which made her feel a little better.",
        answers: ["put"],
      },
      {
        prompt:
          "Although there was no reason to doubt what Alex said, I **was ringing** Rick to check and he told me that Alex had been right and the concert really had been cancelled.",
        answers: ["rang"],
      },
      {
        prompt:
          "The year before, I had given Lisa a CD for her birthday, but this particular year I wanted to surprise her, so I went into town and I was looking round the shops when suddenly I **had seen** an old-fashioned hat, and it was her size, so I immediately bought it.",
        answers: ["saw"],
      },
      {
        prompt:
          "Olivia was cycling to school, as she usually did on those days when her father was working and wasn’t able to drive her, when she **was passing** an old woman, who was waiting for the lights to change.",
        answers: ["passed"],
      },
    ],
  },
  {
    letter: "E",
    instruction:
      "Write the verb in brackets in the correct form, past continuous or present perfect continuous, in each gap.",
    items: [
      {
        prompt: "‘Why are you out of breath?’ ‘Because I ___ for the last hour.’ (**exercise**)",
        answers: ["have been exercising"],
      },
      {
        prompt:
          "‘Your light was on when I walked past last night.’ ‘Yes, I ___ online to my cousin in Australia.’ (**chat**)",
        answers: ["was chatting"],
      },
      {
        prompt:
          "‘You’ve really improved on the flute.’ ‘Well, I hope so because I ___ a lot lately.’ (**practise**)",
        answers: ["have been practising"],
      },
      {
        prompt:
          "‘You’re not jealous of my other friends, are you?’ ‘No, but you ___ quite a lot of them recently.’ (**see**)",
        answers: ["have been seeing"],
      },
      {
        prompt: "‘I didn’t wake you up, did I?’ ‘No, I ___.’ (**sleep**)",
        answers: ["wasn’t sleeping"],
      },
      {
        prompt:
          "‘Did you quit your job in the end?’ ‘I ___ of doing so for a long time, but then I decided not to.’ (**think**)",
        answers: ["was thinking"],
      },
      {
        prompt:
          "‘Why is your street such a mess?’ ‘Oh, the council ___ up the roads, but they should finish this weekend.’ (**dig**)",
        answers: ["have been digging"],
      },
    ],
  },
  {
    letter: "F",
    instruction:
      "Write one verb in each sentence in the past simple and the other verb in the past perfect.",
    paired: true,
    items: [
      {
        prompt:
          "The ambulance ___ (**leave**) by the time the reporters ___ (**get**) to the scene of the accident.",
        answers: ["had left", "got"],
      },
      {
        prompt:
          "Before I ___ (**meet**) Dr Christian, I ___ (**see**) a number of different specialists.",
        answers: ["met", "had seen"],
      },
      {
        prompt: "It ___ (**be**) only the second time I ___ (**ever / be**) in a helicopter.",
        answers: ["was", "had ever been"],
      },
      {
        prompt:
          "Up to the moment when Mr O’Donnell ___ (**say**) ‘You’re fired’, I ___ (**have**) no idea why he wanted to see me.",
        answers: ["said", "had had"],
      },
      {
        prompt:
          "When Tonya ___ (**finish**) eating, she ___ (**ask**) the waiter to bring the bill.",
        answers: ["had finished", "asked"],
      },
      {
        prompt:
          "Luckily, I ___ (**just / reach**) the end of my essay when the teacher ___ (**tell**) us all to put our pens down.",
        answers: ["had just reached", "told"],
      },
      {
        prompt:
          "We ___ (**do**) everything we had to do by five, so we ___ (**decide**) to go out for a coffee.",
        answers: ["had done", "decided"],
      },
      {
        prompt:
          "I ___ (**want**) Mrs Thomas’s young son to touch my ornaments because I ___ (**just / clean**) them.",
        answers: ["didn’t want", "had just cleaned"],
      },
      {
        prompt:
          "My mum ___ (**be**) annoyed with me because I ___ (**forget**) to get milk when I was at the shop.",
        answers: ["was", "had forgotten"],
      },
      {
        prompt: "I ___ (**get**) Janine a book for her birthday, but she ___ (**read**) it before.",
        answers: ["got", "had read"],
      },
    ],
  },
  {
    letter: "G",
    instruction:
      "If a word or phrase in bold is in the correct form, put a tick. If it is incorrect, write the correct form on the line.",
    title: "The mobile phone",
    passage:
      "People (1) **have been dreaming** of having a personal means of communication for a long time. In the late 1960s, the idea (2) **had seemed** so far in the future that it (3) **was included** in the science fiction series, Star Trek. Since the 1980s, however, mobiles (4) **became** a part of everyday life. Although they (5) **were initially seen** as a status symbol for successful business people, mobile use (6) **had spread** to include practically everyone in the developed world, old and young alike. The impact on social life (7) **had been** enormous. We have got used to the idea of having constantly changing social plans, where a quick phone call is all it takes to rearrange things. Before this was possible, there were many occasions when friends who (8) **had arranged** to meet completely (9) **had missed** each other because of a slight misunderstanding. People would often have to make very careful arrangements to be sure of meeting up. As mobiles (10) **have been becoming** more popular, they (11) **have become** more powerful. The large, unreliable mobile phone of the 1980s (12) **has evolved** into the small, stylish camera phone of today.",
    items: [
      "✓",
      "seemed",
      "✓",
      "have become",
      "✓",
      "has spread",
      "has been",
      "✓",
      "missed",
      "have become",
      "✓",
      "✓",
    ].map((a) => ({ prompt: "", answers: [a] })),
  },
  {
    letter: "H",
    instruction:
      "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between three and eight words, including the word given.",
    items: [
      {
        prompt:
          "I started working at eight and I was still working at six in the evening, when you called.\nbeen\nWhen you called, ___ ten hours.",
        answers: ["I had been working for"],
      },
      {
        prompt:
          "We often went to the seaside with our grandparents as children.\nwould\nOur grandparents ___ to the seaside as children.",
        answers: ["would often take us"],
      },
      {
        prompt:
          "It’s about seven years now since Laura started to learn Russian.\nlearning\nLaura ___ seven years.",
        answers: ["has been learning Russian for about", "has been learning Russian for"],
      },
      {
        prompt:
          "Being with the older children soon stopped being frightening when I went to secondary school.\nused\nSecondary school was frightening, but I ___ with the older children.",
        answers: ["soon got used to being"],
      },
      {
        prompt:
          "Every night for the past week I have had the same dream.\nhaving\nI ___ for a week now.",
        answers: ["have been having the same dream"],
      },
      {
        prompt:
          "I always disliked karate lessons but now I’m starting to enjoy them.\nused\nI ___ karate lessons, but now I’m starting to.",
        answers: ["never used to enjoy"],
      },
    ],
  },
  {
    letter: "I",
    instruction: "Write one word in each gap.",
    title: "The pencil",
    passage:
      "Because the pencil (1) [[1]] become such a fundamental part of our lives, it’s difficult to remember that people (2) [[2]] not been using them forever. Like other products of human ingenuity, pencils had to be invented. Before the first half of the sixteenth century, people (3) [[3]] to use pens to write with and brushes to paint with. It (4) [[4]] also possible to use a metal stick to make faint marks on paper. However, up to that point no one (5) [[5]] found an easy way to make marks that could be erased. Then, some time before 1565, a large deposit of the chemical, graphite, (6) [[6]] found near Borrowdale in Cumbria, England. The locals (7) [[7]] use this graphite to mark sheep. Soon, tales of this unusual soft substance (8) [[8]] spread to artists around the world. Graphite is soft and dirty, and in order to write or draw with it, it (9) [[9]] to have to be covered in something. People had (10) [[10]] trying to improve the pencil for some time before manufacturers in Italy came up with the idea of enclosing the graphite in a wooden case.",
    items: ["has", "have", "used", "was", "had", "was", "would", "had", "used", "been"].map(
      (a) => ({ prompt: "", answers: [a] }),
    ),
  },
  {
    letter: "J",
    instruction: "Choose the correct answer.",
    items: [
      {
        prompt: "How long ___ before Val finally turned up?",
        choices: [
          "A have you been waiting",
          "B are you waiting",
          "C you waited",
          "D had you been waiting",
        ],
        answers: ["D"],
      },
      {
        prompt: "You ___ be so good at backgammon, did you?",
        choices: ["A never used to", "B got used to", "C are used to", "D wouldn’t"],
        answers: ["A"],
      },
      {
        prompt: "Could you tell me, sir, what you ___ in the park at three in the morning?",
        choices: ["A have done", "B have been doing", "C were doing", "D had done"],
        answers: ["C"],
      },
      {
        prompt: "I was angry when you saw me because I ___ with my sister.",
        choices: ["A have been arguing", "B argued", "C had been arguing", "D would argue"],
        answers: ["C"],
      },
      {
        prompt: "*The Black Pirate* ___ over a million copies already this year.",
        choices: ["A had sold", "B has sold", "C had been selling", "D was selling"],
        answers: ["B"],
      },
      {
        prompt: "Don’t throw the paper away because I ___ it yet.",
        choices: [
          "A haven’t read",
          "B hadn’t read",
          "C haven’t been reading",
          "D hadn’t been reading",
        ],
        answers: ["A"],
      },
      {
        prompt: "By the time we arrived, the film ___.",
        choices: [
          "A has already started",
          "B would already start",
          "C already started",
          "D had already started",
        ],
        answers: ["D"],
      },
      {
        prompt: "We had to walk home in the end because Jimmy ___ his car keys.",
        choices: ["A has been losing", "B had lost", "C was losing", "D had been losing"],
        answers: ["B"],
      },
      {
        prompt: "It took Edward a long time to ___ living in Canada.",
        choices: ["A be used to", "B used to", "C get used to", "D be used"],
        answers: ["C"],
      },
      {
        prompt:
          "I’d love to have lived in the old days, when people ___ to market by horse and carriage.",
        choices: [
          "A have been travelling",
          "B would travel",
          "C got used to travelling",
          "D had been travelling",
        ],
        answers: ["B"],
      },
      {
        prompt: "I much preferred it when we ___ to Wales every summer on holiday.",
        choices: ["A used to go", "B were used to going", "C had gone", "D have been going"],
        answers: ["A"],
      },
      {
        prompt: "Your teacher called me today and said that you ___ in the playground again.",
        choices: ["A had been fighting", "B used to fight", "C have fought", "D would fight"],
        answers: ["A"],
      },
    ],
  },
];

export function Unit3Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
  const snapshot = useSyncExternalStore(subscribe, read, empty);
  let saved: Record<string, string> = {};
  try {
    saved = JSON.parse(snapshot);
  } catch {
    /* use empty */
  }
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [shown, setShown] = useState<Record<string, boolean>>({});
  const [edited, setEdited] = useState<Record<string, boolean>>({});
  const save = (id: string, value: string) => {
    const next = { ...saved, [id]: value };
    setEdited((c) => ({ ...c, [id]: true }));
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage may be unavailable */
    }
    window.dispatchEvent(new Event(EVENT));
  };
  const reset = useCallback(() => {
    if (!window.confirm("Reset Unit 3 answers?")) return;
    localStorage.removeItem(KEY);
    setChecked({});
    setShown({});
    setEdited({});
    window.dispatchEvent(new Event(EVENT));
  }, []);
  useEffect(() => {
    onResetReady?.(reset);
    return () => onResetReady?.(() => {});
  }, [onResetReady, reset]);
  const renderGap = (letter: string, item: Item, i: number, blank = 0) => {
    const id = `${letter}-${i}-${blank}`;
    const val = saved[id] ?? "";
    const answers = item.answers[blank] ? item.answers[blank].split("/") : [];
    const correct = answers.some((a) => norm(a) === norm(val));
    const activeCheck = checked[letter] && !edited[id];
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
        {shown[letter] && <span className="d1-workbook-solution">{answers.join(" / ")}</span>}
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
  return (
    <article id="c1-u3-practice" className="c1-u2-practice c1-u3-practice">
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
          {e.letter === "G" && (
            <ol className="c1-u3-corrections">
              {e.items.map((item, i) => {
                const id = `G-${i}-0`;
                const value = saved[id] ?? "";
                const correct = item.answers.some((answer) => norm(answer) === norm(value));
                const active = checked.G && !edited[id];
                return (
                  <li key={id}>
                    {item.answers[0] === "✓" ? (
                      <label className="c1-u3-tick">
                        <input
                          type="checkbox"
                          checked={value === "✓"}
                          onChange={(event) => save(id, event.target.checked ? "✓" : "")}
                        />
                        <span>✓</span>
                      </label>
                    ) : (
                      <input
                        className="d1-workbook-field"
                        aria-label={`Exercise G, item ${i + 1}`}
                        value={value}
                        onChange={(event) => save(id, event.target.value)}
                        data-result={
                          active
                            ? correct
                              ? "correct"
                              : value
                                ? "incorrect"
                                : "unanswered"
                            : undefined
                        }
                      />
                    )}{" "}
                    {active && (
                      <AnswerFeedback
                        result={correct ? "correct" : value ? "incorrect" : "unanswered"}
                      />
                    )}{" "}
                    {shown.G && (
                      <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>
                    )}
                  </li>
                );
              })}
            </ol>
          )}
          {!e.passage && (
            <ol className="d1-workbook-list">
              {e.items.map((item, i) => (
                <li key={`${e.letter}-${i}`}>
                  {item.choices ? (
                    e.letter === "A" ? (
                      <>
                        <span>{item.prompt.split("___")[0]}</span>
                        <span className="c1-u3-options">
                          {item.choices.map((choice, j) => {
                            const id = `${e.letter}-${i}-0`;
                            const val = saved[id] ?? "";
                            const selected = norm(val) === norm(choice);
                            const good = item.answers.some((a) => norm(a) === norm(choice));
                            return (
                              <label className="d1-word-choice" key={choice}>
                                {j > 0 && <span aria-hidden="true"> / </span>}
                                <input
                                  type="radio"
                                  name={`${e.letter}-${i}`}
                                  checked={selected}
                                  onChange={() => save(id, choice)}
                                />
                                <span
                                  data-result={
                                    checked[e.letter] && !edited[id] && selected
                                      ? good
                                        ? "correct"
                                        : "incorrect"
                                      : undefined
                                  }
                                >
                                  <strong>{choice}</strong>
                                </span>
                              </label>
                            );
                          })}
                        </span>
                        <span>{item.prompt.split("___")[1]}</span>
                        {checked[e.letter] && !edited[`${e.letter}-${i}-0`] && (
                          <AnswerFeedback
                            result={
                              norm(saved[`${e.letter}-${i}-0`] ?? "") === norm(item.answers[0])
                                ? "correct"
                                : saved[`${e.letter}-${i}-0`]
                                  ? "incorrect"
                                  : "unanswered"
                            }
                          />
                        )}
                        {shown[e.letter] && (
                          <span className="d1-workbook-solution">
                            Answer: {item.answers.join(" / ")}
                          </span>
                        )}
                      </>
                    ) : (
                      <>
                        <span>{rich(item.prompt)}</span>
                        <div className="c1-u3-choice-list">
                          {item.choices.map((choice) => {
                            const id = `${e.letter}-${i}-0`;
                            const value = choice.slice(0, 1);
                            const val = saved[id] ?? "";
                            const selected = val === value;
                            const good = item.answers.includes(value);
                            return (
                              <label key={choice}>
                                <input
                                  type="radio"
                                  name={`${e.letter}-${i}`}
                                  checked={selected}
                                  onChange={() => save(id, value)}
                                />
                                <span
                                  data-result={
                                    checked[e.letter] && !edited[id] && selected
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
                        {checked[e.letter] && !edited[`${e.letter}-${i}-0`] && (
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
                  ) : e.paired ? (
                    <>
                      {item.prompt.split("___").map((part, j) => (
                        <span key={j}>
                          {rich(part)}
                          {j < item.prompt.split("___").length - 1 &&
                            renderGap(e.letter, item, i, j)}
                        </span>
                      ))}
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
              aria-label={`${checked[e.letter] ? "Hide feedback" : "Check answers"} for exercise ${e.letter}`}
              data-active={Boolean(checked[e.letter])}
              onClick={() => {
                const next = !checked[e.letter];
                setChecked((c) => ({ ...c, [e.letter]: next }));
                if (next)
                  setEdited((c) =>
                    Object.fromEntries(
                      Object.entries(c).map(([id, changed]) => [
                        id,
                        id.startsWith(`${e.letter}-`) ? false : changed,
                      ]),
                    ),
                  );
              }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="m8 12 2.5 2.5L16 9" />
              </svg>
              <span>{checked[e.letter] ? "Hide feedback" : "Check answers"}</span>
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
