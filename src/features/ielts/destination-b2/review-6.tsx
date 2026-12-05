"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:review-6";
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
  { cue: "ACCUSE", answers: ["accused"] },
  { cue: "INVESTIGATE", answers: ["investigation"] },
  { cue: "EVIDENT", answers: ["evidence"] },
  { cue: "LAW", answers: ["lawyers"] },
  { cue: "PROVE", answers: ["proof"] },
  { cue: "THEFT", answers: ["thief"] },
  { cue: "ROB", answers: ["robberies"] },
  { cue: "CONVICT", answers: ["conviction"] },
  { cue: "FORGE", answers: ["forgery"] },
  { cue: "PRISON", answers: ["imprisonment"] },
];

const matchLeft = [
  "I heard that they're going to bring",
  "Police are appealing for members of the public to come",
  "Nobody was convinced when the man claimed the gun had gone",
  "The policewoman started to take",
  "Lots of old people have been taken",
  "Peterson was found guilty of holding",
  "Many people get",
  "The policeman decided to let Shaun",
];

const matchOptions = [
  "A off accidentally in his hand.",
  "B away with serious crimes every day.",
  "C in by this trick and have lost a lot of money.",
  "D forward with any information they feel might be useful.",
  "E up the bank and was sentenced to five years in prison.",
  "F off this time, but told him that he wouldn't be so lucky next time.",
  "G in a law banning smoking in public places.",
  "H down everything I was saying and I knew I was in serious trouble.",
];

const matchAnswers = ["G", "D", "A", "H", "C", "E", "B", "F"];

const transformations: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "Police said there hadn't been a crime as bad as this in over ten years.\n**the**",
    prompt: "Police described it ___ over ten years.",
    answers: ["as the worst crime in"],
  },
  {
    stem: "Some people don't respect the law.\n**have**",
    prompt: "Some people ___ the law.",
    answers: ["have no respect for"],
  },
  {
    stem: "The laws in some countries are so strict that people have very little freedom.\n**such**",
    prompt: "Some countries ___ people have very little freedom.",
    answers: ["have such strict laws that", "have such strict laws"],
  },
  {
    stem: "The girl was too young to go to prison.\n**old**",
    prompt: "The girl ___ to go to prison.",
    answers: ["was not old enough", "wasn't old enough"],
  },
  {
    stem: "The witness thought I was the thief, but realised that she was wrong.\n**for**",
    prompt: "The witness ___, but realised that she was wrong.",
    answers: ["took me for the thief", "mistook me for the thief"],
  },
  {
    stem: "Nobody in the country knows the law as well as Mr Parkhurst.\n**than**",
    prompt: "Mr Parkhurst knows the law ___ in the country.",
    answers: [
      "better than anyone else",
      "better than anybody else",
      "better than anyone",
      "better than anybody",
    ],
  },
  {
    stem: "There have been so many robberies lately that people are afraid.\n**such**",
    prompt: "There have been ___ robberies lately that people are afraid.",
    answers: ["such a lot of"],
  },
  {
    stem: "Even though we weren't old enough, we managed to get into the night club.\n**too**",
    prompt: "Even though we ___, we managed to get into the night club.",
    answers: ["were too young"],
  },
  {
    stem: "The judge told the jury to consider the man's past life.\n**account**",
    prompt: "The judge told the jury to ___ the man's past life.",
    answers: ["take into account"],
  },
];

const mcD: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "I had ___ a bad time in prison that I never want to go there again.",
    choices: ["A too", "B so", "C such", "D quite"],
    answers: ["C"],
  },
  {
    prompt: "One problem is that we don't have ___ officers on the streets.",
    choices: ["A so a lot of", "B too many", "C enough", "D such many"],
    answers: ["C"],
  },
  {
    prompt: "I can't get a car yet because I'm not ___ to drive.",
    choices: ["A enough old", "B quite old", "C so old", "D old enough"],
    answers: ["D"],
  },
  {
    prompt: "Some crimes seem to be ___ in this country than in others.",
    choices: [
      "A much less common",
      "B the least common",
      "C too little common",
      "D little common enough",
    ],
    answers: ["A"],
  },
  {
    prompt: "Police blamed the robberies ___ a local gang.",
    choices: ["A with", "B on", "C for", "D to"],
    answers: ["B"],
  },
  {
    prompt:
      "My grandma says there was ___ a lot of crime when she was young that nobody trusted anybody else.",
    choices: ["A too", "B so", "C such", "D quite"],
    answers: ["C"],
  },
  {
    prompt: "It became ___ as I walked home and I began to get slightly nervous.",
    choices: ["A enough dark", "B such dark", "C quite dark", "D so dark enough"],
    answers: ["C"],
  },
];

const mcE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "The prisoner knew he had ___ a mistake and would regret it forever.",
    choices: ["A got", "B taken", "C done", "D made"],
    answers: ["D"],
  },
  {
    prompt: "The boy ___ that he had had anything to do with the break-in.",
    choices: ["A refused", "B denied", "C objected", "D rejected"],
    answers: ["B"],
  },
  {
    prompt: "Suddenly, someone shouted, 'Thief!' and the man quickly ___ on a motorbike.",
    choices: ["A took in", "B made off", "C came forward", "D handed in"],
    answers: ["B"],
  },
  {
    prompt: "Do you have ___ to take that bicycle?",
    choices: ["A allowance", "B exception", "C willingness", "D permission"],
    answers: ["D"],
  },
  {
    prompt: "He said it was an accident, but I know he did it on ___.",
    choices: ["A purpose", "B aim", "C goal", "D reason"],
    answers: ["A"],
  },
  {
    prompt: "Things started to ___ wrong for the robbers when the alarm went off.",
    choices: ["A take", "B have", "C go", "D come"],
    answers: ["C"],
  },
  {
    prompt: "The sign says that all shoplifters will be ___.",
    choices: ["A persecuted", "B disproved", "C prosecuted", "D prohibited"],
    answers: ["C"],
  },
];

const passageA =
  "Frank Turner, the [[1]] in a trial that has attracted national attention, was today convicted of murder. The police [[2]] lasted for a year and during the trial over 100 hours of [[3]] were heard. Turner's [[4]] had all argued that he was not in the area at the time, but could not provide the necessary [[5]]. Police described Turner as a well-known [[6]] who was responsible for many [[7]] in the local region. This is not Turner's first [[8]]. Seven years ago, he was found guilty of [[9]] and served three years in prison. The judge is expected to sentence Turner to a period of [[10]] later this week.";

export function Review6({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Review 6 answers?")) return;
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
    <article id="b2-r6" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> Use the word given in capitals at the end of
          each line to form a word that fits in the gap in the same line. (1 mark per answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">STOP PRESS</h3>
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
