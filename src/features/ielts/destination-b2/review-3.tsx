"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:review-3";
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
  { cue: "EXPLAIN", answers: ["explanation"] },
  { cue: "INTRODUCE", answers: ["introduction"] },
  { cue: "SCIENCE", answers: ["scientists"] },
  { cue: "POSSIBLE", answers: ["possibility"] },
  { cue: "BUILD", answers: ["building"] },
  { cue: "REVOLUTION", answers: ["revolutionary"] },
  { cue: "DISCOVER", answers: ["discovery"] },
  { cue: "APPEAR", answers: ["appearance"] },
  { cue: "RESEARCH", answers: ["researcher"] },
  { cue: "IMPORTANT", answers: ["importance"] },
];

const matchLeft = [
  "The fax machine has broken",
  "A number of experiments have been carried",
  "Whoever came",
  "The electricity was cut",
  "I'd like to find",
  "This chemical gives",
  "Cancer treatments have come",
  "I wonder if you could put me",
];

const matchOptions = [
  "A out by physicists which prove that time can speed up and slow down.",
  "B on enormously in recent years.",
  "C off for over three hours yesterday.",
  "D down, so I'm afraid you'll have to wait until tomorrow.",
  "E off a very nasty smell when it's heated.",
  "F up with that idea should have won the Nobel Prize.",
  "G through to the Radiology Department, please.",
  "H out much more about technology in the Bronze Age.",
];

const matchAnswers = ["D", "A", "F", "C", "H", "E", "B", "G"];

const transformations: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "I can't wait until we do some experiments in the science lab.\n**forward**",
    prompt: "I'm really ___ some experiments in the science lab.",
    answers: ["looking forward to doing"],
  },
  {
    stem: "Communication changed completely when the telephone was introduced.\n**with**",
    prompt: "Communication changed completely ___ the telephone.",
    answers: ["with the introduction of"],
  },
  {
    stem: "Dr Frankenstein was finally successful in bringing the monster to life.\n**managed**",
    prompt: "Dr Frankenstein ___ the monster to life.",
    answers: ["finally managed to bring"],
  },
  {
    stem: "I can't understand how they built the Pyramids.\n**impossible**",
    prompt: "I ___ how they built the Pyramids.",
    answers: ["find it impossible to understand"],
  },
  {
    stem: "Fleming discovered penicillin as a result of a little luck.\n**resulted**",
    prompt: "A little luck ___ penicillin.",
    answers: ["resulted in Fleming's discovery of", "resulted in Fleming discovering"],
  },
  {
    stem: "People sometimes call nurses 'angels'.\n**known**",
    prompt: "Nurses ___ 'angels'.",
    answers: ["are sometimes known as"],
  },
  {
    stem: "Einstein eventually realised that he was wrong.\n**conclusion**",
    prompt: "Einstein eventually ___ that he was wrong.",
    answers: ["came to the conclusion", "reached the conclusion"],
  },
  {
    stem: "Our physics teacher tried to explain the Theory of Relativity.\n**attempt**",
    prompt: "Our physics teacher ___ explaining the Theory of Relativity.",
    answers: ["made an attempt at"],
  },
  {
    stem: "We'll save enough money and then we'll buy a computer.\n**soon**",
    prompt: "We'll buy a computer ___ saved enough money.",
    answers: ["as soon as we have"],
  },
];

const mcD: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "This time next week, we ___ the chemistry exam.",
    choices: [
      "A have finished",
      "B have been finishing",
      "C will have finished",
      "D will have been finishing",
    ],
    answers: ["C"],
  },
  {
    prompt: "When I grow up, ___ an inventor.",
    choices: ["A I'm being", "B I'm going to be", "C I will have been", "D I will be being"],
    answers: ["B"],
  },
  {
    prompt: "Shirley will ___ her research for the next few weeks.",
    choices: ["A have done", "B be doing", "C have been doing", "D have been done"],
    answers: ["B"],
  },
  {
    prompt: "Next year, Sam will ___ patients at this hospital for twenty-five years.",
    choices: ["A have been treating", "B treat", "C be treating", "D be going to treat"],
    answers: ["A"],
  },
  {
    prompt: "'What is it?' 'We won't know until ___ at it under a microscope.'",
    choices: [
      "A we're going to look",
      "B we'll have looked",
      "C we'll be looking",
      "D we've looked",
    ],
    answers: ["D"],
  },
  {
    prompt: "You won't get any radio reception while ___ through the tunnel.",
    choices: ["A you've driven", "B you'll drive", "C you're driving", "D you'll be driving"],
    answers: ["C"],
  },
  {
    prompt: "'I'm going to set up the equipment in a minute.' '___ give you a hand?'",
    choices: ["A Shall I", "B Will I", "C Would I", "D Do I"],
    answers: ["A"],
  },
];

const mcE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "Do you know who ___ the fact that sound travels in waves?",
    choices: ["A invented", "B developed", "C discovered", "D found"],
    answers: ["C"],
  },
  {
    prompt: "I'm thinking of getting a fax ___.",
    choices: ["A machine", "B engine", "C motor", "D instrument"],
    answers: ["A"],
  },
  {
    prompt: "The ___ of the outbreak of the disease is still unknown.",
    choices: ["A aim", "B reason", "C cause", "D motive"],
    answers: ["C"],
  },
  {
    prompt: "Ten million text messages are sent on ___ every minute.",
    choices: ["A normal", "B common", "C general", "D average"],
    answers: ["D"],
  },
  {
    prompt:
      "Once they've finished the extension to the ___, there'll be room for them to take on a lot more workers.",
    choices: ["A manufacturing", "B trade", "C industry", "D factory"],
    answers: ["D"],
  },
  {
    prompt: "Shannen doesn't dye her hair; it's ___ blonde.",
    choices: ["A physically", "B naturally", "C logically", "D organically"],
    answers: ["B"],
  },
  {
    prompt: "I've ___ it in at the mains but it still doesn't seem to work.",
    choices: ["A worked", "B turned", "C narrowed", "D plugged"],
    answers: ["D"],
  },
];

const passageA =
  "There is still no adequate [[1]] why, several thousand years ago, cultures in both Egypt and South America saw the [[2]] of pyramids. Was it coincidence? Many [[3]] believe that it was, and state that there is no [[4]] at all that people from two distant continents traded information on [[5]] techniques. However, some [[6]] theories in recent years, based on the [[7]] that the two cultures also share key myths, legends and beliefs, suggest that the [[8]] of pyramids on opposite sides of the world was no coincidence at all. One [[9]] working on this, Crystal Davis, said: 'The [[10]] of finding out the truth here cannot be exaggerated. It could change our whole understanding of the history of the world.'";

export function Review3({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Review 3 answers?")) return;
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
    <article id="b2-r3" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> Use the word given in capitals at the end of
          each line to form a word that fits in the gap in the same line. (1 mark per answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">Egypt and South America</h3>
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
