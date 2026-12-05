"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:review-8";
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

const passageA =
  "In some cultures, when you are invited to [[1]] a meal at someone's house, you might be considered rude if you don't say how nice the food is. In Britain, for example, it's normal for someone to compliment the cook [[2]] the tastiness of the meal. You can say something like, 'That was delicious. Do, please, write the recipe down [[3]] me!'\n\nIn other cultures, however, people tend not [[4]] be so full [[5]] enthusiasm for the meal. You might be regarded [[6]] being rude, as the cook might associate your praise [[7]] surprise. He or she might think, 'So, they're shocked I can cook well, are they?'\n\nIf you're not sure how to react, the best advice is to wait and [[8]] how other people at the table react. If that doesn't help, be very careful [[9]] what you say! I would suggest [[10]] one solution could be to say, 'That was delicious, but then I knew it would be!'";

const clozeA: { answers: string[] }[] = [
  { answers: ["have", "eat"] },
  { answers: ["on"] },
  { answers: ["for"] },
  { answers: ["to"] },
  { answers: ["of"] },
  { answers: ["as"] },
  { answers: ["with"] },
  { answers: ["see"] },
  { answers: ["about"] },
  { answers: ["that"] },
];

const wordFormation: { prompt: string; cue: string; answers: string[] }[] = [
  {
    prompt:
      "My dad never has sugar in coffee or tea but he does sometimes like to add artificial ___.",
    cue: "SWEET",
    answers: ["sweetener", "sweeteners"],
  },
  {
    prompt: "I don't know how anyone could eat eyeballs. That's ___!",
    cue: "DISGUST",
    answers: ["disgusting"],
  },
  {
    prompt: "Jenny stood ___ in the kitchen, hoping that her soufflé would rise.",
    cue: "ANXIOUS",
    answers: ["anxiously"],
  },
  {
    prompt: "Did you know that tomatoes ___ from South America?",
    cue: "ORIGIN",
    answers: ["originate", "originated"],
  },
  {
    prompt: "Donald is so ___ in the kitchen. I think he should be a professional chef.",
    cue: "CREATE",
    answers: ["creative"],
  },
  {
    prompt: "There are sandwiches for you in a plastic ___ in the fridge.",
    cue: "CONTAIN",
    answers: ["container"],
  },
  {
    prompt:
      "It's important to observe basic health and ___ precautions when you're handling uncooked meat.",
    cue: "SAFE",
    answers: ["safety"],
  },
  {
    prompt: "That was ___ delicious! Thank you!",
    cue: "THOROUGH",
    answers: ["thoroughly"],
  },
];

const transformations: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "You have to stir the soup every five minutes or so.\n**stirred**",
    prompt: "The soup ___ every five minutes or so.",
    answers: ["has to be stirred"],
  },
  {
    stem: "A baker delivered the cake for us this morning.\n**had**",
    prompt: "We ___ a baker this morning.",
    answers: ["had the cake delivered by"],
  },
  {
    stem: "Elaine tasted the curry for me to see how hot it was.\n**got**",
    prompt: "I ___ the curry for me to see how hot it was.",
    answers: ["got Elaine to taste"],
  },
  {
    stem: "Many people say that olive oil is good for the heart.\n**said**",
    prompt: "Olive oil ___ good for the heart.",
    answers: ["is said to be"],
  },
  {
    stem: "Some people have said that red wine is good for the heart too.\n**been**",
    prompt: "It ___ that red wine is good for the heart too.",
    answers: ["has been said"],
  },
  {
    stem: "They've been building that new supermarket for months.\n**construction**",
    prompt: "That new supermarket ___ for months.",
    answers: ["has been under construction"],
  },
  {
    stem: "These cucumbers came from our garden!\n**grown**",
    prompt: "These cucumbers ___ our garden!",
    answers: ["were grown in"],
  },
  {
    stem: "Why don't you ask an electrician to fit your cooker?\n**get**",
    prompt: "Why don't you ___ an electrician?",
    answers: ["get your cooker fitted by"],
  },
  {
    stem: "I don't think there's enough salt in the sauce.\n**lacking**",
    prompt: "I think ___ salt.",
    answers: ["the sauce is lacking in"],
  },
];

const matchLeft = [
  "I think this milk has gone ............",
  "I ran ............",
  "We've run out ............",
  "Mum's trying ............",
  "It must be getting ............",
  "We'd love you to come ............",
  "This lasagne hasn't turned ............",
];

const matchOptions = [
  "A out a new recipe tonight!",
  "B of bread so could you go and get some?",
  "C on for dinner time.",
  "D off so let's throw it away.",
  "E out quite how I expected.",
  "F into Bob in the supermarket yesterday.",
  "G round for dinner sometime.",
];

const matchAnswers = ["D", "F", "B", "A", "C", "G", "E"];

const mcE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "There's a pack of ___ vegetables in the freezer, I think.",
    choices: ["A freezing", "B frozen", "C iced", "D icy"],
    answers: ["B"],
  },
  {
    prompt: "There are no vegetarian dishes on the ___!",
    choices: ["A leaflet", "B brochure", "C catalogue", "D menu"],
    answers: ["D"],
  },
  {
    prompt: "___ the onions in cooking oil until they're golden brown.",
    choices: ["A Boil", "B Bake", "C Fry", "D Grill"],
    answers: ["C"],
  },
  {
    prompt: "Pre-heat the ___ to 200°.",
    choices: ["A oven", "B kitchen", "C cuisine", "D cook"],
    answers: ["A"],
  },
  {
    prompt: "I'll ___ the washing-up tonight!",
    choices: ["A make", "B take", "C do", "D have"],
    answers: ["C"],
  },
  {
    prompt: "The problem with most fizzy drinks is that they're ___ sugar.",
    choices: ["A full up", "B filled up with", "C filled with", "D full of"],
    answers: ["D"],
  },
  {
    prompt: "Susie and Fran ___ in on us last night, so I had to quickly defrost a pizza.",
    choices: ["A turned", "B dropped", "C came", "D went"],
    answers: ["B"],
  },
];

export function Review8({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Review 8 answers?")) return;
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
    <article id="b2-r8" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> Write one word in each gap. (1 mark per
          answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">Cultural differences at the dinner table</h3>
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
