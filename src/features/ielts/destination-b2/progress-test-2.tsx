"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:progress-test-2";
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
  "It can [[1]] a long time to become successful in your chosen field, however [[2]] you are. One thing you have to be [[3]] of is that you will face criticism along the way. The world is [[4]] of people who would rather say something negative than positive. If you've made up your [[5]] to achieve a certain goal, such as writing a novel, don't let the negative criticism of others [[6]] you from reaching your target, and let constructive criticism have a positive [[7]] on your work. If someone says you're totally [[8]] in talent, ignore them. That's negative criticism. If, however, someone [[9]] you to revise your work and gives you good reasons for doing so, you should [[10]] their suggestions carefully. There are many film stars who were once out of [[11]] . There are many famous novelists who made a complete [[12]] of their first novel – or who didn't, but had to [[13]] approaching hundreds of publishers before they could get it published. Being successful does [[14]] on luck, to a certain extent. But things are more likely to [[15]] well if you persevere and stay positive.";

const mcA: { choices: string[]; answers: string[] }[] = [
  { choices: ["A be", "B have", "C take", "D do"], answers: ["C"] },
  { choices: ["A talented", "B invested", "C mixed", "D workable"], answers: ["A"] },
  { choices: ["A alert", "B clever", "C intelligent", "D aware"], answers: ["D"] },
  { choices: ["A overflowing", "B full", "C filled", "D packed"], answers: ["B"] },
  { choices: ["A mind", "B brain", "C thought", "D idea"], answers: ["A"] },
  { choices: ["A cease", "B remove", "C avoid", "D prevent"], answers: ["D"] },
  { choices: ["A outcome", "B result", "C effect", "D consequence"], answers: ["C"] },
  { choices: ["A lacking", "B short", "C missing", "D absent"], answers: ["A"] },
  { choices: ["A suggests", "B advises", "C proposes", "D explains"], answers: ["B"] },
  { choices: ["A think", "B consider", "C look round", "D take"], answers: ["B"] },
  { choices: ["A career", "B business", "C job", "D work"], answers: ["D"] },
  { choices: ["A mess", "B rubbish", "C trash", "D garbage"], answers: ["A"] },
  { choices: ["A put off", "B bank on", "C keep on", "D drop in on"], answers: ["C"] },
  { choices: ["A require", "B need", "C depend", "D trust"], answers: ["C"] },
  { choices: ["A turn out", "B come into", "C deal with", "D sail through"], answers: ["A"] },
];

const mcB: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "Ed ___ at the clock and realised he was late for the meeting.",
    choices: ["A glimpsed", "B observed", "C glanced", "D watched"],
    answers: ["C"],
  },
  {
    prompt: "What's the entrance ___ for the outdoor music festival?",
    choices: ["A ticket", "B fare", "C price", "D fee"],
    answers: ["D"],
  },
  {
    prompt: "Don't ___ the potatoes in oil; that's so unhealthy!",
    choices: ["A fry", "B boil", "C bake", "D grill"],
    answers: ["A"],
  },
  {
    prompt:
      "I want to take these jeans back because they're too small but I can't find the ___ anywhere.",
    choices: ["A recipe", "B receipt", "C receiver", "D reception"],
    answers: ["B"],
  },
  {
    prompt: "I'll pick up a ___ on the way home and then we won't have to cook.",
    choices: ["A takeaway", "B fast food", "C delivery", "D microwave"],
    answers: ["A"],
  },
  {
    prompt: "Certificates provide proof of your ___.",
    choices: ["A qualities", "B diplomas", "C qualifications", "D ambitions"],
    answers: ["C"],
  },
  {
    prompt:
      "Living on a farm in the middle of nowhere, ours is about the most ___ lifestyle you can have!",
    choices: ["A urban", "B suburban", "C rural", "D municipal"],
    answers: ["C"],
  },
  {
    prompt: "Will was made ___ three months ago and is still looking for a job.",
    choices: ["A sacked", "B fired", "C retired", "D redundant"],
    answers: ["D"],
  },
  {
    prompt: "The audience showed their ___ by giving the orchestra a standing ovation.",
    choices: ["A entertainment", "B review", "C appreciation", "D audition"],
    answers: ["C"],
  },
  {
    prompt: "I'd like to speak to the person in ___, please.",
    choices: ["A charge", "B responsibility", "C duty", "D obligation"],
    answers: ["A"],
  },
];

const openClozeC: { answers: string[] }[] = [
  { answers: ["in"] },
  { answers: ["as"] },
  { answers: ["were"] },
  { answers: ["with"] },
  { answers: ["the"] },
  { answers: ["for"] },
  { answers: ["on"] },
  { answers: ["up"] },
  { answers: ["having"] },
  { answers: ["which"] },
  { answers: ["of"] },
  { answers: ["taking"] },
  { answers: ["spite"] },
  { answers: ["there"] },
  { answers: ["At", "at"] },
];

const passageC =
  "A recent survey has shown an increase [[1]] distrust for politicians. They've always been regarded [[2]] untrustworthy, but now politicians are below estate agents and even lawyers in the public's estimations. A majority of the people who [[3]] questioned associate politicians [[4]] an inability to tell [[5]] truth. They believe they're responsible [[6]] most of the country's problems, have had a negative effect [[7]] the country's image abroad, refuse to face [[8]] to the fact that they cause more problems than they solve and never apologise for [[9]] made mistakes. The survey, [[10]] was carried out over a period of three months, also shows that politicians often give the impression [[11]] being arrogant and only [[12]] note of what the electorate believe at election time. In [[13]] of these disturbing findings, people do not believe that [[14]] is no point in voting at elections. [[15]] least politicians can take some comfort in that!";

const mcD: { prompt: string; choices: string[]; answers: string[] }[] = [
  {
    prompt: "All the flowers for the wedding ___ tomorrow.",
    choices: [
      "A will be delivering",
      "B will have delivered by",
      "C are going to deliver",
      "D are going to be delivered",
    ],
    answers: ["D"],
  },
  {
    prompt: "'Have we still got lots of time?'\n'No, ___ get a move on. We're going to be late.'",
    choices: ["A you'd rather", "B you'd better", "C you'd prefer to", "D you'd be better off"],
    answers: ["B"],
  },
  {
    prompt: "Let's order a pizza, ___ we?",
    choices: ["A should", "B will", "C shall", "D could"],
    answers: ["C"],
  },
  {
    prompt: "I wonder ___ mind watching this bag for me for a moment.",
    choices: ["A would you", "B you would", "C if would you", "D whether you would"],
    answers: ["D"],
  },
  {
    prompt: "The prime minister denied ___ anything wrong.",
    choices: ["A to do", "B having done", "C to have done", "D to be doing"],
    answers: ["B"],
  },
  {
    prompt: "The woman ___ purse I found has offered to give me a reward.",
    choices: ["A whose", "B who", "C who's", "D to whom"],
    answers: ["A"],
  },
  {
    prompt: "It's high time they ___.",
    choices: ["A are leaving", "B were leaving", "C have to leave", "D had been leaving"],
    answers: ["B"],
  },
  {
    prompt: "I wish you ___ so rude to Rosalind last night.",
    choices: ["A weren't", "B wouldn't be", "C hadn't been", "D haven't been"],
    answers: ["C"],
  },
  {
    prompt: "Despite ___ president, she felt totally powerless.",
    choices: ["A being", "B she was", "C of having been", "D to be"],
    answers: ["A"],
  },
  {
    prompt: "We ___ today and I got into trouble because I hadn't done it.",
    choices: [
      "A had checked our homework",
      "B had our homework checked",
      "C were checked our homework",
      "D have checking our homework",
    ],
    answers: ["B"],
  },
];

const matchE: { matchLeft: string; answers: string[] }[] = [
  { matchLeft: "When we can afford it, we're going to do", answers: ["D"] },
  { matchLeft: "Jason's thinking of dropping", answers: ["E"] },
  { matchLeft: "When the factory closed", answers: ["H"] },
  { matchLeft: "They should do away", answers: ["C"] },
  { matchLeft: "Let me take you out to dinner to make", answers: ["B"] },
  { matchLeft: "I never wanted a mortgage but I'm coming", answers: ["A"] },
  { matchLeft: "Cynthia's decided to set", answers: ["G"] },
];

const matchOptionsE = [
  "A round to the idea now.",
  "B up for forgetting your birthday.",
  "C with cheque books now that everyone has a credit card.",
  "D up the attic and turn it into a spare bedroom.",
  "E out of college and getting a job.",
  "F out a number of different products in the next few months.",
  "G up a small business producing temporary tattoos.",
  "H down, hundreds of workers lost their jobs.",
];

const transformsF: { stem: string; prompt: string; answers: string[] }[] = [
  {
    stem: "I don't think George has the ability to climb right to the top of that mountain!\n**capable**",
    prompt: "I don't think George ___ right to the top of that mountain!",
    answers: ["is capable of climbing"],
  },
  {
    stem: "Joanne, do you know anything about Chaos Theory?\n**familiar**",
    prompt: "Joanne, ___ Chaos Theory?",
    answers: ["are you familiar with"],
  },
  {
    stem: "You shouldn't have bought presents for all of us.\n**expense**",
    prompt: "You shouldn't have ___ buying presents for all of us.",
    answers: ["gone to the expense of"],
  },
  {
    stem: "Charles often phones up TV stations to complain about programmes.\n**tendency**",
    prompt: "Charles ___ up TV stations to complain about programmes.",
    answers: ["has a tendency to phone"],
  },
  {
    stem: "Alice seemed tired to me.\n**impression**",
    prompt: "Alice ___ she was tired.",
    answers: ["gave me the impression that", "gave me the impression"],
  },
  {
    stem: "Taking out a private pension scheme will benefit you.\n**interest**",
    prompt: "It is ___ out a private pension scheme.",
    answers: ["in your interest to take"],
  },
  {
    stem: "I understand what Gary was saying but I don't agree with him.\n**point**",
    prompt: "I can ___ but I don't agree with him.",
    answers: ["see Gary's point"],
  },
  {
    stem: "They won't allow passengers to get off the train at the next station.\n**prevent**",
    prompt: "They're going ___ off the train at the next station.",
    answers: ["to prevent passengers from getting"],
  },
  {
    stem: "I want you to try really hard to pass this exam!\n**effort**",
    prompt: "I want you to ___ to pass this exam!",
    answers: ["make a real effort", "really make an effort"],
  },
];

const linesG: { line: string; answers: string[] }[] = [
  {
    line: "It is often been said that the secret of good comedy is timing.",
    answers: ["been"],
  },
  {
    line: "As a comedian myself, I know that's not true. The secret",
    answers: ["✓", "✔", "tick", "yes"],
  },
  {
    line: "of good comedy is to be funny! I was told that a joke the other",
    answers: ["that"],
  },
  {
    line: "day about a man whose his dog has no nose. When asked how",
    answers: ["his"],
  },
  {
    line: "it smells, the man replies 'Terrible!'. The problem here is",
    answers: ["✓", "✔", "tick", "yes"],
  },
  {
    line: "that, despite of the joke having a fairly clever punchline,",
    answers: ["of"],
  },
  {
    line: "no one finds it a funny. However good your timing is, you",
    answers: ["a"],
  },
  {
    line: "can't make out people laugh at that joke. I get my friends to",
    answers: ["out"],
  },
  {
    line: "tell to me jokes all the time. If I've never heard them before,",
    answers: ["to"],
  },
  {
    line: "and if they make me laugh it out loud, I might consider",
    answers: ["it"],
  },
  {
    line: "using them in my comedy act. I am like jokes that rely on",
    answers: ["am"],
  },
  {
    line: "word play (even though the joke was about the noseless dog",
    answers: ["was"],
  },
  {
    line: "is rubbish!). 'My mum's from Cuba and my dad's from",
    answers: ["✓", "✔", "tick", "yes"],
  },
  {
    line: "Iceland so I guess that makes me up an ice cube.' Now",
    answers: ["up"],
  },
  {
    line: "that's a classic joke however you tell it. Comedy is made not",
    answers: ["made"],
  },
];

const wordFormationH: { cue: string; prompt: string; answers: string[] }[] = [
  {
    cue: "SAY",
    prompt: "There is a well-known ___, 'School days are the best days",
    answers: ["saying"],
  },
  {
    cue: "STUDY",
    prompt: "of your life.' No ___ at school ever believes it though, and",
    answers: ["student"],
  },
  {
    cue: "FINANCE",
    prompt:
      "by the time you realise it's true, it's too late! It's when you're worried about your ___ situation and are beginning to hate the",
    answers: ["financial"],
  },
  {
    cue: "BORE",
    prompt: "___ of working in an office or factory every day that you",
    answers: ["boredom"],
  },
  {
    cue: "EXCITE",
    prompt: "look back fondly on the ___ times you had at school. When",
    answers: ["exciting"],
  },
  {
    cue: "ATTEND",
    prompt:
      "you're still at school you often focus on the negatives, like having to pay ___ during a tedious chemistry lesson, being punished",
    answers: ["attention"],
  },
  {
    cue: "BEHAVE",
    prompt: "for bad ___ (when you didn't do anything wrong anyway)",
    answers: ["behaviour", "behavior"],
  },
  {
    cue: "HELP",
    prompt: "or feeling ___ in an exam because you don't know any of the",
    answers: ["helpless"],
  },
  {
    cue: "UNDERSTAND",
    prompt: "answers (and, in fact, had completely ___ the questions too!).",
    answers: ["misunderstood"],
  },
  {
    cue: "ACCEPT",
    prompt: "But it's quite ___ to complain about things and then have",
    answers: ["acceptable"],
  },
];

export function ProgressTest2({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Progress Test 2 answers?")) return;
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
    <article id="b2-pt2" className="c1-overview c1-u2-practice c1-u3-practice c1-review">
      <h2>Progress Test 2 · Units 15–28</h2>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">A</span> Choose the correct answer. (1 mark per
          answer)
        </h2>
        <div className="c1-u2-passage c1-u3-passage">
          <h3 className="c1-u3-passage-title">Criticism</h3>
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
          <h3 className="c1-u3-passage-title">Lack of faith in politicians</h3>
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
        <h3 className="c1-u3-passage-title">The secret of comedy</h3>
        <ol start={67} className="d1-workbook-list">
          {linesG.map((item, i) => (
            <li key={`G-${i}`}>
              {rich(item.line)}{" "}
              {renderInput("G", i, item.answers, `Exercise G, item ${i + 67}`, { tick: true })}
            </li>
          ))}
        </ol>
        <p>just to do with timing!</p>
        {actions("G")}
      </section>

      <section className="d1-workbook-exercise">
        <h2>
          <span className="d1-exercise-letter">H</span> Use the word given in capitals at the end of
          each line to form a word that fits in the gap in the same line. (1 mark per answer)
        </h2>
        <h3 className="c1-u3-passage-title">Memories and reality</h3>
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
        <p>great memories afterwards. Just have a good time at the time as well!</p>
        {actions("H")}
      </section>

      <p className="c1-review-total">Total mark: / 100</p>
    </article>
  );
}
