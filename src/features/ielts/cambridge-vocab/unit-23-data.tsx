"use client";

import { useMemo, useState, type DragEvent } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U23 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { ChartTypesFigure, RecyclingRatesFigure } from "./exercise-figure";
import { BankClozeExercise } from "./practice-widgets";
import { MatchExercise } from "./unit-1-widgets";
import {
  UNIT_23_EX_1_1,
  UNIT_23_EX_1_1_CHOICES,
  UNIT_23_EX_1_2_PROMPT,
  UNIT_23_EX_1_3,
  UNIT_23_EX_1_3_ANSWERS,
  UNIT_23_EX_1_5,
  UNIT_23_EX_1_6,
  UNIT_23_EX_1_7,
  UNIT_23_EX_1_7_BANK,
  UNIT_23_EX_1_7_TEXT,
  UNIT_23_TEST_TIP_OPEN,
  UNIT_23_TREND_COLUMNS,
  UNIT_23_TREND_POOL,
  UNIT_23_WRITING_TASK_PROMPT,
  type Unit23TrendColumnId,
} from "./unit-23-content";

const DRAG_MIME = "application/x-cv-u23-trend";
const EXAMPLE_WORDS = new Set(["fall", "rise", "unchanged", "fluctuate"]);
const WORD_TARGET = 150;

function countWords(text: string) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matchesLoose(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

function defaultTrendPlacements(): Record<Unit23TrendColumnId, string[]> {
  return {
    fall: ["fall"],
    rise: ["rise"],
    unchanged: ["unchanged"],
    fluctuate: ["fluctuate"],
  };
}

function setsEqual(a: readonly string[], b: readonly string[]) {
  if (a.length !== b.length) return false;
  const left = [...a].map(norm).sort();
  const right = [...b].map(norm).sort();
  return left.every((value, index) => value === right[index]);
}

/** Unit 23 · Data, graphs and tables (book pages 118–120). */
export function Unit23Data() {
  const [sig, setSig] = useCvPersistedState<string[]>("unit-23-data:1.3", []);
  const [sigChecked, setSigChecked] = useState(false);
  const [sigShow, setSigShow] = useState(false);

  const [cols, setCols] = useCvPersistedState<Record<Unit23TrendColumnId, string[]>>(
    "unit-23-data:1.4",
    defaultTrendPlacements(),
  );
  const [colsChecked, setColsChecked] = useState(false);
  const [colsShow, setColsShow] = useState(false);
  const [dragWord, setDragWord] = useState<string | null>(null);
  const [dropOver, setDropOver] = useState<Unit23TrendColumnId | null>(null);
  const [pickedWord, setPickedWord] = useState<string | null>(null);

  const [prep, setPrep] = useCvPersistedState<Record<string, string>>("unit-23-data:1.5", {});
  const [prepChecked, setPrepChecked] = useState(false);
  const [prepShow, setPrepShow] = useState(false);

  const [xform, setXform] = useCvPersistedState<Record<string, string>>("unit-23-data:1.6", {});
  const [xformChecked, setXformChecked] = useState(false);
  const [xformShow, setXformShow] = useState(false);

  const [notes, setNotes] = useCvPersistedState("unit-23-data:1.2-notes", "");
  const noteWords = countWords(notes);
  const noteMet = noteWords >= WORD_TARGET;

  const expectedByColumn = useMemo(() => {
    const map = {} as Record<Unit23TrendColumnId, readonly string[]>;
    for (const column of UNIT_23_TREND_COLUMNS) map[column.id] = column.words;
    return map;
  }, []);

  const toggleSig = (id: string) => {
    setSigChecked(false);
    setSig((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    );
  };

  const sigOk = setsEqual(sig, UNIT_23_EX_1_3_ANSWERS);

  const addToColumn = (word: string, column: Unit23TrendColumnId) => {
    if (EXAMPLE_WORDS.has(word)) return;
    setColsChecked(false);
    setCols((current) => {
      const existing = current[column] ?? [];
      if (existing.some((item) => norm(item) === norm(word))) return current;
      return { ...current, [column]: [...existing, word] };
    });
    setPickedWord(null);
  };

  const removeFromColumn = (word: string, column: Unit23TrendColumnId) => {
    if (EXAMPLE_WORDS.has(word) && (cols[column] ?? []).filter((w) => w === word).length <= 1) {
      // Keep the printed example seed.
      return;
    }
    setColsChecked(false);
    setCols((current) => ({
      ...current,
      [column]: (current[column] ?? []).filter((item) => item !== word),
    }));
  };

  const onChipDragStart = (event: DragEvent<HTMLButtonElement>, word: string) => {
    event.dataTransfer.setData(DRAG_MIME, word);
    event.dataTransfer.setData("text/plain", word);
    event.dataTransfer.effectAllowed = "copy";
    setDragWord(word);
    setPickedWord(null);
  };

  return (
    <section id={CV_U23.data} className="chapter">
      <p className="lead">
        <span className="cv-wash">Data, graphs and tables</span>
      </p>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">{UNIT_23_TEST_TIP_OPEN}</p>
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Error warning">
          <div className="cv-note" data-kind="error">
            <p className="cv-note-title">Error warning!</p>
            <p className="cv-body">
              Make sure you spell these words correctly: <em>pie chart</em> NOT{" "}
              <em>
                <s className="cv-strike">pie / pie chat</s>
              </em>
              ; <em>graph</em> NOT{" "}
              <em>
                <s className="cv-strike">graft</s>
              </em>
              .
            </p>
          </div>
        </aside>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.1</span>
          <span className="cv-instruction">Match the labels to the correct illustrations.</span>
        </h2>
        <ChartTypesFigure />
        <MatchExercise
          letter="1.1"
          hideHeader
          instruction="Match the labels to the correct illustrations."
          choices={UNIT_23_EX_1_1_CHOICES}
          items={UNIT_23_EX_1_1.map((item) => ({
            id: item.id,
            prompt: item.prompt,
            answers: item.answers,
          }))}
          persistKey="unit-23-data:1.1"
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <span className="cv-instruction">{UNIT_23_EX_1_2_PROMPT}</span>
        </h2>
        <p className="cv-exam-rubric">You should spend about 20 minutes on this task.</p>
        <p className="cv-body">
          Write a report for a university lecturer describing the information below.
        </p>
        <p className="cv-exam-rubric">Write at least 150 words.</p>
        <p className="cv-body">{UNIT_23_WRITING_TASK_PROMPT}</p>
        <RecyclingRatesFigure />
        <div className="cv-writing-frame">
          <textarea
            className="cv-notes cv-writing"
            rows={14}
            aria-label="1.2 writing task report"
            aria-describedby="cv-u23-12-writing-count"
            placeholder="Write your report…"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />
          <p
            id="cv-u23-12-writing-count"
            className="cv-writing-count"
            data-met={noteMet ? "true" : undefined}
            aria-live="polite"
          >
            {`${noteWords}/${WORD_TARGET} words`}
          </p>
        </div>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.3</span>
          <span className="cv-instruction">
            Which two of the following sentences do NOT refer to significant information on the
            graph?
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_23_EX_1_3.map((item) => {
            const selected = sig.includes(item.id);
            return (
              <li key={item.id}>
                <label className="cv-body cv-u23-check">
                  <input
                    type="checkbox"
                    checked={
                      sigShow
                        ? (UNIT_23_EX_1_3_ANSWERS as readonly string[]).includes(item.id)
                        : selected
                    }
                    onChange={() => toggleSig(item.id)}
                    disabled={sigShow}
                  />{" "}
                  {item.text}
                </label>
              </li>
            );
          })}
        </ol>
        {sigChecked && !sigShow && (
          <p className="cv-feedback" data-tone={sigOk ? "ok" : "bad"}>
            {sigOk
              ? "Correct — sentences 1 and 4."
              : "Not quite — select the two non-significant sentences."}
          </p>
        )}
        {sigShow && (
          <p className="cv-feedback" data-tone="ok">
            Answer: 1 and 4
          </p>
        )}
        <ExerciseActions
          letter="1.3"
          checked={sigChecked}
          show={sigShow}
          onToggleCheck={() => setSigChecked((value) => !value)}
          onToggleShow={() => setSigShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.4</span>
          <span className="cv-instruction">
            Put these words and phrases into the correct column according to the trend they can be
            used to describe. Some of the words can be used to describe more than one pattern.
          </span>
        </h2>
        <p className="cv-u9-sort-hint">
          Drag a word into a column (or tap a word, then a column). Words stay in the pool so you
          can place the same word in more than one column. Tap a placed chip to remove it.
        </p>
        <div className="cv-u9-sort-pool" role="list" aria-label="Trend vocabulary pool">
          {UNIT_23_TREND_POOL.map((word) => (
            <button
              key={word}
              type="button"
              className="cv-u9-sort-chip"
              role="listitem"
              draggable={!EXAMPLE_WORDS.has(word)}
              data-dragging={dragWord === word ? "true" : undefined}
              data-picked={pickedWord === word ? "true" : undefined}
              aria-label={`${word}. Drag into a trend column`}
              onDragStart={(event) => onChipDragStart(event, word)}
              onDragEnd={() => {
                setDragWord(null);
                setDropOver(null);
              }}
              onClick={() => {
                if (EXAMPLE_WORDS.has(word)) return;
                setPickedWord((current) => (current === word ? null : word));
              }}
            >
              {word}
            </button>
          ))}
        </div>
        <div className="cv-u9-sort-table cv-u23-trend-table">
          {UNIT_23_TREND_COLUMNS.map((column) => {
            const placed = cols[column.id] ?? [];
            const expected = expectedByColumn[column.id];
            const columnOk = setsEqual(placed, expected);
            return (
              <div
                key={column.id}
                className="cv-u9-sort-col"
                data-over={dropOver === column.id ? "true" : undefined}
                onDragOver={(event) => {
                  event.preventDefault();
                  event.dataTransfer.dropEffect = "copy";
                  if (dropOver !== column.id) setDropOver(column.id);
                }}
                onDragLeave={() =>
                  setDropOver((current) => (current === column.id ? null : current))
                }
                onDrop={(event) => {
                  event.preventDefault();
                  const word =
                    event.dataTransfer.getData(DRAG_MIME) ||
                    event.dataTransfer.getData("text/plain");
                  setDropOver(null);
                  setDragWord(null);
                  if (word) addToColumn(word, column.id);
                }}
                onClick={() => {
                  if (pickedWord) addToColumn(pickedWord, column.id);
                }}
              >
                <p className="cv-u9-sort-head">
                  <em>{column.label}</em>
                </p>
                <div className="cv-u9-sort-body">
                  {placed.length === 0 ? (
                    <span className="cv-u9-sort-empty">Drop words here</span>
                  ) : (
                    placed.map((word) => (
                      <button
                        key={`${column.id}-${word}`}
                        type="button"
                        className="cv-u9-sort-chip"
                        data-placed="true"
                        data-result={
                          colsShow
                            ? "correct"
                            : colsChecked
                              ? expected.some((item) => norm(item) === norm(word))
                                ? "correct"
                                : "wrong"
                              : undefined
                        }
                        onClick={(event) => {
                          event.stopPropagation();
                          removeFromColumn(word, column.id);
                        }}
                      >
                        {word}
                      </button>
                    ))
                  )}
                </div>
                {colsShow && !columnOk && (
                  <p className="cv-feedback" data-tone="ok">
                    {expected.join(", ")}
                  </p>
                )}
              </div>
            );
          })}
        </div>
        <ExerciseActions
          letter="1.4"
          checked={colsChecked}
          show={colsShow}
          onToggleCheck={() => setColsChecked((value) => !value)}
          onToggleShow={() => setColsShow((value) => !value)}
        />
      </div>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.5</span>
              <span className="cv-instruction">
                Correct the preposition mistakes in these sentences. You will need to refer to the
                writing task in 1.2.
              </span>
            </h2>
            <ol className="cv-list">
              {UNIT_23_EX_1_5.map((item) => {
                const isExample = "example" in item && item.example;
                const value = isExample ? item.answers[0]! : (prep[item.id] ?? "");
                const ok = matchesLoose(value, item.answers);
                const showStrike = isExample || prepShow;
                // Word-boundary replace so "in" does not strike inside "being".
                const strikeRe = new RegExp(`\\b(${item.strike})\\b`);
                const strikeMatch = strikeRe.exec(item.text);
                const before = strikeMatch ? item.text.slice(0, strikeMatch.index) : item.text;
                const after = strikeMatch
                  ? item.text.slice(strikeMatch.index + strikeMatch[0].length)
                  : "";
                return (
                  <li key={item.id}>
                    <span className="cv-body">
                      {before}
                      {strikeMatch ? (
                        showStrike ? (
                          <s className="cv-strike">{item.strike}</s>
                        ) : (
                          item.strike
                        )
                      ) : null}
                      {after}{" "}
                      {isExample ? (
                        <span className="cv-exam-example">{item.answers[0]}</span>
                      ) : (
                        <input
                          className="cv-gap"
                          aria-label={`Corrected preposition ${item.id}`}
                          value={prepShow ? item.answers[0]! : value}
                          data-result={
                            prepShow
                              ? "correct"
                              : prepChecked
                                ? ok
                                  ? "correct"
                                  : "wrong"
                                : undefined
                          }
                          onChange={(event) => {
                            setPrepChecked(false);
                            setPrep((current) => ({ ...current, [item.id]: event.target.value }));
                          }}
                          readOnly={prepShow}
                        />
                      )}
                    </span>
                  </li>
                );
              })}
            </ol>
            <ExerciseActions
              letter="1.5"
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
              Note the way we use prepositions with numbers and dates:
            </p>
            <div className="cv-u23-prep-demo" aria-hidden="true">
              <span>35%</span>
              <span className="cv-u23-prep-demo-arrow" />
              <span>10%</span>
              <span>1995</span>
              <span />
              <span>1997</span>
            </div>
            <p className="cv-body">
              <em>In</em> 1997 the number fell <strong>to</strong> 10%; <em>In</em> 1997 the number
              fell <strong>by</strong> 25%; <em>In</em> 1997 the number fell <strong>from</strong>{" "}
              35%. NOT{" "}
              <em>
                <s className="cv-strike">in 35%</s>
              </em>
              ; The number dropped <strong>to</strong> 10% <strong>between</strong> 1995 and 1997.
              NOT{" "}
              <em>
                <s className="cv-strike">reduced to</s>
              </em>
              ; <strong>By</strong> 1997 the number had fallen <strong>to</strong> 10%. See also
              units 7 and 13.
            </p>
          </div>
        </aside>
      </div>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.6</span>
              <span className="cv-instruction">
                Change the sentences below from adjective + noun to verb + adverb, or vice versa.
              </span>
            </h2>
            <ol className="cv-list">
              {UNIT_23_EX_1_6.map((item) => {
                const value = xform[item.id] ?? "";
                const ok = matchesLoose(value, item.answers);
                return (
                  <li key={item.id}>
                    <p className="cv-body">{item.prompt}</p>
                    <input
                      className="cv-gap"
                      style={{ minWidth: "100%", maxWidth: "40rem" }}
                      aria-label={`Transformed sentence ${item.id}`}
                      value={xformShow ? item.answers[0]! : value}
                      data-result={
                        xformShow
                          ? "correct"
                          : xformChecked
                            ? ok
                              ? "correct"
                              : "wrong"
                            : undefined
                      }
                      onChange={(event) => {
                        setXformChecked(false);
                        setXform((current) => ({ ...current, [item.id]: event.target.value }));
                      }}
                      readOnly={xformShow}
                    />
                  </li>
                );
              })}
            </ol>
            <ExerciseActions
              letter="1.6"
              checked={xformChecked}
              show={xformShow}
              onToggleCheck={() => setXformChecked((value) => !value)}
              onToggleShow={() => setXformShow((value) => !value)}
            />
          </div>
          <aside className="cv-note" data-kind="error" aria-label="Error warning">
            <p className="cv-note-title">Error warning!</p>
            <p className="cv-body">
              When comparing statistics we usually say: <strong>Comparing</strong> the figures for
              1999 and 2000, we can see an increase of 20%. NOT{" "}
              <s className="cv-strike">Compared the figures for 1999</s>. We use{" "}
              <strong>compared to</strong> or <strong>compared with</strong> as follows:{" "}
              <strong>Compared to</strong> the number of males, the number of females is relatively
              low. NOT <s className="cv-strike">Comparing with the number of females</s>. Or: The
              number of males is quite large <strong>compared to/with</strong> the number of
              females. NOT <s className="cv-strike">comparing to the number of…</s>
            </p>
          </aside>
        </div>
        <aside className="cv-spread-margin" aria-label="Vocabulary note">
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">
              You can use a combination of verb + adverb, or adjective + noun, to avoid repeating
              the same phrases and to add extra meaning:{" "}
              <em>
                There was a significant <strong>increase</strong> in the numbers. The numbers{" "}
                <strong>increased significantly</strong>.
              </em>{" "}
              Notice that you need a preposition when you use the noun form:{" "}
              <em>
                There was an <strong>increase in</strong> attendance; There was a{" "}
                <strong>drop of</strong> 10%.
              </em>{" "}
              NOT{" "}
              <em>
                <s className="cv-strike">There was an increase attendance</s>
              </em>
              .{" "}
              <em>
                <s className="cv-strike">There was a drop 10%</s>
              </em>
              .
            </p>
          </div>
        </aside>
      </div>

      <BankClozeExercise
        letter="1.7"
        instruction="Complete the description of the graph in 1.2 with the correct form of the words in the box. Some words can be used more than once."
        bank={UNIT_23_EX_1_7_BANK}
        items={UNIT_23_EX_1_7}
        template={UNIT_23_EX_1_7_TEXT}
        persistKey="unit-23-data:1.7"
        reuseBank
      />
    </section>
  );
}
