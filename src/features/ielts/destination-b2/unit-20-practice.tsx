"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import exercises from "./unit-20-exercises.json";
import "../destination/destination.css";
import "../destination-c1-c2/course.css";

const KEY = "destination-b2:unit-20";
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

type Item = {
  prompt?: string;
  answers: string[];
  choices?: string[];
  both?: boolean;
  stem?: string;
  cue?: string;
};

type Exercise = {
  letter: string;
  instruction: string;
  kind: string;
  items: Item[];
  bank?: string[];
  passage?: string;
  title?: string;
};

const ex = exercises as Exercise[];

function acceptedForGap(item: Item, gapIndex: number, gapCount: number) {
  if (gapCount > 1) {
    return (item.answers[gapIndex] ?? "")
      .split("|")
      .map((a) => a.trim())
      .filter(Boolean);
  }
  return item.answers;
}

export function Unit20Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Unit 20 answers?")) return;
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

  const matches = (val: string, answers: string[]) => answers.some((a) => norm(a) === norm(val));

  const renderGap = (letter: string, item: Item, i: number, gapIndex = 0, gapCount = 1) => {
    const id = `${letter}-${i}-${gapIndex}`;
    const val = saved[id] ?? "";
    const accepted = acceptedForGap(item, gapIndex, gapCount);
    const correct = matches(val, accepted);
    const active = isChecked(letter, id);
    return (
      <span className="c1-u3-input">
        <input
          className="d1-workbook-field"
          aria-label={`Exercise ${letter}, item ${i + 1}${gapCount > 1 ? `, gap ${gapIndex + 1}` : ""}`}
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
          <span className="d1-workbook-solution">Answer: {accepted.join(" / ")}</span>
        )}
      </span>
    );
  };

  const renderPrompt = (letter: string, item: Item, i: number) => {
    const parts = (item.prompt ?? "___").split("___");
    const gapCount = Math.max(parts.length - 1, 1);
    if (parts.length === 1)
      return (
        <>
          {rich(item.prompt ?? "")} {renderGap(letter, item, i)}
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
            {j < parts.length - 1 && renderGap(letter, item, i, j, gapCount)}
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
    <article id="b2-u20-practice" className="c1-u2-practice c1-u3-practice c1-u5-practice">
      {ex.map((e) => (
        <section className="d1-workbook-exercise" key={e.letter}>
          <h2>
            <span className="d1-exercise-letter">{e.letter}</span> {e.instruction}
          </h2>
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
          ) : (
            <>
              {e.title && <h3 className="c1-u3-passage-title">{e.title}</h3>}
              <ol className="d1-workbook-list">
                {e.items.map((item, i) => (
                  <li key={`${e.letter}-${i}`}>
                    {e.kind === "circle" && item.choices ? (
                      <>
                        {(() => {
                          const id = `${e.letter}-${i}-0`;
                          const val = saved[id] ?? "";
                          const correct = item.answers.some((a) => norm(a) === norm(val));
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
                                        const selected = norm(val) === norm(choice);
                                        const good = item.answers.some(
                                          (a) => norm(a) === norm(choice),
                                        );
                                        return (
                                          <label className="d1-word-choice" key={choice}>
                                            {j > 0 && <span aria-hidden="true"> / </span>}
                                            <input
                                              type="radio"
                                              name={`${e.letter}-${i}`}
                                              checked={selected}
                                              onChange={() => save(id, choice)}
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
                        <span>{rich(item.prompt ?? "")}</span>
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
                        {renderPrompt(e.letter, item, i)}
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
