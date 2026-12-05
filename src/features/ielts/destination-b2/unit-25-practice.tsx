"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import exercises from "./unit-25-exercises.json";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:unit-25";
const EVENT = "destination-b2:answers";
const empty = () => "{}";
const tickAnswers = ["✓", "✔", "tick", "yes"] as const;
const crossAnswers = ["✗", "✕", "x", "cross", "no"] as const;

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

function isCrossValue(value: string) {
  return crossAnswers.includes(norm(value) as (typeof crossAnswers)[number]) || value === "✗";
}

type Item = {
  prompt?: string;
  answers: string[];
  choices?: string[];
  both?: boolean;
  stem?: string;
  matchLeft?: string;
  cue?: string;
  omit?: boolean;
};

type Exercise = {
  letter: string;
  instruction: string;
  kind: string;
  items: Item[];
  bank?: string[];
  passage?: string;
  title?: string;
  matchOptions?: string[];
  example?: string;
  start?: number;
};

const ex = exercises as Exercise[];

export function Unit25Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Unit 25 answers?")) return;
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

  const matches = (val: string, answers: string[]) => {
    if (answers.some((a) => tickAnswers.includes(norm(a) as (typeof tickAnswers)[number]))) {
      if (isTickValue(val)) return true;
    }
    if (answers.some((a) => crossAnswers.includes(norm(a) as (typeof crossAnswers)[number]))) {
      if (isCrossValue(val)) return true;
    }
    return answers.some((a) => norm(a) === norm(val));
  };

  const solutionText = (answers: string[]) => {
    const hasTick = answers.some((a) =>
      tickAnswers.includes(norm(a) as (typeof tickAnswers)[number]),
    );
    const hasCross = answers.some((a) =>
      crossAnswers.includes(norm(a) as (typeof crossAnswers)[number]),
    );
    const rest = answers.filter(
      (a) =>
        !tickAnswers.includes(norm(a) as (typeof tickAnswers)[number]) &&
        !crossAnswers.includes(norm(a) as (typeof crossAnswers)[number]),
    );
    if (hasTick && rest.length === 0) return "✓";
    if (hasCross && rest.length === 0) return "x";
    if (hasTick) return `✓ / ${rest.join(" / ")}`;
    if (hasCross) return `x / ${rest.join(" / ")}`;
    return rest.join(" / ") || answers.join(" / ");
  };

  const renderGap = (
    letter: string,
    item: Item,
    i: number,
    blank = 0,
    { tick = false, tickCross = false }: { tick?: boolean; tickCross?: boolean } = {},
  ) => {
    const id = `${letter}-${i}-${blank}`;
    const val = saved[id] ?? "";
    const gapCount = Math.max((item.prompt ?? "___").split("___").length - 1, 1);
    const answers = gapCount > 1 ? [item.answers[blank]].filter(Boolean) : item.answers;
    const correct = matches(val, answers.length ? answers : item.answers);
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
        {tickCross && (
          <>
            <button
              type="button"
              className="c1-u3-tick-button"
              aria-label={`Enter a tick for exercise ${letter}, item ${i + 1}`}
              aria-pressed={isTickValue(val)}
              onClick={() => save(id, isTickValue(val) ? "" : "✓")}
            >
              ✓
            </button>
            <button
              type="button"
              className="c1-u3-tick-button"
              aria-label={`Enter a cross for exercise ${letter}, item ${i + 1}`}
              aria-pressed={isCrossValue(val)}
              onClick={() => save(id, isCrossValue(val) ? "" : "x")}
            >
              x
            </button>
          </>
        )}
        <input
          className="d1-workbook-field"
          aria-label={`Exercise ${letter}, item ${i + 1}${gapCount > 1 ? `, gap ${blank + 1}` : ""}`}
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
          <span className="d1-workbook-solution">
            Answer: {solutionText(answers.length ? answers : item.answers)}
          </span>
        )}
      </span>
    );
  };

  const renderPrompt = (
    letter: string,
    item: Item,
    i: number,
    { tick = false, tickCross = false }: { tick?: boolean; tickCross?: boolean } = {},
  ) => {
    const parts = (item.prompt ?? "___").split("___");
    if (parts.length === 1)
      return (
        <>
          {rich(item.prompt ?? "")} {renderGap(letter, item, i, 0, { tick, tickCross })}
          {item.cue && (
            <>
              {" "}
              <strong>({item.cue})</strong>
            </>
          )}
        </>
      );
    return (
      <>
        {parts.map((part, j) => (
          <span key={j}>
            {rich(part)}
            {j < parts.length - 1 && renderGap(letter, item, i, j, { tick, tickCross })}
          </span>
        ))}
        {item.cue && (
          <>
            {" "}
            <strong>({item.cue})</strong>
          </>
        )}
      </>
    );
  };

  const renderOmit = (e: Exercise) => (
    <>
      {e.passage && (
        <div className="c1-u2-passage c1-u3-passage" style={{ whiteSpace: "pre-wrap" }}>
          {rich(e.passage)}
        </div>
      )}
      <ol className="d1-workbook-list">
        {e.items.map((item, i) => {
          const id = `${e.letter}-${i}-0`;
          const val = saved[id] ?? "";
          const ticked = isTickValue(val);
          const shouldOmit = Boolean(item.omit);
          const correct = shouldOmit ? ticked : !ticked && !val;
          const active = isChecked(e.letter, id);
          return (
            <li key={id}>
              <div className="c1-u2-fieldrow">
                <label className="c1-u2-select-line">
                  <input
                    type="checkbox"
                    checked={ticked}
                    onChange={(event) => save(id, event.target.checked ? "✓" : "")}
                    aria-label={`Exercise ${e.letter}, item ${i + 1}: circle if not necessary`}
                  />
                  <span>{rich(item.prompt ?? "")}</span>
                </label>
                {active && <AnswerFeedback result={correct ? "correct" : "incorrect"} />}
                {shown[e.letter] && (
                  <span className="d1-workbook-solution">
                    Answer: {shouldOmit ? "✓ (not necessary)" : "(necessary — do not circle)"}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );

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
    <article id="b2-u25-practice" className="c1-u2-practice c1-u3-practice c1-u5-practice">
      {ex.map((e) => (
        <section className="d1-workbook-exercise" key={e.letter}>
          <h2>
            <span className="d1-exercise-letter">{e.letter}</span> {e.instruction}
          </h2>
          {e.example && (
            <p className="c1-u5-stem" style={{ whiteSpace: "pre-line" }}>
              <strong>Example:</strong> {e.example}
            </p>
          )}
          {e.bank && (
            <div className="c1-u2-bank">
              {e.bank.map((w, i) => (
                <span key={w}>
                  {i > 0 && <i aria-hidden="true"> • </i>}
                  {w}
                </span>
              ))}
            </div>
          )}
          {e.kind === "passage" && e.passage ? (
            <div className="c1-u2-passage c1-u3-passage">
              {e.title && <h3 className="c1-u3-passage-title">{e.title}</h3>}
              {e.passage.split(/(\[\[\d+\]\])/g).map((part, idx) => {
                const m = part.match(/^\[\[(\d+)\]\]$/);
                if (!m) return <span key={idx}>{rich(part)}</span>;
                const i = Number(m[1]) - 1;
                const item = e.items[i];
                return (
                  <span className="c1-u3-passage-gap" key={idx}>
                    ({i + 1}) {renderGap(e.letter, item, i)}
                    {item.cue && (
                      <>
                        {" "}
                        <strong>({item.cue})</strong>
                      </>
                    )}
                  </span>
                );
              })}
            </div>
          ) : e.kind === "omit" ? (
            renderOmit(e)
          ) : e.kind === "tick-cross" ? (
            <ol className="d1-workbook-list c1-u3-tick-cross-grid">
              {e.items.map((item, i) => (
                <li key={`${e.letter}-${i}`}>
                  {renderPrompt(e.letter, item, i, { tickCross: true })}
                </li>
              ))}
            </ol>
          ) : e.kind === "match" ? (
            <>
              <ol className="d1-workbook-list c1-match-left">
                {e.items.map((item, i) => {
                  const id = `${e.letter}-${i}-0`;
                  const val = saved[id] ?? "";
                  const correct = item.answers.includes(val);
                  const active = isChecked(e.letter, id);
                  return (
                    <li key={id}>
                      <span>{item.matchLeft} </span>
                      <select
                        className="d1-workbook-field"
                        aria-label={`Exercise ${e.letter}, item ${i + 1}`}
                        value={val}
                        onChange={(ev) => save(id, ev.target.value)}
                        data-result={
                          active
                            ? correct
                              ? "correct"
                              : val
                                ? "incorrect"
                                : "unanswered"
                            : undefined
                        }
                      >
                        <option value="">—</option>
                        {(e.matchOptions ?? []).map((opt) => (
                          <option key={opt} value={opt.slice(0, 1)}>
                            {opt.slice(0, 1)}
                          </option>
                        ))}
                      </select>
                      {active && (
                        <AnswerFeedback
                          result={correct ? "correct" : val ? "incorrect" : "unanswered"}
                        />
                      )}
                      {shown[e.letter] && (
                        <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>
                      )}
                    </li>
                  );
                })}
              </ol>
              <ul className="c1-match-options">
                {(e.matchOptions ?? []).map((opt) => (
                  <li key={opt}>{opt}</li>
                ))}
              </ul>
            </>
          ) : (
            <>
              {e.title && <h3 className="c1-u3-passage-title">{e.title}</h3>}
              <ol start={e.start ?? 1} className="d1-workbook-list">
                {e.items.map((item, i) => (
                  <li key={`${e.letter}-${i}`}>
                    {e.kind === "circle" && item.choices ? (
                      <>
                        {(() => {
                          const id = `${e.letter}-${i}-0`;
                          const val = saved[id] ?? "";
                          const both = Boolean(item.both);
                          const picked = val.split(" | ").filter(Boolean);
                          const correct = both
                            ? item.answers.every((answer) =>
                                picked.some((value) => norm(value) === norm(answer)),
                              ) && picked.length === item.answers.length
                            : item.answers.some((a) => norm(a) === norm(val));
                          const active = isChecked(e.letter, id);
                          const parts = (item.prompt ?? "___").split("___");
                          return (
                            <>
                              {parts.map((part, partIndex) => (
                                <span key={partIndex}>
                                  {rich(part)}
                                  {partIndex < parts.length - 1 && (
                                    <span
                                      className="c1-u3-options"
                                      role="group"
                                      aria-label={`Exercise ${e.letter}, item ${i + 1}`}
                                    >
                                      {item.choices!.map((choice, j) => {
                                        const selected = both
                                          ? picked.some((value) => norm(value) === norm(choice))
                                          : norm(val) === norm(choice);
                                        const good = item.answers.some(
                                          (a) => norm(a) === norm(choice),
                                        );
                                        return (
                                          <label className="d1-word-choice" key={choice}>
                                            {j > 0 && <span aria-hidden="true"> / </span>}
                                            <input
                                              type={both ? "checkbox" : "radio"}
                                              name={`${e.letter}-${i}`}
                                              checked={selected}
                                              onChange={() => {
                                                if (!both) return save(id, choice);
                                                save(
                                                  id,
                                                  selected
                                                    ? picked
                                                        .filter(
                                                          (value) => norm(value) !== norm(choice),
                                                        )
                                                        .join(" | ")
                                                    : [...picked, choice].join(" | "),
                                                );
                                              }}
                                            />
                                            <span
                                              data-result={
                                                active && selected
                                                  ? good
                                                    ? "correct"
                                                    : "incorrect"
                                                  : undefined
                                              }
                                            >
                                              <strong>{choice}</strong>
                                            </span>
                                          </label>
                                        );
                                      })}
                                    </span>
                                  )}
                                </span>
                              ))}
                              {active && (
                                <AnswerFeedback
                                  result={correct ? "correct" : val ? "incorrect" : "unanswered"}
                                />
                              )}
                              {shown[e.letter] && (
                                <span className="d1-workbook-solution">
                                  Answer: {item.answers.join(" / ")}
                                </span>
                              )}
                            </>
                          );
                        })()}
                      </>
                    ) : e.kind === "mc" && item.choices ? (
                      <>
                        <span style={{ whiteSpace: "pre-line" }}>{rich(item.prompt ?? "")}</span>
                        <div className="c1-u3-choice-list">
                          {item.choices.map((choice) => {
                            const id = `${e.letter}-${i}-0`;
                            const value = choice.slice(0, 1);
                            const val = saved[id] ?? "";
                            const selected = val === value;
                            const good = item.answers.includes(value);
                            return (
                              <label key={choice}>
                                <input
                                  type="radio"
                                  name={`${e.letter}-${i}`}
                                  checked={selected}
                                  onChange={() => save(id, value)}
                                />
                                <span
                                  data-result={
                                    isChecked(e.letter, id) && selected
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
                        {isChecked(e.letter, `${e.letter}-${i}-0`) && (
                          <AnswerFeedback
                            result={
                              item.answers.includes(saved[`${e.letter}-${i}-0`] ?? "")
                                ? "correct"
                                : saved[`${e.letter}-${i}-0`]
                                  ? "incorrect"
                                  : "unanswered"
                            }
                          />
                        )}
                        {shown[e.letter] && (
                          <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>
                        )}
                      </>
                    ) : (
                      <>
                        {item.stem && (
                          <div className="c1-u5-stem" style={{ whiteSpace: "pre-line" }}>
                            {rich(item.stem)}
                          </div>
                        )}
                        {renderPrompt(e.letter, item, i, {
                          tick: e.kind === "tick",
                          tickCross: e.kind === "tick-cross",
                        })}
                      </>
                    )}
                  </li>
                ))}
              </ol>
            </>
          )}
          {actions(e.letter)}
        </section>
      ))}
    </article>
  );
}
