"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:revision-test-6";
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
  "Have you decided it's time to part [[1]] all those old books [[2]] you haven't read for years, or all those CDs you never listen to? One way to profit [[3]] the things you no longer want is to sell them. Over the last few years, there has been an enormous increase [[4]] the number of people [[5]] sell things online through services like *ebay*. It can be a fun way of making money and you are bound [[6]] enjoy it. Here's how it works. [[7]] decided to sell your things, you need to set up an *ebay* account. Then, you need to tell people what the things you are selling [[8]] like. You can also add photographs so that people take more notice [[9]] your advertisement. People visiting the website can then offer you money for your things. The person who promises [[10]] pay the most money wins the auction. If you've got just the right thing for sale that someone is looking for, you can make a fortune!";

const clozeA: { answers: string[] }[] = [
  { answers: ["with"] },
  { answers: ["that", "which"] },
  { answers: ["from"] },
  { answers: ["in"] },
  { answers: ["who", "that"] },
  { answers: ["to"] },
  { answers: ["Having"] },
  { answers: ["are", "look"] },
  { answers: ["of"] },
  { answers: ["to"] },
];

const wordFormationB: { prompt: string; cue: string; answers: string[] }[] = [
  {
    prompt: "I actually found the show quite ___; in fact, I almost fell asleep in the middle!",
    cue: "EXCITE",
    answers: ["unexciting"],
  },
  {
    prompt: "By the time he was 30, Frank was a very ___ man.",
    cue: "WEALTH",
    answers: ["wealthy"],
  },
  {
    prompt: "My mum has very ___ tastes and spends a lot on clothes each month.",
    cue: "EXPENSE",
    answers: ["expensive"],
  },
  {
    prompt: "Everyone agrees that the ___ problems were caused by mistakes made in the past.",
    cue: "CURRENT",
    answers: ["current"],
  },
  {
    prompt: "You can make your ___ through a cash machine or at the Post Office.",
    cue: "PAY",
    answers: ["payment"],
  },
  {
    prompt:
      "The ___ of programmes like this is based on the way they make stars out of ordinary people.",
    cue: "POPULAR",
    answers: ["popularity"],
  },
  {
    prompt: "Works of art can often be a good ___ for the future.",
    cue: "INVEST",
    answers: ["investment"],
  },
  {
    prompt: "Gary's ___ was that we see what's on at the theatre.",
    cue: "SUGGEST",
    answers: ["suggestion"],
  },
];

const transformsC: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "'I enjoyed myself yesterday,' said Brian.\n**day**",
    prompt: "Brian said he ___ before.",
    answers: ["had enjoyed himself the day"],
  },
  {
    stem: "'Don't touch my bag!' Josie said to Michael.\n**her**",
    prompt: "Josie told ___ bag.",
    answers: ["Michael not to touch her"],
  },
  {
    stem: "'Where did you put my ruler?' Kate asked me.\n**I**",
    prompt: "Kate asked me ___ ruler.",
    answers: ["where I had put her"],
  },
  {
    stem: "'Please don't tell anyone my secret!' said Sandra to Kevin.\n**begged**",
    prompt: "Sandra ___ anyone her secret.",
    answers: ["begged Kevin not to tell"],
  },
  {
    stem: "'I'm sorry I didn't believe you,' I said to Veronica.\n**not**",
    prompt: "I apologised ___ her.",
    answers: ["to Veronica for not believing"],
  },
  {
    stem: "'I must remember to set the video,' said Denise.\n**she**",
    prompt: "Denise ___ to set the video.",
    answers: ["said she had to remember"],
  },
  {
    stem: "'I didn't make fun of Ian after the party!' Joe said.\n**denied**",
    prompt: "Joe ___ after the party.",
    answers: ["denied making fun of Ian"],
  },
  {
    stem: "'I've won a fortune on the lottery!' Don said.\n**have**",
    prompt: "Don claimed ___ a fortune on the lottery.",
    answers: ["to have won"],
  },
];

const mcD: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt:
      "When we ___ at global poverty, it can often feel like we will never solve the problem.",
    choices: ["A see", "B look", "C watch", "D observe"],
    answers: ["B"],
  },
  {
    prompt: "One of my favourite actors is Jim Carrey, who has ___ in some very funny films.",
    choices: ["A played", "B acted", "C gone", "D pretended"],
    answers: ["B"],
  },
  {
    prompt: "I don't know what we're going to ___ if I lose this job.",
    choices: ["A get by", "B give away", "C live on", "D grow on"],
    answers: ["C"],
  },
  {
    prompt: "The man was arrested when his ___ passport was spotted at the airport.",
    choices: ["A artificial", "B plastic", "C unreal", "D fake"],
    answers: ["D"],
  },
  {
    prompt: "That necklace is wonderful! It must have ___ you a fortune!",
    choices: ["A done", "B charged", "C spent", "D cost"],
    answers: ["D"],
  },
  {
    prompt: "I hope I can ___ you to be there if I need any help.",
    choices: ["A let down", "B get through", "C make out", "D count on"],
    answers: ["D"],
  },
  {
    prompt: "Only $300 for that laptop? That's a real ___ !",
    choices: ["A sale", "B bargain", "C contract", "D donation"],
    answers: ["B"],
  },
  {
    prompt: "Why don't you ___ the queue while I go and get some cash out of the machine?",
    choices: ["A enter", "B stand", "C join", "D belong"],
    answers: ["C"],
  },
];

const mcE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "This is the book in ___ Foster describes his experience of the war.",
    choices: ["A that", "B what", "C where", "D which"],
    answers: ["D"],
  },
  {
    prompt: "Isn't that Tim, the boy ___ father owns a huge yacht?",
    choices: ["A whose", "B his", "C which", "D that"],
    answers: ["A"],
  },
  {
    prompt: "'What did Maria ask you?'\n'She asked me ___ I had ever been abroad.'",
    choices: ["A that", "B whether", "C for", "D about"],
    answers: ["B"],
  },
  {
    prompt: "Tina gave her ticket to the concert to John, ___ then sold it to Nick.",
    choices: ["A which", "B he", "C who", "D whom"],
    answers: ["C"],
  },
  {
    prompt: "Mr Anderson refused ___ the policeman into his house.",
    choices: ["A allowing", "B to allowing", "C that he allowed", "D to allow"],
    answers: ["D"],
  },
  {
    prompt: "The explanation ___ for the problems didn't satisfy anybody.",
    choices: ["A giving", "B which gave", "C given", "D having given"],
    answers: ["C"],
  },
  {
    prompt: "I'm afraid I'm a little short ___ money this month, so I can't lend you any.",
    choices: ["A of", "B from", "C with", "D for"],
    answers: ["A"],
  },
  {
    prompt: "Eventually, William agreed ___ his teacher what he had behind his back.",
    choices: ["A that he shows", "B with showing", "C to show", "D on showing"],
    answers: ["C"],
  },
];

export function RevisionTest6({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Revision Test 6 answers?")) return;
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
    <article id="b2-rt6" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <h2>Revision Test 6 · Units 21–24</h2>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> Write one word in each gap. (1 mark per
          answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">Online auctions</h3>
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
