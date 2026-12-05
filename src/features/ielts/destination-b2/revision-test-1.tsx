"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:revision-test-1";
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
  "Are you [[1]] of travelling? At first sight, having a job which [[2]] going on long business [[3]] looks glamorous. The reality, however, often [[4]] from the image. Many business travellers soon [[5]] off living out of a suitcase. As a business traveller, you often [[6]] at a place, [[7]] into the hotel, have your meetings and then [[8]] immediately back to the airport. Many business travellers rarely [[9]] time to see the [[10]] or experience the local culture.";

const mcA: { choices: string[]; answers: string[] }[] = [
  { choices: ["A keen", "B interested", "C fond", "D enthusiastic"], answers: ["C"] },
  { choices: ["A contains", "B involves", "C occupies", "D needs"], answers: ["B"] },
  { choices: ["A trips", "B journeys", "C travels", "D voyages"], answers: ["A"] },
  { choices: ["A breaks", "B alters", "C changes", "D differs"], answers: ["D"] },
  { choices: ["A come", "B go", "C are", "D take"], answers: ["B"] },
  { choices: ["A arrive", "B reach", "C get", "D make"], answers: ["A"] },
  { choices: ["A check", "B examine", "C look", "D inspect"], answers: ["A"] },
  { choices: ["A run over", "B pull out", "C set off", "D join in"], answers: ["C"] },
  { choices: ["A discover", "B find", "C locate", "D place"], answers: ["B"] },
  { choices: ["A sights", "B pictures", "C displays", "D scenes"], answers: ["A"] },
];

const matchB: { matchLeft: string; answers: string[] }[] = [
  { matchLeft: "My uncle's invited me ............", answers: ["D"] },
  { matchLeft: "I've been thinking ............", answers: ["H"] },
  { matchLeft: "Dave's competing ............", answers: ["A"] },
  { matchLeft: "I just had my turn so it's ............", answers: ["I"] },
  { matchLeft: "You should concentrate ............", answers: ["F"] },
  { matchLeft: "We took it in ............", answers: ["B"] },
  { matchLeft: "I regret not ............", answers: ["C"] },
  { matchLeft: "We always listen ............", answers: ["E"] },
];

const matchOptionsB = [
  "A in the school tennis tournament.",
  "B turns to use the skateboard.",
  "C learning to swim when I had the chance.",
  "D to go fishing with him next weekend.",
  "E to what our coach tells us.",
  "F on improving your technique.",
  "G to taking part in the competition.",
  "H of taking up golf.",
  "I your go now.",
];

const transformsC: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "Head for the castle and you won't get lost.\n**direction**",
    prompt: "Go ___ the castle and you won't get lost.",
    answers: ["in the direction of"],
  },
  {
    stem: "Taking a risk doesn't frighten me.\n**afraid**",
    prompt: "I ___ taking a risk.",
    answers: ["am not afraid of"],
  },
  {
    stem: "How likely are you to pass the exam?\n**chances**",
    prompt: "What ___ passing the exam?",
    answers: ["are your chances of", "are the chances of you(r)"],
  },
  {
    stem: "Sadie is talented at telling jokes.\n**talent**",
    prompt: "Sadie ___ jokes.",
    answers: ["has a talent for telling"],
  },
  {
    stem: "I've finally started taking Chinese lessons.\n**round**",
    prompt: "I've finally ___ taking Chinese lessons.",
    answers: ["got round to"],
  },
  {
    stem: "I didn't understand maths when I was at school.\n**used**",
    prompt: "I ___ understand maths when I was at school.",
    answers: ["never used to"],
  },
  {
    stem: "Living in a foreign country isn't strange to me now.\n**got**",
    prompt: "I ___ in a foreign country.",
    answers: ["have got used to living"],
  },
  {
    stem: "I'll stop the car over there so you can get out.\n**off**",
    prompt: "I'll ___ over there.",
    answers: ["drop you off"],
  },
];

const mcD: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "How much is the bus ___ to the city centre?",
    choices: ["A fee", "B price", "C fare", "D cost"],
    answers: ["C"],
  },
  {
    prompt: "It took ages to cross the ___ from Turkey to Greece.",
    choices: ["A border", "B edge", "C line", "D boundary"],
    answers: ["A"],
  },
  {
    prompt: "Make sure you book a ticket in ___.",
    choices: ["A ahead", "B forward", "C before", "D advance"],
    answers: ["D"],
  },
  {
    prompt: "What's the ___ between New York and Chicago?",
    choices: ["A length", "B distance", "C space", "D gap"],
    answers: ["B"],
  },
  {
    prompt: "I don't know how you ___ up with Carl's complaining all the time.",
    choices: ["A put", "B do", "C get", "D make"],
    answers: ["A"],
  },
  {
    prompt: "The tower is 63m in ___.",
    choices: ["A high", "B scale", "C height", "D rise"],
    answers: ["C"],
  },
  {
    prompt: "I'm thinking of buying a new fishing ___.",
    choices: ["A rod", "B racket", "C bat", "D stick"],
    answers: ["A"],
  },
  {
    prompt: "I can't believe you ___ Charlie in that chess game.",
    choices: ["A took", "B scored", "C won", "D beat"],
    answers: ["D"],
  },
];

const mcE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt:
      "'What did you use to do on Sundays?'\n'We would usually ___ to church in the morning.'",
    choices: ["A go", "B went", "C were going", "D used to go"],
    answers: ["A"],
  },
  {
    prompt: "I ___ reading a wonderful book about space travel.",
    choices: [
      "A just finish",
      "B just do finish",
      "C have just finished",
      "D have just been finishing",
    ],
    answers: ["C"],
  },
  {
    prompt: "It was the first time we ___ to a Mexican restaurant.",
    choices: ["A go", "B went", "C have been", "D had been"],
    answers: ["D"],
  },
  {
    prompt: "'Can you come out to play?'\n'No, we ___ dinner at the moment.'",
    choices: ["A have", "B are having", "C have had", "D have been having"],
    answers: ["B"],
  },
  {
    prompt: "How much ___ to get into the arena?",
    choices: ["A it costs", "B costs it", "C does it cost", "D does it costs"],
    answers: ["C"],
  },
  {
    prompt: "It's only the second time I ___ a job interview.",
    choices: ["A have", "B am having", "C have had", "D have been having"],
    answers: ["C"],
  },
  {
    prompt: "What did you do while ___ for the others to come?",
    choices: [
      "A were you waiting",
      "B you were waiting",
      "C had you waiting",
      "D you had been waiting",
    ],
    answers: ["B"],
  },
  {
    prompt: "Don't you think Sam ___ just like his father?",
    choices: ["A looks", "B is looking", "C has been looking", "D had been looking"],
    answers: ["A"],
  },
];

export function RevisionTest1({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Revision Test 1 answers?")) return;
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
    <article id="b2-rt1" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <h2>Revision Test 1 · Units 1–4</h2>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> Choose the correct answer. (1 mark per
          answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">Being a business traveller</h3>
          {passageA.split(/(\[\[\d+\]\])/g).map((part, idx) => {
            const m = part.match(/^\[\[(\d+)\]\]$/);
            if (!m) return <span key={idx}>{rich(part)}</span>;
            const i = Number(m[1]) - 1;
            return (
              <span className="c1-u3-passage-gap" key={idx}>
                ({i + 1}){" "}
                <span className="c1-u3-input">
                  <select
                    className="d1-workbook-field"
                    aria-label={`Exercise A, item ${i + 1}`}
                    value={saved[`A-${i}-0`] ?? ""}
                    onChange={(e) => save(`A-${i}-0`, e.target.value)}
                    data-result={
                      isChecked("A", `A-${i}-0`)
                        ? mcA[i].answers.includes(saved[`A-${i}-0`] ?? "")
                          ? "correct"
                          : saved[`A-${i}-0`]
                            ? "incorrect"
                            : "unanswered"
                        : undefined
                    }
                  >
                    <option value="">—</option>
                    {mcA[i].choices.map((choice) => (
                      <option key={choice} value={choice.slice(0, 1)}>
                        {choice}
                      </option>
                    ))}
                  </select>
                  {isChecked("A", `A-${i}-0`) && (
                    <AnswerFeedback
                      result={
                        mcA[i].answers.includes(saved[`A-${i}-0`] ?? "")
                          ? "correct"
                          : saved[`A-${i}-0`]
                            ? "incorrect"
                            : "unanswered"
                      }
                    />
                  )}
                  {shown.A && (
                    <span className="d1-workbook-solution">Answer: {mcA[i].answers[0]}</span>
                  )}
                </span>
              </span>
            );
          })}
        </div>
        {actions("A")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">B</span> Match to make sentences. There is one extra
          half you do not need. (1 mark per answer)
        </h2>
        <ol start={11} className="d1-workbook-list c1-match-left">
          {matchB.map((item, i) => {
            const id = `B-${i}-0`;
            const val = saved[id] ?? "";
            const correct = item.answers.includes(val);
            const active = isChecked("B", id);
            return (
              <li key={id}>
                <span>{item.matchLeft} </span>
                <select
                  className="d1-workbook-field"
                  aria-label={`Exercise B, item ${i + 11}`}
                  value={val}
                  onChange={(e) => save(id, e.target.value)}
                  data-result={
                    active ? (correct ? "correct" : val ? "incorrect" : "unanswered") : undefined
                  }
                >
                  <option value="">—</option>
                  {matchOptionsB.map((opt) => (
                    <option key={opt} value={opt.slice(0, 1)}>
                      {opt.slice(0, 1)}
                    </option>
                  ))}
                </select>
                {active && (
                  <AnswerFeedback result={correct ? "correct" : val ? "incorrect" : "unanswered"} />
                )}
                {shown.B && <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>}
              </li>
            );
          })}
        </ol>
        <ul className="c1-match-options">
          {matchOptionsB.map((opt) => (
            <li key={opt}>{opt}</li>
          ))}
        </ul>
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
