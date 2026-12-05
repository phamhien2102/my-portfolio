"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:review-4";
const EVENT = "destination-b2:answers";
const empty = () => "{}";
const tickAnswers = ["✓", "✔", "tick", "yes"] as const;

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

function isTickValue(value: string) {
  return tickAnswers.includes(norm(value) as (typeof tickAnswers)[number]) || value === "✓";
}

function matches(val: string, answers: string[]) {
  if (answers.some((a) => tickAnswers.includes(norm(a) as (typeof tickAnswers)[number]))) {
    if (isTickValue(val)) return true;
  }
  return answers.some((a) => norm(a) === norm(val));
}

function solutionText(answers: string[]) {
  const hasTick = answers.some((a) =>
    tickAnswers.includes(norm(a) as (typeof tickAnswers)[number]),
  );
  const rest = answers.filter(
    (a) => !tickAnswers.includes(norm(a) as (typeof tickAnswers)[number]),
  );
  if (hasTick && rest.length === 0) return "✓";
  if (hasTick) return `✓ / ${rest.join(" / ")}`;
  return rest.join(" / ") || answers.join(" / ");
}

const linesA: { line: string; answers: string[] }[] = [
  {
    line: "Last month, I wrote to a few local television station asking if",
    answers: ["few"],
  },
  {
    line: "they gave away the free tickets to any shows. A week later,",
    answers: ["the"],
  },
  {
    line: "they sent to me two tickets for a quiz show. I went with my",
    answers: ["to"],
  },
  {
    line: "best friend Angie last night. It was an excellent! The show",
    answers: ["an"],
  },
  {
    line: "is called *Know Them Or Not?* and contestants have to",
    answers: ["✓", "✔", "tick", "yes"],
  },
  {
    line: "answer questions about a lots of different people in their lives,",
    answers: ["a"],
  },
  {
    line: "like friends, relatives and colleagues. There are ten contestants",
    answers: ["✓", "✔", "tick", "yes"],
  },
  {
    line: "to start with but one of them gets knocked out at the end of",
    answers: ["✓", "✔", "tick", "yes"],
  },
  {
    line: "each round. I'd like to go into on a show like that one day",
    answers: ["into"],
  },
  {
    line: "but, for now, I'm much happy just to have been in the audience.",
    answers: ["much"],
  },
];

const wordFormation: { prompt: string; cue: string; answers: string[] }[] = [
  {
    prompt:
      "Why can't ___ ever just say 'yes' or 'no' when they're asked if they agree with something?",
    cue: "POLITICS",
    answers: ["politicians"],
  },
  {
    prompt:
      "I was hoping this book would help me with my history project but in fact it wasn't very ___.",
    cue: "INFORM",
    answers: ["informative"],
  },
  {
    prompt: "My cousin Dan has kept a ___ since he was twelve years old.",
    cue: "JOURNAL",
    answers: ["journal"],
  },
  {
    prompt: "Did you hear that ___ on the radio about the water shortage?",
    cue: "ANNOUNCE",
    answers: ["announcement"],
  },
  {
    prompt: "There's an ___ rule in our house about how late we can stay up to watch TV.",
    cue: "WRITE",
    answers: ["unwritten"],
  },
  {
    prompt: "I just stood there in ___ when I heard I'd been selected to go on the quiz show.",
    cue: "BELIEVE",
    answers: ["disbelief"],
  },
  {
    prompt: "The Internet is an incredibly powerful means of ___.",
    cue: "COMMUNICATE",
    answers: ["communication"],
  },
  {
    prompt: "I wouldn't describe the film as a comedy, but one or two scenes are mildly ___.",
    cue: "HUMOUR",
    answers: ["humorous"],
  },
];

const transformations: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "These two dictionaries are similar.\n**little**",
    prompt: "There ___ these two dictionaries.",
    answers: ["is little difference between"],
  },
  {
    stem: "My first editor greatly influenced me.\n**influence**",
    prompt: "My first editor ___ me.",
    answers: ["was a great influence on", "had a great influence on"],
  },
  {
    stem: "They described the robber on the evening news.\n**gave**",
    prompt: "They ___ the robber on the evening news.",
    answers: ["gave a description of"],
  },
  {
    stem: "Robert Maxdoch has just bought the newspaper.\n**control**",
    prompt: "The newspaper is now ___ Robert Maxdoch.",
    answers: ["under the control of"],
  },
  {
    stem: "You'll be wasting your time if you try to get tickets for that show.\n**point**",
    prompt: "There ___ to get tickets for that show.",
    answers: ["is no point trying", "is no point in trying"],
  },
  {
    stem: "I believe that adverts do influence people's buying habits.\n**view**",
    prompt: "It ___ that adverts do influence people's buying habits.",
    answers: ["is my view"],
  },
  {
    stem: "The prime minister will probably make a statement this afternoon.\n**likely**",
    prompt: "The prime minister ___ a statement this afternoon.",
    answers: ["is likely to make"],
  },
  {
    stem: "A programme about the royal family will be shown instead of *Friends* this evening.\n**place**",
    prompt: "This evening, ___ *Friends*, a programme about the royal family will be shown.",
    answers: ["in place of"],
  },
  {
    stem: "The Hollywood star wouldn't say anything about the allegations.\n**comment**",
    prompt: "The Hollywood star refused ___ the allegations.",
    answers: ["to comment on"],
  },
];

const quantifierBank = ["few", "little", "lot", "lots", "many", "most", "much", "some"];

const quantifiers: { prompt: string; meaning: string; answers: string[] }[] = [
  {
    prompt: "How ___ information do we have at the moment?",
    meaning: "asking about an amount",
    answers: ["much"],
  },
  {
    prompt: "Only a ___ print journalists manage to move into television.",
    meaning: "describing a small amount",
    answers: ["few"],
  },
  {
    prompt: "This magazine's got ___ of adverts in it.",
    meaning: "describing a large amount",
    answers: ["lots"],
  },
  {
    prompt: "I won ___ money on a quiz show once.",
    meaning: "describing an imprecise amount",
    answers: ["some"],
  },
  {
    prompt: "There's ___ chance of getting rich from starting a website.",
    meaning: "describing a small amount",
    answers: ["little"],
  },
  {
    prompt: "I think that ___ children's TV programmes these days are educational.",
    meaning: "describing a majority",
    answers: ["most"],
  },
  {
    prompt: "There aren't ___ opportunities for poets to get published.",
    meaning: "describing a small amount",
    answers: ["many"],
  },
];

const mcE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "The programme usually ___ on at half past eight.",
    choices: ["A looks", "B does", "C turns", "D comes"],
    answers: ["D"],
  },
  {
    prompt: "I saw the interview while I was ___ through a magazine at the hairdresser's.",
    choices: ["A clicking", "B flicking", "C picking", "D ticking"],
    answers: ["B"],
  },
  {
    prompt: "Why did you have to bring that subject ___ at dinner?",
    choices: ["A up", "B out", "C over", "D off"],
    answers: ["A"],
  },
  {
    prompt: "They mentioned it in the article but they didn't ___ into detail.",
    choices: ["A make", "B take", "C come", "D go"],
    answers: ["D"],
  },
  {
    prompt: "The tabloids completely ___ that story about Bruce Willis. It's not true at all!",
    choices: ["A stood out", "B filled in", "C made up", "D turned over"],
    answers: ["C"],
  },
  {
    prompt: "They were ___ out free tickets to the concert to everyone in the shopping centre.",
    choices: ["A handing", "B holding", "C carrying", "D bringing"],
    answers: ["A"],
  },
  {
    prompt: "We had the volume turned down, so I couldn't make ___ what they were talking about.",
    choices: ["A up", "B out", "C in", "D off"],
    answers: ["B"],
  },
];

export function Review4({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Review 4 answers?")) return;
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

  const renderInput = (
    letter: string,
    i: number,
    answers: string[],
    label: string,
    { tick = false }: { tick?: boolean } = {},
  ) => {
    const id = `${letter}-${i}-0`;
    const val = saved[id] ?? "";
    const correct = matches(val, answers);
    const active = isChecked(letter, id);
    return (
      <span className="c1-u3-input">
        {tick && (
          <button
            type="button"
            className="c1-u3-tick-button"
            aria-label={`Enter a tick for exercise ${letter}, item ${i + 1}`}
            aria-pressed={isTickValue(val)}
            onClick={() => save(id, isTickValue(val) ? "" : "✓")}
          >
            ✓
          </button>
        )}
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
    <article id="b2-r4" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> If a line is correct, put a tick (✓) next to
          the number. If there is an extra word in a line, write it next to the number. (1 mark per
          answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">Quiz Show</h3>
          <ol className="d1-workbook-list">
            {linesA.map((item, i) => (
              <li key={`A-${i}`}>
                {renderInput("A", i, item.answers, `Exercise A, item ${i + 1}`, { tick: true })}{" "}
                {rich(item.line)}
              </li>
            ))}
          </ol>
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
                  {rich(part)}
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
          <span className="d1-exercise-letter">D</span> Use the words in the box only once to
          complete the sentences in Table A. The meaning of the sentences in Table B will help you.
          There is one word you won&apos;t need. (1 mark per answer)
        </h2>
        <div className="c1-u2-bank c1-review-word-box">
          {quantifierBank.map((w, i) => (
            <span key={w}>
              {i > 0 && <i aria-hidden="true"> • </i>}
              {w}
            </span>
          ))}
        </div>
        <table className="c1-review-ab-table">
          <thead>
            <tr>
              <th scope="col">Table A</th>
              <th scope="col">Table B</th>
            </tr>
          </thead>
          <tbody>
            {quantifiers.map((item, i) => (
              <tr key={`D-${i}`}>
                <td>
                  <strong className="c1-review-ab-num">{i + 28}</strong>{" "}
                  {item.prompt.split("___").map((part, j, parts) => (
                    <span key={j}>
                      {part}
                      {j < parts.length - 1 &&
                        renderInput("D", i, item.answers, `Exercise D, item ${i + 28}`)}
                    </span>
                  ))}
                </td>
                <td>{item.meaning}</td>
              </tr>
            ))}
          </tbody>
        </table>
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
