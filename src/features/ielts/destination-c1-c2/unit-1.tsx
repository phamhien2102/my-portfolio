"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import exercises from "./unit-1-exercises.json";
import { Unit1Overview } from "./unit-1-overview";
import { conversation, verbBank } from "./unit-1-conversation";
import { pairVerbBank, verbPairs } from "./unit-1-pairs";
import { corrections } from "./unit-1-corrections";
import { perfectChoiceItems, perfectChoiceLabels } from "./unit-1-perfect-choices";
import { perfectFormItems, perfectWordBank, perfectWordItems } from "./unit-1-perfect-exercises";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "./course.css";

const key = "destination-c1-c2:unit-1";
const signal = "destination-c1-c2:answers";
const empty = () => "{}";
function read() {
  try {
    return localStorage.getItem(key) ?? "{}";
  } catch {
    return "{}";
  }
}
function subscribe(update: () => void) {
  window.addEventListener(signal, update);
  window.addEventListener("storage", update);
  return () => {
    window.removeEventListener(signal, update);
    window.removeEventListener("storage", update);
  };
}
const keys: Record<string, string[]> = {
  A: [
    "is doing",
    "don't see",
    "doesn't",
    "get",
    "are getting",
    "go",
    "turn",
    "does",
    "float",
    "are getting",
    "doesn't eat",
    "aren't listening",
    "walks",
    "Are",
    "phoning",
    "Do",
    "order",
    "are walking",
    "spots",
    "has",
    "scores",
    "GIVES",
    "is always telling",
    "doesn't wear",
    "does wear|wears",
  ],
  B: [
    "always",
    "present",
    "moment",
    "being",
    "rarely",
    "every",
    "most|much|some",
    "never",
    "time",
    "right",
    "time",
    "days",
    "whenever|when|if",
    "for",
    "It|That",
  ],
  C: [
    "are you doing",
    "I'm just doing",
    "How's it going",
    "it's going well",
    "I'm looking",
    "I'm contacting",
    "mum drives",
    "she says",
    "it doesn't",
    "she doesn't need",
    "What's happening",
    "Do you have",
    "I don't even have",
    "I'm not really working",
    "I'm trying",
    "don't you do",
    "I don't like",
    "that focuses",
    "That sounds",
    "Do you think",
  ],
  D: [
    "means",
    "only costs",
    "doesn't matter",
    "I'm ringing",
    "I recognise",
    "does the nut cake contain",
    "I really don't agree",
    "aren't you playing",
    "doesn't concern",
    "resemble",
    "you're not watching",
    "does not exist",
    "includes",
    "We're having",
    "involves",
  ],
  E: [
    "am looking",
    "looks",
    "do",
    "feel",
    "doesn't feel|isn't feeling",
    "are considering",
    "do",
    "consider",
    "are having",
    "Do",
    "have",
    "appeals",
    "are appealing",
    "doesn't smell",
    "are",
    "smelling",
    "am depending",
    "depends",
    "is",
    "are being|are",
    "do",
    "think",
    "is thinking",
    "is seeing",
    "see",
  ],
  F: [
    "has been",
    "written",
    "haven't",
    "I've",
    "broken",
    "come",
    "haven't you told",
    "has lived|has been living",
  ],
  G: [
    "filled",
    "been following",
    "caught",
    "seen",
    "heard",
    "been thinking",
    "been driving",
    "been standing",
    "worked|been working",
  ],
  H: [
    "I've sent off",
    "you've ever eaten",
    "We've been waiting",
    "have you been",
    "Have you just received",
    "we haven't got",
    "We've been expecting",
    "they haven't shown up",
    "I've been drawing up",
    "I haven't got",
    "Have you had",
    "mum's been meaning",
  ],
  I: [
    "just",
    "recently",
    "since",
    "already",
    "so",
    "until",
    "already|just",
    "for",
    "already",
    "ever",
    "yet",
    "before",
    "since",
    "still",
    "for",
    "just",
    "yet",
  ],
  J: [
    "have",
    "Since",
    "been",
    "meant|involved",
    "led",
    "not",
    "do",
    "is",
    "appears|seems",
    "are",
    "There",
    "does",
    "becoming",
    "are",
    "has",
  ],
};
const choiceOptions: Record<string, string[][]> = {
  D: [
    ["means", "is meaning"],
    ["only costs", "is only costing"],
    ["doesn’t matter", "isn’t mattering"],
    ["I ring", "I’m ringing"],
    ["I recognise", "I’m recognising"],
    ["does the nut cake contain", "is the nut cake containing"],
    ["I really don’t agree", "I’m really not agreeing"],
    ["don’t you play", "aren’t you playing"],
    ["doesn’t concern", "isn’t concerning"],
    ["resemble", "are resembling"],
    ["you’re not watching", "you don’t watch"],
    ["does not exist", "is not existing"],
    ["includes", "is including"],
    ["We’re having", "We have"],
    ["involves", "is involving"],
  ],
  G: [
    ["They’ve filled", "They’ve been filling"],
    ["Have you followed", "Have you been following"],
    ["they’ve just caught", "they’ve just been catching"],
    ["We’ve seen", "We’ve been seeing"],
    ["I’ve heard", "I’ve been hearing"],
    ["have thought", "have been thinking"],
    ["we’ve only driven", "we’ve only been driving"],
    ["I’ve stood", "I’ve been standing"],
    ["Has Jan worked", "Has Jan been working"],
  ],
};
const normal = (s: string) => s.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
function renderPrompt(
  text: string,
  letter: string,
  answers: Record<string, string>,
  set: (id: string, v: string) => void,
  checked: Record<string, string | null> | null,
  reveal: boolean,
) {
  if (letter === "D") {
    const lines = text.split(/\n(?=(?:\d+|1 \d)\s)/);
    return lines.map((line, index) => {
      const options = choiceOptions.D[index];
      const source = line.replaceAll("’", "'");
      const first = options[0].replaceAll("’", "'");
      const second = options[1].replaceAll("’", "'");
      const start = source.indexOf(first);
      const secondStart = source.indexOf(second, start + first.length);
      const id = `D-${index}`;
      const selected = answers[id] ?? "";
      const expected = keys.D[index];
      const isChecked = checked !== null && checked[id] !== null && checked[id] === answers[id];
      const correct =
        Boolean(selected) &&
        expected.split("|").some((value) => normal(value) === normal(selected));
      const result = isChecked
        ? correct
          ? "correct"
          : selected
            ? "incorrect"
            : "unanswered"
        : undefined;

      if (start < 0 || secondStart < 0) return <p key={id}>{line}</p>;

      return (
        <p className="c1-inline-choice" key={id}>
          {source.slice(0, start)}
          <span
            className="c1-inline-options"
            role="radiogroup"
            aria-label={`Exercise D, question ${index + 1}`}
            data-result={result}
          >
            {options.map((option) => (
              <label className="d1-word-choice" key={option}>
                <input
                  type="radio"
                  name={id}
                  value={option}
                  checked={selected === option}
                  onChange={() => set(id, option)}
                />
                <span data-result={selected === option ? result : undefined}>{option}</span>
              </label>
            ))}
          </span>
          {source.slice(secondStart + second.length)}
          <AnswerFeedback result={result} solution={reveal ? `Answer: ${expected}` : undefined} />
        </p>
      );
    });
  }
  if (letter === "G") {
    function choice(index: number) {
      const id = "G-" + index;
      const options = choiceOptions.G[index];
      const selected = answers[id] ?? "";
      const picked = selected.split(" | ").filter(Boolean);
      const both = index === 8;
      const expected = keys.G[index];
      const correct = both
        ? options.every((option) => picked.includes(option))
        : Boolean(selected) &&
          expected.split("|").some((value) => normal(selected).includes(normal(value)));
      const checkedNow = checked !== null && checked[id] !== null && checked[id] === answers[id];
      const result = checkedNow
        ? correct
          ? "correct"
          : selected
            ? "incorrect"
            : "unanswered"
        : undefined;
      return (
        <span key={index} className="c1-inline-answer">
          <span
            className="c1-inline-options"
            role="group"
            aria-label={"Exercise G, choice " + (index + 1)}
            data-result={result}
          >
            {options.map((option, optionIndex) => (
              <label className="d1-word-choice" key={option}>
                <input
                  type={both ? "checkbox" : "radio"}
                  name={id}
                  checked={both ? picked.includes(option) : selected === option}
                  onChange={() => {
                    if (!both) return set(id, option);
                    set(
                      id,
                      picked.includes(option)
                        ? picked.filter((value) => value !== option).join(" | ")
                        : [...picked, option].join(" | "),
                    );
                  }}
                />
                <span
                  data-result={
                    (both ? picked.includes(option) : selected === option) ? result : undefined
                  }
                >
                  {perfectChoiceLabels[index][optionIndex]}
                </span>
              </label>
            ))}
          </span>
          <AnswerFeedback
            result={result}
            solution={reveal ? "Answer: " + expected.replaceAll("|", " / ") : undefined}
          />
        </span>
      );
    }
    return (
      <ol className="c1-perfect-choices">
        {perfectChoiceItems.map((parts, index) => (
          <li key={index}>
            {parts.map((part) => (typeof part === "number" ? choice(part) : part))}
          </li>
        ))}
      </ol>
    );
  }
  function fields(fragment: string, startIndex: number) {
    return fragment.split(/_{4,}/).map((part, localIndex, all) => {
      if (localIndex === all.length - 1) return <span key={localIndex}>{part}</span>;
      const index = startIndex + localIndex;
      const id = letter + "-" + index;
      const expected = keys[letter]?.[index] ?? "";
      const correct = expected
        .split("|")
        .some((value) => normal(value) === normal(answers[id] ?? ""));
      return (
        <span key={index}>
          {part}
          <input
            aria-label={`Exercise ${letter} answer ${index + 1}`}
            value={answers[id] ?? ""}
            onChange={(e) => set(id, e.target.value)}
            autoComplete="off"
            spellCheck={false}
            className="d1-workbook-field"
            data-result={
              checked && checked[id] === answers[id]
                ? correct
                  ? "correct"
                  : answers[id]?.trim()
                    ? "incorrect"
                    : "unanswered"
                : undefined
            }
          />
          <AnswerFeedback
            result={
              checked && checked[id] === answers[id]
                ? correct
                  ? "correct"
                  : answers[id]?.trim()
                    ? "incorrect"
                    : "unanswered"
                : undefined
            }
            solution={reveal ? `Answer: ${expected.replaceAll("|", " / ")}` : undefined}
          />
        </span>
      );
    });
  }
  if (letter === "C") {
    let answerIndex = 0;
    return (
      <>
        <div className="d1-workbook-bank c1-verb-bank">{verbBank}</div>
        <div className="c1-mail" aria-label="Sandy and George's messages">
          <div className="c1-mail-toolbar" aria-hidden="true">
            <span>● ● ●</span>
            <strong>New message</strong>
            <span>Search Mailbox</span>
          </div>
          <div className="c1-mail-head" aria-hidden="true">
            <span>From</span>
            <span>Subject</span>
            <span>Mailbox</span>
          </div>
          <div className="c1-mail-body">
            {conversation.map(([speaker, message], index) => {
              const current = answerIndex;
              answerIndex += (message.match(/_{4,}/g) ?? []).length;
              return (
                <p className="c1-mail-line" key={index}>
                  <strong>{speaker}:</strong>
                  <span>{fields(message, current)}</span>
                </p>
              );
            })}
          </div>
        </div>
      </>
    );
  }
  if (letter === "E") {
    let answerIndex = 0;
    return (
      <>
        <div className="d1-workbook-bank c1-verb-bank">{pairVerbBank}</div>
        <ol className="c1-pairs">
          {verbPairs.map(([first, second], index) => {
            const firstIndex = answerIndex;
            answerIndex += (first.match(/_{4,}/g) ?? []).length;
            const secondIndex = answerIndex;
            answerIndex += (second.match(/_{4,}/g) ?? []).length;
            return (
              <li key={index}>
                <div>
                  <strong>A</strong>
                  <span>{fields(first, firstIndex)}</span>
                </div>
                <div>
                  <strong>B</strong>
                  <span>{fields(second, secondIndex)}</span>
                </div>
              </li>
            );
          })}
        </ol>
      </>
    );
  }
  if (letter === "F") {
    return (
      <ol className="c1-corrections">
        {corrections.map(([before, bold, after], index) => (
          <li key={index}>
            {before}
            <strong>{bold}</strong>
            {after} {fields("____________", index)}
          </li>
        ))}
      </ol>
    );
  }
  if (letter === "H") {
    let answerIndex = 0;
    return (
      <ol className="c1-perfect-form">
        {perfectFormItems.map((parts, itemIndex) => (
          <li key={itemIndex}>
            {parts.map((part, partIndex) => {
              if (part === "____________")
                return <span key={partIndex}>{fields(part, answerIndex++)}</span>;
              return part.startsWith("(") ? (
                <strong key={partIndex}>{part}</strong>
              ) : (
                <span key={partIndex}>{part}</span>
              );
            })}
          </li>
        ))}
      </ol>
    );
  }
  if (letter === "I") {
    return (
      <>
        <div className="d1-workbook-bank c1-verb-bank">{perfectWordBank}</div>
        <ol className="c1-perfect-form">
          {perfectWordItems.map((item, index) => (
            <li key={index}>{fields(item, index)}</li>
          ))}
        </ol>
      </>
    );
  }
  if (letter === "J") return <div className="c1-passage">{fields(text, 0)}</div>;
  const items = text.split(/(?=^\d+\s)/m);
  let offset = 0;
  return items.map((item, index) => {
    const current = offset;
    offset += (item.match(/_{4,}/g) ?? []).length;
    return index === 0 && !/^\d+\s/.test(item) ? (
      <div className="d1-workbook-bank" key={index}>
        {fields(item, current)}
      </div>
    ) : (
      <div className="c1-question" key={index}>
        {fields(item, current)}
      </div>
    );
  });
}
export function Unit1({
  view,
  onResetReady,
}: {
  view: "overview" | "practice";
  onResetReady?: (reset: () => void) => void;
}) {
  const [resetVersion, setResetVersion] = useState(0);
  const answers = JSON.parse(useSyncExternalStore(subscribe, read, empty)) as Record<
    string,
    string
  >;
  function set(id: string, value: string) {
    try {
      localStorage.setItem(key, JSON.stringify({ ...answers, [id]: value }));
    } catch {}
    window.dispatchEvent(new Event(signal));
  }
  const reset = useCallback(() => {
    if (!window.confirm("Reset Unit 1 answers?")) return;
    try {
      localStorage.removeItem(key);
    } catch {}
    window.dispatchEvent(new Event(signal));
    setResetVersion((version) => version + 1);
  }, []);
  useEffect(() => {
    onResetReady?.(reset);
    return () => onResetReady?.(() => {});
  }, [onResetReady, reset]);
  return (
    <section className="c1-unit">
      {view === "overview" ? (
        <Unit1Overview />
      ) : (
        <article id="c1-u1-practice">
          <h2>Unit 1 · Practice</h2>
          {exercises.map((ex) => (
            <Exercise
              key={`${ex.letter}-${resetVersion}`}
              letter={ex.letter}
              text={ex.text}
              answers={answers}
              onAnswer={set}
            />
          ))}
        </article>
      )}
    </section>
  );
}

function Exercise({
  letter,
  text,
  answers,
  onAnswer,
}: {
  letter: string;
  text: string;
  answers: Record<string, string>;
  onAnswer: (id: string, value: string) => void;
}) {
  const [checked, setChecked] = useState<Record<string, string | null> | null>(null);
  const [reveal, setReveal] = useState(false);
  const feedbackAction = checked ? "Hide feedback" : "Check answers";
  const answerAction = reveal ? "Hide answers" : "Show answers";
  function update(id: string, value: string) {
    onAnswer(id, value);
    setChecked((previous) => (previous ? { ...previous, [id]: null } : null));
  }
  return (
    <section className={`c1-exercise c1-exercise-${letter.toLowerCase()} d1-workbook-exercise`}>
      <h3>
        <span className="d1-exercise-letter">{letter}</span>{" "}
        {letter === "C"
          ? "Write a verb from the box in the correct form, present simple or present continuous, in each gap. Use the words in brackets with the verb. Use contractions where possible. You can use the verbs more than once."
          : letter === "E"
            ? "Write a verb from the box in the correct form, present simple or present continuous, in each pair of sentences."
            : letter === "H"
              ? "Write the verb in brackets in the correct form, present perfect simple or present perfect continuous. Use contractions where possible."
              : letter === "I"
                ? "Write a word from the box in each gap. You can use each word more than once."
                : text.split("\n")[0].replace(new RegExp(`^${letter} `), "")}
      </h3>
      <div className="c1-prompt" aria-live="polite">
        {renderPrompt(text.slice(text.indexOf("\n") + 1), letter, answers, update, checked, reveal)}
      </div>
      <div className="d1-workbook-actions">
        <button
          type="button"
          className="d1-btn d1-workbook-action"
          aria-label={`${feedbackAction} for exercise ${letter}`}
          data-active={Boolean(checked)}
          onClick={() =>
            setChecked(
              checked
                ? null
                : Object.fromEntries(
                    Object.entries(answers).filter(([id]) => id.startsWith(`${letter}-`)),
                  ),
            )
          }
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="m8 12 2.5 2.5L16 9" />
          </svg>
          <span>{feedbackAction}</span>
        </button>
        <button
          type="button"
          className="d1-btn d1-workbook-action"
          aria-label={`${answerAction} for exercise ${letter}`}
          data-active={reveal}
          onClick={() => setReveal(!reveal)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M2 12c2.2-3.5 5.6-6 10-6s7.8 2.5 10 6c-2.2 3.5-5.6 6-10 6s-7.8-2.5-10-6Z" />
            <circle cx="12" cy="12" r="2.5" />
            {reveal && <path d="M3 3 21 21" />}
          </svg>
          <span>{answerAction}</span>
        </button>
      </div>
    </section>
  );
}
