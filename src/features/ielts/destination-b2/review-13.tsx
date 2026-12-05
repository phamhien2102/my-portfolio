"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:review-13";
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

function matches(val: string, answers: string[]) {
  return answers.some((a) => {
    const cleaned = a
      .replace(/\(([^)]+)\)/g, "")
      .replace(/\s+/g, " ")
      .trim();
    if (norm(cleaned) === norm(val)) return true;
    if (norm(a) === norm(val)) return true;
    const withOpt = a
      .replace(/\(([^)]+)\)/g, "$1")
      .replace(/\s+/g, " ")
      .trim();
    return norm(withOpt) === norm(val);
  });
}

function solutionText(answers: string[]) {
  return answers.join(" / ");
}

const passageA =
  "In spite of there [[1]] some truth in the expression 'Never judge a book by its cover', which reminds us that appearances can be deceptive, there [[2]] to be far more truth in the expression 'You never get a second chance to make a first impression'. There are plenty [[3]] examples of people who have insisted [[4]] expressing their individuality through their clothing and have suffered for it.\n\nIf you are going to wear outrageous clothes, you've got to be prepared [[5]] the reaction of others. That reaction may not be positive. You may be stared [[6]], criticised [[7]] wearing something unusual, or even insulted. On the other hand, you may be complimented [[8]] your style. Location and situation are very important. At a job interview, for [[9]], you should probably be more anxious [[10]] please your potential employers than interested in showing off the latest fashions.";

const clozeA: { answers: string[] }[] = [
  { answers: ["being"] },
  { answers: ["seems"] },
  { answers: ["of"] },
  { answers: ["on"] },
  { answers: ["for"] },
  { answers: ["at"] },
  { answers: ["for"] },
  { answers: ["on"] },
  { answers: ["example", "instance"] },
  { answers: ["to"] },
];

const wordFormation: { prompt: string; cue: string; answers: string[] }[] = [
  {
    prompt: "Tracy works as a ___ for a large modelling agency.",
    cue: "STYLE",
    answers: ["stylist"],
  },
  {
    prompt: "There's a ___ between the fashions of the 1980s and the 1960s.",
    cue: "SIMILAR",
    answers: ["similarity"],
  },
  {
    prompt:
      "I think you should lower your ___ a little; it's not easy to become a supermodel, you know.",
    cue: "EXPECT",
    answers: ["expectations"],
  },
  {
    prompt: "Let me know when you make a ___ about what to wear for the wedding.",
    cue: "DECIDE",
    answers: ["decision"],
  },
  {
    prompt: "Fashion critics have greeted the new clothing line with ___.",
    cue: "ENTHUSE",
    answers: ["enthusiasm"],
  },
  {
    prompt: "The factory has increased ___ of its shoes in an attempt to keep up with demand.",
    cue: "PRODUCE",
    answers: ["production"],
  },
  {
    prompt: "That necklace is ___!",
    cue: "BEAUTY",
    answers: ["beautiful"],
  },
  {
    prompt: "All our clothes are designed for men and women ___.",
    cue: "LIKE",
    answers: ["alike"],
  },
];

const transformations: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "You should get some new sunglasses.\n**about**",
    prompt: "It ___ some new sunglasses.",
    answers: ["is about time you got"],
  },
  {
    stem: "I hate it when you wear that silly tie!\n**wish**",
    prompt: "I ___ wear that silly tie!",
    answers: ["wish you wouldn't", "wish you would not"],
  },
  {
    stem: "Janice regrets wearing such formal clothes to the party.\n**had**",
    prompt: "Janice ___ such formal clothes to the party.",
    answers: ["wishes she had not worn", "wishes she hadn't worn"],
  },
  {
    stem: "I bought the suit although it was second-hand.\n**despite**",
    prompt: "I bought the suit ___ second-hand.",
    answers: ["despite it(s) being", "despite the fact (that) it was"],
  },
  {
    stem: "It's a shame I can't make it to the sales this weekend!\n**only**",
    prompt: "If ___ make it to the sales this weekend!",
    answers: ["only I could", "only I was able to"],
  },
  {
    stem: "In spite of my begging her for hours, Carol refused to lend me her new jacket.\n**though**",
    prompt: "Carol refused to lend me her new jacket ___ for hours.",
    answers: ["(even) though I begged her"],
  },
  {
    stem: "I don't want you to buy exactly the same trainers as I've got.\n**rather**",
    prompt: "I ___ buy exactly the same trainers as I've got.",
    answers: ["would rather you didn't", "would rather you did not"],
  },
  {
    stem: "I can't go to the party as I don't have anything to wear!\n**something**",
    prompt: "I'd go to the party ___ to wear!",
    answers: ["if I had something"],
  },
  {
    stem: "Despite being a grandmother, Edna still tries to dress fashionably.\n**fact**",
    prompt: "In spite ___ is a grandmother, Edna still tries to dress fashionably.",
    answers: ["of the fact (that) she"],
  },
];

const matchLeft = [
  "I'm just going to pop ............",
  "I've grown ............",
  "I'd like to try ............",
  "I never thought that skirts for men would catch ............",
  "We all lined ............",
  "I'd take ............",
  "Let's all dress ............",
];

const matchOptions = [
  "A on that jacket you've got hanging in the window.",
  "B off my shoes but I think my feet smell!",
  "C into that new boutique for a few minutes.",
  "D up and they took our measurements.",
  "E up for the Halloween party!",
  "F out of these shoes so my mum's going to get me some new ones.",
  "G on, but they have!",
];

const matchAnswers = ["C", "F", "A", "G", "D", "B", "E"];

const mcE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "Could you wipe the table with a damp ............, please?",
    choices: ["A clothe", "B clothing", "C cloth", "D clothes"],
    answers: ["C"],
  },
  {
    prompt: "I've decided to ............ my hair green for the party!",
    choices: ["A dye", "B paint", "C sketch", "D draw"],
    answers: ["A"],
  },
  {
    prompt: "That top doesn't ............ me; it's just not my style.",
    choices: ["A fit", "B suit", "C match", "D go with"],
    answers: ["B"],
  },
  {
    prompt: "That's the most incredible ............ of art I've ever seen!",
    choices: ["A job", "B creation", "C brand", "D work"],
    answers: ["D"],
  },
  {
    prompt: "Jeans and T-shirts will never go out of ............ .",
    choices: ["A trend", "B image", "C fashion", "D tendency"],
    answers: ["C"],
  },
  {
    prompt: "I need a funny ............ for the fancy-dress party. Any ideas?",
    choices: ["A dress", "B uniform", "C suit", "D costume"],
    answers: ["D"],
  },
  {
    prompt:
      "Tim forgot to use clothes ............ and all his clean clothes fell off the line into the mud!",
    choices: ["A pegs", "B clips", "C hooks", "D pins"],
    answers: ["A"],
  },
];

export function Review13({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Review 13 answers?")) return;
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
    const correct = matches(val, answers);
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
          <span className="d1-workbook-solution">Answer: {solutionText(answers)}</span>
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
    <article id="b2-r13" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> Write one word in each gap. (1 mark per
          answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">Does what we wear matter?</h3>
          {passageA.split(/(\[\[\d+\]\])/g).map((part, idx) => {
            const m = part.match(/^\[\[(\d+)\]\]$/);
            if (!m) return <span key={idx}>{part}</span>;
            const i = Number(m[1]) - 1;
            const item = clozeA[i];
            return (
              <span className="c1-u3-passage-gap" key={idx}>
                ({i + 1}) {renderInput("A", i, item.answers, `Exercise A, item ${i + 1}`)}
              </span>
            );
          })}
        </div>
        {actions("A")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">B</span> Complete the sentences by changing the form
          of the word in capitals when this is necessary. (1 mark per answer)
        </h2>
        <ol start={11} className="d1-workbook-list">
          {wordFormation.map((item, i) => (
            <li key={`B-${i}`}>
              {item.prompt.split("___").map((part, j, parts) => (
                <span key={j}>
                  {part}
                  {j < parts.length - 1 &&
                    renderInput("B", i, item.answers, `Exercise B, item ${i + 11}`)}
                </span>
              ))}{" "}
              <strong>({item.cue})</strong>
            </li>
          ))}
        </ol>
        {actions("B")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">C</span> Complete the second sentence using the word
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
          <span className="d1-exercise-letter">D</span> Match to make sentences. (1 mark per answer)
        </h2>
        <ol start={28} className="d1-workbook-list c1-match-left">
          {matchLeft.map((left, i) => {
            const id = `D-${i}-0`;
            const val = saved[id] ?? "";
            const correct = matchAnswers[i] === val;
            const active = isChecked("D", id);
            return (
              <li key={id}>
                <span>{left} </span>
                <select
                  className="d1-workbook-field"
                  aria-label={`Exercise D, item ${i + 28}`}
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
                {shown.D && <span className="d1-workbook-solution">Answer: {matchAnswers[i]}</span>}
              </li>
            );
          })}
        </ol>
        <ul className="c1-match-options">
          {matchOptions.map((opt) => (
            <li key={opt}>{opt}</li>
          ))}
        </ul>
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
