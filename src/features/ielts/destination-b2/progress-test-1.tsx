"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:progress-test-1";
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

const passageA =
  "The development of writing [[1]] a huge difference to the world and we might see it as the beginning of the [[2]] . Pieces of pottery with marks on that are probably numbers have been [[3]] in China that date from around 4000 BC. Hieroglyphics and other forms of 'picture writing' developed in the [[4]] around Mesopotamia (modern-day Iraq), where the [[5]] Sumerian civilization was based, from around 3300 BC onwards. However, the first [[6]] alphabet was used by the Phoenicians around 1050 BC. Their alphabet had 22 letters and it is [[7]] that it lasted for 1000 years. The first two signs were called 'aleph' and 'beth', which in Greek became 'alpha' and 'beta', which gave us the [[8]] word 'alphabet'. The modern European alphabet is based on the Greek and [[9]] to other European countries under the Romans. A number of changes took [[10]] as time [[11]] . The Romans added the letter G, and the letters J and V were [[12]] to people in Shakespeare's time.\n\nIf we [[13]] the history of punctuation, we also find some interesting facts. The Romans used to write *quaesto* at the end of a sentence in [[14]] to show that it was a question. They started to write *Qo* in [[15]] of the whole word, and then put the *Q* above the *o*. In the end, that became the question mark '?'.";

const mcA: { choices: string[]; answers: string[] }[] = [
  { choices: ["A did", "B had", "C made", "D took"], answers: ["C"] },
  { choices: ["A media", "B bulletin", "C programme", "D journalism"], answers: ["A"] },
  { choices: ["A invented", "B displayed", "C discovered", "D appeared"], answers: ["C"] },
  { choices: ["A distance", "B area", "C length", "D earth"], answers: ["B"] },
  { choices: ["A antique", "B old-fashioned", "C ancient", "D dated"], answers: ["C"] },
  { choices: ["A true", "B accurate", "C exact", "D precise"], answers: ["A"] },
  { choices: ["A observed", "B measured", "C counted", "D estimated"], answers: ["D"] },
  { choices: ["A new", "B trendy", "C modern", "D fashionable"], answers: ["C"] },
  { choices: ["A spread", "B appeared", "C was", "D occurred"], answers: ["A"] },
  { choices: ["A place", "B part", "C control", "D account"], answers: ["A"] },
  { choices: ["A spent", "B passed", "C went", "D developed"], answers: ["B"] },
  { choices: ["A infamous", "B unpopular", "C unknown", "D hidden"], answers: ["C"] },
  { choices: ["A look into", "B bring on", "C make off", "D hold up"], answers: ["A"] },
  { choices: ["A turn", "B fact", "C order", "D intention"], answers: ["C"] },
  { choices: ["A position", "B space", "C spot", "D place"], answers: ["D"] },
];

const mcB: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "I was disappointed that the restaurant had ___ flowers on the table.",
    choices: ["A false", "B untrue", "C artificial", "D forged"],
    answers: ["C"],
  },
  {
    prompt: "Sarah and Michael's ___ seems to make both of them unhappy.",
    choices: ["A connection", "B bond", "C relationship", "D link"],
    answers: ["C"],
  },
  {
    prompt: "Anybody found stealing from this shop will be ___.",
    choices: ["A prosecuted", "B persuaded", "C provoked", "D persecuted"],
    answers: ["A"],
  },
  {
    prompt: "Grace thinks she's very ___, but I don't think many people like her, really.",
    choices: ["A famous", "B known", "C recognisable", "D popular"],
    answers: ["D"],
  },
  {
    prompt: "I glanced at the newspaper and saw that the ___ said 'President Resigns'.",
    choices: ["A headline", "B subtitle", "C heading", "D chapter"],
    answers: ["A"],
  },
  {
    prompt: "If our flight is delayed, will we ___ our connection in Los Angeles?",
    choices: ["A drop", "B miss", "C lose", "D lack"],
    answers: ["B"],
  },
  {
    prompt: "The doctor told Bill that he needed ___ on his arm.",
    choices: ["A operation", "B surgery", "C remedy", "D cure"],
    answers: ["B"],
  },
  {
    prompt: "The judge looked at the ___ and reminded him that he had to tell the whole truth.",
    choices: ["A bystander", "B onlooker", "C witness", "D viewer"],
    answers: ["C"],
  },
  {
    prompt: "I think my favourite ___ is probably table tennis.",
    choices: ["A athletics", "B exercise", "C sport", "D gym"],
    answers: ["C"],
  },
  {
    prompt: "The actor, Michael Read, was today ___ with robbery.",
    choices: ["A charged", "B accused", "C arrested", "D suspected"],
    answers: ["A"],
  },
];

const openClozeC: { answers: string[] }[] = [
  { answers: ["the"] },
  { answers: ["If"] },
  { answers: ["can"] },
  { answers: ["taking"] },
  { answers: ["long"] },
  { answers: ["much"] },
  { answers: ["even"] },
  { answers: ["should", "must"] },
  { answers: ["between"] },
  { answers: ["a"] },
  { answers: ["learning", "finding"] },
  { answers: ["than"] },
  { answers: ["in"] },
  { answers: ["will"] },
  { answers: ["better"] },
];

const passageC =
  "Many people look up at [[1]] night sky and become fascinated by the wonders of the universe. [[2]] that sounds like you, then perhaps it's time you got your own telescope. Astronomy [[3]] be a great hobby and we've provided this simple guide for those of you thinking of [[4]] it up.\n\n**What if I don't have much money?**\nTry a pair of binoculars. You can still see a lot, as [[5]] as you don't expect to see so [[6]] detail. Explore the Moon and the stars – and who knows? You might [[7]] discover a comet! Remember, though, that you [[8]] never look at the Sun directly through binoculars or a telescope.\n\n**What kind of telescope do I need?**\nDepending on what you want to do, you need to choose [[9]] a refracting and a reflecting telescope. A refracting telescope (with two glass lenses) is [[10]] great way of quickly [[11]] your way around the heavens. As well as more stars [[12]] you can imagine, there are the planets to explore! You should have no difficulty [[13]] finding Mars and even Saturn, with its fantastic rings. If you want to really explore the universe, then you [[14]] need a reflecting telescope (with a mirror). These telescopes are much [[15]] at collecting light and allow you to see things in amazing detail!\n\nWhatever you decide, welcome to the wonderful world of astronomy!";

const mcD: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "I think the discussion has gone on ___ and we should make a decision.",
    choices: ["A enough long", "B such long", "C long enough", "D so long"],
    answers: ["C"],
  },
  {
    prompt: "'Did you call John?'\n'No, because I ___ go out. I'll try him later today.'",
    choices: ["A had to", "B must", "C might", "D need"],
    answers: ["A"],
  },
  {
    prompt:
      "There ___ be a lot more open space around here before they built the new underground station.",
    choices: ["A would", "B used to", "C used", "D got used to"],
    answers: ["B"],
  },
  {
    prompt: "If you hadn't lost the pieces, we ___ a game of chess.",
    choices: ["A couldn't have had", "B can't have", "C may have", "D could have"],
    answers: ["D"],
  },
  {
    prompt:
      "'Why are you taking your PlayStation games?'\n'Oh, just ___ Tommy wants to borrow them.'",
    choices: ["A as long as", "B in case", "C provided that", "D unless"],
    answers: ["B"],
  },
  {
    prompt: "I suppose we really ___ to book our ferry tickets in advance.",
    choices: ["A should", "B can", "C must", "D ought"],
    answers: ["D"],
  },
  {
    prompt:
      "I'm afraid we've run out of ___ this week, so we'll see you at the same time tomorrow for *It's Worth a Million!*",
    choices: ["A the time", "B some time", "C time", "D a time"],
    answers: ["C"],
  },
  {
    prompt: "The man might have got away with the crime if the policeman ___ him.",
    choices: ["A wasn't seeing", "B hadn't seen", "C didn't see", "D wouldn't have seen"],
    answers: ["B"],
  },
  {
    prompt:
      "'I've been reading a great book.'\n'I seem to be ___ busy to find the time for reading these days.'",
    choices: ["A so", "B too", "C such", "D enough"],
    answers: ["B"],
  },
  {
    prompt: "The hotel has a poor reputation and ___ people want to stay there.",
    choices: ["A little", "B a few", "C a little", "D few"],
    answers: ["D"],
  },
];

const matchE: { matchLeft: string; answers: string[] }[] = [
  { matchLeft: "The Pattersons have decided to pull", answers: ["F"] },
  { matchLeft: "Mr Greene seems to find it difficult to get", answers: ["H"] },
  { matchLeft: "We haven't made a final decision, but we've narrowed it", answers: ["A"] },
  { matchLeft: "Dad thought it might be a good idea to look", answers: ["B"] },
  { matchLeft: "It seems that Matt has fallen", answers: ["D"] },
  { matchLeft: "I think it was Bob who came", answers: ["C"] },
  { matchLeft: "The holiday started okay and then turned", answers: ["G"] },
];

const matchOptionsE = [
  "A down to France or Spain for this summer's holiday.",
  "B up the train times on the Internet.",
  "C up with the idea of going to Poland.",
  "D out with Dave over their holiday plans.",
  "E on with our holiday as if nothing had happened.",
  "F out of our trip together because Angie's got a fever.",
  "G into a bit of a nightmare when our luggage got lost.",
  "H on with people from other countries.",
];

const transformsF: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "I lost my keys once before this month.\n**second**",
    prompt: "This is the ___ my keys this month.",
    answers: ["second time I have lost", "second time I've lost"],
  },
  {
    stem: "I started playing squash six years ago.\n**for**",
    prompt: "I ___ six years.",
    answers: ["have been playing squash for"],
  },
  {
    stem: "I can't wait until I'm old enough to go to a match on my own.\n**forward**",
    prompt: "I'm really ___ old enough to go to a match on my own.",
    answers: ["looking forward to being"],
  },
  {
    stem: "Accidents are often caused by careless driving.\n**results**",
    prompt: "Careless driving ___ accidents.",
    answers: ["often results in"],
  },
  {
    stem: "It's a waste of time denying that you did it when we've got proof.\n**point**",
    prompt: "There ___ that you did it when we've got proof.",
    // Key scan OCR often reads "not"; printed idiom is "no point".
    answers: ["is no point (in) denying", "is no point denying", "is not point (in) denying"],
  },
  {
    stem: "Don't you wish you could travel into space?\n**able**",
    prompt: "Wouldn't you love ___ into space?",
    answers: ["to be able to travel"],
  },
  {
    stem: "I called the travel agent to check that I had the right timetable.\n**make**",
    prompt: "I called the travel agent to ___ I had the right timetable.",
    answers: ["make sure (that)", "make certain (that)", "make sure", "make certain"],
  },
  {
    stem: "I'm afraid you're too young to go down the water slide.\n**old**",
    prompt: "I'm afraid you ___ to go down the water slide.",
    answers: ["are not old enough", "aren't old enough"],
  },
  {
    stem: "My mum says doctors weren't so expensive in the past.\n**used**",
    prompt: "My mum says doctors ___ so expensive.",
    answers: ["never used to be", "used not to be"],
  },
];

const linesG: { line: string; answers: string[] }[] = [
  {
    line: "I had a great week at school! We were been having a media",
    answers: ["been"],
  },
  {
    line: "studies lesson when our teacher told to us that we were going",
    answers: ["to"],
  },
  {
    line: "to make a radio advert for the school! I was really keen on",
    answers: ["on"],
  },
  {
    line: "to be involved because I've always had been interested in a",
    answers: ["had"],
  },
  {
    line: "career in the television. She asked us to plan our advert in",
    answers: ["the"],
  },
  {
    line: "detail and to write a script. Most people found it out difficult",
    answers: ["out"],
  },
  {
    line: "to come up with ideas, but I didn't. I decided that I would have",
    answers: ["✓", "✔", "tick", "yes"],
  },
  {
    line: "interviews with people who were used to go to the school,",
    answers: ["were"],
  },
  {
    line: "commenting on how they had benefited them from going to that",
    answers: ["them"],
  },
  {
    line: "school. My teacher thought it was a great idea and said I should",
    answers: ["✓", "✔", "tick", "yes"],
  },
  {
    line: "to see if I could find some ex-students. I asked the head and",
    answers: ["to"],
  },
  {
    line: "she gave me a few phone numbers. When I called them and",
    answers: ["✓", "✔", "tick", "yes"],
  },
  {
    line: "explained them what I wanted to do, they were all happy to",
    answers: ["them"],
  },
  {
    line: "help. I am going to visit them with a tape recorder and record",
    answers: ["✓", "✔", "tick", "yes"],
  },
  {
    line: "that what they say. Media studies is definitely turning out to be",
    answers: ["that"],
  },
];

const wordFormationH: { cue: string; prompt: string; answers: string[] }[] = [
  {
    cue: "CRIME",
    prompt: "Some ___ become known for their intelligence and avoid being",
    answers: ["criminals"],
  },
  {
    cue: "RIDICULE",
    prompt: "caught for years. Others are just so stupid that it seems ___.",
    answers: ["ridiculous"],
  },
  {
    cue: "ROB",
    prompt: "Take, for instance, one ___, who decided that he was feeling a",
    answers: ["robber"],
  },
  {
    cue: "COMFORT",
    prompt: "little tired half-way through burgling a house. Seeing the ___",
    answers: ["comfortable"],
  },
  {
    cue: "BELIEF",
    prompt: "bed, he decided to take a nap. It may seem ___, but he was still",
    answers: ["unbelievable"],
  },
  {
    cue: "NERVOUS",
    prompt: "asleep when the owners got home! They ___ called the police,",
    answers: ["nervously"],
  },
  {
    cue: "HUMOUR",
    prompt: "who came to arrest Sleeping Beauty right away! Another ___",
    answers: ["humorous"],
  },
  {
    cue: "SECURE",
    prompt: "story is that of the man who stole a ___ camera. He managed to",
    answers: ["security"],
  },
  {
    cue: "EQUIP",
    prompt: "steal the camera ___, but left the tape behind. It was used as",
    answers: ["equipment"],
  },
  {
    cue: "EVIDENT",
    prompt: "___ in court because, of course, it showed him taking the camera!",
    answers: ["evidence"],
  },
];

export function ProgressTest1({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Progress Test 1 answers?")) return;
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
    <article id="b2-pt1" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <h2>Progress Test 1 · Units 1–14</h2>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> Choose the correct answer. (1 mark per
          answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">THE HISTORY OF WRITING</h3>
          {passageA.split(/(\[\[\d+\]\])/g).map((part, idx) => {
            const m = part.match(/^\[\[(\d+)\]\]$/);
            if (!m) return <span key={idx}>{rich(part)}</span>;
            const i = Number(m[1]) - 1;
            return (
              <span className="c1-u3-passage-gap" key={idx}>
                ({i + 1}){" "}
                <span className="c1-u3-input">
                  <select
                    className="d1-workbook-field"
                    aria-label={`Exercise A, item ${i + 1}`}
                    value={saved[`A-${i}-0`] ?? ""}
                    onChange={(e) => save(`A-${i}-0`, e.target.value)}
                    data-result={
                      isChecked("A", `A-${i}-0`)
                        ? mcA[i].answers.includes(saved[`A-${i}-0`] ?? "")
                          ? "correct"
                          : saved[`A-${i}-0`]
                            ? "incorrect"
                            : "unanswered"
                        : undefined
                    }
                  >
                    <option value="">—</option>
                    {mcA[i].choices.map((choice) => (
                      <option key={choice} value={choice.slice(0, 1)}>
                        {choice}
                      </option>
                    ))}
                  </select>
                  {isChecked("A", `A-${i}-0`) && (
                    <AnswerFeedback
                      result={
                        mcA[i].answers.includes(saved[`A-${i}-0`] ?? "")
                          ? "correct"
                          : saved[`A-${i}-0`]
                            ? "incorrect"
                            : "unanswered"
                      }
                    />
                  )}
                  {shown.A && (
                    <span className="d1-workbook-solution">Answer: {mcA[i].answers[0]}</span>
                  )}
                </span>
              </span>
            );
          })}
        </div>
        <ol className="d1-workbook-list" start={1}>
          {mcA.map((item, i) => (
            <li key={`A-opts-${i}`}>
              <div className="c1-review-options">
                {item.choices.map((choice) => {
                  const id = `A-${i}-0`;
                  const value = choice.slice(0, 1);
                  const val = saved[id] ?? "";
                  const selected = val === value;
                  const good = item.answers.includes(value);
                  return (
                    <label key={choice}>
                      <input
                        type="radio"
                        name={`A-${i}`}
                        checked={selected}
                        onChange={() => save(id, value)}
                      />
                      <span
                        data-result={
                          isChecked("A", id) && selected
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
            </li>
          ))}
        </ol>
        {actions("A")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">B</span> Choose the correct answer. (1 mark per
          answer)
        </h2>
        {renderMc("B", mcB, 16)}
        {actions("B")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">C</span> Write one word in each gap. (1 mark per
          answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">Your first telescope</h3>
          {passageC.split(/(\[\[\d+\]\])/g).map((part, idx) => {
            const m = part.match(/^\[\[(\d+)\]\]$/);
            if (!m) return <span key={idx}>{rich(part)}</span>;
            const i = Number(m[1]) - 1;
            return (
              <span className="c1-u3-passage-gap" key={idx}>
                ({i + 26}){" "}
                {renderInput("C", i, openClozeC[i].answers, `Exercise C, item ${i + 26}`)}
              </span>
            );
          })}
        </div>
        {actions("C")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">D</span> Choose the correct answer. (1 mark per
          answer)
        </h2>
        {renderMc("D", mcD, 41)}
        {actions("D")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">E</span> Match to make sentences. There is one extra
          letter you will not use. (1 mark per answer)
        </h2>
        <ol start={51} className="d1-workbook-list c1-match-left">
          {matchE.map((item, i) => {
            const id = `E-${i}-0`;
            const val = saved[id] ?? "";
            const correct = item.answers.includes(val);
            const active = isChecked("E", id);
            return (
              <li key={id}>
                <span>{item.matchLeft} </span>
                <select
                  className="d1-workbook-field"
                  aria-label={`Exercise E, item ${i + 51}`}
                  value={val}
                  onChange={(e) => save(id, e.target.value)}
                  data-result={
                    active ? (correct ? "correct" : val ? "incorrect" : "unanswered") : undefined
                  }
                >
                  <option value="">—</option>
                  {matchOptionsE.map((opt) => (
                    <option key={opt} value={opt.slice(0, 1)}>
                      {opt.slice(0, 1)}
                    </option>
                  ))}
                </select>
                {active && (
                  <AnswerFeedback result={correct ? "correct" : val ? "incorrect" : "unanswered"} />
                )}
                {shown.E && <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>}
              </li>
            );
          })}
        </ol>
        <ul className="c1-match-options">
          {matchOptionsE.map((opt) => (
            <li key={opt}>{opt}</li>
          ))}
        </ul>
        {actions("E")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">F</span> Complete the second sentence using the word
          given, so that it has a similar meaning to the first sentence. Write between two and five
          words in each gap. (2 marks per answer)
        </h2>
        <ol start={58} className="d1-workbook-list">
          {transformsF.map((item, i) => (
            <li key={`F-${i}`}>
              <div className="c1-u5-stem" style={{ whiteSpace: "pre-line" }}>
                {rich(item.stem)}
              </div>
              {item.prompt.split("___").map((part, j, parts) => (
                <span key={j}>
                  {part}
                  {j < parts.length - 1 &&
                    renderInput("F", i, item.answers, `Exercise F, item ${i + 58}`)}
                </span>
              ))}
            </li>
          ))}
        </ol>
        {actions("F")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">G</span> If a line is correct, put a tick (✓) next to
          the number. If there is an extra word in a line, write it next to the number. (1 mark per
          answer)
        </h2>
        <h3 className="c1-u3-passage-title">Our media project</h3>
        <ol start={67} className="d1-workbook-list">
          {linesG.map((item, i) => (
            <li key={`G-${i}`}>
              {rich(item.line)}{" "}
              {renderInput("G", i, item.answers, `Exercise G, item ${i + 67}`, { tick: true })}
            </li>
          ))}
        </ol>
        <p>my favourite subject!</p>
        {actions("G")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">H</span> Use the word given in capitals at the end of
          each line to form a word that fits in the gap in the same line. (1 mark per answer)
        </h2>
        <h3 className="c1-u3-passage-title">DISHONEST AND DUMB</h3>
        <ol start={82} className="d1-workbook-list">
          {wordFormationH.map((item, i) => (
            <li key={`H-${i}`}>
              {item.prompt.split("___").map((part, j, parts) => (
                <span key={j}>
                  {part}
                  {j < parts.length - 1 &&
                    renderInput("H", i, item.answers, `Exercise H, item ${i + 82}`)}
                </span>
              ))}{" "}
              <strong>({item.cue})</strong>
            </li>
          ))}
        </ol>
        {actions("H")}
      </section>

      <p className="c1-review-total">Total mark: / 100</p>
    </article>
  );
}
