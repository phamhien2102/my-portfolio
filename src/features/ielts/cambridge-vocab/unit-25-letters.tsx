"use client";

import { useMemo, useState, type DragEvent } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U25 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { GapExercise } from "./practice-widgets";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_25_EX_1_1_COLUMNS,
  UNIT_25_EX_1_1_EXAMPLES,
  UNIT_25_EX_1_1_POOL,
  UNIT_25_EX_1_2,
  UNIT_25_EX_1_3,
  UNIT_25_EX_1_4,
  UNIT_25_EX_1_4_B,
  UNIT_25_EX_1_4_CHOICES,
  UNIT_25_EX_1_5,
  UNIT_25_TEST_TIP_TASK_1,
  type Unit25Salutation,
  type Unit25SortColumn,
} from "./unit-25-content";

const DRAG_MIME = "application/x-cv-u25-sort-word";

function norm(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[.,!]+$/g, "")
    .replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

/**
 * Book column sort where each word belongs to exactly one column: a placed
 * word leaves the pool, and the printed example stays locked in its column.
 */
export function Unit25ColumnSort({
  letter,
  instruction,
  pool,
  columns,
  examples,
  persistKey,
  ariaLabel,
}: {
  letter: string;
  instruction: string;
  pool: readonly string[];
  columns: readonly Unit25SortColumn[];
  /** Printed example word → column id; always placed, never scored. */
  examples: Readonly<Record<string, string>>;
  persistKey: string;
  ariaLabel: string;
}) {
  const keyByWord = useMemo(() => {
    const map: Record<string, string> = {};
    for (const column of columns) for (const word of column.words) map[word] = column.id;
    return map;
  }, [columns]);

  const [placed, setPlaced] = useCvPersistedState<Record<string, string>>(persistKey, {});
  const [checked, setChecked] = useState(false);
  const [show, setShow] = useState(false);
  const [dragWord, setDragWord] = useState<string | null>(null);
  const [dropOver, setDropOver] = useState<string | null>(null);
  const [pickedWord, setPickedWord] = useState<string | null>(null);

  const columnOf = (word: string) =>
    examples[word] ?? (show ? keyByWord[word] : placed[word]) ?? null;

  const placeWord = (word: string, column: string) => {
    if (show || examples[word]) return;
    setChecked(false);
    setPlaced((current) => ({ ...current, [word]: column }));
    setPickedWord(null);
  };

  const clearWord = (word: string) => {
    if (show) return;
    setChecked(false);
    setPlaced((current) => {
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

  const allowDrop = (event: DragEvent, zone: string) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    if (dropOver !== zone) setDropOver(zone);
  };

  const onZoneDrop = (event: DragEvent, zone: string) => {
    event.preventDefault();
    const word = event.dataTransfer.getData(DRAG_MIME) || event.dataTransfer.getData("text/plain");
    setDropOver(null);
    setDragWord(null);
    if (!word) return;
    if (zone === "pool") clearWord(word);
    else placeWord(word, zone);
  };

  const onZoneClick = (zone: string) => {
    if (!pickedWord) return;
    if (zone === "pool") clearWord(pickedWord);
    else placeWord(pickedWord, zone);
  };

  const unplaced = pool.filter((word) => !columnOf(word));
  const exampleWords = Object.keys(examples);

  return (
    <div className="cv-exercise">
      <h2>
        <span className="cv-exercise-letter">{letter}</span>
        <span className="cv-instruction">{instruction}</span>
      </h2>
      <p className="cv-u9-sort-hint">
        Drag each word into a column. On touch: tap a word, then tap a column. Drop back on the word
        strip to remove.
      </p>
      <div
        className="cv-u9-sort-pool"
        role="list"
        aria-label={ariaLabel}
        data-over={dropOver === "pool" ? "true" : undefined}
        onDragOver={(event) => allowDrop(event, "pool")}
        onDragLeave={() => setDropOver((current) => (current === "pool" ? null : current))}
        onDrop={(event) => onZoneDrop(event, "pool")}
        onClick={() => onZoneClick("pool")}
      >
        {unplaced.map((word) => (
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
        {unplaced.length === 0 ? (
          <span className="cv-u9-sort-empty">All words placed — drop here to remove</span>
        ) : null}
      </div>

      {/* Same 4×2 + last-col span as Unit 24 · 2.1 — seven letter-type / linking columns. */}
      <div className="cv-u9-sort-table cv-u24-link-table">
        {columns.map((column) => {
          const words = [...exampleWords, ...pool].filter((word) => columnOf(word) === column.id);
          return (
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
                {words.length === 0 ? (
                  <span className="cv-u9-sort-empty">Drop words here</span>
                ) : (
                  words.map((word) => {
                    const isExample = Boolean(examples[word]);
                    const ok = keyByWord[word] === column.id;
                    return (
                      <button
                        key={`${column.id}-${word}`}
                        type="button"
                        className="cv-u9-sort-chip"
                        draggable={!isExample && !show}
                        data-placed="true"
                        data-example={isExample ? "true" : undefined}
                        data-dragging={dragWord === word ? "true" : undefined}
                        data-picked={pickedWord === word ? "true" : undefined}
                        data-result={
                          isExample
                            ? undefined
                            : show
                              ? "correct"
                              : checked
                                ? ok
                                  ? "correct"
                                  : "wrong"
                                : undefined
                        }
                        aria-label={
                          isExample
                            ? `${word}, ${column.label} (example)`
                            : `${word}, ${column.label}. Drag to move, or click to pick up`
                        }
                        onDragStart={(event) => onChipDragStart(event, word)}
                        onDragEnd={onChipDragEnd}
                        onClick={(event) => {
                          event.stopPropagation();
                          if (isExample || show) return;
                          setPickedWord((current) => (current === word ? null : word));
                        }}
                      >
                        {isExample ? <em>{word}</em> : word}
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
      <ExerciseActions
        letter={letter}
        checked={checked}
        show={show}
        onToggleCheck={() => setChecked((value) => !value)}
        onToggleShow={() => {
          setPickedWord(null);
          setShow((value) => !value);
        }}
      />
    </div>
  );
}

function openingOk(value: string, kind: Unit25Salutation) {
  const n = norm(value);
  if (!n.startsWith("dear ")) return false;
  const rest = n.slice(5);
  const titled = /^(mr|mrs|ms|miss|dr)\.?\s+\S/.test(rest);
  if (kind === "sir-madam") return /^sir\s*(or|\/)\s*madam$/.test(rest);
  if (kind === "title-family") return titled;
  return !titled && !/sir|madam/.test(rest) && rest.length > 0;
}

/** Unit 25 · Writing Task 1 letters (book pages 126–127). */
export function Unit25Letters() {
  const [prep, setPrep] = useCvPersistedState<Record<string, string>>("unit-25-letters:1.3", {});
  const [prepChecked, setPrepChecked] = useState(false);
  const [prepShow, setPrepShow] = useState(false);

  const [match14, setMatch14] = useCvPersistedState<Record<string, string>>(
    "unit-25-letters:1.4",
    {},
  );
  const [match14Checked, setMatch14Checked] = useState(false);
  const [match14Show, setMatch14Show] = useState(false);

  const [ends, setEnds] = useCvPersistedState<Record<string, string>>("unit-25-letters:1.5", {});
  const [endsChecked, setEndsChecked] = useState(false);
  const [endsShow, setEndsShow] = useState(false);

  const setEnd = (key: string, value: string) => {
    setEndsChecked(false);
    setEnds((current) => ({ ...current, [key]: value }));
  };

  return (
    <section id={CV_U25.letters} className="chapter">
      <p className="lead">
        <span className="cv-wash">Writing Task 1</span>
      </p>

      <div className="cv-note" data-kind="tip">
        <p className="cv-note-title">Test tip</p>
        <p className="cv-body">{UNIT_25_TEST_TIP_TASK_1}</p>
      </div>

      <Unit25ColumnSort
        letter="1.1"
        instruction="Put the words into the correct column according to the type of letter they might be used in. Use your notebook."
        pool={UNIT_25_EX_1_1_POOL}
        columns={UNIT_25_EX_1_1_COLUMNS}
        examples={UNIT_25_EX_1_1_EXAMPLES}
        persistKey="unit-25-letters:1.1"
        ariaLabel="Letter vocabulary pool"
      />

      <GapExercise
        letter="1.2"
        instruction="Use a word from the table in 1.1 to complete the sentences."
        items={UNIT_25_EX_1_2}
        persistKey="unit-25-letters:1.2"
      />

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.3</span>
              <span className="cv-instruction">
                Underline the correct preposition in each sentence. Sometimes no preposition is
                necessary.
              </span>
            </h2>
            <ol className="cv-list">
              {UNIT_25_EX_1_3.map((item) => {
                const isExample = "example" in item && item.example;
                const value = prep[item.id] ?? "";
                const ok = value === item.answer;
                return (
                  <li key={item.id}>
                    <span className="cv-body">
                      {item.before}{" "}
                      {isExample ? (
                        <span className="cv-exam-example">{item.answer}</span>
                      ) : (
                        <ChoiceGap
                          aria-label={`1.3 question ${item.id}`}
                          value={prepShow ? item.answer : value}
                          choices={item.choices}
                          result={
                            prepShow
                              ? "correct"
                              : prepChecked
                                ? ok
                                  ? "correct"
                                  : "wrong"
                                : undefined
                          }
                          onChange={(next) => {
                            setPrepChecked(false);
                            setPrep((current) => ({ ...current, [item.id]: next }));
                          }}
                        />
                      )}{" "}
                      {item.after}
                    </span>
                  </li>
                );
              })}
            </ol>
            <ExerciseActions
              letter="1.3"
              checked={prepChecked}
              show={prepShow}
              onToggleCheck={() => setPrepChecked((value) => !value)}
              onToggleShow={() => setPrepShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Vocabulary note">
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">
              Note that the phrasal verb <em>to look forward</em> is always followed by{" "}
              <em>to + ing</em>:{" "}
              <em>
                I am <strong>looking forward to</strong> catching up with you soon.
              </em>{" "}
              In formal letters we use the simple present tense rather than the present continuous:{" "}
              <em>
                I <strong>look</strong> forward to hearing from you in the near future.
              </em>
            </p>
          </div>
        </aside>
      </div>

      {/* Note sticks through 1.4–1.5 while letter endings scroll. */}
      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.4</span>
              <span className="cv-instruction">
                Match the words in column <strong>A</strong> with the words in column{" "}
                <strong>B</strong> to form some common phrases used at the end of letters.
              </span>
            </h2>
            <div className="cv-match-cols cv-u25-14-match">
              <div className="cv-match-col">
                <p className="cv-match-heading">A</p>
                <ol className="cv-list">
                  {UNIT_25_EX_1_4.map((item) => {
                    const isExample = "example" in item && item.example;
                    const value = isExample
                      ? item.answers[0]!
                      : match14Show
                        ? item.answers[0]!
                        : (match14[item.id] ?? "");
                    const ok = matches(value, item.answers);
                    return (
                      <li key={item.id}>
                        <span className="cv-body cv-u25-14-row">
                          <span className="cv-u25-14-word">{item.prompt}</span>
                          {isExample ? (
                            <span className="cv-exam-example">{item.answers[0]}</span>
                          ) : (
                            <ChoiceGap
                              aria-label={`1.4 ${item.prompt}`}
                              value={value}
                              choices={UNIT_25_EX_1_4_CHOICES}
                              result={
                                match14Show
                                  ? "correct"
                                  : match14Checked
                                    ? ok
                                      ? "correct"
                                      : "wrong"
                                    : undefined
                              }
                              onChange={(next) => {
                                setMatch14Checked(false);
                                setMatch14((current) => ({ ...current, [item.id]: next }));
                              }}
                            />
                          )}
                        </span>
                        {match14Show && !isExample ? (
                          <p className="cv-feedback" data-tone="ok">
                            Answer: {item.answers.join(" / ")}
                          </p>
                        ) : null}
                      </li>
                    );
                  })}
                </ol>
              </div>
              <div className="cv-match-col">
                <p className="cv-match-heading">B</p>
                <ol className="cv-list cv-defs" type="A" aria-label="Column B">
                  {UNIT_25_EX_1_4_B.map((item) => (
                    <li key={item.id}>
                      <span className="cv-body">{item.text}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <ExerciseActions
              letter="1.4"
              checked={match14Checked}
              show={match14Show}
              onToggleCheck={() => setMatch14Checked((value) => !value)}
              onToggleShow={() => setMatch14Show((value) => !value)}
            />
          </div>

          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.5</span>
              <span className="cv-instruction">
                What is the best way to begin and end a letter to these people?
              </span>
            </h2>
            <ol className="cv-list">
              {UNIT_25_EX_1_5.map((item) => {
                const openKey = `${item.id}-open`;
                const closeKey = `${item.id}-close`;
                const [openAnswer, closeAnswer] = item.key.split(" … ");
                const openOk = openingOk(ends[openKey] ?? "", item.opening);
                const closeOk = (item.closings as readonly string[]).includes(
                  norm(ends[closeKey] ?? ""),
                );
                const tone = (ok: boolean) =>
                  endsShow ? "correct" : endsChecked ? (ok ? "correct" : "wrong") : undefined;
                return (
                  <li key={item.id}>
                    <p className="cv-body">{item.prompt}</p>
                    <span className="cv-body">
                      <input
                        className="cv-gap"
                        style={{ minWidth: "14rem" }}
                        aria-label={`1.5 question ${item.id} opening`}
                        placeholder="Dear …"
                        value={endsShow ? openAnswer! : (ends[openKey] ?? "")}
                        data-result={tone(openOk)}
                        readOnly={endsShow}
                        onChange={(event) => setEnd(openKey, event.target.value)}
                      />{" "}
                      …{" "}
                      <input
                        className="cv-gap"
                        style={{ minWidth: "10rem" }}
                        aria-label={`1.5 question ${item.id} ending`}
                        placeholder="Ending"
                        value={endsShow ? closeAnswer! : (ends[closeKey] ?? "")}
                        data-result={tone(closeOk)}
                        readOnly={endsShow}
                        onChange={(event) => setEnd(closeKey, event.target.value)}
                      />
                    </span>
                  </li>
                );
              })}
            </ol>
            <ExerciseActions
              letter="1.5"
              checked={endsChecked}
              show={endsShow}
              onToggleCheck={() => setEndsChecked((value) => !value)}
              onToggleShow={() => setEndsShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Vocabulary note">
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">
              Be careful with the spelling of the following words: <em>grateful</em>,{" "}
              <em>sincerely</em>, <em>faithfully</em>. Register is important when writing a letter.
              Make sure the language you use is not too informal if the letter is a very formal one,
              or too formal if the letter is to someone you know well.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
