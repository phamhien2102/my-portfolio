"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:review-7";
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

const wordFormation: { cue: string; answers: string[] }[] = [
  { cue: "AWARE", answers: ["unaware"] },
  { cue: "EMPHASIS", answers: ["emphasise"] },
  { cue: "INJECT", answers: ["injection"] },
  { cue: "POISON", answers: ["poisonous"] },
  { cue: "COMFORT", answers: ["uncomfortable"] },
  { cue: "SURGERY", answers: ["surgeon"] },
  { cue: "TREAT", answers: ["treatment"] },
  { cue: "PRESCRIBE", answers: ["prescription"] },
  { cue: "ALLERGY", answers: ["allergic"] },
  { cue: "RECOVER", answers: ["recovery"] },
];

const transformations: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "Thankfully, Adrian doesn't need to have an operation.\n**no**",
    prompt: "Thankfully, there ___ to have an operation.",
    answers: ["is no need for Adrian"],
  },
  {
    stem: "The minister had to resign because of ill health.\n**led**",
    prompt: "Ill health ___ resignation.",
    answers: ["led to the minister's"],
  },
  {
    stem: "You won't benefit from seeing the doctor if you've just got a cold.\n**worth**",
    prompt: "It ___ the doctor if you've just got a cold.",
    answers: ["is not worth seeing", "is not worth your seeing"],
  },
  {
    stem: "I'm seeing the nutritionist at three tomorrow.\n**appointment**",
    prompt: "I've ___ the nutritionist at three tomorrow.",
    answers: [
      "made an appointment with",
      "got an appointment with",
      "made an appointment to see",
      "got an appointment to see",
    ],
  },
  {
    stem: "I don't want to be a vegan any more!\n**tired**",
    prompt: "I ___ a vegan!",
    answers: ["am tired of being"],
  },
  {
    stem: "Your arm probably won't heal before the match on Saturday.\n**unlikely**",
    prompt: "Your arm ___ heal before the match on Saturday.",
    answers: ["is unlikely to"],
  },
  {
    stem: "I wish I could do a hundred press-ups in one go.\n**able**",
    prompt: "I'd love ___ a hundred press-ups in one go.",
    answers: ["to be able to do"],
  },
  {
    stem: "Do you think I should reduce the amount of chocolate I eat?\n**on**",
    prompt: "Do you think I should ___ chocolate?",
    answers: ["cut down on"],
  },
];

const phrasalC: { prompt: string; cue: string; answers: string[] }[] = [
  {
    prompt: "Dan's ___ flu, so he can't come to work today.",
    cue: "started to suffer from",
    answers: ["come down with", "gone down with"],
  },
  {
    prompt: "It took Shirley a long time to ___ the death of her hamster.",
    cue: "recover from",
    answers: ["get over"],
  },
  {
    prompt: "Many people feel sick when they ___ after a general anaesthetic.",
    cue: "regain consciousness",
    answers: ["come round", "come to"],
  },
  {
    prompt: "It was so hot and stuffy, I nearly ___.",
    cue: "suddenly lost consciousness",
    answers: ["passed out"],
  },
  {
    prompt: "Fern's ___ a lot of weight recently.",
    cue: "gained",
    answers: ["put on"],
  },
  {
    prompt: "Disease is more likely to ___ in areas of extreme poverty.",
    cue: "suddenly start",
    answers: ["break out"],
  },
  {
    prompt: "I don't know what's been ___ my terrible headaches.",
    cue: "causing",
    answers: ["bringing on"],
  },
  {
    prompt: "My grandfather's decided to ___ red meat completely.",
    cue: "stop eating",
    answers: ["give up"],
  },
];

const mcD: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "I ___ have joined a gym but in the end I decided to exercise at home.",
    choices: ["A must", "B could", "C will", "D may"],
    answers: ["B"],
  },
  {
    prompt: "'I've been feeling under the weather recently.' 'You ___ more exercise.'",
    choices: ["A should get", "B should have got", "C would get", "D would have got"],
    answers: ["A"],
  },
  {
    prompt:
      "'It was hard work getting back from the hospital with my leg in plaster.' 'You should ___ me. I'd have picked you up.'",
    choices: ["A call", "B be calling", "C have called", "D have been calling"],
    answers: ["C"],
  },
  {
    prompt: "___ write with your left hand when you broke your arm?",
    choices: ["A Did you had to", "B Did you have to", "C Needed you to", "D Must you"],
    answers: ["B"],
  },
  {
    prompt: "You ___ have huge muscles to look good, you know!",
    choices: ["A don't have to", "B mustn't", "C can't", "D shouldn't"],
    answers: ["A"],
  },
  {
    prompt: "That ___ be Ted at the door. He's in bed with chicken pox.",
    choices: ["A hasn't to", "B oughtn't to", "C mustn't", "D can't"],
    answers: ["D"],
  },
  {
    prompt: "You must ___ thrilled when the doctor said it wasn't serious.",
    choices: ["A be", "B have been", "C be being", "D have been being"],
    answers: ["B"],
  },
  {
    prompt: "'Colin's got to stay in bed for eight weeks.' 'I'd hate to ___ do that.'",
    choices: ["A will have to", "B must", "C have to", "D will"],
    answers: ["C"],
  },
];

const mcE: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "The doctor ___ the cut on my knee and said it had completely healed up.",
    choices: ["A investigated", "B researched", "C examined", "D looked into"],
    answers: ["C"],
  },
  {
    prompt: "Dr Parker gave my mum a lovely ___ for spaghetti carbonara.",
    choices: ["A recipe", "B prescription", "C receipt", "D paper"],
    answers: ["A"],
  },
  {
    prompt: "My feet are ___. I guess my new shoes are a bit tight.",
    choices: ["A hurt", "B pain", "C ache", "D sore"],
    answers: ["D"],
  },
  {
    prompt: "I was shocked when I crashed the car, but at least I wasn't ___.",
    choices: ["A injured", "B damaged", "C broken", "D spoilt"],
    answers: ["A"],
  },
  {
    prompt: "Diana looks terribly ___. You don't think she's ill, do you?",
    choices: ["A slim", "B thin", "C slender", "D slight"],
    answers: ["B"],
  },
  {
    prompt: "Some drugs produce bad side ___.",
    choices: ["A consequences", "B products", "C results", "D effects"],
    answers: ["D"],
  },
  {
    prompt: "I was very sad when the vet said he'd have to ___ Gertie, our labrador.",
    choices: ["A put down", "B pull through", "C feel up to", "D wear off"],
    answers: ["A"],
  },
  {
    prompt: "Going on this diet has really ___ me good. I've lost weight and I feel fantastic!",
    choices: ["A made", "B taken", "C done", "D had"],
    answers: ["C"],
  },
];

const passageA =
  "Have you ever heard of scorpion fish? I was completely [[1]] they existed until I trod on one in the sea. I can't [[2]] enough how painful it was! The fish has a spike which gives you an [[3]] of a [[4]] substance. It's not dangerous, but you begin to feel extremely [[5]], and the pain just gets worse and worse. Luckily, there was a doctor on the beach — she was a [[6]] at the local hospital — and she told me what the best [[7]] was. I had to bathe my foot in warm, salty water and then apply an ammonia-based solution. After my holiday, my foot still seemed to be a little infected, so my local GP gave me a [[8]] for antibiotics. Unfortunately, it turned out I was [[9]] to them, so I came out in a red rash all over my body. It was over a week before I had made a complete [[10]].";

export function Review7({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Review 7 answers?")) return;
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
    <article id="b2-r7" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> Use the word given in capitals at the end of
          each line to form a word that fits in the gap in the same line. (1 mark per answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">SCORPION FISH</h3>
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
