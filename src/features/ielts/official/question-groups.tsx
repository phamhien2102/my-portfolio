"use client";

import type { Choice } from "../mock/types";
import type { Answers } from "./marking";
import type { OfficialGroup } from "./types";

interface GroupProps {
  group: OfficialGroup;
  answers: Answers;
  flags: number[];
  onAnswer: (n: number, value: string) => void;
  onAnswers?: (updates: Record<number, string>) => void;
  onFlag: (n: number) => void;
  onCurrent: (n: number) => void;
}

function FlagButton({
  n,
  flagged,
  onFlag,
}: {
  n: number;
  flagged: boolean;
  onFlag: (n: number) => void;
}) {
  return (
    <button
      type="button"
      className="mx-flag"
      aria-pressed={flagged}
      aria-label={`Flag question ${n} for review`}
      title={`Flag question ${n} for review`}
      onClick={(e) => {
        e.stopPropagation();
        onFlag(n);
      }}
    >
      ⚑
    </button>
  );
}

/** Renders text containing `{{n}}` placeholders as inline inputs or `<select>` dropdowns. */
function InlineGaps({
  text,
  choices,
  answers,
  flags,
  onAnswer,
  onFlag,
  onCurrent,
}: {
  text: string;
  choices?: Choice[];
  answers: Answers;
  flags: number[];
  onAnswer: (n: number, value: string) => void;
  onFlag: (n: number) => void;
  onCurrent: (n: number) => void;
}) {
  const tokens = text.split(/(\{\{\d+\}\})/g);
  return (
    <>
      {tokens.map((tok, idx) => {
        const m = /^\{\{(\d+)\}\}$/.exec(tok);
        if (!m) {
          return tok.split("\n").map((line, li, arr) => (
            <span key={`${idx}-${li}`}>
              {line}
              {li < arr.length - 1 && <br />}
            </span>
          ));
        }
        const n = Number(m[1]);
        const given = answers[n] ?? "";
        return (
          <span
            key={`${idx}-${n}`}
            id={`q-${n}`}
            className="of-inline-slot"
            onFocusCapture={() => onCurrent(n)}
            onClick={() => onCurrent(n)}
          >
            <span className="of-inline-num">{n}</span>
            {choices ? (
              <select
                className="mx-select of-inline-select"
                value={given}
                aria-label={`Answer ${n}`}
                onChange={(e) => onAnswer(n, e.target.value)}
              >
                <option value="">—</option>
                {choices.map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.key} ({c.label})
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                className="mx-gap of-inline-input"
                value={given}
                autoComplete="off"
                spellCheck={false}
                placeholder="…"
                aria-label={`Answer ${n}`}
                onChange={(e) => onAnswer(n, e.target.value)}
              />
            )}
            <FlagButton n={n} flagged={flags.includes(n)} onFlag={onFlag} />
          </span>
        );
      })}
    </>
  );
}

export function OfficialQuestionGroup({
  group,
  answers,
  flags,
  onAnswer,
  onAnswers,
  onFlag,
  onCurrent,
}: GroupProps) {
  return (
    <section className="mx-group of-group">
      <h3>{group.title}</h3>
      <p className="mx-instructions">{group.instructions}</p>
      {"limit" in group && group.limit ? <p className="mx-limit">{group.limit}</p> : null}

      {group.kind === "tf" && (
        <ol className="mx-questions-list">
          {group.questions.map((q) => {
            const given = answers[q.n] ?? "";
            const opts =
              group.mode === "TFNG" ? ["TRUE", "FALSE", "NOT GIVEN"] : ["YES", "NO", "NOT GIVEN"];
            return (
              <li
                key={q.n}
                id={`q-${q.n}`}
                className="mx-q"
                onFocusCapture={() => onCurrent(q.n)}
                onClick={() => onCurrent(q.n)}
              >
                <span className="mx-n-col">
                  <span className="mx-n">{q.n}</span>
                  <FlagButton n={q.n} flagged={flags.includes(q.n)} onFlag={onFlag} />
                </span>
                <div className="mx-q-body">
                  <p>{q.text}</p>
                  <div className="mx-options" role="radiogroup" aria-label={`Question ${q.n}`}>
                    {opts.map((o) => (
                      <button
                        key={o}
                        type="button"
                        role="radio"
                        aria-checked={given === o}
                        className="mx-opt"
                        onClick={() => onAnswer(q.n, given === o ? "" : o)}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {group.kind === "mcq" && (
        <>
          {group.heading && <h4 className="of-subheading">{group.heading}</h4>}
          <ol className="mx-questions-list">
            {group.questions.map((q) => {
              const given = answers[q.n] ?? "";
              return (
                <li
                  key={q.n}
                  id={`q-${q.n}`}
                  className="mx-q"
                  onFocusCapture={() => onCurrent(q.n)}
                  onClick={() => onCurrent(q.n)}
                >
                  <span className="mx-n-col">
                    <span className="mx-n">{q.n}</span>
                    <FlagButton n={q.n} flagged={flags.includes(q.n)} onFlag={onFlag} />
                  </span>
                  <div className="mx-q-body">
                    <p>{q.text}</p>
                    <div
                      className="mx-options stack"
                      role="radiogroup"
                      aria-label={`Question ${q.n}`}
                    >
                      {q.options.map((o) => (
                        <button
                          key={o.key}
                          type="button"
                          role="radio"
                          aria-checked={given === o.key}
                          className="mx-opt wide"
                          onClick={() => onAnswer(q.n, given === o.key ? "" : o.key)}
                        >
                          <b>{o.key}</b> {o.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </>
      )}

      {group.kind === "mcq2" &&
        (() => {
          const [n1, n2] = group.numbers;
          const selected = [answers[n1] ?? "", answers[n2] ?? ""].filter(Boolean);
          const toggle = (key: string) => {
            let next: string[];
            if (selected.includes(key)) {
              next = selected.filter((k) => k !== key);
            } else if (selected.length < 2) {
              next = [...selected, key];
            } else {
              next = [selected[1], key];
            }
            next.sort();
            const patch: Record<number, string> = { [n1]: next[0] ?? "", [n2]: next[1] ?? "" };
            if (onAnswers) onAnswers(patch);
            else {
              onAnswer(n1, patch[n1]);
              onAnswer(n2, patch[n2]);
            }
          };
          return (
            <div
              id={`q-${n1}`}
              className="mx-q of-mcq2"
              onFocusCapture={() => onCurrent(n1)}
              onClick={() => onCurrent(n1)}
            >
              <span id={`q-${n2}`} className="mx-n-col">
                <span className="mx-n of-n-pair">
                  {n1}–{n2}
                </span>
                <span className="of-pair-flags">
                  <FlagButton n={n1} flagged={flags.includes(n1)} onFlag={onFlag} />
                  <FlagButton n={n2} flagged={flags.includes(n2)} onFlag={onFlag} />
                </span>
              </span>
              <div className="mx-q-body">
                <p>{group.prompt}</p>
                <p className="of-pick-hint">Selected: {selected.length} / 2</p>
                <div
                  className="mx-options stack"
                  role="group"
                  aria-label={`Questions ${n1} and ${n2}`}
                >
                  {group.options.map((o) => {
                    const checked = selected.includes(o.key);
                    return (
                      <button
                        key={o.key}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        className="mx-opt wide"
                        onClick={() => toggle(o.key)}
                      >
                        <b>{o.key}</b> {o.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })()}

      {group.kind === "match" && (
        <>
          {group.imageSrc && (
            <figure className="mx-figure">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={group.imageSrc}
                alt={group.imageAlt ?? group.title}
                className="of-diagram"
              />
            </figure>
          )}
          <div className="of-box">
            {group.boxTitle && <h4 className="of-box-title">{group.boxTitle}</h4>}
            <ol className="mx-choices">
              {group.choices.map((c) => (
                <li key={c.key}>
                  <b>{c.key}</b> {c.label}
                </li>
              ))}
            </ol>
          </div>
          {group.questionsHeading && <h4 className="of-subheading">{group.questionsHeading}</h4>}
          <ol className="mx-questions-list">
            {group.questions.map((q) => {
              const given = answers[q.n] ?? "";
              return (
                <li
                  key={q.n}
                  id={`q-${q.n}`}
                  className="mx-q"
                  onFocusCapture={() => onCurrent(q.n)}
                  onClick={() => onCurrent(q.n)}
                >
                  <span className="mx-n-col">
                    <span className="mx-n">{q.n}</span>
                    <FlagButton n={q.n} flagged={flags.includes(q.n)} onFlag={onFlag} />
                  </span>
                  <div className="mx-q-body of-match-row">
                    <p>{q.text}</p>
                    <select
                      className="mx-select"
                      value={given}
                      aria-label={`Answer ${q.n}`}
                      onChange={(e) => onAnswer(q.n, e.target.value)}
                    >
                      <option value="">Choose…</option>
                      {group.choices.map((c) => (
                        <option key={c.key} value={c.key}>
                          {c.key} — {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </li>
              );
            })}
          </ol>
        </>
      )}

      {group.kind === "notes" && (
        <div className="of-notes-sheet">
          {group.heading && <h4 className="of-sheet-heading">{group.heading}</h4>}
          {group.sections.map((sec, si) => (
            <div key={sec.heading ?? si} className="of-note-sec">
              {sec.heading && <h5 className="of-note-sub">{sec.heading}</h5>}
              {sec.lead && <p className="of-note-lead">{sec.lead}</p>}
              <ul className="of-note-bullets">
                {sec.items.map((item, ii) => {
                  if (item.kind === "text") {
                    return <li key={`t-${ii}`}>{item.text}</li>;
                  }
                  const given = answers[item.n] ?? "";
                  const [before, ...rest] = item.text.split("____");
                  const after = rest.join("____");
                  return (
                    <li
                      key={`g-${item.n}`}
                      id={`q-${item.n}`}
                      onFocusCapture={() => onCurrent(item.n)}
                      onClick={() => onCurrent(item.n)}
                    >
                      <label className="of-note-gap-line">
                        <span>{before}</span>
                        <span className="of-inline-slot">
                          <span className="of-inline-num">{item.n}</span>
                          <input
                            type="text"
                            className="mx-gap of-inline-input"
                            value={given}
                            autoComplete="off"
                            spellCheck={false}
                            placeholder="…"
                            aria-label={`Answer ${item.n}`}
                            onChange={(e) => onAnswer(item.n, e.target.value)}
                          />
                          <FlagButton n={item.n} flagged={flags.includes(item.n)} onFlag={onFlag} />
                        </span>
                        <span>{after}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}

      {group.kind === "table" && (
        <figure className="mx-figure of-table-fig">
          <figcaption>{group.caption}</figcaption>
          <div className="mx-table-wrap">
            <table className="mx-data of-exam-table">
              <thead>
                <tr>
                  {group.columns.map((c) => (
                    <th key={c}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {group.rows.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td key={ci}>
                        <InlineGaps
                          text={cell}
                          answers={answers}
                          flags={flags}
                          onAnswer={onAnswer}
                          onFlag={onFlag}
                          onCurrent={onCurrent}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </figure>
      )}

      {group.kind === "summary" && (
        <div className="of-summary-sheet">
          <h4 className="of-sheet-heading">{group.heading}</h4>
          {group.paragraphs.map((para, pi) => (
            <p key={pi} className="of-summary-p">
              <InlineGaps
                text={para}
                choices={group.choices}
                answers={answers}
                flags={flags}
                onAnswer={onAnswer}
                onFlag={onFlag}
                onCurrent={onCurrent}
              />
            </p>
          ))}
          {group.choices && (
            <div className="of-box of-word-bank">
              <h5 className="of-box-title">List of words</h5>
              <ol className="mx-choices of-word-grid">
                {group.choices.map((c) => (
                  <li key={c.key}>
                    <b>{c.key}</b> {c.label}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
