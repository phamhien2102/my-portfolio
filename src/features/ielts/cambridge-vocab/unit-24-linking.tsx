"use client";

import { Fragment, useMemo, useState, type DragEvent } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U24 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { BankClozeExercise } from "./practice-widgets";
import {
  UNIT_24_ESSAY_QUESTION,
  UNIT_24_EX_1_2,
  UNIT_24_EX_1_2_BANK,
  UNIT_24_EX_1_2_MODEL,
  UNIT_24_EX_1_2_TEXT,
  UNIT_24_EX_2_2,
  UNIT_24_EX_2_3,
  UNIT_24_EX_2_3_BANK,
  UNIT_24_EX_2_3_TEXT,
  UNIT_24_LINK_COLUMNS,
  UNIT_24_LINK_EXAMPLE,
  UNIT_24_LINK_POOL,
  UNIT_24_TEST_TIP_LINKING,
  UNIT_24_TEST_TIP_START,
  type Unit24LinkColumnId,
} from "./unit-24-content";

const DRAG_MIME = "application/x-cv-u24-link";
const POOL_ID = "pool";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matchesLoose(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

function setsEqual(a: readonly string[], b: readonly string[]) {
  if (a.length !== b.length) return false;
  const left = [...a].map(norm).sort();
  const right = [...b].map(norm).sort();
  return left.every((value, index) => value === right[index]);
}

function defaultLinkPlacements(): Record<Unit24LinkColumnId, string[]> {
  return {
    sequencing: [UNIT_24_LINK_EXAMPLE.word],
    adding: [],
    contrasting: [],
    examples: [],
    alternative: [],
    explanation: [],
    conclusion: [],
  };
}

const ex12ById = Object.fromEntries(UNIT_24_EX_1_2.map((item) => [item.id, item]));

/** Unit 24 · Getting started + Linking words (book pages 122–123). */
export function Unit24Linking() {
  const [notes, setNotes] = useCvPersistedState("unit-24-linking:1.1-notes", "");

  const [intro, setIntro] = useCvPersistedState<Record<string, string>>("unit-24-linking:1.2", {});
  const [introChecked, setIntroChecked] = useState(false);
  const [introShow, setIntroShow] = useState(false);

  const [cols, setCols] = useCvPersistedState<Record<Unit24LinkColumnId, string[]>>(
    "unit-24-linking:2.1",
    defaultLinkPlacements(),
  );
  const [colsChecked, setColsChecked] = useState(false);
  const [colsShow, setColsShow] = useState(false);
  const [dragWord, setDragWord] = useState<string | null>(null);
  const [dropOver, setDropOver] = useState<string | null>(null);
  const [pickedWord, setPickedWord] = useState<string | null>(null);

  const [pick, setPick] = useCvPersistedState<Record<string, string>>("unit-24-linking:2.2", {});
  const [pickChecked, setPickChecked] = useState(false);
  const [pickShow, setPickShow] = useState(false);

  const placedWords = useMemo(() => new Set(Object.values(cols).flat().map(norm)), [cols]);

  // Each word has one function, so placing it moves it out of any other column.
  const placeWord = (word: string, column: Unit24LinkColumnId | typeof POOL_ID) => {
    if (norm(word) === norm(UNIT_24_LINK_EXAMPLE.word)) return;
    setColsChecked(false);
    setPickedWord(null);
    setCols((current) => {
      const next = {} as Record<Unit24LinkColumnId, string[]>;
      for (const [id, words] of Object.entries(current) as [Unit24LinkColumnId, string[]][]) {
        next[id] = words.filter((item) => norm(item) !== norm(word));
      }
      if (column !== POOL_ID) next[column] = [...(next[column] ?? []), word];
      return next;
    });
  };

  const onChipDragStart = (event: DragEvent<HTMLButtonElement>, word: string) => {
    event.dataTransfer.setData(DRAG_MIME, word);
    event.dataTransfer.setData("text/plain", word);
    event.dataTransfer.effectAllowed = "move";
    setDragWord(word);
    setPickedWord(null);
  };

  const dropTarget = (id: Unit24LinkColumnId | typeof POOL_ID) => ({
    "data-over": dropOver === id ? "true" : undefined,
    onDragOver: (event: DragEvent) => {
      event.preventDefault();
      event.dataTransfer.dropEffect = "move";
      if (dropOver !== id) setDropOver(id);
    },
    onDragLeave: () => setDropOver((current) => (current === id ? null : current)),
    onDrop: (event: DragEvent) => {
      event.preventDefault();
      const word =
        event.dataTransfer.getData(DRAG_MIME) || event.dataTransfer.getData("text/plain");
      setDropOver(null);
      setDragWord(null);
      if (word) placeWord(word, id);
    },
    onClick: () => {
      if (pickedWord) placeWord(pickedWord, id);
    },
  });

  const poolWords = UNIT_24_LINK_POOL.filter((word) => !placedWords.has(norm(word)));

  return (
    <section id={CV_U24.linking} className="chapter">
      <p className="lead">
        <span className="cv-wash">Getting started</span>
      </p>

      {/* Tip sticks through 1.1–1.2 while Getting started scrolls. */}
      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.1</span>
              <span className="cv-instruction">
                Look at this essay question and consider whether you agree or disagree with the
                statement.
              </span>
            </h2>
            {UNIT_24_ESSAY_QUESTION.map((line) => (
              <p key={line.slice(0, 32)} className="cv-body">
                <strong>{line}</strong>
              </p>
            ))}
            <textarea
              className="cv-notes"
              rows={4}
              aria-label="1.1 notes: do you agree or disagree?"
              placeholder="Notes — do you agree or disagree, and why?"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
            />
          </div>

          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.2</span>
              <span className="cv-instruction">
                Replace the underlined words in the introductory sentences below with a suitable
                word from the box.
              </span>
            </h2>
            <div className="cv-word-box" role="list" aria-label="Word box">
              {UNIT_24_EX_1_2_BANK.map((word) => (
                <span key={word} className="cv-word-box-item" role="listitem">
                  {word}
                </span>
              ))}
            </div>
            <div className="cv-essay">
              <p className="cv-body cv-essay-p">
                {UNIT_24_EX_1_2_TEXT.split(/(\{\{\d+\}\})/g).map((chunk, index) => {
                  const mark = /^\{\{(\d+)\}\}$/.exec(chunk);
                  if (!mark) return <Fragment key={`t-${index}`}>{chunk}</Fragment>;
                  const item = ex12ById[mark[1]!];
                  if (!item) return null;
                  return (
                    <span key={`m-${item.id}`} className="cv-essay-mark">
                      <sup>{item.id}</sup>
                      <u>{item.underlined}</u>
                    </span>
                  );
                })}
              </p>
            </div>
            <ol className="cv-essay-answers">
              {UNIT_24_EX_1_2.map((item) => {
                const value = intro[item.id] ?? "";
                const ok = matchesLoose(value, item.answers);
                return (
                  <li key={`ans-${item.id}`}>
                    <span className="cv-essay-ans-num">{item.id}</span>
                    <input
                      className="cv-gap"
                      aria-label={`Replacement for “${item.underlined}”`}
                      placeholder={item.underlined}
                      value={introShow ? item.answers[0] : value}
                      data-result={
                        introShow
                          ? "correct"
                          : introChecked
                            ? ok
                              ? "correct"
                              : "wrong"
                            : undefined
                      }
                      readOnly={introShow}
                      onChange={(event) => {
                        setIntroChecked(false);
                        setIntro((current) => ({ ...current, [item.id]: event.target.value }));
                      }}
                    />
                  </li>
                );
              })}
            </ol>
            {introShow && (
              <p className="cv-feedback" data-tone="ok">
                {UNIT_24_EX_1_2_MODEL}
              </p>
            )}
            <ExerciseActions
              letter="1.2"
              checked={introChecked}
              show={introShow}
              onToggleCheck={() => setIntroChecked((value) => !value)}
              onToggleShow={() => setIntroShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Test tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">{UNIT_24_TEST_TIP_START}</p>
          </div>
        </aside>
      </div>

      <p className="lead">
        <span className="cv-wash">Linking words</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.1</span>
          <span className="cv-instruction">
            These words and phrases can be used to link ideas together. Put the words and phrases
            into the correct column according to their function.
          </span>
        </h2>
        {/* Table stays inside the spread so the vocab note sticks while sorting. */}
        <div className="cv-spread cv-spread-note">
          <div className="cv-spread-main">
            <p className="cv-u9-sort-hint">
              Drag a word into a column (or tap a word, then a column). Tap a placed chip, or drag
              it back to the box, to return it.
            </p>
            <div
              className="cv-u9-sort-pool"
              role="list"
              aria-label="Linking words pool"
              {...dropTarget(POOL_ID)}
            >
              {poolWords.length === 0 ? (
                <span className="cv-u9-sort-empty">All words placed</span>
              ) : (
                poolWords.map((word) => (
                  <button
                    key={word}
                    type="button"
                    className="cv-u9-sort-chip"
                    role="listitem"
                    draggable
                    data-dragging={dragWord === word ? "true" : undefined}
                    data-picked={pickedWord === word ? "true" : undefined}
                    aria-label={`${word}. Drag into a column`}
                    onDragStart={(event) => onChipDragStart(event, word)}
                    onDragEnd={() => {
                      setDragWord(null);
                      setDropOver(null);
                    }}
                    onClick={(event) => {
                      event.stopPropagation();
                      setPickedWord((current) => (current === word ? null : word));
                    }}
                  >
                    {word}
                  </button>
                ))
              )}
            </div>
            <div className="cv-u9-sort-table cv-u24-link-table">
              {UNIT_24_LINK_COLUMNS.map((column) => {
                const placed = cols[column.id] ?? [];
                const columnOk = setsEqual(placed, column.words);
                return (
                  <div key={column.id} className="cv-u9-sort-col" {...dropTarget(column.id)}>
                    <p className="cv-u9-sort-head">
                      <em>{column.label}</em>
                    </p>
                    <div className="cv-u9-sort-body">
                      {placed.length === 0 ? (
                        <span className="cv-u9-sort-empty">Drop words here</span>
                      ) : (
                        placed.map((word) => {
                          const isExample = norm(word) === norm(UNIT_24_LINK_EXAMPLE.word);
                          return (
                            <button
                              key={`${column.id}-${word}`}
                              type="button"
                              className="cv-u9-sort-chip"
                              data-placed="true"
                              draggable={!isExample}
                              data-result={
                                isExample
                                  ? undefined
                                  : colsShow
                                    ? "correct"
                                    : colsChecked
                                      ? column.words.some((item) => norm(item) === norm(word))
                                        ? "correct"
                                        : "wrong"
                                      : undefined
                              }
                              onDragStart={(event) => onChipDragStart(event, word)}
                              onDragEnd={() => {
                                setDragWord(null);
                                setDropOver(null);
                              }}
                              onClick={(event) => {
                                event.stopPropagation();
                                placeWord(word, POOL_ID);
                              }}
                            >
                              {isExample ? <em>{word}</em> : word}
                            </button>
                          );
                        })
                      )}
                    </div>
                    {colsShow && !columnOk && (
                      <p className="cv-feedback" data-tone="ok">
                        {column.words.join(", ")}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
            <ExerciseActions
              letter="2.1"
              checked={colsChecked}
              show={colsShow}
              onToggleCheck={() => setColsChecked((value) => !value)}
              onToggleShow={() => setColsShow((value) => !value)}
            />
          </div>
          <aside className="cv-spread-margin" aria-label="Vocabulary note">
            <div className="cv-note">
              <p className="cv-note-title">Vocabulary note</p>
              <p className="cv-body">
                <em>Because</em> is a conjunction and is used to give a reason:{" "}
                <em>
                  The car crashed <strong>because</strong> the brakes didn’t work.
                </em>{" "}
                <em>Because of</em> is a preposition and means <em>as a result of</em>:{" "}
                <em>
                  The hospital closed <strong>because of</strong> a lack of funds.
                </em>
              </p>
            </div>
          </aside>
        </div>
      </div>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">2.2</span>
              <span className="cv-instruction">
                Underline the correct linking words in the following sentences.
              </span>
            </h2>
            <ol className="cv-list">
              {UNIT_24_EX_2_2.map((item) => {
                const isExample = "example" in item && item.example;
                const value = isExample ? item.answers[0] : (pick[item.id] ?? "");
                return (
                  <li key={item.id}>
                    <span className="cv-body">
                      {item.before}{" "}
                      <span
                        className="cv-slash"
                        role="group"
                        aria-label={`Linking word ${item.id}`}
                      >
                        {item.choices.map((choice, index) => {
                          const picked = value === choice;
                          const ok = matchesLoose(choice, item.answers);
                          let result: "correct" | "wrong" | undefined;
                          if (isExample && ok) result = "correct";
                          else if (!isExample && pickShow && ok) result = "correct";
                          else if (!isExample && pickChecked && picked)
                            result = ok ? "correct" : "wrong";
                          return (
                            <Fragment key={choice}>
                              {index > 0 ? <span className="cv-slash-sep"> / </span> : null}
                              <button
                                type="button"
                                className="cv-slash-opt"
                                data-picked={picked ? "true" : undefined}
                                data-result={result}
                                disabled={Boolean(isExample)}
                                aria-pressed={picked}
                                onClick={() => {
                                  if (isExample) return;
                                  setPickChecked(false);
                                  setPick((current) => ({ ...current, [item.id]: choice }));
                                }}
                              >
                                <em>{choice}</em>
                              </button>
                            </Fragment>
                          );
                        })}
                      </span>
                      {/^[,.;]/.test(item.after) ? "" : " "}
                      {item.after}
                    </span>
                  </li>
                );
              })}
            </ol>
            <ExerciseActions
              letter="2.2"
              checked={pickChecked}
              show={pickShow}
              onToggleCheck={() => setPickChecked((value) => !value)}
              onToggleShow={() => setPickShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Test tip and vocabulary note">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">{UNIT_24_TEST_TIP_LINKING}</p>
          </div>
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">
              The following linking words and phrases must be followed by a noun and cannot be
              followed by a clause: <em>because of, as a result of, in spite of, despite</em>:{" "}
              <em>
                I enjoyed my holiday <strong>in spite of</strong> the bad weather.
              </em>{" "}
              NOT{" "}
              <em>
                <s className="cv-strike">in spite of the weather was bad</s>
              </em>
              .
            </p>
          </div>
        </aside>
      </div>

      <BankClozeExercise
        letter="2.3"
        instruction="Improve the essay by inserting the correct linking words and phrases. There may be more than one possible answer."
        bank={UNIT_24_EX_2_3_BANK}
        items={UNIT_24_EX_2_3}
        template={UNIT_24_EX_2_3_TEXT}
        persistKey="unit-24-linking:2.3"
        reuseBank
      />
    </section>
  );
}
