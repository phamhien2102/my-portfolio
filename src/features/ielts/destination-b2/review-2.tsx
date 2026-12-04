"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:review-2";
const EVENT = "destination-b2:answers";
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
  return text
    .split(/(\*\*.*?\*\*)/g)
    .map((part, index) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={index}>{part.slice(2, -2)}</strong>
      ) : (
        part
      ),
    );
}

const wordFormation: { cue: string; answers: string[] }[] = [
  { cue: "INTEREST", answers: ["interesting"] },
  { cue: "ASSOCIATE", answers: ["association"] },
  { cue: "FORTUNE", answers: ["unfortunately"] },
  { cue: "KNOW", answers: ["knowledge"] },
  { cue: "EQUIP", answers: ["equipment"] },
  { cue: "ENJOY", answers: ["enjoyable"] },
  { cue: "COMPETE", answers: ["competition"] },
  { cue: "TRAIN", answers: ["trainer"] },
  { cue: "OPPOSE", answers: ["opponents"] },
  { cue: "MEDAL", answers: ["medallist"] },
];

const matchLeft = [
  "I refuse to put",
  "The current champion was knocked",
  "I used to love basketball, but I've gone",
  "The trainer asked us to carry",
  "The organisers had to bring",
  "You should think about taking",
  "Although she was very young, Olivia took",
  "Rob had to pull",
];

const matchOptions = [
  "A up a martial art, to defend yourself.",
  "B to swimming as soon as she tried it.",
  "C out in the second round of the competition.",
  "D out of the race because of a last minute injury.",
  "E on with the activity while he answered the phone.",
  "F off team sports lately.",
  "G the race forward by a week.",
  "H up with people who cheat at games.",
];

const matchAnswers = ["H", "C", "F", "E", "G", "A", "B", "D"];

const transformations: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "Our tennis match started at one o'clock and we were still playing at four.\n**been**",
    prompt: "At four o'clock, we ___ three hours.",
    answers: ["had been playing tennis for"],
  },
  {
    stem: "Terry never used to spend so much time playing on his computer.\n**use**",
    prompt: "Terry ___ spend so much time playing on his computer.",
    answers: ["did not use to", "didn't use to"],
  },
  {
    stem: "Before we play, check all the cards are there.\n**certain**",
    prompt: "Before we play, ___ all the cards are there.",
    answers: ["make certain that", "make certain"],
  },
  {
    stem: "Hang-gliding can be dangerous, but after a while you don't mind it.\n**used**",
    prompt: "Hang-gliding can be dangerous, but after a while you ___ it.",
    answers: ["get used to"],
  },
  {
    stem: "I ran fifteen miles, and then my trainer told me to do fifty push-ups!\n**already**",
    prompt: "When my trainer told me to do fifty push-ups, I ___ fifteen miles!",
    answers: ["had already run"],
  },
  {
    stem: "We wouldn't spend so much time indoors when I was young.\n**used**",
    prompt: "We ___ so much time indoors when I was young.",
    answers: ["never used to spend", "used not to spend"],
  },
  {
    stem: "I spend a lot of my time on my hobbies.\n**up**",
    prompt: "My hobbies ___ a lot of my time.",
    answers: ["take up"],
  },
  {
    stem: "I would rather play ludo than snakes and ladders.\n**prefer**",
    prompt: "I ___ ludo rather than snakes and ladders.",
    answers: ["would prefer to play"],
  },
  {
    stem: "I don't think it's likely that you'll win the competition.\n**chance**",
    prompt: "I think there's ___ the competition.",
    answers: [
      "little chance of your winning",
      "little chance of you winning",
      "little chance you will win",
      "little chance you'll win",
    ],
  },
];

const mcD: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "'Why were you so tired yesterday?' 'Because I ___ all morning.'",
    choices: ["A jog", "B was jogged", "C had been jogging", "D had been jogged"],
    answers: ["C"],
  },
  {
    prompt: "It was the first time I ___ a live match.",
    choices: ["A was ever seeing", "B had ever been seeing", "C had ever seen", "D was ever seen"],
    answers: ["C"],
  },
  {
    prompt: "'You live in a huge house, don't you?' 'Yes, but we ___!'",
    choices: ["A didn't use to", "B wouldn't", "C use not", "D weren't used to"],
    answers: ["A"],
  },
  {
    prompt: "I ___ the whole of **War and Peace** by the time I was seven years old.",
    choices: ["A was reading", "B had been reading", "C had read", "D had been read"],
    answers: ["C"],
  },
  {
    prompt: "Karate hurt my hands at first, but I finally ___ it in the end.",
    choices: ["A got used to", "B was used to", "C was used", "D got use to"],
    answers: ["A"],
  },
  {
    prompt: "I ___ for the match to begin when suddenly a dog ran onto the pitch.",
    choices: ["A had waited", "B waited", "C was waiting", "D wait"],
    answers: ["C"],
  },
  {
    prompt: "Before she retired, my grandma ___ go for a run every morning before work.",
    choices: ["A use to", "B would", "C got used to", "D was used to"],
    answers: ["B"],
  },
];

const mcE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "The ___ in the stadium all cheered the athletes.",
    choices: ["A viewers", "B witnesses", "C spectators", "D onlookers"],
    answers: ["C"],
  },
  {
    prompt: "I got a new baseball ___ yesterday.",
    choices: ["A stick", "B club", "C racket", "D bat"],
    answers: ["D"],
  },
  {
    prompt: "After a hard match, United managed to ___ with City, 1-1.",
    choices: ["A equal", "B exact", "C draw", "D score"],
    answers: ["C"],
  },
  {
    prompt: "In this game, the players ___ it in turns to throw the dice.",
    choices: ["A take", "B do", "C make", "D have"],
    answers: ["A"],
  },
  {
    prompt: "It's nice to win, but the important thing is to ___ your best.",
    choices: ["A make", "B take", "C have", "D do"],
    answers: ["D"],
  },
  {
    prompt: "Just ask them if you can play and I'm sure they'll let you ___.",
    choices: ["A take up", "B join in", "C go off", "D take to"],
    answers: ["B"],
  },
  {
    prompt: "Everyone expects Johnson to ___ Smith in today's final.",
    choices: ["A beat", "B score", "C win", "D champion"],
    answers: ["A"],
  },
];

const passageA =
  "I saw some badminton on TV and found it quite [[1]], so I thought I'd see if there was a club or [[2]] in my area. I looked everywhere but, [[3]], the nearest club was 80 kilometres away. So, without any [[4]], I decided to form my own club. It was very hard in the beginning – I didn't have any [[5]] and I had to convince a few people that it was an [[6]] way to keep fit. I organised a small [[7]], which was a lot of fun, and things started to grow from there. Now we've got a full-time [[8]] and our [[9]] come from all over the country. One of our members was even a bronze [[10]] in the national championship!";

export function Review2({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
  const snapshot = useSyncExternalStore(subscribe, read, empty);
  let saved: Record<string, string> = {};
  try {
    saved = JSON.parse(snapshot);
  } catch {
    /* empty */
  }
  const [checked, setChecked] = useState<Record<string, Record<string, string | null> | null>>({});
  const [shown, setShown] = useState<Record<string, boolean>>({});

  const save = (id: string, value: string) => {
    const next = { ...saved, [id]: value };
    setChecked((current) => {
      const exercise = id.slice(0, id.indexOf("-"));
      const snap = current[exercise];
      if (!snap) return current;
      return { ...current, [exercise]: { ...snap, [id]: null } };
    });
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event(EVENT));
  };

  const reset = useCallback(() => {
    if (!window.confirm("Reset Review 2 answers?")) return;
    localStorage.removeItem(KEY);
    setChecked({});
    setShown({});
    window.dispatchEvent(new Event(EVENT));
  }, []);

  useEffect(() => {
    onResetReady?.(reset);
    return () => onResetReady?.(() => {});
  }, [onResetReady, reset]);

  const isChecked = (letter: string, id: string) => {
    const snap = checked[letter];
    return snap != null && snap[id] !== null && snap[id] === saved[id];
  };

  const actions = (letter: string) => (
    <div className="d1-workbook-actions">
      <button
        type="button"
        className="d1-btn d1-workbook-action"
        aria-label={`${checked[letter] != null ? "Hide feedback" : "Check answers"} for exercise ${letter}`}
        data-active={checked[letter] != null}
        onClick={() =>
          setChecked((current) => ({
            ...current,
            [letter]: current[letter] ? null : { ...saved },
          }))
        }
      >
        <span>{checked[letter] != null ? "Hide feedback" : "Check answers"}</span>
      </button>
      <button
        type="button"
        className="d1-btn d1-workbook-action"
        aria-label={`${shown[letter] ? "Hide answers" : "Show answers"} for exercise ${letter}`}
        data-active={Boolean(shown[letter])}
        onClick={() => setShown((s) => ({ ...s, [letter]: !s[letter] }))}
      >
        <span>{shown[letter] ? "Hide answers" : "Show answers"}</span>
      </button>
    </div>
  );

  const renderInput = (letter: string, i: number, answers: string[], label: string) => {
    const id = `${letter}-${i}-0`;
    const val = saved[id] ?? "";
    const correct = answers.some((a) => norm(a) === norm(val));
    const active = isChecked(letter, id);
    return (
      <span className="c1-u3-input">
        <input
          className="d1-workbook-field"
          aria-label={label}
          value={val}
          onChange={(e) => save(id, e.target.value)}
          data-result={
            active ? (correct ? "correct" : val ? "incorrect" : "unanswered") : undefined
          }
        />
        {active && (
          <AnswerFeedback result={correct ? "correct" : val ? "incorrect" : "unanswered"} />
        )}
        {shown[letter] && (
          <span className="d1-workbook-solution">Answer: {answers.join(" / ")}</span>
        )}
      </span>
    );
  };

  const renderMc = (
    letter: string,
    items: { prompt: string; choices: string[]; answers: string[] }[],
    start: number,
  ) => (
    <ol start={start} className="d1-workbook-list">
      {items.map((item, i) => {
        const id = `${letter}-${i}-0`;
        const val = saved[id] ?? "";
        return (
          <li key={id}>
            <span>{rich(item.prompt)}</span>
            <div className="c1-review-options">
              {item.choices.map((choice) => {
                const value = choice.slice(0, 1);
                const selected = val === value;
                const good = item.answers.includes(value);
                return (
                  <label key={choice}>
                    <input
                      type="radio"
                      name={`${letter}-${i}`}
                      checked={selected}
                      onChange={() => save(id, value)}
                    />
                    <span
                      data-result={
                        isChecked(letter, id) && selected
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
            {isChecked(letter, id) && (
              <AnswerFeedback
                result={item.answers.includes(val) ? "correct" : val ? "incorrect" : "unanswered"}
              />
            )}
            {shown[letter] && (
              <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>
            )}
          </li>
        );
      })}
    </ol>
  );

  return (
    <article id="b2-r2" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> Use the word given in capitals at the end of
          each line to form a word that fits in the gap in the same line. (1 mark per answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">A new hobby</h3>
          {passageA.split(/(\[\[\d+\]\])/g).map((part, idx) => {
            const m = part.match(/^\[\[(\d+)\]\]$/);
            if (!m) return <span key={idx}>{part}</span>;
            const i = Number(m[1]) - 1;
            const item = wordFormation[i];
            return (
              <span className="c1-u3-passage-gap" key={idx}>
                ({i + 1}) {renderInput("A", i, item.answers, `Exercise A, item ${i + 1}`)}{" "}
                <strong>({item.cue})</strong>
              </span>
            );
          })}
        </div>
        {actions("A")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">B</span> Match to make sentences. (1 mark per answer)
        </h2>
        <ol start={11} className="d1-workbook-list c1-match-left">
          {matchLeft.map((left, i) => {
            const id = `B-${i}-0`;
            const val = saved[id] ?? "";
            const correct = matchAnswers[i] === val;
            const active = isChecked("B", id);
            return (
              <li key={id}>
                <span>{left} </span>
                <select
                  className="d1-workbook-field"
                  aria-label={`Exercise B, item ${i + 11}`}
                  value={val}
                  onChange={(ev) => save(id, ev.target.value)}
                  data-result={
                    active ? (correct ? "correct" : val ? "incorrect" : "unanswered") : undefined
                  }
                >
                  <option value="">—</option>
                  {matchOptions.map((opt) => (
                    <option key={opt} value={opt.slice(0, 1)}>
                      {opt.slice(0, 1)}
                    </option>
                  ))}
                </select>
                {active && (
                  <AnswerFeedback result={correct ? "correct" : val ? "incorrect" : "unanswered"} />
                )}
                {shown.B && <span className="d1-workbook-solution">Answer: {matchAnswers[i]}</span>}
              </li>
            );
          })}
        </ol>
        <ul className="c1-match-options">
          {matchOptions.map((opt) => (
            <li key={opt}>{opt}</li>
          ))}
        </ul>
        {actions("B")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">C</span> Complete each second sentence using the word
          given, so that it has a similar meaning to the first sentence. Write between two and five
          words in each gap. (2 marks per answer)
        </h2>
        <ol start={19} className="d1-workbook-list">
          {transformations.map((item, i) => (
            <li key={`C-${i}`}>
              <div className="c1-u5-stem" style={{ whiteSpace: "pre-line" }}>
                {rich(item.stem)}
              </div>
              {item.prompt.split("___").map((part, j, parts) => (
                <span key={j}>
                  {part}
                  {j < parts.length - 1 &&
                    renderInput("C", i, item.answers, `Exercise C, item ${i + 19}`)}
                </span>
              ))}
            </li>
          ))}
        </ol>
        {actions("C")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">D</span> Choose the correct answer. (1 mark per
          answer)
        </h2>
        {renderMc("D", mcD, 28)}
        {actions("D")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">E</span> Choose the correct answer. (1 mark per
          answer)
        </h2>
        {renderMc("E", mcE, 35)}
        {actions("E")}
      </section>

      <p className="c1-review-total">Total mark: / 50</p>
    </article>
  );
}
