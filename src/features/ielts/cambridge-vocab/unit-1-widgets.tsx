"use client";

import { useState } from "react";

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
  const [answers, setAnswers] = useState<Record<number, string>>({});
  return (
    <ol className="cv-list">
      {topics.map((topic, index) => (
        <li key={topic}>
          <span className="cv-body">
            {topic}{" "}
            <select
              className="cv-gap"
              aria-label={`Topic ${index + 1}`}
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
          </span>
          <p className="cv-feedback" style={{ color: "var(--cv-muted)" }}>
            Self-check — answers vary.
          </p>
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
  const [answers, setAnswers] = useState<
    Record<string, { topic: string; words: string; person: string }>
  >({});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  return (
    <>
      <div style={{ overflowX: "auto" }}>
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

export function MatchExercise({
  letter,
  instruction,
  items,
  placeholder = "Answer",
  track,
}: {
  letter: string;
  instruction: string;
  items: readonly { id: string; prompt: string; answers: readonly string[] }[];
  placeholder?: string;
  /** Listening track id from the CD (e.g. `1a`) — shows a headphone play chip. */
  track?: string;
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);

  return (
    <div className="cv-exercise">
      <h2>
        <span className="cv-exercise-letter">{letter}</span>
        {track ? <TrackAudio track={track} /> : null}
        <span className="cv-instruction">{instruction}</span>
      </h2>
      <ol className="cv-list">
        {items.map((item, index) => {
          const value = answers[item.id] ?? "";
          const ok = matches(value, item.answers);
          return (
            <li key={item.id}>
              <span className="cv-body">
                {item.prompt}{" "}
                <input
                  className="cv-gap"
                  aria-label={`${letter} question ${index + 1}`}
                  placeholder={placeholder}
                  value={value}
                  data-result={checked ? (ok ? "correct" : "wrong") : undefined}
                  onChange={(event) => {
                    setChecked(false);
                    setAnswers((current) => ({ ...current, [item.id]: event.target.value }));
                  }}
                />
              </span>
              {show && (
                <p className="cv-feedback" data-tone="ok">
                  Answer: {item.answers[0]}
                  {item.answers.length > 1 ? ` (also: ${item.answers.slice(1).join(", ")})` : ""}
                </p>
              )}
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
    <MatchExercise letter={letter} instruction={instruction} items={items} placeholder="T / F" />
  );
}
