"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:revision-test-4";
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
  return text.split(/(\*\*.*?\*\*|\*.*?\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**"))
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={index}>{part.slice(1, -1)}</em>;
    return part;
  });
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
  "Have you ever been to hospital to have an [[1]] ? It's an interesting experience. While the patient in the ward is waiting [[2]] to be taken into the operating theatre, the [[3]] and nurses are getting the theatre, and themselves, ready. This [[4]] involves making sure they, the theatre and the equipment are [[5]] clean. Hygiene and [[6]] are the most important things. The patient arrives and is usually given an [[7]] of an anaesthetic, so he or she is [[8]] of what happens next. Sometimes this involves cutting their body open. If you think that's [[9]] , just remember it can be hugely [[10]] to the patient – sometimes the difference between life and death!";

const wordFormationA: { cue: string; answers: string[] }[] = [
  { cue: "OPERATE", answers: ["operation"] },
  { cue: "ANXIOUS", answers: ["anxiously"] },
  { cue: "SURGERY", answers: ["surgeon(s)"] },
  { cue: "PREPARE", answers: ["preparation"] },
  { cue: "THOROUGH", answers: ["thoroughly"] },
  { cue: "SAFE", answers: ["safety"] },
  { cue: "INJECT", answers: ["injection"] },
  { cue: "AWARE", answers: ["unaware"] },
  { cue: "DISGUST", answers: ["disgusting"] },
  { cue: "BENEFIT", answers: ["beneficial"] },
];

const passageB =
  "Hi Sally!\nThanks for your e-mail two weeks ago. I know I [[11]] have replied sooner, but I've been so busy!\nAbout three weeks ago, I [[12]] to go to London for a job interview. It went well, and the next day they called me up and offered me the job! I'm [[13]] to be working for a national newspaper!!! It's not certain yet, but I [[14]] have to go on a short training course before I start. What I do know is that I'll [[15]] to move to London to live, and that's [[16]] to mean selling my house here in Manchester. I've already started packing up all my stuff. You [[17]] believe how many boxes I've already filled. There [[18]] be at least twenty!\nAnyway, I'd better go now as I've still got lots to do.\nHope to hear from you soon,\nAll the best,\nAdrian";

const clozeB: { answers: string[] }[] = [
  { answers: ["D"] },
  { answers: ["F"] },
  { answers: ["A"] },
  { answers: ["H"] },
  { answers: ["E"] },
  { answers: ["A"] },
  { answers: ["G"] },
  { answers: ["B"] },
];

const bankB = [
  "A going",
  "B must",
  "C ought",
  "D should",
  "E have",
  "F had",
  "G wouldn't",
  "H might",
];

const transformsC: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "I'm afraid we haven't got any soda water left.\n**out**",
    prompt: "I'm afraid we've ___ soda water.",
    answers: ["run out of"],
  },
  {
    stem: "Unfortunately Alan is usually late.\n**tends**",
    prompt: "Unfortunately Alan ___ late.",
    answers: ["tends to be"],
  },
  {
    stem: "Sophie wouldn't help me with my homework.\n**willing**",
    prompt: "Sophie ___ me with my homework.",
    answers: ["wasn't willing to help", "was not willing to help"],
  },
  {
    stem: "Do you think you should reduce the amount of fatty food you eat?\n**down**",
    prompt: "Do you think you should ___ the amount of fatty food you eat?",
    answers: ["cut down on"],
  },
  {
    stem: "The office is closed because we haven't got enough staff.\n**lack**",
    prompt: "The office is closed due to ___ staff.",
    answers: ["a lack of", "the lack of"],
  },
  {
    stem: "'I'll take Tony to school,' said Ben.\n**offered**",
    prompt: "Ben ___ Tony to school.",
    answers: ["offered to take"],
  },
  {
    stem: "The business needs more clients.\n**need**",
    prompt: "The business is ___ more clients.",
    answers: ["in need of"],
  },
  {
    stem: "I always think of Spain when I think of lemons.\n**associate**",
    prompt: "I always ___ Spain.",
    answers: ["associate lemons with"],
  },
];

const mcD: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "Scientists haven't found ___ for that disease yet.",
    choices: ["A healing", "B therapy", "C remedy", "D cure"],
    answers: ["D"],
  },
  {
    prompt: "I really like Lebanese ___.",
    choices: ["A cuisine", "B kitchen", "C plate", "D dish"],
    answers: ["A"],
  },
  {
    prompt: "I'm not sure Brian ___ up to going on a long walk yet.",
    choices: ["A touches", "B feels", "C senses", "D experiences"],
    answers: ["B"],
  },
  {
    prompt: "You may experience some side ___ when you take this medicine.",
    choices: ["A results", "B consequences", "C effects", "D products"],
    answers: ["C"],
  },
  {
    prompt: "I'll ask the waiter to bring us the ___.",
    choices: ["A menu", "B catalogue", "C brochure", "D leaflet"],
    answers: ["A"],
  },
  {
    prompt: "Three people were ___ in the accident.",
    choices: ["A damaged", "B injured", "C spoilt", "D broken"],
    answers: ["B"],
  },
  {
    prompt: "First, ___ the onions in a little vegetable oil until crispy brown.",
    choices: ["A fry", "B bake", "C grill", "D boil"],
    answers: ["A"],
  },
  {
    prompt: "Inviting both Doug and Shirley to the party is ___ for disaster!",
    choices: ["A prescription", "B receipt", "C recipe", "D bill"],
    answers: ["C"],
  },
];

const mcE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "'Why did you get the bus to work?'\n'I'm having my car ___ at the moment.'",
    choices: ["A servicing", "B serviced", "C to service", "D to be serviced"],
    answers: ["B"],
  },
  {
    prompt: "I got my little brother ___ my bedroom for me!",
    choices: ["A tidied", "B having tidied", "C to tidy", "D tidy"],
    answers: ["C"],
  },
  {
    prompt: "Most fast food ___ to be unhealthy but I'm not sure that's true.",
    choices: ["A said", "B it is said", "C has said", "D is said"],
    answers: ["D"],
  },
  {
    prompt:
      "'Maybe that's Stan at the door.'\n'No, it ___ be. He's gone to Trevor's for the weekend.'",
    choices: ["A can't", "B mustn't", "C shouldn't", "D wouldn't"],
    answers: ["A"],
  },
  {
    prompt: "Shona could ___ before she learnt to talk properly!",
    choices: ["A have sung", "B sing", "C be singing", "D have to sing"],
    answers: ["B"],
  },
  {
    prompt: "Those books I ordered should ___ by now.",
    choices: [
      "A be delivering",
      "B have delivered",
      "C have been delivered",
      "D have been delivering",
    ],
    answers: ["C"],
  },
  {
    prompt: "It's very kind of you to bring some cakes with you but you really ___ to.",
    choices: ["A didn't need", "B needn't have", "C needn't", "D not need"],
    answers: ["A"],
  },
  {
    prompt: "Eating so much chocolate really isn't good ___ you.",
    choices: ["A to", "B at", "C for", "D with"],
    answers: ["C"],
  },
];

export function RevisionTest4({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Revision Test 4 answers?")) return;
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
    items: { prompt?: string; choices: string[]; answers: string[] }[],
    start: number,
  ) => (
    <ol start={start} className="d1-workbook-list">
      {items.map((item, i) => {
        const id = `${letter}-${i}-0`;
        const val = saved[id] ?? "";
        return (
          <li key={id}>
            {item.prompt && <span style={{ whiteSpace: "pre-line" }}>{rich(item.prompt)}</span>}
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
    <article id="b2-rt4" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <h2>Revision Test 4 · Units 13–16</h2>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> Use the word given in capitals at the end of
          each line to form a word that fits in the gap in the same line. (1 mark per answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">In the operating theatre</h3>
          {passageA.split(/(\[\[\d+\]\])/g).map((part, idx) => {
            const m = part.match(/^\[\[(\d+)\]\]$/);
            if (!m) return <span key={idx}>{rich(part)}</span>;
            const i = Number(m[1]) - 1;
            return (
              <span className="c1-u3-passage-gap" key={idx}>
                ({i + 1}){" "}
                {renderInput("A", i, wordFormationA[i].answers, `Exercise A, item ${i + 1}`)}{" "}
                <strong>({wordFormationA[i].cue})</strong>
              </span>
            );
          })}
        </div>
        {actions("A")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">B</span> Complete using the words in the box. There
          is one word you won&apos;t need and one that you may use twice. (1 mark per answer)
        </h2>
        <ul className="c1-match-options">
          {bankB.map((opt) => (
            <li key={opt}>{opt}</li>
          ))}
        </ul>
        <div className="c1-u2-passage c1-u3-passage" style={{ whiteSpace: "pre-line" }}>
          {passageB.split(/(\[\[\d+\]\])/g).map((part, idx) => {
            const m = part.match(/^\[\[(\d+)\]\]$/);
            if (!m) return <span key={idx}>{rich(part)}</span>;
            const n = Number(m[1]);
            const i = n - 11;
            const id = `B-${i}-0`;
            const val = saved[id] ?? "";
            const correct = clozeB[i].answers.includes(val);
            const active = isChecked("B", id);
            return (
              <span className="c1-u3-passage-gap" key={idx}>
                ({n}){" "}
                <span className="c1-u3-input">
                  <select
                    className="d1-workbook-field"
                    aria-label={`Exercise B, item ${n}`}
                    value={val}
                    onChange={(e) => save(id, e.target.value)}
                    data-result={
                      active ? (correct ? "correct" : val ? "incorrect" : "unanswered") : undefined
                    }
                  >
                    <option value="">—</option>
                    {bankB.map((opt) => (
                      <option key={opt} value={opt.slice(0, 1)}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {active && (
                    <AnswerFeedback
                      result={correct ? "correct" : val ? "incorrect" : "unanswered"}
                    />
                  )}
                  {shown.B && (
                    <span className="d1-workbook-solution">Answer: {clozeB[i].answers[0]}</span>
                  )}
                </span>
              </span>
            );
          })}
        </div>
        {actions("B")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">C</span> Complete the second sentence using the word
          given, so that it has a similar meaning to the first sentence. Write between two and five
          words in each gap. (2 marks per answer)
        </h2>
        <ol start={19} className="d1-workbook-list">
          {transformsC.map((item, i) => (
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
        {renderMc("D", mcD, 27)}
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
