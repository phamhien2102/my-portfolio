"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:revision-test-2";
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
  "Is an unknown force having an influence [[1]] Pioneer 10 and 11, NASA's oldest space probes? The probes have been travelling through space for over thirty years but scientists have now [[2]] to the conclusion that their current position does not correspond [[3]] predictions of where they should be. The probes appear to be [[4]] the control of something other than the sun's gravity. Scientists are unsure of the cause [[5]] the probes' slowness but have narrowed [[6]] the possibilities to three main options. They [[7]] forward their suggestions at a conference this week. It is possible, but unlikely, [[8]] both probes are malfunctioning in the same way at the same time; our understanding of gravity may be wrong, or an unknown force in the universe is [[9]] a difference to the speed of the craft. Scientists say they will need to carry [[10]] more research before they can determine what the cause is.";

const clozeA: { answers: string[] }[] = [
  { answers: ["on"] },
  { answers: ["come"] },
  { answers: ["with"] },
  { answers: ["under"] },
  { answers: ["of"] },
  { answers: ["down"] },
  { answers: ["put"] },
  { answers: ["that"] },
  { answers: ["making"] },
  { answers: ["out"] },
];

const wordFormationB: { prompt: string; cue: string; answers: string[] }[] = [
  {
    prompt: "No one knows what the real ___ is.",
    cue: "EXPLAIN",
    answers: ["explanation"],
  },
  {
    prompt: "From his ___, you would think that Adam is lazy, but he's not.",
    cue: "APPEAR",
    answers: ["appearance"],
  },
  {
    prompt: "The prime minister is going to make an ___ this afternoon.",
    cue: "ANNOUNCE",
    answers: ["announcement"],
  },
  {
    prompt: "Gordon's got a great sense of ___.",
    cue: "HUMOUR",
    answers: ["humour", "humor"],
  },
  {
    prompt: "Let's have a more detailed ___ about that later.",
    cue: "DISCUSS",
    answers: ["discussion"],
  },
  {
    prompt: "We'll have to get a lot more ___ before we make a final decision.",
    cue: "INFORM",
    answers: ["information"],
  },
  {
    prompt: "The ___ of the wheel changed the world enormously.",
    cue: "INVENT",
    answers: ["invention"],
  },
  {
    prompt: "I'm going to write a letter to the ___ about that article.",
    cue: "EDIT",
    answers: ["editor"],
  },
];

const transformsC: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "Do you think you'll succeed in persuading Graham?\n**manage**",
    prompt: "Do you think you'll ___ Graham?",
    answers: ["manage to persuade"],
  },
  {
    stem: "Mass communication improved when they introduced the postal service.\n**introduction**",
    prompt: "Mass communication improved ___ the postal service.",
    answers: ["with the introduction of", "on the introduction of"],
  },
  {
    stem: "It's a waste of time looking at that website.\n**point**",
    prompt: "There ___ looking at that website.",
    answers: ["is no point (in)"],
  },
  {
    stem: "They are going to hold the interview in the White House.\n**place**",
    prompt: "The interview ___ in the White House.",
    answers: ["is going to take place"],
  },
  {
    stem: "Did you describe the burglar to the police?\n**description**",
    prompt: "Did you ___ the burglar to the police?",
    answers: ["give a description of"],
  },
  {
    stem: "I believe that people will live on other planets in the future.\n**view**",
    prompt: "It ___ that people will live on other planets in the future.",
    answers: ["is my view"],
  },
  {
    stem: "Could you connect me to the editorial department, please?\n**through**",
    prompt: "Could you ___ to the editorial department, please?",
    answers: ["put me through"],
  },
  {
    stem: "You didn't even try to answer the question.\n**attempt**",
    prompt: "You didn't even ___ answering the question.",
    answers: ["make an attempt at"],
  },
];

const mcD: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "I'm going to take the car to the garage as the ___ has been making a funny noise.",
    choices: ["A machine", "B engine", "C appliance", "D device"],
    answers: ["B"],
  },
  {
    prompt: "The politician ___ to admit that he had done anything wrong.",
    choices: ["A denied", "B accepted", "C refused", "D explained"],
    answers: ["C"],
  },
  {
    prompt: "The news caught me completely by ___.",
    choices: ["A disbelief", "B amazement", "C shock", "D surprise"],
    answers: ["D"],
  },
  {
    prompt: "The country's economy relies heavily on the tourist ___.",
    choices: ["A industry", "B factory", "C company", "D firm"],
    answers: ["A"],
  },
  {
    prompt: "We're really looking ___ to seeing you both next weekend.",
    choices: ["A ahead", "B in front", "C forward", "D in advance"],
    answers: ["C"],
  },
  {
    prompt: "It's quite ___ to feel nervous before a job interview.",
    choices: ["A physical", "B real", "C natural", "D biological"],
    answers: ["C"],
  },
  {
    prompt: "We have five security guards ___ watch every night.",
    choices: ["A keeping", "B holding", "C taking", "D making"],
    answers: ["A"],
  },
  {
    prompt: "Her new novel is ___ out next month.",
    choices: ["A bringing", "B coming", "C going", "D arriving"],
    answers: ["B"],
  },
];

const mcE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "'Shall we meet at seven o'clock?'\n'No, I'll still ___ then.'",
    choices: ["A work", "B have worked", "C be working", "D have been working"],
    answers: ["C"],
  },
  {
    prompt: "Call me as soon as you ___ your test results.",
    choices: ["A get", "B will get", "C will have got", "D will be getting"],
    answers: ["A"],
  },
  {
    prompt: "There are a ___ websites dealing with this issue.",
    choices: ["A lots", "B lots of", "C lot", "D lot of"],
    answers: ["D"],
  },
  {
    prompt: "I don't believe ___ ghosts!",
    choices: ["A at", "B for", "C in", "D on"],
    answers: ["C"],
  },
  {
    prompt: "What time ___ ?",
    choices: [
      "A the train will leave",
      "B does the train leave",
      "C will the train have been leaving",
      "D is leaving the train",
    ],
    answers: ["B"],
  },
  {
    prompt: "When I ___, I want to be a journalist.",
    choices: ["A grow up", "B am growing up", "C will grow up", "D am going to grow up"],
    answers: ["A"],
  },
  {
    prompt: "By eight o'clock tonight, ___ computer games for over twelve hours!",
    choices: [
      "A you'll play",
      "B you'll be playing",
      "C you have played",
      "D you'll have been playing",
    ],
    answers: ["D"],
  },
  {
    prompt:
      "'Are you still taking your exams?'\n'Yes, but by this time next week ___ my last one!'",
    choices: [
      "A I'm finishing",
      "B I'll finish",
      "C I'll have finished",
      "D I'll have been finishing",
    ],
    answers: ["C"],
  },
];

export function RevisionTest2({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Revision Test 2 answers?")) return;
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
    <article id="b2-rt2" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <h2>Revision Test 2 · Units 5–8</h2>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> Write one word in each gap. (1 mark per
          answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">Space probes behave strangely</h3>
          {passageA.split(/(\[\[\d+\]\])/g).map((part, idx) => {
            const m = part.match(/^\[\[(\d+)\]\]$/);
            if (!m) return <span key={idx}>{rich(part)}</span>;
            const i = Number(m[1]) - 1;
            return (
              <span className="c1-u3-passage-gap" key={idx}>
                ({i + 1}) {renderInput("A", i, clozeA[i].answers, `Exercise A, item ${i + 1}`)}
              </span>
            );
          })}
        </div>
        {actions("A")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">B</span> Complete the sentences below by changing the
          form of the word in capitals when this is necessary. (1 mark per answer)
        </h2>
        <ol start={11} className="d1-workbook-list">
          {wordFormationB.map((item, i) => (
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
