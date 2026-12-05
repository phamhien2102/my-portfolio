"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:revision-test-5";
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
  "How do you feel when you [[1]] an exam? Do you always [[2]] in getting all your ideas down on paper, or do you sometimes feel that you're [[3]] a mess of it? Apart from those lucky few who [[4]] through exams, most secondary school [[5]] find them very stressful. Many teachers are [[6]] of the problems their students face and use a different method for measuring their progress: continuous assessment. With continuous assessment, students are given various [[7]] to do throughout the year. All their marks are added together to produce a total mark at the [[8]] of the year. Students have to [[9]] more responsibility for their education because they can't rely on doing well on just one day. Also, they have more time to [[10]] over their work, meaning that they are able to do their best.";

const mcA: { choices: string[]; answers: string[] }[] = [
  { choices: ["A write", "B make", "C sit", "D give"], answers: ["C"] },
  { choices: ["A manage", "B succeed", "C achieve", "D pass"], answers: ["B"] },
  { choices: ["A doing", "B having", "C taking", "D making"], answers: ["D"] },
  { choices: ["A sail", "B go", "C move", "D drive"], answers: ["A"] },
  { choices: ["A colleagues", "B prefects", "C classmates", "D pupils"], answers: ["D"] },
  {
    choices: ["A recognisable", "B knowledgeable", "C aware", "D intelligent"],
    answers: ["C"],
  },
  { choices: ["A efforts", "B tasks", "C achievements", "D results"], answers: ["B"] },
  { choices: ["A end", "B finish", "C edge", "D stop"], answers: ["A"] },
  { choices: ["A take", "B get", "C make", "D do"], answers: ["A"] },
  { choices: ["A consider", "B imagine", "C think", "D examine"], answers: ["C"] },
];

const matchB: { matchLeft: string; meaning: string; answers: string[] }[] = [
  {
    matchLeft: "You ............ better speak to your teacher about it.",
    meaning: "giving advice",
    answers: ["B"],
  },
  {
    matchLeft: "I'd prefer ............ go by train to Birmingham.",
    meaning: "expressing a specific preference",
    answers: ["E"],
  },
  {
    matchLeft: "Would you ............ have tea or coffee?",
    meaning: "asking about a preference",
    answers: ["G"],
  },
  {
    matchLeft: "You'd ............ not touch the papers on my desk.",
    meaning: "giving a warning",
    answers: ["H"],
  },
  {
    matchLeft: "I ............ apples to pears.",
    meaning: "expressing a general preference",
    answers: ["A"],
  },
  {
    matchLeft: "I'll arrange the meeting for Monday, if you ............ prefer that.",
    meaning: "making an offer",
    answers: ["D"],
  },
  {
    matchLeft: "I don't ............ watching horror films.",
    meaning: "expressing a negative preference",
    answers: ["C"],
  },
  {
    matchLeft: "Most people would rather go out ............ watch TV.",
    meaning: "expressing a general preference",
    answers: ["I"],
  },
];

const matchOptionsB = [
  "A prefer",
  "B had",
  "C like",
  "D would",
  "E to",
  "F that",
  "G rather",
  "H better",
  "I than",
];

const transformsC: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "Tom finally succeeded in opening the jar.\n**managed**",
    prompt: "Tom finally ___ the jar.",
    answers: ["managed to open"],
  },
  {
    stem: "We were made to wait behind the line by a policeman.\n**us**",
    prompt: "A policeman ___ behind the line.",
    answers: ["made us wait"],
  },
  {
    stem: "Will you tell me how much the entrance fee is?\n**let**",
    prompt: "Could ___ how much the entrance fee is?",
    answers: ["you let me know"],
  },
  {
    stem: "My parents always said I should go to university.\n**encouraged**",
    prompt: "My parents ___ to university.",
    answers: ["always encouraged me to go"],
  },
  {
    stem: "I saw the answers to the test on my teacher's desk by accident.\n**mean**",
    prompt: "I ___ the answers to the test on my teacher's desk.",
    answers: ["did not mean to see", "didn't mean to see"],
  },
  {
    stem: "It's better for me if we meet outside the cinema at seven.\n**rather**",
    prompt: "I ___ outside the cinema at seven.",
    answers: ["would rather meet", "would rather we met"],
  },
  {
    stem: "I really don't want to go to work today.\n**feel**",
    prompt: "I really ___ to work today.",
    answers: ["do not feel like going", "don't feel like going"],
  },
  {
    stem: "Please don't put your feet on the sofa.\n**would**",
    prompt: "I ___ put your feet on the sofa.",
    answers: ["would rather you did not", "would rather you didn't", "would prefer you not to"],
  },
];

const mcD: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "The speaker ___ the audience's attention to the numbers on the screen.",
    choices: ["A pulled", "B got", "C drew", "D made"],
    answers: ["C"],
  },
  {
    prompt: "As the storm started, we saw a huge flash of ___.",
    choices: ["A thunder", "B rain", "C flood", "D lightning"],
    answers: ["D"],
  },
  {
    prompt: "I'm in two ___ about whether to go to the wedding or not.",
    choices: ["A brains", "B thoughts", "C minds", "D heads"],
    answers: ["C"],
  },
  {
    prompt: "Slow down! I can't ___ with you!",
    choices: ["A get on", "B drop out", "C put down", "D keep up"],
    answers: ["D"],
  },
  {
    prompt: "All the town's drinking water comes from a ___ a few miles away.",
    choices: ["A puddle", "B pond", "C bowl", "D reservoir"],
    answers: ["D"],
  },
  {
    prompt: "It's very important in today's world to be able to ___ a foreign language.",
    choices: ["A say", "B speak", "C talk", "D tell"],
    answers: ["B"],
  },
  {
    prompt: "Hugh was quite worried because he hadn't ___ for the test.",
    choices: ["A studied", "B examined", "C read", "D learned"],
    answers: ["A"],
  },
  {
    prompt: "I ___ sight of the robber just before he disappeared around the corner.",
    choices: ["A caught", "B got", "C took", "D had"],
    answers: ["A"],
  },
];

const mcE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "Could you tell me ___ ?",
    choices: [
      "A where is the manager",
      "B the manager is where",
      "C where the manager is",
      "D about where is the manager",
    ],
    answers: ["C"],
  },
  {
    prompt: "I can't help ___ that Charlotte would look better if she lost some weight.",
    choices: ["A to think", "B thinking", "C to thinking", "D think"],
    answers: ["B"],
  },
  {
    prompt: "Did you remember ___ Cheryl to bring her CD player tomorrow night?",
    choices: ["A to ask", "B asking", "C to asking", "D ask"],
    answers: ["A"],
  },
  {
    prompt: "After finishing her course, Rachel went on ___ a well-known lawyer.",
    choices: ["A to become", "B becoming", "C to becoming", "D become"],
    answers: ["A"],
  },
  {
    prompt: "'The exhibition was great, wasn't it?'\n'Yes. Did you ___ the Picassos?'",
    choices: ["A see", "B saw", "C have seen", "D had seen"],
    answers: ["A"],
  },
  {
    prompt: "It's been a really hot summer, ___ ?",
    choices: ["A wasn't there", "B hasn't it", "C didn't there", "D wasn't it"],
    answers: ["B"],
  },
  {
    prompt: "The company spends more on advertising ___ to increase sales.",
    choices: ["A order", "B so", "C so as", "D for"],
    answers: ["C"],
  },
  {
    prompt: "I've been revising all day and I only stopped for half an hour ___ lunch!",
    choices: ["A to have", "B having", "C to having", "D have"],
    answers: ["A"],
  },
];

export function RevisionTest5({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Revision Test 5 answers?")) return;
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
    <article id="b2-rt5" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <h2>Revision Test 5 · Units 17–20</h2>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> Choose the correct answer. (1 mark per
          answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">Exams or continuous assessment?</h3>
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
          <span className="d1-exercise-letter">B</span> Use the words in the box only once to
          complete the sentences in Table A. The meaning of the sentences in Table B will help you.
          There&apos;s one word you won&apos;t need. (1 mark per answer)
        </h2>
        <ul className="c1-match-options">
          {matchOptionsB.map((opt) => (
            <li key={opt}>{opt}</li>
          ))}
        </ul>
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
                <em> — {item.meaning}</em>
                {active && (
                  <AnswerFeedback result={correct ? "correct" : val ? "incorrect" : "unanswered"} />
                )}
                {shown.B && <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>}
              </li>
            );
          })}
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
