"use client";

import { useState, type ReactNode } from "react";
import { useCvPersistedState } from "./answers-store";

import { ExerciseActions } from "./exercise-actions";
import { TrackAudio } from "./track-audio";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

export function OpinionSelect({
  topics,
  options,
}: {
  topics: readonly string[];
  options: readonly { id: string; label: string }[];
}) {
  const [answers, setAnswers] = useCvPersistedState<Record<number, string>>(
    "unit-1:opinion-select",
    {},
  );
  return (
    <ol className="cv-list cv-u1-11-topics">
      {topics.map((topic, index) => (
        <li key={topic} className="cv-u1-11-row">
          <span className="cv-u1-11-topic">
            <span className="cv-u1-11-num" aria-hidden="true">
              {index + 1}
            </span>
            <span className="cv-body">{topic}</span>
          </span>
          <select
            className="cv-gap cv-choice cv-u1-11-select"
            aria-label={`Who would you discuss ${topic} with?`}
            value={answers[index] ?? ""}
            onChange={(event) =>
              setAnswers((current) => ({ ...current, [index]: event.target.value }))
            }
          >
            <option value="">—</option>
            {options.map((option) => (
              <option key={option.id} value={option.id}>
                {option.id}. {option.label}
              </option>
            ))}
          </select>
        </li>
      ))}
    </ol>
  );
}

export function SpeakerTable({
  rows,
}: {
  rows: readonly {
    speaker: string;
    topic: string;
    words: string;
    person: string;
    example?: boolean;
  }[];
}) {
  const [answers, setAnswers] = useCvPersistedState<
    Record<string, { topic: string; words: string; person: string }>
  >("unit-1:speaker-table", {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  return (
    <>
      <div className="cv-table-scroll">
        <table className="cv-table">
          <thead>
            <tr>
              <th scope="col">Speaker</th>
              <th scope="col">Topic (1–4)</th>
              <th scope="col">Words that helped you</th>
              <th scope="col">Person/people they would talk to</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const value = answers[row.speaker] ?? {
                topic: row.example ? row.topic : "",
                words: row.example ? row.words : "",
                person: row.example ? row.person : "",
              };
              const ok =
                matches(value.topic, [row.topic]) &&
                (row.example ||
                  matches(value.person, [row.person, row.person.replace("big ", "(big) ")]));
              return (
                <tr key={row.speaker}>
                  <th scope="row">{row.speaker}</th>
                  <td>
                    {row.example ? (
                      value.topic
                    ) : (
                      <input
                        className="cv-gap"
                        value={value.topic}
                        data-result={checked ? (ok ? "correct" : "wrong") : undefined}
                        onChange={(event) => {
                          setChecked(false);
                          setAnswers((current) => ({
                            ...current,
                            [row.speaker]: { ...value, topic: event.target.value },
                          }));
                        }}
                      />
                    )}
                  </td>
                  <td>
                    {row.example ? (
                      value.words
                    ) : (
                      <input
                        className="cv-gap"
                        style={{ minWidth: "12rem" }}
                        value={value.words}
                        onChange={(event) =>
                          setAnswers((current) => ({
                            ...current,
                            [row.speaker]: { ...value, words: event.target.value },
                          }))
                        }
                      />
                    )}
                  </td>
                  <td>
                    {row.example ? (
                      value.person
                    ) : (
                      <input
                        className="cv-gap"
                        value={value.person}
                        data-result={checked ? (ok ? "correct" : "wrong") : undefined}
                        onChange={(event) => {
                          setChecked(false);
                          setAnswers((current) => ({
                            ...current,
                            [row.speaker]: { ...value, person: event.target.value },
                          }));
                        }}
                      />
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {show && (
        <ul className="cv-list">
          {rows
            .filter((row) => !row.example)
            .map((row) => (
              <li key={`ans-${row.speaker}`} className="cv-feedback" data-tone="ok">
                {row.speaker}: topic {row.topic}; {row.words}; {row.person}
              </li>
            ))}
        </ul>
      )}
      <ExerciseActions
        letter="1.2"
        checked={checked}
        show={show}
        onToggleCheck={() => setChecked((value) => !value)}
        onToggleShow={() => setShow((value) => !value)}
      />
    </>
  );
}

export const TF_CHOICES = ["T", "F"] as const;
export const TRUE_FALSE_CHOICES = ["True", "False"] as const;
export const TFNG_CHOICES = ["True", "False", "Not Given"] as const;

/** Fixed-option blank (T/F, True/False/NG, etc.) — same chrome as `.cv-gap` inputs. */
export function ChoiceGap({
  value,
  choices,
  onChange,
  "aria-label": ariaLabel,
  result,
}: {
  value: string;
  choices: readonly string[];
  onChange: (value: string) => void;
  "aria-label": string;
  result?: "correct" | "wrong";
}) {
  return (
    <select
      className="cv-gap cv-choice"
      aria-label={ariaLabel}
      value={value}
      data-result={result}
      onChange={(event) => onChange(event.target.value)}
    >
      <option value="">—</option>
      {choices.map((choice) => (
        <option key={choice} value={choice}>
          {choice}
        </option>
      ))}
    </select>
  );
}

export function MatchExercise({
  letter,
  instruction,
  items,
  placeholder = "Answer",
  choices,
  track,
  lead,
  hideHeader = false,
  persistKey,
  listType = "1",
}: {
  letter: string;
  instruction: string;
  items: readonly {
    id: string;
    prompt: string;
    answers: readonly string[];
    /** Book worked example — shown as item 1 with the answer filled, not scored. */
    example?: boolean;
  }[];
  placeholder?: string;
  /** When set, answer is a dropdown of these labels instead of a free-text gap. */
  choices?: readonly string[];
  /** Listening track id from the CD (e.g. `1a`) — shows a headphone play chip. */
  track?: string;
  /** Optional content between the instruction and the list (e.g. a reading). */
  lead?: ReactNode;
  /** When the parent already prints Questions N–M + rubric (exam pages). */
  hideHeader?: boolean;
  /** Stable storage key; defaults to letter + item ids. */
  persistKey?: string;
  /** Book sometimes letters items A, B, C… instead of 1, 2, 3… */
  listType?: "1" | "A" | "a";
}) {
  const scope =
    persistKey ??
    `match:${letter}:${items.map((item) => item.id).join("|")}:${items[0]?.prompt?.slice(0, 24) ?? ""}`;
  const [answers, setAnswers] = useCvPersistedState<Record<string, string>>(scope, {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  return (
    <div className="cv-exercise">
      {!hideHeader ? (
        <h2>
          <span className="cv-exercise-letter">{letter}</span>
          {track ? <TrackAudio track={track} /> : null}
          <span className="cv-instruction">{instruction}</span>
        </h2>
      ) : null}
      {lead}
      <ol className="cv-list" type={listType}>
        {items.map((item, index) => {
          const isExample = Boolean(item.example);
          const value = isExample ? item.answers[0]! : (answers[item.id] ?? "");
          const ok = matches(value, item.answers);
          const result = isExample
            ? undefined
            : show
              ? "correct"
              : checked
                ? ok
                  ? "correct"
                  : "wrong"
                : undefined;
          const mark =
            listType === "A"
              ? String.fromCharCode(65 + index)
              : listType === "a"
                ? String.fromCharCode(97 + index)
                : String(index + 1);
          const label = `${letter} question ${mark}`;
          return (
            <li key={item.id}>
              <span className="cv-body">
                {item.prompt}{" "}
                {isExample ? (
                  <span className="cv-exam-example">{item.answers[0]}</span>
                ) : choices ? (
                  <ChoiceGap
                    aria-label={label}
                    value={show ? item.answers[0]! : value}
                    choices={choices}
                    result={result}
                    onChange={(next) => {
                      setChecked(false);
                      setAnswers((current) => ({ ...current, [item.id]: next }));
                    }}
                  />
                ) : (
                  <input
                    className="cv-gap"
                    aria-label={label}
                    placeholder={placeholder}
                    value={show ? item.answers[0]! : value}
                    data-result={result}
                    readOnly={show}
                    onChange={(event) => {
                      setChecked(false);
                      setAnswers((current) => ({
                        ...current,
                        [item.id]: event.target.value,
                      }));
                    }}
                  />
                )}
              </span>
              {show && !isExample ? (
                <p className="cv-feedback" data-tone="ok">
                  Answer: {item.answers[0]}
                  {item.answers.length > 1 ? ` (also: ${item.answers.slice(1).join(", ")})` : ""}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>
      <ExerciseActions
        letter={letter}
        checked={checked}
        show={show}
        onToggleCheck={() => setChecked((value) => !value)}
        onToggleShow={() => setShow((value) => !value)}
      />
    </div>
  );
}

export function TfExercise({
  letter,
  instruction,
  items,
}: {
  letter: string;
  instruction: string;
  items: readonly { id: string; prompt: string; answers: readonly string[] }[];
}) {
  return (
    <MatchExercise
      letter={letter}
      instruction={instruction}
      items={items}
      choices={TF_CHOICES}
      persistKey={`tf:${letter}:${items.map((item) => item.id).join("|")}`}
    />
  );
}

/** Unit 1 · 3.1 — compound nouns from box A + box B (order-free blanks). */
export function CompoundNounExercise({
  letter,
  skill,
  instruction,
  boxA,
  boxB,
  items,
}: {
  letter: string;
  skill?: string;
  instruction: string;
  boxA: readonly string[];
  boxB: readonly string[];
  items: readonly { id: string; answers: readonly string[] }[];
}) {
  const [answers, setAnswers] = useCvPersistedState<Record<string, string>>(
    `compound:${letter}`,
    {},
  );
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  const results = (() => {
    if (!checked) return {} as Record<string, "correct" | "wrong">;
    const remaining = items.map((item) => item.answers.map((answer) => norm(answer)));
    const map: Record<string, "correct" | "wrong"> = {};
    for (const item of items) {
      const value = norm(answers[item.id] ?? "");
      if (!value) {
        map[item.id] = "wrong";
        continue;
      }
      const hit = remaining.findIndex((opts) => opts.includes(value));
      if (hit >= 0) {
        remaining.splice(hit, 1);
        map[item.id] = "correct";
      } else {
        map[item.id] = "wrong";
      }
    }
    return map;
  })();

  return (
    <div className="cv-exercise">
      <h2>
        <span className="cv-exercise-letter">{letter}</span>
        {skill ? <span className="cv-skill">{skill}</span> : null}
        <span className="cv-instruction">{instruction}</span>
      </h2>
      <div className="cv-compound">
        <div className="cv-compound-banks">
          <div className="cv-word-box" role="list" aria-label="Box A" data-label="A">
            {boxA.map((word) => (
              <span key={`a-${word}`} className="cv-word-box-item" role="listitem">
                {word}
              </span>
            ))}
          </div>
          <div className="cv-word-box" role="list" aria-label="Box B" data-label="B">
            {boxB.map((word) => (
              <span key={`b-${word}`} className="cv-word-box-item" role="listitem">
                {word}
              </span>
            ))}
          </div>
        </div>
        <ol className="cv-compound-answers">
          {items.map((item, index) => {
            const value = answers[item.id] ?? "";
            return (
              <li key={item.id}>
                <input
                  className="cv-gap"
                  aria-label={`${letter} question ${index + 1}`}
                  value={value}
                  data-result={results[item.id]}
                  onChange={(event) => {
                    setChecked(false);
                    setAnswers((current) => ({ ...current, [item.id]: event.target.value }));
                  }}
                />
              </li>
            );
          })}
        </ol>
      </div>
      {show && (
        <ul className="cv-list">
          {items.map((item) => (
            <li key={`ans-${item.id}`} className="cv-feedback" data-tone="ok">
              {item.answers[0]}
            </li>
          ))}
        </ul>
      )}
      <ExerciseActions
        letter={letter}
        checked={checked}
        show={show}
        onToggleCheck={() => setChecked((value) => !value)}
        onToggleShow={() => setShow((value) => !value)}
      />
    </div>
  );
}
