"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:review-10";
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

function isTickValue(value: string) {
  return tickAnswers.includes(norm(value) as (typeof tickAnswers)[number]) || value === "✓";
}

function matches(val: string, answers: string[]) {
  if (answers.some((a) => tickAnswers.includes(norm(a) as (typeof tickAnswers)[number]))) {
    if (isTickValue(val)) return true;
  }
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
    line: "Forecasts might warn to us about threats posed by the weather,",
    answers: ["to"],
  },
  {
    line: "but imagine if we could take out control of the weather and",
    answers: ["out"],
  },
  {
    line: "prevent dangerous weather conditions from in the first place.",
    answers: ["from"],
  },
  {
    line: "Controlling the weather may be the biggest technological",
    answers: ["✓", "✔", "tick", "yes"],
  },
  {
    line: "challenge we face. For a long of time, scientists have dreamed",
    answers: ["of"],
  },
  {
    line: "of creating artificial clouds to bring rain to areas hit by drought,",
    answers: ["✓", "✔", "tick", "yes"],
  },
  {
    line: "but it's much harder to do than they expected that. The global",
    answers: ["that"],
  },
  {
    line: "weather system is very complicated, with each part having an",
    answers: ["✓", "✔", "tick", "yes"],
  },
  {
    line: "effect taken on all the others. The scientists may feel they are",
    answers: ["taken"],
  },
  {
    line: "wasting up their time, but success could save millions of lives.",
    answers: ["up"],
  },
];

const wordFormation: { prompt: string; cue: string; answers: string[] }[] = [
  {
    prompt: "The forecast said there was a high ___ of rain this weekend.",
    cue: "LIKELY",
    answers: ["likelihood"],
  },
  {
    prompt: "We all know that using our cars causes ___, but we still do it.",
    cue: "POLLUTE",
    answers: ["pollution"],
  },
  {
    prompt: "Forecasting the weather ___ takes a great deal of training.",
    cue: "ACCURATE",
    answers: ["accurately"],
  },
  {
    prompt: "Litter is often a problem in ___ areas.",
    cue: "RESIDENT",
    answers: ["residential"],
  },
  {
    prompt: "According to ___, we could be facing a crisis within fifty years.",
    cue: "ENVIRONMENT",
    answers: ["environmentalists"],
  },
  {
    prompt: "It was a wonderfully ___ day, so we decided to go to the beach.",
    cue: "SUN",
    answers: ["sunny"],
  },
  {
    prompt: "The giant panda is ___ because its habitat is being destroyed.",
    cue: "DANGER",
    answers: ["endangered"],
  },
  {
    prompt: "We didn't enjoy our walk because it was absolutely ___!",
    cue: "FREEZE",
    answers: ["freezing"],
  },
];

const transformations: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "Did you see the documentary about the ozone layer?\n**saw**",
    prompt: "I wonder ___ the documentary about the ozone layer.",
    answers: ["if you saw", "whether you saw"],
  },
  {
    stem: "I saw a badger for a moment before it disappeared into the woods.\n**sight**",
    prompt: "I ___ a badger before it disappeared into the woods.",
    answers: ["caught sight of"],
  },
  {
    stem: "I hope the weather gets better for our trip to the mountains this weekend.\n**up**",
    prompt: "I hope ___ for our trip to the mountains this weekend.",
    answers: ["the weather clears up", "the weather brightens up"],
  },
  {
    stem: "Did you hear that the greenhouse in the park had been demolished?\n**torn**",
    prompt: "Did you hear that they ___ the greenhouse in the park?",
    answers: ["had torn down"],
  },
  {
    stem: "Everything we do affects the environment in one way or another.\n**effect**",
    prompt: "Everything we do ___ the environment in one way or another.",
    answers: ["has an effect on"],
  },
  {
    stem: "I don't really know a lot about the work that Greenpeace does.\n**familiar**",
    prompt: "I ___ the work that Greenpeace does.",
    answers: ["am not really familiar with"],
  },
  {
    stem: "The builders have spoiled our garden.\n**mess**",
    prompt: "The builders have ___ our garden.",
    answers: ["made a mess of"],
  },
  {
    stem: "Dr Trent said the problems were caused by rubbish in the streets.\n**put**",
    prompt: "Dr Trent ___ rubbish in the streets.",
    answers: ["put the problems down to"],
  },
  {
    stem: "Most people know that wasting water causes problems.\n**aware**",
    prompt: "Most people ___ the problems caused by wasting water.",
    answers: ["are aware of"],
  },
];

const mcD: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "No one seems to care about the environment, ___?",
    choices: ["A does he", "B are they", "C is he", "D do they"],
    answers: ["D"],
  },
  {
    prompt: "Do you know where ___ a book about insects?",
    choices: ["A can I find", "B I find", "C I can find", "D do I find"],
    answers: ["C"],
  },
  {
    prompt: "The new law prevents people ___ their rubbish in certain areas.",
    choices: ["A to leave", "B from leaving", "C of leaving", "D leave"],
    answers: ["B"],
  },
  {
    prompt: "Let's walk to the shops instead of taking the car, ___?",
    choices: ["A shall we", "B don't we", "C will we", "D won't we"],
    answers: ["A"],
  },
  {
    prompt: "There isn't much point in trying to save electricity, ___?",
    choices: ["A is it", "B isn't there", "C isn't it", "D is there"],
    answers: ["D"],
  },
  {
    prompt: "Don't drop your sweet wrapper on the floor, ___?",
    choices: ["A do you", "B aren't you", "C will you", "D won't you"],
    answers: ["C"],
  },
  {
    prompt: "'I went to the exhibition at the natural history museum.' 'Oh, yes? What ___ there?'",
    choices: ["A saw you", "B you did see", "C you saw", "D did you see"],
    answers: ["D"],
  },
];

const mcE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "There's been a ___ in Germany and a village was completely destroyed.",
    choices: ["A flood", "B drizzle", "C shower", "D smog"],
    answers: ["A"],
  },
  {
    prompt: "Do you know what CFC ___?",
    choices: ["A sets in", "B does up", "C stands for", "D gets down"],
    answers: ["C"],
  },
  {
    prompt: "Dinosaurs have been ___ for millions of years.",
    choices: ["A endangered", "B extinct", "C threatened", "D disappeared"],
    answers: ["B"],
  },
  {
    prompt: "It's sunny, but there's a very cold ___ so don't forget your coat.",
    choices: ["A blowing", "B air", "C wind", "D gas"],
    answers: ["C"],
  },
  {
    prompt: "If you ask me, ___ waste is a much bigger problem than ordinary household waste.",
    choices: ["A industrial", "B business", "C working", "D employer"],
    answers: ["A"],
  },
  {
    prompt: "As towns grow, they tend to destroy the surrounding ___ areas.",
    choices: ["A urban", "B commercial", "C land", "D rural"],
    answers: ["D"],
  },
  {
    prompt:
      "Jill put her wellington boots on and, as soon as it stopped raining, went out to play in the ___.",
    choices: ["A reservoirs", "B lakes", "C puddles", "D ponds"],
    answers: ["C"],
  },
];

export function Review10({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Review 10 answers?")) return;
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
    <article id="b2-r10" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> If a line is correct, put a tick (✓) next to
          the number. If there is an extra word in a line, write it next to the number. (1 mark per
          answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">Weather control</h3>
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
