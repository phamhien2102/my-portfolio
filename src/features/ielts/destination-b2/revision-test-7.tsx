"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:revision-test-7";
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
  "A major international fashion company is looking for a [[1]] for its expanding Asian department. The successful [[2]] will have a good understanding of the [[3]] world, as well as a lot of [[4]] for the fashion industry. Knowledge of design is an advantage since, in [[5]] to sales, this job involves taking [[6]] for the development of new clothing ranges. You must have a [[7]] attitude and appearance, together with a desire to succeed in a difficult market. In return, we offer an [[8]] salary with good chances of promotion. If you believe you have the necessary [[9]] for this post, apply to the [[10]] in writing at the address below.";

const wordFormationA: { cue: string; answers: string[] }[] = [
  { cue: "MANAGE", answers: ["manager"] },
  { cue: "APPLY", answers: ["applicant"] },
  { cue: "COMMERCE", answers: ["commercial"] },
  { cue: "ENTHUSE", answers: ["enthusiasm"] },
  { cue: "ADD", answers: ["addition"] },
  { cue: "RESPONSIBLE", answers: ["responsibility"] },
  { cue: "PROFESSION", answers: ["professional"] },
  { cue: "ATTRACT", answers: ["attractive"] },
  { cue: "QUALIFY", answers: ["qualifications"] },
  { cue: "SUPERVISE", answers: ["supervisor"] },
];

const matchB: { matchLeft: string; answers: string[] }[] = [
  { matchLeft: "I complimented Sarah ..........", answers: ["D"] },
  { matchLeft: "The woman made a complaint ..........", answers: ["I"] },
  { matchLeft: "Pete gained a lot of experience ..........", answers: ["F"] },
  { matchLeft: "They say that a simple black dress ..........", answers: ["A"] },
  { matchLeft: "I really don't like Liz's taste ..........", answers: ["H"] },
  { matchLeft: "I was surprised when George expressed an interest ..........", answers: ["E"] },
  { matchLeft: "When did you make the decision ..........", answers: ["C"] },
  { matchLeft: "The article said that the latest trend ..........", answers: ["B"] },
];

const matchOptionsB = [
  "A never goes out of style.",
  "B in jackets is to wear them very long at the back.",
  "C to become a model?",
  "D on her lovely new dress.",
  "E in becoming a fashion designer.",
  "F of design when he worked at Freeman's.",
  "G to meet him to discuss the new designs.",
  "H in clothes, but she never listens to my opinion.",
  "I about the clothes she'd bought.",
];

const transformsC: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "First of all, the director explained the reason for the meeting.\n**began**",
    prompt: "The director ___ the reason for the meeting.",
    answers: ["began by explaining"],
  },
  {
    stem: "'I don't think you should become a model,' Jane's teacher said to her.\n**becoming**",
    prompt: "Jane's teacher advised ___ a model.",
    answers: ["her against becoming"],
  },
  {
    stem: "Could you do my job while I visit the doctor this afternoon?\n**stand**",
    prompt: "Could ___ while I visit the doctor this afternoon?",
    answers: ["you stand in for me"],
  },
  {
    stem: "Even though he was rich, Bob took a job at McDonald's.\n**being**",
    prompt: "In ___ , Bob took a job at McDonald's.",
    answers: ["spite of being rich"],
  },
  {
    stem: "As soon as I left, I realised I'd forgotten my coat.\n**than**",
    prompt: "No ___ I realised I'd forgotten my coat.",
    answers: ["sooner had I left than"],
  },
  {
    stem: "I regret not becoming a model when I had the chance.\n**become**",
    prompt: "I wish ___ when I had the chance.",
    answers: ["I had become a model"],
  },
  {
    stem: "Stop buying exactly the same clothes as I do.\n**buy**",
    prompt: "I wish ___ exactly the same clothes as I do.",
    answers: ["you wouldn't buy", "you would not buy"],
  },
  {
    stem: "I had no idea that the man was Jean-Paul Gaultier.\n**realise**",
    prompt: "Little ___ the man was Jean-Paul Gaultier.",
    answers: ["did I realise (that)", "did I realize (that)"],
  },
];

const mcD: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "The top is your colour, but are you sure it ___ you? It looks a bit big.",
    choices: ["A suits", "B fits", "C matches", "D goes"],
    answers: ["B"],
  },
  {
    prompt:
      "When Ed finally ___ at the age of 65, after 40 years in the same company, they gave him a watch.",
    choices: ["A resigned", "B promoted", "C retired", "D fired"],
    answers: ["C"],
  },
  {
    prompt: "When you ___ the interview, remember to bring some samples of your work.",
    choices: ["A apply", "B attend", "C join", "D make"],
    answers: ["B"],
  },
  {
    prompt: "Most people who work in the centre of London ___ from the suburbs every morning.",
    choices: ["A commute", "B deliver", "C connect", "D spread"],
    answers: ["A"],
  },
  {
    prompt: "When we start work in the morning, I usually ___ at the schedule for the whole day.",
    choices: ["A glimpse", "B watch", "C monitor", "D glance"],
    answers: ["D"],
  },
  {
    prompt: "All the members of ___ were asked to attend the meeting.",
    choices: ["A employees", "B workers", "C company", "D staff"],
    answers: ["D"],
  },
  {
    prompt: "The ___ decided to call a strike over pay and the factory was closed for 48 hours.",
    choices: ["A charity", "B club", "C union", "D institution"],
    answers: ["C"],
  },
  {
    prompt: "The customer was so annoyed that he ___ the receipt in front of the manager!",
    choices: ["A ripped up", "B took over", "C tried on", "D wore out"],
    answers: ["A"],
  },
];

const mcE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "I think you should be very proud ___ everything you've achieved.",
    choices: ["A from", "B in", "C of", "D for"],
    answers: ["C"],
  },
  {
    prompt: "It's about time you ___ yourself a job.",
    choices: ["A got", "B get", "C will get", "D had got"],
    answers: ["A"],
  },
  {
    prompt: "I know you don't like saving money, but suppose you ___ your job. What then?",
    choices: ["A will lose", "B lost", "C are losing", "D would lose"],
    answers: ["B"],
  },
  {
    prompt:
      "'They've got some great clothes on sale in there!'\n'If only ___ the time to go shopping!'",
    choices: ["A will have", "B can have", "C had", "D have"],
    answers: ["C"],
  },
  {
    prompt: "'Shall I come over at nine?'\n'I'd rather ___ at ten instead.'",
    choices: ["A you come", "B you will come", "C you had come", "D you came"],
    answers: ["D"],
  },
  {
    prompt: "Rarely ___ designer labels at affordable prices.",
    choices: ["A you find", "B are you find", "C find you", "D do you find"],
    answers: ["D"],
  },
  {
    prompt: "I wish ___ about work all the time. It's so boring!",
    choices: ["A you don't talk", "B you not talk", "C you wouldn't talk", "D you hadn't talked"],
    answers: ["C"],
  },
  {
    prompt:
      "In Britain, most shops close at 6 pm, ___ in other countries they often open in the evening, too.",
    choices: ["A despite", "B moreover", "C nevertheless", "D whereas"],
    answers: ["D"],
  },
];

export function RevisionTest7({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Revision Test 7 answers?")) return;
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
    <article id="b2-rt7" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <h2>Revision Test 7 · Units 25–28</h2>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> Use the word given in capitals at the end of
          each line to form a word that fits in the gap in the same line. (1 mark per answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">Position Vacant</h3>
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
