"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:review-14";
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
  "Dear Sir,\nI would like to [[1]] a complaint about an article that appeared in your newspaper last week. In the article, entitled 'Why they are [[2]] of work', the writer suggested that the unemployed were responsible [[3]] their own situation. If the writer had [[4]] their job properly and [[5]] a little effort to speak to local unemployed people, they might have realised that this is not the case.\nLet me begin [[6]] saying that most unemployed people want to work. They apply [[7]] jobs and [[8]] a great deal of effort into changing their situation.\nThe truth is that local businesses are simply not taking [[9]] new staff. The government is to blame for the way in which economic growth has [[10]] down, making life difficult for many businesses.\nI look forward to reading a more balanced article in the future.\nYours faithfully,\nRebecca Winterson";

const clozeA: { answers: string[] }[] = [
  { answers: ["make"] },
  { answers: ["out"] },
  { answers: ["for"] },
  { answers: ["done"] },
  { answers: ["made"] },
  { answers: ["by"] },
  { answers: ["for"] },
  { answers: ["put"] },
  { answers: ["on"] },
  { answers: ["slowed"] },
];

const wordFormation: { prompt: string; cue: string; answers: string[] }[] = [
  {
    prompt: "Dave left the office keys in a pub and he was sacked for being so ___.",
    cue: "RESPONSIBLE",
    answers: ["irresponsible"],
  },
  {
    prompt: "'Leave it to me. I'll find a solution,' the manager said, ___.",
    cue: "HELP",
    answers: ["helpfully"],
  },
  {
    prompt: "All ___ are asked to send their CV to Mrs Simpson in the Personnel Department.",
    cue: "APPLY",
    answers: ["applicants"],
  },
  {
    prompt: "My job is to ___ the telesales workers.",
    cue: "SUPERVISE",
    answers: ["supervise"],
  },
  {
    prompt: "Carol has worked for us for over twenty years with great loyalty and ___.",
    cue: "DEDICATE",
    answers: ["dedication"],
  },
  {
    prompt: "All our ___ receive four weeks paid holiday per year.",
    cue: "EMPLOY",
    answers: ["employees"],
  },
  {
    prompt:
      "The managing director didn't think the suggestion would ever be ___, so we had to think of another solution.",
    cue: "WORK",
    answers: ["workable"],
  },
  {
    prompt: "It seems that Mr Jones lied about his ___ on his application form.",
    cue: "QUALIFY",
    answers: ["qualifications"],
  },
];

const transformations: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "Yuri qualified and then immediately found a really good job.\n**than**",
    prompt: "No ___ he found a really good job.",
    answers: ["sooner had Yuri qualified than"],
  },
  {
    stem: "Women don't often get promoted in some industries.\n**do**",
    prompt: "Rarely ___ in some industries.",
    answers: ["do women get promoted"],
  },
  {
    stem: "I never realised that Tony was the head of Fizzyco.\n**realise**",
    prompt: "Little ___ that Tony was the head of Fizzyco.",
    answers: ["did I realise"],
  },
  {
    stem: "I didn't know about the meeting until Tracy rang.\n**did**",
    prompt: "Not until ___ about the meeting.",
    answers: ["Tracy rang did I know"],
  },
  {
    stem: "I think you will benefit from getting a new job.\n**good**",
    prompt: "I think it will be ___ a new job.",
    answers: ["good for you to get"],
  },
  {
    stem: "The two companies finally agreed the deal.\n**reached**",
    prompt: "The two companies finally ___ the deal.",
    answers: ["reached (an) agreement on", "reached (an) agreement about"],
  },
  {
    stem: "Customers of the bank are never allowed into the basement area.\n**circumstances**",
    prompt: "Under ___ customers of the bank allowed into the basement area.",
    answers: ["no circumstances are"],
  },
  {
    stem: "I didn't think of a good answer to the interviewer's question until later.\n**did**",
    prompt: "Only ___ a good answer to the interviewer's question.",
    answers: ["later did I think of"],
  },
  {
    stem: "It was such a boring job that no one wanted to do it.\n**was**",
    prompt: "Such ___ that no one wanted to do it.",
    answers: ["a boring job was it"],
  },
];

const matchLeft = [
  "Ironworks Limited has closed ............",
  "Henry asked Janet to stand ............",
  "Mr Carter asked me to see ............",
  "I heard that Bigburger have taken ............",
  "Roger says he never set ............",
  "Apparently, Fatfoods are bringing ............",
  "I'm thinking of setting ............",
];

const matchOptions = [
  "A in for him while he went into town.",
  "B out a new flavour of ice cream next month.",
  "C over Cookright and plan to close some branches.",
  "D down and 400 people have lost their jobs.",
  "E up a business selling my own jewellery.",
  "F to the orders while he spoke to a customer.",
  "G out to become a millionaire – it just happened!",
];

const matchAnswers = ["D", "A", "F", "C", "G", "B", "E"];

const mcE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "The ___ for this position starts at thirty thousand euros per year.",
    choices: ["A wage", "B payment", "C salary", "D tip"],
    answers: ["C"],
  },
  {
    prompt:
      "After working at the same factory for thirty years, my grandfather was looking forward to his ___.",
    choices: ["A overtime", "B pension", "C charity", "D allowance"],
    answers: ["B"],
  },
  {
    prompt: "Some people ___ to London every day from as far away as Leeds.",
    choices: ["A connect", "B commute", "C correspond", "D commence"],
    answers: ["B"],
  },
  {
    prompt: "Most governments tax people on the amount they ___ each year.",
    choices: ["A win", "B gain", "C earn", "D benefit"],
    answers: ["C"],
  },
  {
    prompt:
      "Shelley disagreed with the board's decision and so she ___ and went to work for another company.",
    choices: ["A retired", "B fired", "C sacked", "D resigned"],
    answers: ["D"],
  },
  {
    prompt: "When the factory closed, over a hundred people were ___ redundant.",
    choices: ["A done", "B taken", "C given", "D made"],
    answers: ["D"],
  },
  {
    prompt:
      "Here at Weatherby's, we provide all our ___ members, from senior management down, with regular training.",
    choices: ["A staff", "B crew", "C crowd", "D firm"],
    answers: ["A"],
  },
];

export function Review14({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Review 14 answers?")) return;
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
    <article id="b2-r14" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> Write one word in each gap. (1 mark per
          answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage" style={{ whiteSpace: "pre-line" }}>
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
          words. (2 marks per answer)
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
