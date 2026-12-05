"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:revision-test-3";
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
    line: "A few years ago, I was the smallest person in my class. In fact,",
    answers: ["✓", "✔", "tick", "yes"],
  },
  {
    line: "I was so much small that most of the other kids teased me.",
    answers: ["much"],
  },
  {
    line: "They would pick up on me and make jokes about me. It was",
    answers: ["up"],
  },
  {
    line: "awful! The worst thing was unless they always got away with it.",
    answers: ["unless"],
  },
  {
    line: "The teachers never told them to stop. Then, one day, my body",
    answers: ["✓", "✔", "tick", "yes"],
  },
  {
    line: "started to grow. Soon, I was the bigger than all of them and they",
    answers: ["the"],
  },
  {
    line: "all stopped teasing me. Now, if I see someone bullying someone",
    answers: ["✓", "✔", "tick", "yes"],
  },
  {
    line: "else, I would immediately tell them to stop. I explain that if they",
    answers: ["would"],
  },
  {
    line: "don't, then I will make them! They know I'm strong enough that",
    answers: ["that"],
  },
  {
    line: "to do that, so they soon change their attitude.",
    answers: ["✓", "✔", "tick", "yes"],
  },
];

const crosswordB: { prompt: string; answers: string[] }[] = [
  {
    prompt: "the noun from 'approve' (8)",
    answers: ["approval"],
  },
  {
    prompt: "see something by chance for a short time (7)",
    answers: ["glimpse"],
  },
  {
    prompt: "extremely old (7)",
    answers: ["ancient"],
  },
  {
    prompt: "a person who steals (5)",
    answers: ["thief"],
  },
  {
    prompt: "think that someone has done something (7)",
    answers: ["suspect"],
  },
  {
    prompt: "the decision of a court (7)",
    answers: ["verdict"],
  },
  {
    prompt: "the opposite of 'rude' (6)",
    answers: ["polite"],
  },
  {
    prompt: "not guilty (8)",
    answers: ["innocent"],
  },
];

const transformsC: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "If the curtain were longer, it would reach the floor.\n**enough**",
    prompt: "The curtain is ___ the floor.",
    answers: ["not long enough to reach"],
  },
  {
    stem: "You didn't send the invitation and that's why Paula didn't come.\n**if**",
    prompt: "Paula ___ you had sent the invitation.",
    answers: ["would have come if"],
  },
  {
    stem: "You might need to phone home, so take your mobile with you.\n**case**",
    prompt: "Take your mobile with you ___ to phone home.",
    answers: ["in case you need"],
  },
  {
    stem: "Wesley is so cheerful that he makes other people around him happy.\n**such**",
    prompt: "Wesley is ___ he makes other people around him happy.",
    answers: [
      "such a cheerful person (that)",
      "such a cheerful man (that)",
      "such a cheerful boy (that)",
    ],
  },
  {
    stem: "Do you agree with national service?\n**favour**",
    prompt: "Are ___ national service?",
    answers: ["you in favour of", "you in favor of"],
  },
  {
    stem: "Alan doesn't need to confirm his dentist's appointment.\n**necessary**",
    prompt: "It ___ to confirm his dentist's appointment.",
    answers: ["isn't necessary for Alan", "is not necessary for Alan"],
  },
  {
    stem: "Sasha's parents made her apologise.\n**made**",
    prompt: "Sasha ___ by her parents.",
    answers: ["was made to apologise", "was made to apologize"],
  },
  {
    stem: "I can't park here.\n**allowed**",
    prompt: "I ___ here.",
    answers: ["am not allowed to park"],
  },
];

const mcD: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "When they thought they had enough evidence, the police ___ the man with murder.",
    choices: ["A charged", "B suspected", "C arrested", "D investigated"],
    answers: ["A"],
  },
  {
    prompt: "David seems to have found a new ___ of friends.",
    choices: ["A group", "B company", "C audience", "D team"],
    answers: ["A"],
  },
  {
    prompt:
      "Can you imagine what it was like to have ___ punishment in schools, with teachers hitting pupils?",
    choices: ["A painful", "B capital", "C corporal", "D harmful"],
    answers: ["C"],
  },
  {
    prompt: "Mrs Mackenzie waited for the class to ___ before she continued.",
    choices: ["A bring up", "B settle down", "C pass away", "D bring on"],
    answers: ["B"],
  },
  {
    prompt: "The policeman ___ my details.",
    choices: ["A took in", "B made up", "C took down", "D put up with"],
    answers: ["C"],
  },
  {
    prompt: "If you do go to see Alec Smith's new play, then I'm sure you'll ___ yourself.",
    choices: ["A entertain", "B enjoy", "C cheer", "D please"],
    answers: ["B"],
  },
  {
    prompt: "It seems that the thief took ___ of the open window and got inside that way.",
    choices: ["A occasion", "B opportunity", "C chance", "D advantage"],
    answers: ["D"],
  },
  {
    prompt:
      "When they were still ___, the Beatles used to play in a club called The Cavern, in Liverpool.",
    choices: ["A unknown", "B infamous", "C hidden", "D covered"],
    answers: ["A"],
  },
];

const mcE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "Laura is about ___ me.",
    choices: [
      "A younger than two years",
      "B two years younger than",
      "C younger two years than",
      "D two years than younger",
    ],
    answers: ["B"],
  },
  {
    prompt: "If you ___ iron, it starts to get red hot and then white hot.",
    choices: ["A would heat", "B heated", "C heat", "D will heat"],
    answers: ["C"],
  },
  {
    prompt:
      "'How are you getting to Rome?'\n'It's ___ expensive for us to go by plane, so we're taking the train to Rome.'",
    choices: ["A such", "B enough", "C too", "D that"],
    answers: ["C"],
  },
  {
    prompt: "The man could have been sent to prison if the judge ___ his story.",
    choices: [
      "A wouldn't have believed",
      "B wasn't believing",
      "C wouldn't believe",
      "D hadn't believed",
    ],
    answers: ["D"],
  },
  {
    prompt: "I've got a good chance of getting the job, ___ I do okay in the interview.",
    choices: ["A unless", "B in case", "C only", "D provided"],
    answers: ["D"],
  },
  {
    prompt: "If you ___ so bad-tempered, Julie wouldn't have got annoyed with you.",
    choices: ["A haven't been", "B weren't", "C wouldn't have been", "D won't have been"],
    answers: ["B"],
  },
  {
    prompt: "The new law is ___ the old one.",
    choices: [
      "A more stricter than",
      "B the strictest than",
      "C much strictest from",
      "D much stricter than",
    ],
    answers: ["D"],
  },
  {
    prompt: "We had ___ a good time at the party that I didn't want it to end.",
    choices: ["A so", "B too", "C enough", "D such"],
    answers: ["D"],
  },
];

export function RevisionTest3({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Revision Test 3 answers?")) return;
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
    <article id="b2-rt3" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <h2>Revision Test 3 · Units 9–12</h2>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> If a line is correct, put a tick (✓) next to
          the number. If there is an extra word in a line, write it next to the number. (1 mark per
          answer)
        </h2>
        <h3 className="c1-u3-passage-title">How things change!</h3>
        <ol start={1} className="d1-workbook-list">
          {linesA.map((item, i) => (
            <li key={`A-${i}`}>
              {rich(item.line)}{" "}
              {renderInput("A", i, item.answers, `Exercise A, item ${i + 1}`, { tick: true })}
            </li>
          ))}
        </ol>
        <p>How things can change in only a few years!</p>
        {actions("A")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">B</span> Complete the crossword. (1 mark per answer)
        </h2>
        <ol start={11} className="d1-workbook-list">
          {crosswordB.map((item, i) => (
            <li key={`B-${i}`}>
              {item.prompt} {renderInput("B", i, item.answers, `Exercise B, item ${i + 11}`)}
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
