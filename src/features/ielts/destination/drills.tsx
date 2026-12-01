"use client";

import { useState } from "react";

import { cn } from "@/lib/cn";

export interface ChoiceItem {
  id: string;
  prompt: string;
  options: readonly string[];
  answer: string;
  hint?: string;
}

export interface GapItem {
  id: string;
  before: string;
  after: string;
  answer: string;
  /** Accepted alternatives (lowercase compare). */
  also?: readonly string[];
}

/** Multiple-choice drills with a single Check / Reveal control for the whole set. */
export function ChoiceDrill({ title, items }: { title: string; items: readonly ChoiceItem[] }) {
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState(false);

  const score = items.filter((item) => picks[item.id] === item.answer).length;

  return (
    <section className="d1-drill">
      <header className="d1-drill-head">
        <h3>{title}</h3>
        <div className="d1-drill-actions">
          {revealed ? (
            <span className="d1-score">
              {score}/{items.length} correct
            </span>
          ) : null}
          <button
            type="button"
            className="d1-btn"
            onClick={() => setRevealed((v) => !v)}
            disabled={!revealed && items.every((item) => !picks[item.id])}
          >
            {revealed ? "Hide answers" : "Check answers"}
          </button>
        </div>
      </header>
      <ul className="d1-drill-list">
        {items.map((item, index) => {
          const pick = picks[item.id];
          const ok = pick === item.answer;
          return (
            <li key={item.id} className="d1-drill-item">
              <p className="d1-prompt">
                <span className="d1-num">{index + 1}.</span> {item.prompt}
              </p>
              <div
                className={cn("d1-options", item.options.length === 2 && "is-pair")}
                role="radiogroup"
                aria-label={`Question ${index + 1}`}
              >
                {item.options.map((option) => {
                  const selected = pick === option;
                  const show = revealed && selected;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      className={cn(
                        "d1-option",
                        selected && "is-selected",
                        show && (ok ? "is-ok" : "is-bad"),
                        revealed && option === item.answer && "is-answer",
                      )}
                      onClick={() => {
                        setRevealed(false);
                        setPicks((prev) => ({ ...prev, [item.id]: option }));
                      }}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {revealed && !ok && item.hint ? <p className="d1-hint">{item.hint}</p> : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Fill-in gaps; answers compared case-insensitively after trim. */
export function GapDrill({ title, items }: { title: string; items: readonly GapItem[] }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState(false);

  const matches = (item: GapItem, raw: string | undefined) => {
    const given = (raw ?? "").trim().toLowerCase();
    if (!given) return false;
    const accepted = [item.answer, ...(item.also ?? [])].map((a) => a.trim().toLowerCase());
    return accepted.includes(given);
  };

  const score = items.filter((item) => matches(item, values[item.id])).length;

  return (
    <section className="d1-drill">
      <header className="d1-drill-head">
        <h3>{title}</h3>
        <div className="d1-drill-actions">
          {revealed ? (
            <span className="d1-score">
              {score}/{items.length} correct
            </span>
          ) : null}
          <button
            type="button"
            className="d1-btn"
            onClick={() => setRevealed((v) => !v)}
            disabled={!revealed && items.every((item) => !(values[item.id] ?? "").trim())}
          >
            {revealed ? "Hide answers" : "Check answers"}
          </button>
        </div>
      </header>
      <ul className="d1-drill-list">
        {items.map((item, index) => {
          const ok = matches(item, values[item.id]);
          return (
            <li key={item.id} className="d1-drill-item">
              <p className="d1-prompt">
                <span className="d1-num">{index + 1}.</span> {item.before}{" "}
                <input
                  className={cn("d1-gap", revealed && (ok ? "is-ok" : "is-bad"))}
                  value={values[item.id] ?? ""}
                  onChange={(event) => {
                    setRevealed(false);
                    setValues((prev) => ({ ...prev, [item.id]: event.target.value }));
                  }}
                  aria-label={`Blank ${index + 1}`}
                  autoComplete="off"
                  spellCheck={false}
                />{" "}
                {item.after}
              </p>
              {revealed && !ok ? <p className="d1-hint">Answer: {item.answer}</p> : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
