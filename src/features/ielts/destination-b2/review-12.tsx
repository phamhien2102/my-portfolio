"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:review-12";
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
  { cue: "ENTERTAIN", answers: ["entertainer"] },
  { cue: "CONVERSE", answers: ["conversation"] },
  { cue: "BORE", answers: ["boredom"] },
  { cue: "PERFORM", answers: ["performances"] },
  { cue: "CURRENT", answers: ["currently"] },
  { cue: "EXCITE", answers: ["excitement"] },
  { cue: "VARY", answers: ["variety", "variation"] },
  { cue: "AMUSE", answers: ["amusing"] },
  { cue: "FAME", answers: ["famous"] },
  { cue: "ACT", answers: ["actively"] },
];

const passageA =
  "I've always wanted to be an [[1]] but never did anything about it until I lost my job last year. After a [[2]] with a friend about the [[3]] of office life, I decided not to look for another job in management, but to earn my living from giving [[4]] at events like kids' parties. So I became a clown! I'm [[5]] doing four or five parties a week and I love it! I love seeing the [[6]] on the kids' faces when I walk in the room. I try to have a lot of [[7]] in my act, so I tell jokes — most of which the kids find [[8]] — and bend balloons into funny animals, do impersonations of [[9]] people and generally keep the kids [[10]] involved for an hour or two. It's the perfect job for me!";

const transformations: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "We didn't have a birthday party for Jake; we took him to the cinema instead.\n**instead**",
    prompt: "We took Jake to the cinema for his birthday ___ a party.",
    answers: ["instead of having"],
  },
  {
    stem: "It doesn't surprise me that Sandra wants to live in Hollywood.\n**just**",
    prompt: "It ___ want to live in Hollywood.",
    answers: ["is just like Sandra to", "just like Sandra to"],
  },
  {
    stem: "I'm sure the audience will go wild when you come on stage.\n**bound**",
    prompt: "The audience ___ wild when you come on stage.",
    answers: ["is bound to go", "are bound to go"],
  },
  {
    stem: "You shouldn't take food into the theatre.\n**supposed**",
    prompt: "You ___ food into the theatre.",
    answers: ["are not supposed to take", "aren't supposed to take"],
  },
  {
    stem: "At least he said he was sorry that he'd ruined my joke!\n**apologised**",
    prompt: "At least he ___ my joke!",
    answers: ["apologised (to me) for ruining"],
  },
  {
    stem: "My parents don't mind you staying with us after the concert.\n**happy**",
    prompt: "My parents ___ stay with us after the concert.",
    answers: ["are happy for you to"],
  },
  {
    stem: "Don't tease Libby as she doesn't like it.\n**fun**",
    prompt: "Don't ___ Libby as she doesn't like it.",
    answers: ["make fun of"],
  },
  {
    stem: "That play really affected me.\n**impression**",
    prompt: "That play really ___ me.",
    answers: ["made an impression on"],
  },
];

const phrasalC: { prompt: string; cue: string; answers: string[] }[] = [
  {
    prompt: "My dad ___ during the film, as usual!",
    cue: "fell asleep",
    answers: ["dropped off"],
  },
  {
    prompt: "I felt so ___ when my parents didn't come to watch me in the school play.",
    cue: "disappointed",
    answers: ["let down"],
  },
  {
    prompt:
      "Although they're partners in a comedy act, apparently they don't ___ with each other off stage.",
    cue: "have a good relationship",
    answers: ["get along", "get on"],
  },
  {
    prompt: "Let's ___ a play at the end of term!",
    cue: "perform",
    answers: ["put on"],
  },
  {
    prompt: "Fiona ___ her mother; they both love playing board games!",
    cue: "resembles",
    answers: ["takes after"],
  },
  {
    prompt: "I told Marcie that the word 'stupid' didn't appear in the dictionary and she ___ it!",
    cue: "believed",
    answers: ["fell for"],
  },
  {
    prompt: "Laurel and Hardy will ___ as one of the greatest double acts in comedy history.",
    cue: "be remembered",
    answers: ["go down"],
  },
  {
    prompt: "You can always ___ Uncle Colin to cheer you up when you're feeling miserable.",
    cue: "trust",
    answers: ["count on", "rely on"],
  },
];

const mcD: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt:
      "............ an Oscar last year, she's now one of the most powerful movie stars in the industry.",
    choices: ["A She won", "B To win", "C The winning of", "D Having won"],
    answers: ["D"],
  },
  {
    prompt: "'Which cinema did you go to?' 'The one ............ they don't sell any popcorn!'",
    choices: ["A which", "B where", "C whom", "D who"],
    answers: ["B"],
  },
  {
    prompt: "That's the actor ............ autograph I got last year!",
    choices: ["A whose", "B who", "C who's", "D whom"],
    answers: ["A"],
  },
  {
    prompt:
      "............ to change his name by his agent, John Smith became Marvo The Magnificent overnight.",
    choices: ["A Made", "B Making", "C Having made", "D To make"],
    answers: ["A"],
  },
  {
    prompt: "The book ............ she's most famous is Dance of the Dinosaurs.",
    choices: ["A in that", "B to whom", "C for which", "D that"],
    answers: ["C"],
  },
  {
    prompt: "Lyle Lovett, ............ I last saw perform over ten years ago, is on tour again.",
    choices: ["A he who", "B to whom", "C who", "D that"],
    answers: ["C"],
  },
  {
    prompt:
      "And the song ............ by our listeners as their favourite of the week is Goodbye Baby by The Tunesmiths.",
    choices: ["A having chosen", "B chosen", "C was chosen", "D is chosen"],
    answers: ["B"],
  },
  {
    prompt:
      "'You didn't get into Harvard, did you?' 'No, and that's the reason ............ I ended up going to drama college!'",
    choices: ["A how", "B which", "C for that", "D why"],
    answers: ["D"],
  },
];

const mcE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "Could you ............ in the paper and see what's on TV tonight?",
    choices: ["A see", "B watch", "C look", "D examine"],
    answers: ["C"],
  },
  {
    prompt: "I'm reading a ............ set in Greece during the Second World War.",
    choices: ["A novel", "B fiction", "C literature", "D writing"],
    answers: ["A"],
  },
  {
    prompt: "Harry kept us ............ throughout the journey with his non-stop jokes.",
    choices: ["A enjoyed", "B entertained", "C laughed", "D pleasured"],
    answers: ["B"],
  },
  {
    prompt: "I never read ............ of films as I don't trust the critics' opinions.",
    choices: ["A reviews", "B criticisms", "C articles", "D investigations"],
    answers: ["A"],
  },
  {
    prompt: "How did your ............ go? Do you think you'll be offered the main part?",
    choices: ["A audit", "B auditorium", "C audience", "D audition"],
    answers: ["D"],
  },
  {
    prompt: "I'd love to work in show ............ . It's so glamorous!",
    choices: ["A industry", "B business", "C commerce", "D trade"],
    answers: ["B"],
  },
  {
    prompt: "Joe told me a joke today but I didn't ............ it at all.",
    choices: ["A get", "B bring", "C fetch", "D collect"],
    answers: ["A"],
  },
  {
    prompt: "I didn't like this album at first but it's really starting to ............ on me now.",
    choices: ["A grow", "B raise", "C develop", "D increase"],
    answers: ["A"],
  },
];

export function Review12({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Review 12 answers?")) return;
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
    <article id="b2-r12" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> Use the word given in capitals at the end of
          each line to form a word that fits in the gap in the same line. (1 mark per answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">My life as a clown!</h3>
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
          <span className="d1-exercise-letter">B</span> Complete the second sentence using the word
          given, so that it has a similar meaning to the first sentence. Write between two and five
          words in each gap. (1 mark per answer)
        </h2>
        <ol start={11} className="d1-workbook-list">
          {transformations.map((item, i) => (
            <li key={`B-${i}`}>
              <div className="c1-u5-stem" style={{ whiteSpace: "pre-line" }}>
                {rich(item.stem)}
              </div>
              {item.prompt.split("___").map((part, j, parts) => (
                <span key={j}>
                  {part}
                  {j < parts.length - 1 &&
                    renderInput("B", i, item.answers, `Exercise B, item ${i + 11}`)}
                </span>
              ))}
            </li>
          ))}
        </ol>
        {actions("B")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">C</span> Write a phrasal verb in the correct form to
          replace the words in bold. (2 marks per answer)
        </h2>
        <ol start={19} className="d1-workbook-list">
          {phrasalC.map((item, i) => (
            <li key={`C-${i}`}>
              {item.prompt.split("___").map((part, j, parts) => (
                <span key={j}>
                  {part}
                  {j < parts.length - 1 &&
                    renderInput("C", i, item.answers, `Exercise C, item ${i + 19}`)}
                </span>
              ))}{" "}
              <strong>({item.cue})</strong>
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
