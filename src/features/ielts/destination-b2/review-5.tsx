"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:review-5";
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
  { answers: ["of", "about"] },
  { answers: ["have"] },
  { answers: ["down"] },
  { answers: ["grew"] },
  { answers: ["taken"] },
  { answers: ["get"] },
  { answers: ["make", "find"] },
  { answers: ["of"] },
  { answers: ["to"] },
  { answers: ["from"] },
  { answers: ["If"] },
  { answers: ["to"] },
  { answers: ["fall"] },
  { answers: ["take", "require"] },
  { answers: ["that"] },
];

const wordFormation: { cue: string; answers: string[]; prompt: string }[] = [
  {
    cue: "FRIEND",
    prompt: "My ___ with Harriet is one of the most important things in my life.",
    answers: ["friendship"],
  },
  {
    cue: "OBEY",
    prompt:
      "Many parents complain of their children's ___, but I think they were probably exactly the same.",
    answers: ["disobedience"],
  },
  {
    cue: "JEALOUS",
    prompt: "Don't listen to Mary – she's just ___ of you.",
    answers: ["jealous"],
  },
  {
    cue: "NERVE",
    prompt: "We all watched ___ as Mark made his speech of thanks.",
    answers: ["nervously"],
  },
  {
    cue: "ABLE",
    prompt:
      "Don't you think that we should make sure that ___ people have the same rights as everyone else?",
    answers: ["disabled"],
  },
  {
    cue: "ARGUE",
    prompt: "Terry is really ___ and is always looking for fights with other people.",
    answers: ["argumentative"],
  },
  {
    cue: "POLITE",
    prompt:
      "Hasn't anyone ever told you that it's very ___ to interrupt when other people are talking?",
    answers: ["impolite"],
  },
];

const transformations: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "I promised my mum that I would work hard this year.\n**made**",
    prompt: "I ___ that I would work hard this year.",
    answers: ["made my mum a promise"],
  },
  {
    stem: "My parents allowed me to go out even though it was very late.\n**let**",
    prompt: "My parents ___ even though it was very late.",
    answers: ["let me go out"],
  },
  {
    stem: "Margaret and I have had an argument, so we're not talking to each other.\n**out**",
    prompt: "Margaret and I ___, so we're not talking to each other.",
    answers: ["have fallen out"],
  },
  {
    stem: "Nobody approved of the new law when it was introduced.\n**approval**",
    prompt: "The new law didn't ___ when it was introduced.",
    answers: ["meet with anyone's approval"],
  },
  {
    stem: "I didn't want to have an argument, so I changed the subject.\n**mood**",
    prompt: "I wasn't ___ an argument, so I changed the subject.",
    answers: ["in the mood for"],
  },
  {
    stem: "Tina was depressed because she couldn't make friends at summer camp.\n**inability**",
    prompt: "Tina was depressed because ___ friends at summer camp.",
    answers: ["of her inability to make"],
  },
  {
    stem: "'Could you open the door for me, please?' said Simon.\n**me**",
    prompt: "Simon ___ the door for him.",
    answers: ["asked me to open"],
  },
  {
    stem: "Make sure you look after your little brother while I'm out.\n**care**",
    prompt: "Make sure you ___ your little brother while I'm out.",
    answers: ["take care of"],
  },
];

const mcD: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "If I ___ the lottery, I'd give some of the money to each member of my family.",
    choices: ["A win", "B have won", "C will win", "D won"],
    answers: ["D"],
  },
  {
    prompt: "'Did you have an argument with Francis?' 'If you had been there, you ___ the same.'",
    choices: ["A did", "B would have done", "C had done", "D will do"],
    answers: ["B"],
  },
  {
    prompt: "If you see Nina on Friday, ___ her to give me a ring.",
    choices: ["A you will tell", "B tell to", "C you would have told", "D tell"],
    answers: ["D"],
  },
  {
    prompt: "If I'd known you were coming, I ___ a cake.",
    choices: ["A would have baked", "B would bake", "C will bake", "D baked"],
    answers: ["A"],
  },
  {
    prompt: "Remind Tony about the party ___ he's forgotten.",
    choices: ["A in case", "B unless", "C provided that", "D except"],
    answers: ["A"],
  },
  {
    prompt: "'Did you have a message for Dan?' 'Tell him I'll call him on Friday if you ___ him.'",
    choices: ["A had seen", "B see", "C will see", "D saw"],
    answers: ["B"],
  },
];

const mcE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "This fascinating book covers some of the most ___ crimes of the twentieth century.",
    choices: ["A unknown", "B hidden", "C covered", "D infamous"],
    answers: ["D"],
  },
  {
    prompt: "The government should do more for ___ people.",
    choices: ["A usual", "B ordinary", "C everyday", "D typical"],
    answers: ["B"],
  },
  {
    prompt: "Ivan tells me he really ___ himself at your barbecue last week.",
    choices: ["A pleased", "B played", "C enjoyed", "D interested"],
    answers: ["C"],
  },
  {
    prompt: "I know we had an argument, but now I'd quite like to ___.",
    choices: ["A look down", "B make up", "C fall out", "D bring up"],
    answers: ["B"],
  },
  {
    prompt: "Harry and Sam both denied that the fight was their ___.",
    choices: ["A blame", "B cause", "C criticism", "D fault"],
    answers: ["D"],
  },
  {
    prompt: "The curtain went up, the ___ grew silent and the actors on stage began to speak.",
    choices: ["A crowd", "B congregation", "C jury", "D audience"],
    answers: ["D"],
  },
];

const passageA =
  "Many people dream [[1]] living in a foreign country. It can be an amazing experience for those who [[2]] the courage to leave their family and friends and settle [[3]] in a new place. However, there's one potential problem you should be aware of: culture shock. Culture shock is the feeling we get from living in a place that is so different to where we [[4]] up that we are not sure how to deal with it. Societies are organised in many different ways, and we can often be [[5]] aback by some of the things we find in foreign countries. Customs and traditions can be very different and that can sometimes make it difficult to [[6]] on with local people and to [[7]] friends. They might not approve [[8]] things you do or might object [[9]] things you say. You might even be banned [[10]] doing things in another country that are perfectly legal in your own. [[11]] you were to move to a country such as Singapore, say, you might find some of the laws very strict. There, people can be forced [[12]] pay a large fine just for dropping litter. Eventually, though, most people who live abroad [[13]] in love with their adopted country and learn to accept its differences. It does [[14]] real courage to make such a big change to your life, but many people agree [[15]] it is worth it in the end.";

export function Review5({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Review 5 answers?")) return;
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
    <article id="b2-r5" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> Write one word in each gap. (1 mark per
          answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">Culture shock</h3>
          {passageA.split(/(\[\[\d+\]\])/g).map((part, idx) => {
            const m = part.match(/^\[\[(\d+)\]\]$/);
            if (!m) return <span key={idx}>{part}</span>;
            const i = Number(m[1]) - 1;
            const item = openCloze[i];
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
          <span className="d1-exercise-letter">C</span> Complete each second sentence using the word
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
