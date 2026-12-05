"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:review-9";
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

const openCloze: { answers: string[] }[] = [
  { answers: ["on"] },
  { answers: ["up"] },
  { answers: ["for"] },
  { answers: ["through"] },
  { answers: ["crossed"] },
  { answers: ["of", "in"] },
  { answers: ["over"] },
  { answers: ["made"] },
  { answers: ["had"] },
  { answers: ["on"] },
  { answers: ["on"] },
  { answers: ["in"] },
  { answers: ["made"] },
  { answers: ["learned", "learnt"] },
  { answers: ["of"] },
];

const wordFormation: { cue: string; prompt: string; answers: string[] }[] = [
  {
    cue: "CERTIFY",
    prompt: "I passed the exam, but I'm still waiting to get my ___.",
    answers: ["certificate"],
  },
  {
    cue: "REVISE",
    prompt: "Have you done any ___ for the test?",
    answers: ["revision", "revising"],
  },
  {
    cue: "ATTEND",
    prompt: "Please pay ___, Rita, when I'm explaining what your homework is.",
    answers: ["attention"],
  },
  {
    cue: "SOLVE",
    prompt: "I spent a long time on the maths problem but I still came up with the wrong ___.",
    answers: ["solution"],
  },
  {
    cue: "BEHAVE",
    prompt: "One of my classmates was suspended for a week for bad ___.",
    answers: ["behaviour"],
  },
  {
    cue: "IMPROVE",
    prompt:
      "Well, Mrs Turner, you'll be pleased to hear that Georgia has made a big ___ in geography.",
    answers: ["improvement"],
  },
  {
    cue: "LITERATE",
    prompt: "I'm hoping to study English ___ at university.",
    answers: ["literature"],
  },
];

const transformations: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "The headmaster made the pupil wait outside his door.\n**made**",
    prompt: "The pupil ___ outside the headmaster's door.",
    answers: ["was made to wait"],
  },
  {
    stem: "Please don't leave your books on my desk.\n**rather**",
    prompt: "I ___ leave your books on my desk.",
    answers: ["would rather you didn't", "would rather you did not"],
  },
  {
    stem: "I didn't understand what my teacher was trying to express so I asked her again.\n**getting**",
    prompt: "I didn't understand what my teacher ___ so I asked her again.",
    answers: ["was getting at"],
  },
  {
    stem: "Counting the words in your composition is a waste of time.\n**point**",
    prompt: "There ___ the words in your composition.",
    answers: ["is no point in counting", "is no point counting"],
  },
  {
    stem: "I just can't decide whether to go to university or not.\n**minds**",
    prompt: "I'm ___ whether to go to university or not.",
    answers: ["in two minds about", "in two minds"],
  },
  {
    stem: "My cousin has decided that he isn't going to finish his engineering course.\n**drop**",
    prompt: "My cousin has decided ___ his engineering course.",
    answers: ["to drop out of"],
  },
  {
    stem: "All Emma's teachers say that she is able to do much more.\n**capable**",
    prompt: "All Emma's teachers say that she ___ much more.",
    answers: ["is capable of doing"],
  },
  {
    stem: "I was really pleased that I managed to pass the exam.\n**succeeded**",
    prompt: "I was really pleased that I ___ the exam.",
    answers: ["succeeded in passing"],
  },
];

const mcD: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "I didn't expect our history teacher ___ us so much homework.",
    choices: ["A giving", "B give", "C to give", "D to giving"],
    answers: ["C"],
  },
  {
    prompt: "Do you remember ___ to school for the very first time?",
    choices: ["A go", "B to go", "C of going", "D going"],
    answers: ["D"],
  },
  {
    prompt:
      "I started doing my homework when I got home from school but I stopped ___ my favourite show.",
    choices: ["A watch", "B to watch", "C watching", "D from watching"],
    answers: ["B"],
  },
  {
    prompt: "Please don't forget ___ your essays during Friday's lesson.",
    choices: ["A handing in", "B to hand in", "C hand in", "D to handing in"],
    answers: ["B"],
  },
  {
    prompt: "Our teacher made the whole class ___ after the lesson because we had been so noisy.",
    choices: ["A staying", "B to stay", "C for staying", "D stay"],
    answers: ["D"],
  },
  {
    prompt:
      "'What was Derek's reaction to the accusation?' 'Well, he denied ___ anywhere near the house at the time.'",
    choices: ["A being", "B to be", "C be", "D of being"],
    answers: ["A"],
  },
];

const mcE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "I was very proud when I was told that I'd been made into a ___.",
    choices: ["A pupil", "B student", "C prefect", "D classmate"],
    answers: ["C"],
  },
  {
    prompt: "With a little hard work, I'm sure you'll ___ a lot this year.",
    choices: ["A reach", "B succeed", "C achieve", "D qualify"],
    answers: ["C"],
  },
  {
    prompt: "Who ___ you how to cook so well?",
    choices: ["A taught", "B learned", "C made", "D explained"],
    answers: ["A"],
  },
  {
    prompt: "Lee didn't do so well in the test because he hadn't ___.",
    choices: ["A written", "B studied", "C read", "D learned"],
    answers: ["B"],
  },
  {
    prompt:
      "I think you need to ___ your ideas more clearly so that the reader doesn't get confused.",
    choices: ["A dawn on", "B get on with", "C set out", "D give in"],
    answers: ["C"],
  },
  {
    prompt: "Oh, no! We've got a double maths ___ next!",
    choices: ["A subject", "B interval", "C lesson", "D task"],
    answers: ["C"],
  },
];

const passageA =
  "It may sound strange, but Ben was looking forward to the English exam. Now, don't imagine that Ben was a great student. He was always slow to catch [[1]] in class and couldn't really keep [[2]] with the other students. And he hadn't even studied [[3]] the exam. The real reason he thought he was going to sail [[4]] was that he had all the answers! Two days before, he had found a piece of paper with all the questions and answers on it on his teacher's desk. It suddenly [[5]] his mind that maybe for once he could pass the exam. 'What's the point [[6]] studying?' he asked himself. After thinking it [[7]] for a second, he [[8]] his mind up. He copied the piece of paper and his teacher [[9]] no idea what had happened. When the exam started, Ben sat down and turned the question paper over. He looked, and then looked again. It was the wrong paper! It dawned [[10]] Ben that he had copied the wrong exam paper! His teacher was looking at him, so Ben thought he'd better get [[11]] with it. He knew he would never succeed [[12]] passing the exam. Not all of it [[13]] sense to him, but he did his best. The next day, his teacher gave him his paper back and said 'Well done, Ben. Much better.' Ben couldn't believe it! He had passed with a B! He realised he had [[14]] an important lesson. With a little work, who knew what he would be capable [[15]]?";

function matchesAnswer(val: string, answers: string[]) {
  const n = norm(val);
  return answers.some((a) => {
    const cleaned = a
      .replace(/\(([^)]+)\)/g, "")
      .replace(/\s+/g, " ")
      .trim();
    if (norm(cleaned) === n) return true;
    if (norm(a) === n) return true;
    // optional parenthetical: try with the inner word included
    const withOpt = a
      .replace(/\(([^)]+)\)/g, "$1")
      .replace(/\s+/g, " ")
      .trim();
    return norm(withOpt) === n;
  });
}

export function Review9({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Review 9 answers?")) return;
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
    const correct = matchesAnswer(val, answers);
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
    <article id="b2-r9" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> Write one word in each gap. (1 mark per
          answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">The Exam</h3>
          {passageA.split(/(\[\[\d+\]\])/g).map((part, idx) => {
            const m = part.match(/^\[\[(\d+)\]\]$/);
            if (!m) return <span key={idx}>{part}</span>;
            const i = Number(m[1]) - 1;
            return (
              <span className="c1-u3-passage-gap" key={idx}>
                ({i + 1}) {renderInput("A", i, openCloze[i].answers, `Exercise A, item ${i + 1}`)}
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
        <ol start={16} className="d1-workbook-list">
          {wordFormation.map((item, i) => (
            <li key={`B-${i}`}>
              {item.prompt.split("___").map((part, j, parts) => (
                <span key={j}>
                  {part}
                  {j < parts.length - 1 &&
                    renderInput("B", i, item.answers, `Exercise B, item ${i + 16}`)}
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
        <ol start={23} className="d1-workbook-list">
          {transformations.map((item, i) => (
            <li key={`C-${i}`}>
              <div className="c1-u5-stem" style={{ whiteSpace: "pre-line" }}>
                {rich(item.stem)}
              </div>
              {item.prompt.split("___").map((part, j, parts) => (
                <span key={j}>
                  {part}
                  {j < parts.length - 1 &&
                    renderInput("C", i, item.answers, `Exercise C, item ${i + 23}`)}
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
        {renderMc("D", mcD, 31)}
        {actions("D")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">E</span> Choose the correct answer. (1 mark per
          answer)
        </h2>
        {renderMc("E", mcE, 37)}
        {actions("E")}
      </section>

      <p className="c1-review-total">Total mark: / 50</p>
    </article>
  );
}
