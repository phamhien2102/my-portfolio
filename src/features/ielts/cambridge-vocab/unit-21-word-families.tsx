"use client";

import { useMemo, useState, type DragEvent } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U21 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { MatchExercise } from "./unit-1-widgets";
import {
  UNIT_21_EX_2_1_COLUMNS,
  UNIT_21_EX_2_1_POOL,
  UNIT_21_EX_2_2_ITEMS,
  UNIT_21_EX_2_2_MEANINGS,
  UNIT_21_EX_2_3_EXAMPLES,
} from "./unit-21-content";

type SortColumnId = (typeof UNIT_21_EX_2_1_COLUMNS)[number]["id"];
type DropZone = SortColumnId | "pool";

const DRAG_MIME = "application/x-cv-u21-wf-word";

function buildWordToColumnMap() {
  const map: Record<string, SortColumnId> = {};
  for (const column of UNIT_21_EX_2_1_COLUMNS) {
    for (const word of column.words) map[word] = column.id as SortColumnId;
  }
  return map;
}

/** Unit 21 · Word families (book page 113). */
export function Unit21WordFamilies() {
  const wordToColumn = useMemo(() => buildWordToColumnMap(), []);

  const [cols, setCols] = useCvPersistedState<Record<string, SortColumnId>>(
    "unit-21-word-families:2.1-dnd",
    {},
  );
  const [colsChecked, setColsChecked] = useState(false);
  const [colsShow, setColsShow] = useState(false);

  const [dragWord, setDragWord] = useState<string | null>(null);
  const [dropOver, setDropOver] = useState<DropZone | null>(null);
  const [pickedWord, setPickedWord] = useState<string | null>(null);

  const placeWord = (word: string, column: SortColumnId) => {
    setColsChecked(false);
    setCols((current) => ({ ...current, [word]: column }));
    setPickedWord(null);
  };

  const clearWord = (word: string) => {
    setColsChecked(false);
    setCols((current) => {
      const next = { ...current };
      delete next[word];
      return next;
    });
    setPickedWord(null);
  };

  const onChipDragStart = (event: DragEvent<HTMLButtonElement>, word: string) => {
    event.dataTransfer.setData(DRAG_MIME, word);
    event.dataTransfer.setData("text/plain", word);
    event.dataTransfer.effectAllowed = "move";
    setDragWord(word);
    setPickedWord(null);
  };

  const onChipDragEnd = () => {
    setDragWord(null);
    setDropOver(null);
  };

  const allowDrop = (event: DragEvent, zone: DropZone) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    if (dropOver !== zone) setDropOver(zone);
  };

  const onZoneDrop = (event: DragEvent, zone: DropZone) => {
    event.preventDefault();
    const word = event.dataTransfer.getData(DRAG_MIME) || event.dataTransfer.getData("text/plain");
    setDropOver(null);
    setDragWord(null);
    if (!word) return;
    if (zone === "pool") clearWord(word);
    else placeWord(word, zone);
  };

  const onZoneClick = (zone: DropZone) => {
    if (!pickedWord) return;
    if (zone === "pool") clearWord(pickedWord);
    else placeWord(pickedWord, zone);
  };

  const columnForWord = (word: string): SortColumnId | null => {
    const found = wordToColumn[word];
    return found ?? null;
  };

  const suffixChoices = useMemo(() => ["A", "B", "C", "D", "E"] as const, []);

  const [examples, setExamples] = useCvPersistedState<Record<string, string>>(
    "unit-21-word-families:2.3",
    {},
  );
  const [examplesShow, setExamplesShow] = useState(false);

  return (
    <section id={CV_U21.wordFamilies} className="chapter">
      <p className="lead">
        <span className="cv-wash">{/* Book heading */}Word families</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.1</span>
          <span className="cv-instruction">
            Use your dictionary to check other words that can be made from the same base word. Put
            the following words into the correct columns to make new words.
          </span>
        </h2>

        <p className="cv-u9-sort-hint">
          Drag words into <em>the correct columns</em>. On touch: tap a word, then tap a column.
          Drop back on the word strip to remove.
        </p>

        <div
          className="cv-u9-sort-pool"
          role="list"
          aria-label="Word families pool"
          data-over={dropOver === "pool" ? "true" : undefined}
          onDragOver={(event) => allowDrop(event, "pool")}
          onDragLeave={() => setDropOver((current) => (current === "pool" ? null : current))}
          onDrop={(event) => onZoneDrop(event, "pool")}
          onClick={() => onZoneClick("pool")}
        >
          {UNIT_21_EX_2_1_POOL.filter((word) => !(cols[word] ?? "")).map((word) => (
            <button
              key={word}
              type="button"
              className="cv-u9-sort-chip"
              role="listitem"
              draggable
              data-dragging={dragWord === word ? "true" : undefined}
              data-picked={pickedWord === word ? "true" : undefined}
              aria-label={`${word}. Drag into a column, or tap then tap a column`}
              onDragStart={(event) => onChipDragStart(event, word)}
              onDragEnd={onChipDragEnd}
              onClick={(event) => {
                event.stopPropagation();
                setPickedWord((current) => (current === word ? null : word));
              }}
            >
              {word}
            </button>
          ))}
          {UNIT_21_EX_2_1_POOL.every((word) => cols[word]) ? (
            <span className="cv-u9-sort-empty">All words placed — drop here to remove</span>
          ) : null}
        </div>

        <div className="cv-u9-sort-table cv-u21-wf-table" aria-label="Word family columns">
          {UNIT_21_EX_2_1_COLUMNS.map((column) => (
            <div
              key={column.id}
              className="cv-u9-sort-col"
              data-over={dropOver === column.id ? "true" : undefined}
              onDragOver={(event) => allowDrop(event, column.id)}
              onDragLeave={() => setDropOver((current) => (current === column.id ? null : current))}
              onDrop={(event) => onZoneDrop(event, column.id)}
              onClick={() => onZoneClick(column.id)}
            >
              <p className="cv-u9-sort-head">
                <em>{column.label}</em>
              </p>
              <div className="cv-u9-sort-body">
                {UNIT_21_EX_2_1_POOL.filter((word) => (cols[word] ?? "") === column.id).map(
                  (word) => {
                    const ok = columnForWord(word) === column.id;
                    return (
                      <button
                        key={`${column.id}-${word}`}
                        type="button"
                        className="cv-u9-sort-chip"
                        draggable
                        data-placed="true"
                        data-dragging={dragWord === word ? "true" : undefined}
                        data-picked={pickedWord === word ? "true" : undefined}
                        data-result={colsChecked ? (ok ? "correct" : "wrong") : undefined}
                        aria-label={`${word}, ${column.label}. Drag to move, or click to pick up`}
                        onDragStart={(event) => onChipDragStart(event, word)}
                        onDragEnd={onChipDragEnd}
                        onClick={(event) => {
                          event.stopPropagation();
                          setPickedWord((current) => (current === word ? null : word));
                        }}
                      >
                        {word}
                      </button>
                    );
                  },
                )}
              </div>
            </div>
          ))}
        </div>

        {colsShow ? (
          <ul className="cv-list">
            {UNIT_21_EX_2_1_COLUMNS.map((column) => (
              <li key={`key-${column.id}`} className="cv-feedback" data-tone="ok">
                <em>{column.label}</em>: {column.words.join(", ")}
              </li>
            ))}
          </ul>
        ) : null}

        <ExerciseActions
          letter="2.1"
          checked={colsChecked}
          show={colsShow}
          onToggleCheck={() => setColsChecked((value) => !value)}
          onToggleShow={() => setColsShow((value) => !value)}
        />
      </div>

      <MatchExercise
        letter="2.2"
        instruction="Which of the groups of letters in column A are prefixes and which are suffixes? Match them to the meanings in column B."
        items={UNIT_21_EX_2_2_ITEMS}
        choices={suffixChoices as unknown as string[]}
        lead={
          <table className="cv-table" aria-label="Meaning key A to E">
            <tbody>
              {UNIT_21_EX_2_2_MEANINGS.map((m) => {
                const letter = m.slice(0, 1);
                const text = m.slice(2);
                return (
                  <tr key={letter}>
                    <th scope="row">{letter}</th>
                    <td>{text}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        }
      />

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.3</span>
          <span className="cv-instruction">Think of an example word for each prefix/suffix.</span>
        </h2>

        <ul className="cv-list">
          {UNIT_21_EX_2_3_EXAMPLES.map((item) => {
            const value = examples[item.id] ?? "";
            const answer = item.answers[0]!;
            const shown = examplesShow ? answer : value;
            return (
              <li key={item.id}>
                <span className="cv-body">
                  {item.prompt}{" "}
                  <input
                    className="cv-gap"
                    aria-label={`2.3 ${item.id}`}
                    value={shown}
                    readOnly={examplesShow}
                    data-result={undefined}
                    onChange={(event) => {
                      setExamples((current) => ({ ...current, [item.id]: event.target.value }));
                    }}
                  />
                </span>
              </li>
            );
          })}
        </ul>

        <ExerciseActions
          letter="2.3"
          checked={false}
          show={examplesShow}
          hideCheck
          onToggleCheck={() => undefined}
          onToggleShow={() => setExamplesShow((value) => !value)}
        />
      </div>
    </section>
  );
}
