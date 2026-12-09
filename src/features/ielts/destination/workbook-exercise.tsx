"use client";

import { Fragment, useId, useState, useSyncExternalStore, type ReactNode } from "react";

const storageEvent = "destination-b1-answers";
const temporaryAnswers = new Map<string, string>();
const emptySnapshot = () => "{}";

function answerKeyPrefix(section: string, edition = "b1") {
  return `destination-${edition}:with-answer-key:${section}:`;
}

function clearAnswerKeys(prefix: string) {
  const keys = new Set(Array.from(temporaryAnswers.keys()).filter((key) => key.startsWith(prefix)));
  try {
    const storage = window.localStorage;
    for (let index = 0; index < storage.length; index += 1) {
      const key = storage.key(index);
      if (key?.startsWith(prefix)) keys.add(key);
    }
  } catch {
    // In-memory answers still work when persistent storage is unavailable.
  }

  for (const key of keys) {
    try {
      window.localStorage.removeItem(key);
      temporaryAnswers.delete(key);
    } catch {
      temporaryAnswers.set(key, emptySnapshot());
    }
  }
  window.dispatchEvent(new Event(storageEvent));
}

export function resetUnitAnswers(unit: number) {
  clearAnswerKeys(answerKeyPrefix(`unit-${unit}`));
}

/** Clears every Destination B1 workbook answer (units, reviews, tests). */
export function clearAllDestinationB1Answers() {
  clearAnswerKeys("destination-b1:");
}

/** Clears localStorage answer blobs matching a course prefix and notifies subscribers. */
export function clearDestinationAnswerStore(prefix: string, eventName: string) {
  try {
    const storage = window.localStorage;
    const keys: string[] = [];
    for (let index = 0; index < storage.length; index += 1) {
      const key = storage.key(index);
      if (key?.startsWith(prefix)) keys.push(key);
    }
    for (const key of keys) storage.removeItem(key);
  } catch {
    /* private mode / quota */
  }
  window.dispatchEvent(new Event(eventName));
}

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(storageEvent, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(storageEvent, notify);
  };
}

function read(key: string) {
  try {
    return temporaryAnswers.get(key) ?? window.localStorage.getItem(key) ?? emptySnapshot();
  } catch {
    return temporaryAnswers.get(key) ?? emptySnapshot();
  }
}

function parse(raw: string): Record<string, string> {
  try {
    const value: unknown = JSON.parse(raw);
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return Object.fromEntries(
        Object.entries(value).filter(([, answer]) => typeof answer === "string"),
      );
    }
  } catch {
    // A malformed saved response can be replaced when the learner answers again.
  }
  return {};
}

function normalize(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replaceAll("’", "'")
    .replaceAll(",", "")
    .replace(/[.?!]+$/, "")
    .replace(/\s+/g, " ");
}

export type ExerciseState = {
  letter: string;
  answers: Record<string, string>;
  feedbackVisible: boolean;
  isChecked: (id: string) => boolean;
  showAnswers: boolean;
  update: (id: string, value: string, ...relatedIds: string[]) => void;
};

export function WorkbookExercise({
  unit = 1,
  edition = "b1",
  letter,
  storageLetter = letter,
  instruction,
  children,
}: {
  unit?: number | string;
  edition?: string;
  letter: string;
  storageLetter?: string;
  instruction: string;
  children: (state: ExerciseState) => ReactNode;
}) {
  const section =
    typeof unit === "number"
      ? `unit-${unit}`
      : unit.startsWith("pt")
        ? `progress-test-${unit.slice(2)}`
        : unit.startsWith("rt")
          ? `revision-test-${unit.slice(2)}`
          : `review-${unit.slice(1)}`;
  const key = answerKeyPrefix(section, edition) + storageLetter;
  const heading = useId();
  const answers = parse(useSyncExternalStore(subscribe, () => read(key), emptySnapshot));
  const [checkedAnswers, setCheckedAnswers] = useState<Record<string, string | null> | null>(null);
  const [showAnswers, setShowAnswers] = useState(false);
  const feedbackAction = checkedAnswers === null ? "Check answers" : "Hide feedback";
  const answerAction = showAnswers ? "Hide answers" : "Show answers";

  function isChecked(id: string) {
    return (
      checkedAnswers !== null && checkedAnswers[id] !== null && checkedAnswers[id] === answers[id]
    );
  }

  function update(id: string, value: string, ...relatedIds: string[]) {
    setCheckedAnswers((previous) => {
      if (!previous) return previous;
      const next = { ...previous };
      for (const changedId of [id, ...relatedIds]) next[changedId] = null;
      return next;
    });
    const next = JSON.stringify({ ...parse(read(key)), [id]: value });
    try {
      window.localStorage.setItem(key, next);
      temporaryAnswers.delete(key);
    } catch {
      temporaryAnswers.set(key, next);
    }
    window.dispatchEvent(new Event(storageEvent));
  }

  return (
    <section className="d1-workbook-exercise" aria-labelledby={heading}>
      <h2 id={heading}>
        <span className="d1-exercise-letter">{letter}</span> {instruction}
      </h2>
      <div aria-live="polite">
        {children({
          letter,
          answers,
          feedbackVisible: checkedAnswers !== null,
          isChecked,
          showAnswers,
          update,
        })}
      </div>
      <div className="d1-workbook-actions">
        <button
          type="button"
          className="d1-btn d1-workbook-action"
          aria-label={`${feedbackAction} for exercise ${letter}`}
          data-active={checkedAnswers !== null}
          onClick={() => setCheckedAnswers(checkedAnswers === null ? answers : null)}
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
          data-active={showAnswers}
          onClick={() => setShowAnswers(!showAnswers)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
            <circle cx="12" cy="12" r="2.5" />
            {showAnswers && <path d="m3 3 18 18" />}
          </svg>
          <span>{answerAction}</span>
        </button>
      </div>
    </section>
  );
}

type AnswerResult = "correct" | "incorrect" | "unanswered";

const resultLabels: Record<AnswerResult, string> = {
  correct: "Correct",
  incorrect: "Incorrect",
  unanswered: "Unanswered",
};

export function answerResult(
  checked: boolean,
  value: string | undefined,
  correct: boolean,
): AnswerResult | undefined {
  if (!checked) return undefined;
  if (!value?.trim()) return "unanswered";
  return correct ? "correct" : "incorrect";
}

export function matchesAnswer(value: string, answers: readonly string[]) {
  return answers.some((answer) => normalize(answer) === normalize(value));
}

export function AnswerFeedback({
  id,
  result,
  solution,
}: {
  id?: string;
  result?: AnswerResult;
  solution?: string;
}) {
  if (!result && !solution) return null;
  return (
    <span id={id} className="d1-workbook-feedback" data-result={result}>
      {result && <span className="sr-only">{resultLabels[result]}</span>}
      {solution && <span className="d1-workbook-solution">{solution}</span>}
    </span>
  );
}

export function AnswerField({
  state,
  item,
  id = String(item),
  answers,
  multiline = false,
  model = false,
  selfCheck = false,
  detail,
}: {
  state: ExerciseState;
  item: number;
  id?: string;
  answers: readonly string[];
  multiline?: boolean;
  model?: boolean;
  selfCheck?: boolean;
  detail?: string;
}) {
  const value = state.answers[id] ?? "";
  const result = answerResult(
    state.isChecked(id) && (!selfCheck || !value.trim()),
    value,
    matchesAnswer(value, answers),
  );
  const solution =
    state.showAnswers && answers.length > 0
      ? `${model ? "Model answer" : "Answer"}: ${answers[0]}`
      : undefined;
  const feedbackId = useId();
  const props = {
    value,
    "aria-label": `Exercise ${state.letter}, question ${item}${detail ? `, ${detail}` : ""}`,
    "aria-describedby": result || solution ? feedbackId : undefined,
    "data-result": result,
    autoComplete: "off",
    spellCheck: false,
  };

  return (
    <>
      {multiline ? (
        <textarea
          {...props}
          className="d1-workbook-field is-long"
          rows={2}
          onChange={(event) => state.update(id, event.target.value)}
        />
      ) : (
        <input
          {...props}
          className="d1-workbook-field"
          onChange={(event) => state.update(id, event.target.value)}
        />
      )}
      <AnswerFeedback id={feedbackId} result={result} solution={solution} />
    </>
  );
}
