"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:review-11";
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

const wordFormation: { cue: string; answers: string[] }[] = [
  { cue: "POOR", answers: ["poverty"] },
  { cue: "WEALTH", answers: ["wealthy"] },
  { cue: "DAY", answers: ["daily", "everyday"] },
  { cue: "LUXURY", answers: ["luxuries"] },
  { cue: "ACCEPT", answers: ["acceptable"] },
  { cue: "ASSIST", answers: ["assistance"] },
  { cue: "ECONOMY", answers: ["economists"] },
  { cue: "INVEST", answers: ["investment"] },
  { cue: "VALUE", answers: ["(in)valuable"] },
  { cue: "REAL", answers: ["reality"] },
];

const passageA =
  "Although too many people in the West do still live in [[1]], on the whole, Westerners are far more [[2]] than those who live in developing countries. Things that are essential to our [[3]] lives, and which we take for granted, such as electricity, are [[4]] to millions of people around the world. Is this situation [[5]] or should the West be giving more [[6]] to developing countries? Some politicians and [[7]] believe that Western financial [[8]] in developing countries would be in everyone's interest. As those countries get richer, they will become [[9]] trading partners with the West. The [[10]] is, however, that there is an enormous amount of work to be done before people in developing countries can enjoy the kind of lives that most people lead in the West.";

const matchLeft = [
  "Sharon came ............",
  "I manage to put ............",
  "You can bank ............",
  "I don't know how they can get ............",
  "If you could make ............",
  "The shop's giving ............",
  "I'm saving ............",
  "I don't know what we're going to live ............",
];

const matchOptions = [
  "A a little money by each month.",
  "B out the cheque to Peardrop Limited, that would be fine.",
  "C up to buy a new DVD player.",
  "D into some money when her aunt died.",
  "E away free software with every computer.",
  "F by on such a low salary.",
  "G on now I've lost my job.",
  "H on house prices coming down soon.",
];

const matchAnswers = ["D", "A", "H", "F", "B", "E", "C", "G"];

const transformations: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "I had to pay to park in the supermarket car park!\n**charged**",
    prompt: "I ___ parking in the supermarket car park!",
    answers: ["was charged for", "got charged for"],
  },
  {
    stem: "Is this credit card yours?\n**belong**",
    prompt: "Does ___ you?",
    answers: ["this credit card belong"],
  },
  {
    stem: "I haven't got much money in the bank.\n**amount**",
    prompt: "I've only got ___ money in the bank.",
    answers: ["a small amount of"],
  },
  {
    stem: "Getting the car repaired was so expensive!\n**fortune**",
    prompt: "It ___ to get the car repaired!",
    answers: ["cost (me) a fortune"],
  },
  {
    stem: "Sophie demanded that the shop assistant apologise to her.\n**apology**",
    prompt: "Sophie demanded ___ the shop assistant.",
    answers: ["an apology from"],
  },
  {
    stem: "Buying things online means I don't have to go into town so often.\n**saves**",
    prompt: "Buying things online ___ to go into town so often.",
    answers: ["saves me (from) having"],
  },
  {
    stem: "Don't pay attention to what Dan says; your new shoes are lovely!\n**notice**",
    prompt: "Take ___ what Dan says; your new shoes are lovely!",
    answers: ["no notice of"],
  },
  {
    stem: "I haven't got much cash at the moment.\n**short**",
    prompt: "I ___ cash at the moment.",
    answers: ["am short of", "am a bit short of", "am a little short of"],
  },
  {
    stem: "Can you lend me some money?\n**borrow**",
    prompt: "Can ___ you?",
    answers: ["I borrow some money from"],
  },
];

const mcD: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "The shop assistant finally agreed ............ a full refund.",
    choices: ["A giving me", "B to give me", "C give to me", "D to me to give"],
    answers: ["B"],
  },
  {
    prompt: "Bill asked me why ............ to go shopping with me.",
    choices: [
      "A I hadn't invited him",
      "B hadn't I invited him",
      "C I hadn't him invited",
      "D hadn't I him invited",
    ],
    answers: ["A"],
  },
  {
    prompt: "Ellie asked Stan ............ to look at the new catalogue.",
    choices: ["A did he want", "B do you want", "C whether he wants", "D if he wanted"],
    answers: ["D"],
  },
  {
    prompt: "Stephen ............ me he'd bought that suit in a sale.",
    choices: ["A said", "B spoke", "C told", "D claimed"],
    answers: ["C"],
  },
  {
    prompt:
      "'What did the man say when you challenged him?' 'He said he ............ pay for the things in his bag, but I didn't believe him!'",
    choices: ["A is going to", "B has been going to", "C goes to", "D was going to"],
    answers: ["D"],
  },
  {
    prompt:
      "When I last saw Carrie, she told me she ............ of buying a house, but now she's changed her mind.",
    choices: ["A thought", "B is thinking", "C was thinking", "D has been thinking"],
    answers: ["C"],
  },
  {
    prompt:
      "'What did they say when they realised you weren't a shoplifter?' 'They apologised ............ me.'",
    choices: ["A to doubt", "B they had doubted", "C for doubting", "D the doubt of"],
    answers: ["C"],
  },
];

const mcE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "This car is very ............ as it goes so far on one tank of petrol.",
    choices: ["A financial", "B economical", "C costly", "D endless"],
    answers: ["B"],
  },
  {
    prompt: "I can't believe how cheap these shorts were. They were a real ............ !",
    choices: ["A bargain", "B sale", "C discount", "D offer"],
    answers: ["A"],
  },
  {
    prompt: "What ............ of car does your mum drive?",
    choices: ["A name", "B brand", "C make", "D form"],
    answers: ["C"],
  },
  {
    prompt: "Could you tell me who's in ............ here, please?",
    choices: ["A charge", "B responsibility", "C rule", "D organisation"],
    answers: ["A"],
  },
  {
    prompt:
      "I paid the assistant and took the books but then stupidly left the bookshop without waiting for my ............ .",
    choices: ["A cash", "B fee", "C refund", "D change"],
    answers: ["D"],
  },
  {
    prompt: "I think she ............ her fortune in the shipping industry.",
    choices: ["A took", "B made", "C won", "D saved"],
    answers: ["B"],
  },
  {
    prompt: "I didn't find a new top but at ............ I got some new jeans.",
    choices: ["A less", "B the less", "C least", "D the least"],
    answers: ["C"],
  },
];

export function Review11({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Review 11 answers?")) return;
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
    <article id="b2-r11" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> Use the word given in capitals at the end of
          each line to form a word that fits in the gap in the same line. (1 mark per answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">Developing Countries</h3>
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
