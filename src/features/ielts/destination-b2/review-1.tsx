"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:review-1";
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

const passageA = `What [[1]] the phrase 'the great British seaside' bring to mind? Most people, if asked to respond [[2]] the top of their heads, associate [[3]] on holiday to places such as Blackpool or Torquay with poor weather, old, faded attractions and a low standard of accommodation. These days, when people are more likely to go abroad to [[4]] the sights, traditional British seaside towns [[5]] suffering from an image problem. Now, finally, some of the resorts [[6]] decided to bring their images up to date in the hope that a [[7]] of direction will bring back the tourists. Many will need a lot of convincing, but those that [[8]] come will find that today's Blackpool differs quite a bit [[9]] the picture postcard past.

After years of neglect, Blackpool has to work hard to catch [[10]] with foreign destinations but that's precisely what it [[11]] doing. It's the first time so much [[12]] happened to improve the place in such a short time. A massive building project, including a new casino and indoor entertainment centre, [[13]] that rainy days are no longer a problem. And it appears [[14]] be working. As the tourists start to make [[15]] the bright lights of Blackpool once again, it seems that the great British seaside has a bright future ahead.`;

const answersA = [
  ["does"],
  ["off"],
  ["going"],
  ["see"],
  ["are"],
  ["have"],
  ["change"],
  ["do"],
  ["from"],
  ["up"],
  ["is"],
  ["has"],
  ["means"],
  ["to"],
  ["for"],
];

const itemsB: { prompt: string; answers: string[] }[] = [
  {
    prompt:
      "I've always wanted to be a travel ___ and take pictures of exotic places. (PHOTOGRAPH)",
    answers: ["photographer"],
  },
  {
    prompt: "None of us were sure which ___ to go in, so we got out the map. (DIRECT)",
    answers: ["direction"],
  },
  {
    prompt:
      "Since I was here five years ago, Delhi has changed so much that it's practically ___. (RECOGNISE)",
    answers: ["unrecognisable", "unrecognizable"],
  },
  {
    prompt:
      "Once we got to the station, I quickly looked through the ___ to see when the next train was. (TIME)",
    answers: ["timetable"],
  },
  {
    prompt: "I've got a cousin at university who is studying ___ and hopes to open a hotel. (TOUR)",
    answers: ["tourism"],
  },
  {
    prompt: "As we got closer to the Amazonian village, the ___ came out to meet us. (INHABIT)",
    answers: ["inhabitants"],
  },
  {
    prompt: "The ___ of Flight 472 from Amsterdam has been delayed by one hour. (ARRIVE)",
    answers: ["arrival"],
  },
];

const itemsC: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "As soon as we got on the plane, the pilot told us to get off again.\n**just**",
    prompt: "We ___ the plane when the pilot told us to get off again.",
    answers: ["had just got on"],
  },
  {
    stem: "We arrived in Budapest two days ago.\n**for**",
    prompt: "We ___ two days.",
    answers: ["have been in Budapest for"],
  },
  {
    stem: "I visited Paris once before.\n**second**",
    prompt: "This is the ___ Paris.",
    answers: ["second time I've visited", "second time I have visited"],
  },
  {
    stem: "I find it hard to go at the same speed as my husband on walking holidays.\n**up**",
    prompt: "I find it hard to ___ my husband on walking holidays.",
    answers: ["keep up with"],
  },
  {
    stem: "Joan has always been very fond of travelling and has been everywhere.\n**keen**",
    prompt: "Joan has always been very ___ and has been everywhere.",
    answers: ["keen on travelling"],
  },
  {
    stem: "We drove away as fast as we could, ready to begin our adventure.\n**full**",
    prompt: "We drove away ___, ready to begin our adventure.",
    answers: ["at full speed"],
  },
  {
    stem: "As the storm started, we went towards the old house.\n**direction**",
    prompt: "As the storm started, we went ___ the old house.",
    answers: ["in the direction of"],
  },
  {
    stem: "I'm sorry I didn't look at the hotel room before I booked it.\n**regret**",
    prompt: "I ___ the hotel room before I booked it.",
    answers: ["regret not looking at"],
  },
];

const itemsD: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "Our next door neighbour ___ his car every Sunday.",
    choices: ["A is washing", "B washes", "C has washed", "D is wash"],
    answers: ["B"],
  },
  {
    prompt: "Last summer, I ___ to the beach almost every day.",
    choices: ["A went", "B was going", "C have been", "D have been going"],
    answers: ["A"],
  },
  {
    prompt: "'Whose is this plane ticket on the floor?' 'Oh, it ___ to me. Thank you.'",
    choices: ["A is belonging", "B belongs", "C has belonged", "D belonged"],
    answers: ["B"],
  },
  {
    prompt: "'I'm really tired of travelling so much.' 'I thought you ___ a bit quiet.'",
    choices: ["A were seeming", "B have seemed", "C have been seeming", "D seemed"],
    answers: ["D"],
  },
  {
    prompt: "'You look thoughtful.' 'I ___ about our holiday last year.'",
    choices: ["A just think", "B had just thought", "C am just think", "D was just thinking"],
    answers: ["D"],
  },
  {
    prompt: "'You went to Chile, didn't you?' 'No, but I ___ to Peru, which is right next door.'",
    choices: ["A had gone", "B was gone", "C did go", "D was going"],
    answers: ["C"],
  },
];

const itemsE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "Three people were captured at the ___ today trying to get into the country.",
    choices: ["A line", "B equator", "C border", "D edge"],
    answers: ["C"],
  },
  {
    prompt: "There's a fantastic ___ from the top of the Empire State Building!",
    choices: ["A view", "B sight", "C appearance", "D look"],
    answers: ["A"],
  },
  {
    prompt: "Once we get to the hotel, let's just ___ quickly and then do a bit of sightseeing.",
    choices: ["A set down", "B make up", "C check in", "D turn up"],
    answers: ["C"],
  },
  {
    prompt: "I'm going to ask for directions because I think we've ___ our way.",
    choices: ["A missed", "B misplaced", "C mistaken", "D lost"],
    answers: ["D"],
  },
  {
    prompt: "We usually do go by train, even though the car ___ is a lot quicker.",
    choices: ["A travel", "B journey", "C trip", "D voyage"],
    answers: ["B"],
  },
  {
    prompt:
      "Passengers requiring a special meal during the flight should inform the airline in ___.",
    choices: ["A ahead", "B front", "C advance", "D forward"],
    answers: ["C"],
  },
];

export function Review1({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Review 1 answers?")) return;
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

  const renderGap = (letter: string, answers: string[], i: number, label: string) => {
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

  const renderPrompt = (letter: string, prompt: string, answers: string[], i: number) => {
    const parts = prompt.split("___");
    return (
      <>
        {parts.map((part, j) => (
          <span key={j}>
            {rich(part)}
            {j < parts.length - 1 &&
              renderGap(letter, answers, i, `Exercise ${letter}, item ${i + 1}`)}
          </span>
        ))}
      </>
    );
  };

  const renderMc = (
    letter: string,
    item: { prompt: string; choices: string[]; answers: string[] },
    i: number,
    start: number,
  ) => {
    const id = `${letter}-${i}-0`;
    const val = saved[id] ?? "";
    return (
      <li key={id} value={start + i}>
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
                    isChecked(letter, id) && selected ? (good ? "correct" : "incorrect") : undefined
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
        {shown[letter] && <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>}
      </li>
    );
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

  return (
    <article id="b2-r1" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <h2>Units 1 and 2 · Review 1</h2>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> Write one word in each gap. (1 mark per
          answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">THE GREAT BRITISH SEASIDE</h3>
          {passageA.split(/(\[\[\d+\]\])/g).map((part, idx) => {
            const m = part.match(/^\[\[(\d+)\]\]$/);
            if (!m) return <span key={idx}>{rich(part)}</span>;
            const i = Number(m[1]) - 1;
            return (
              <span className="c1-u3-passage-gap" key={idx}>
                ({i + 1}) {renderGap("A", answersA[i]!, i, `Exercise A, item ${i + 1}`)}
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
        <ol className="d1-workbook-list" start={16}>
          {itemsB.map((item, i) => (
            <li key={`B-${i}`}>{renderPrompt("B", item.prompt, item.answers, i)}</li>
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
        <ol className="d1-workbook-list" start={23}>
          {itemsC.map((item, i) => (
            <li key={`C-${i}`}>
              <div className="c1-u5-stem" style={{ whiteSpace: "pre-line" }}>
                {rich(item.stem)}
              </div>
              {renderPrompt("C", item.prompt, item.answers, i)}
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
        <ol className="d1-workbook-list" start={31}>
          {itemsD.map((item, i) => renderMc("D", item, i, 31))}
        </ol>
        {actions("D")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">E</span> Choose the correct answer. (1 mark per
          answer)
        </h2>
        <ol className="d1-workbook-list" start={37}>
          {itemsE.map((item, i) => renderMc("E", item, i, 37))}
        </ol>
        {actions("E")}
      </section>

      <p className="c1-review-total">Total mark: …… / 50</p>
    </article>
  );
}
