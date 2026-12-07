"use client";

import { useState, type DragEvent, type ReactNode } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U18 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { VandalFigure } from "./exercise-figure";
import { SpeakingPromptList } from "./speaking-recorder";
import { ChoiceGap, TRUE_FALSE_CHOICES } from "./unit-1-widgets";
import {
  UNIT_18_CRIME_PASSAGE,
  UNIT_18_EX_1_1_BANK,
  UNIT_18_EX_1_1_COLUMNS,
  UNIT_18_EX_1_1_NOTE,
  UNIT_18_EX_1_1_PROMPTS,
  UNIT_18_EX_1_2,
  UNIT_18_EX_1_4,
  UNIT_18_WORD_BUILDING,
} from "./unit-18-content";

type SortColumn = (typeof UNIT_18_EX_1_1_COLUMNS)[number]["id"];
type DropZone = SortColumn | "pool";

const DRAG_MIME = "application/x-cv-u18-word";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

/** Accept full answer or the remainder after a printed seed letter (book: c……). */
function matchesSeeded(value: string, seed: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  const s = norm(seed);
  return answers.some((answer) => {
    const a = norm(answer);
    return n === a || n === a.slice(s.length) || s + n === a;
  });
}

function renderItalicMarked(text: string): ReactNode[] {
  const parts = text.split(/(\*[^*]+\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    return <span key={index}>{part}</span>;
  });
}

function GapCell({
  id,
  answers,
  value,
  checked,
  onChange,
}: {
  id: string;
  answers: readonly string[];
  value: string;
  checked: boolean;
  onChange: (next: string) => void;
}) {
  const ok = matches(value, answers);
  return (
    <input
      className="cv-gap"
      aria-label={`Gap ${id}`}
      value={value}
      data-result={checked ? (ok ? "correct" : "wrong") : undefined}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

function columnForWord(word: string): SortColumn | null {
  for (const column of UNIT_18_EX_1_1_COLUMNS) {
    if (matches(word, column.answers)) return column.id;
  }
  return null;
}

/** Unit 18 · Crime (book pp. 94–95). */
export function Unit18Crime() {
  /** word → Crimes / Petty / Other (Unit 9 · 1.2 drag pattern). */
  const [cols, setCols] = useCvPersistedState<Record<string, string>>("unit-18-crime:1.1-dnd", {});
  const [colsChecked, setColsChecked] = useState(false);
  const [colsShow, setColsShow] = useState(false);
  const [dragWord, setDragWord] = useState<string | null>(null);
  const [dropOver, setDropOver] = useState<DropZone | null>(null);
  const [pickedWord, setPickedWord] = useState<string | null>(null);

  const [tf, setTf] = useCvPersistedState<Record<string, string>>("unit-18-crime:1.2-tf", {});
  const [tfWord, setTfWord] = useCvPersistedState<Record<string, string>>(
    "unit-18-crime:1.2-word",
    {},
  );
  const [tfChecked, setTfChecked] = useState(false);
  const [tfShow, setTfShow] = useState(false);

  const [wb, setWb] = useCvPersistedState<Record<string, string>>("unit-18-crime:1.3", {});
  const [wbChecked, setWbChecked] = useState(false);
  const [wbShow, setWbShow] = useState(false);

  const [g14, setG14] = useCvPersistedState<Record<string, string>>("unit-18-crime:1.4", {});
  const [g14Checked, setG14Checked] = useState(false);
  const [g14Show, setG14Show] = useState(false);

  const placeWord = (word: string, column: SortColumn) => {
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

  return (
    <section id={CV_U18.crime} className="chapter">
      <p className="lead">
        <span className="cv-wash">Crime</span>
      </p>

      <div className="cv-exercise cv-u18-11">
        <div className="cv-spread cv-u18-11-spread">
          <div className="cv-spread-main">
            <h2>
              <span className="cv-exercise-letter">1.1</span>
              <span className="cv-instruction">
                Put the following into order from least to most serious. Which do you think are
                considered to be crimes?
              </span>
            </h2>
            <SpeakingPromptList
              letter="1.1"
              persistScope="unit-18-crime:1.1-speak"
              prompts={[...UNIT_18_EX_1_1_PROMPTS]}
            />
            <p className="cv-u9-sort-hint">
              Drag words into <em>Crimes</em>, <em>Petty crimes</em>, or{" "}
              <em>Not always / not a crime</em>. On touch: tap a word, then tap a column. Drop back
              on the word strip to remove.
            </p>
          </div>
          <aside className="cv-spread-margin" aria-label="Vandal illustration">
            <VandalFigure />
          </aside>
        </div>
        <div
          className="cv-u9-sort-pool"
          role="list"
          aria-label="Crime vocabulary"
          data-over={dropOver === "pool" ? "true" : undefined}
          onDragOver={(event) => allowDrop(event, "pool")}
          onDragLeave={() => setDropOver((current) => (current === "pool" ? null : current))}
          onDrop={(event) => onZoneDrop(event, "pool")}
          onClick={() => onZoneClick("pool")}
        >
          {UNIT_18_EX_1_1_BANK.filter((word) => !(cols[word] ?? "")).map((word) => (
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
          {UNIT_18_EX_1_1_BANK.every((word) => cols[word]) ? (
            <span className="cv-u9-sort-empty">All words placed — drop here to remove</span>
          ) : null}
        </div>
        <div className="cv-u9-sort-table cv-u18-crime-table" aria-label="Crime categories">
          {UNIT_18_EX_1_1_COLUMNS.map((column) => (
            <div
              key={column.id}
              className="cv-u9-sort-col"
              data-over={dropOver === column.id ? "true" : undefined}
              onDragOver={(event) => allowDrop(event, column.id)}
              onDragLeave={() =>
                setDropOver((current) => (current === column.id ? null : current))
              }
              onDrop={(event) => onZoneDrop(event, column.id)}
              onClick={() => onZoneClick(column.id)}
            >
              <p className="cv-u9-sort-head">
                <em>{column.label}</em>
              </p>
              <div className="cv-u9-sort-body">
                {UNIT_18_EX_1_1_BANK.filter((word) => (cols[word] ?? "") === column.id).map(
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
        {colsShow ? <p className="cv-muted-hint">{UNIT_18_EX_1_1_NOTE}</p> : null}
        <ExerciseActions
          letter="1.1"
          checked={colsChecked}
          show={colsShow}
          onToggleCheck={() => setColsChecked((value) => !value)}
          onToggleShow={() => setColsShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <span className="cv-instruction">
            Now read the text and decide whether statements 1–7 are true or false. Write the words
            from the text which mean the same as or the opposite of the words in italics.
          </span>
        </h2>
        <article className="cv-u18-article">
          <h3 className="cv-article-title cv-u18-article-title">Crime</h3>
          {UNIT_18_CRIME_PASSAGE.split("\n\n").map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="cv-body">
              {paragraph}
            </p>
          ))}
        </article>
        <ol className="cv-list cv-u18-tf">
          {UNIT_18_EX_1_2.map((item) => {
            const isExample = "example" in item && item.example;
            const value = isExample ? "True" : (tf[item.id] ?? "");
            const word = isExample ? "offence" : (tfWord[item.id] ?? "");
            const okTf = matches(value, item.answers);
            const okWord = matches(word, item.wordAnswers);
            return (
              <li key={item.id}>
                <div className="cv-u18-tf-row">
                  <span className="cv-body cv-u18-tf-prompt">
                    {renderItalicMarked(item.prompt)}
                  </span>
                  <span className="cv-u18-tf-answers">
                    {isExample ? (
                      <span className="cv-exam-example">True</span>
                    ) : (
                      <ChoiceGap
                        aria-label={`True or False ${item.id}`}
                        value={value}
                        choices={TRUE_FALSE_CHOICES}
                        result={tfChecked ? (okTf ? "correct" : "wrong") : undefined}
                        onChange={(next) => {
                          setTfChecked(false);
                          setTf((current) => ({ ...current, [item.id]: next }));
                        }}
                      />
                    )}
                    {isExample ? (
                      <span className="cv-exam-example">offence</span>
                    ) : (
                      <input
                        className="cv-gap cv-u18-tf-word"
                        aria-label={`Word from the text, statement ${item.id}`}
                        placeholder="word from text"
                        value={word}
                        data-result={tfChecked ? (okWord ? "correct" : "wrong") : undefined}
                        onChange={(event) => {
                          setTfChecked(false);
                          setTfWord((current) => ({
                            ...current,
                            [item.id]: event.target.value,
                          }));
                        }}
                      />
                    )}
                  </span>
                </div>
                {tfShow && (
                  <p className="cv-feedback" data-tone="ok">
                    {item.wordNote}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="1.2"
          checked={tfChecked}
          show={tfShow}
          onToggleCheck={() => setTfChecked((value) => !value)}
          onToggleShow={() => setTfShow((value) => !value)}
        />
      </div>

      <div className="cv-spread cv-spread-note cv-u18-13-spread">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.3</span>
              <span className="cv-skill">WORD BUILDING</span>
              <span className="cv-instruction">Complete the table.</span>
            </h2>
            <div className="cv-table-scroll">
              <table className="cv-table cv-word-table cv-u18-wb">
                <thead>
                  <tr>
                    <th scope="col">
                      <em>Noun</em>
                    </th>
                    <th scope="col">
                      <em>Verb</em>
                    </th>
                    <th scope="col">
                      <em>Adjective</em>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {UNIT_18_WORD_BUILDING.map((row, index) => {
                    const nKey = `n${index}`;
                    const vKey = `v${index}`;
                    const aKey = `a${index}`;
                    const nounAnswers = row.nounAnswers ?? [row.noun];
                    const verbAnswers = row.verbGapAnswers ?? [row.verb];
                    const adjAnswers = row.adjAnswers ?? [row.adjective];
                    return (
                      <tr key={`${row.noun}-${index}`}>
                        <td>
                          {row.nounFixed ? (
                            <em className="cv-wb-fixed">{row.noun}</em>
                          ) : (
                            <GapCell
                              id={nKey}
                              answers={nounAnswers}
                              value={wbShow ? row.noun : (wb[nKey] ?? "")}
                              checked={wbChecked}
                              onChange={(next) => {
                                setWbChecked(false);
                                setWb((current) => ({ ...current, [nKey]: next }));
                              }}
                            />
                          )}
                        </td>
                        <td>
                          {row.verbFixed ? (
                            <em className="cv-wb-fixed">{row.verb}</em>
                          ) : row.verbAfter && row.verbSeed ? (
                            <span className="cv-u18-wb-verb-seed">
                              <span className="cv-cloze-blank cv-u18-wb-blank">
                                <span className="cv-cloze-seed">{row.verbSeed}</span>
                                <input
                                  className="cv-cloze-input"
                                  aria-label={`Verb gap ${index + 1}`}
                                  value={
                                    wbShow
                                      ? verbAnswers[0]!.slice(row.verbSeed.length)
                                      : (wb[vKey] ?? "")
                                  }
                                  data-result={
                                    wbShow
                                      ? "correct"
                                      : wbChecked
                                        ? matchesSeeded(wb[vKey] ?? "", row.verbSeed, verbAnswers)
                                          ? "correct"
                                          : "wrong"
                                        : undefined
                                  }
                                  readOnly={wbShow}
                                  autoComplete="off"
                                  spellCheck={false}
                                  onChange={(event) => {
                                    setWbChecked(false);
                                    setWb((current) => ({
                                      ...current,
                                      [vKey]: event.target.value,
                                    }));
                                  }}
                                />
                              </span>{" "}
                              <em className="cv-wb-fixed">{row.verbAfter}</em>
                            </span>
                          ) : row.verbAfter ? (
                            <span className="cv-u18-wb-verb-seed">
                              <GapCell
                                id={vKey}
                                answers={[...verbAnswers, row.verb]}
                                value={wbShow ? verbAnswers[0]! : (wb[vKey] ?? "")}
                                checked={wbChecked}
                                onChange={(next) => {
                                  setWbChecked(false);
                                  setWb((current) => ({ ...current, [vKey]: next }));
                                }}
                              />{" "}
                              <em className="cv-wb-fixed">{row.verbAfter}</em>
                            </span>
                          ) : (
                            <GapCell
                              id={vKey}
                              answers={verbAnswers}
                              value={wbShow ? row.verb : (wb[vKey] ?? "")}
                              checked={wbChecked}
                              onChange={(next) => {
                                setWbChecked(false);
                                setWb((current) => ({ ...current, [vKey]: next }));
                              }}
                            />
                          )}
                        </td>
                        <td>
                          {row.adjFixed ? (
                            <em className="cv-wb-fixed">{row.adjective}</em>
                          ) : (
                            <GapCell
                              id={aKey}
                              answers={adjAnswers}
                              value={wbShow ? row.adjective : (wb[aKey] ?? "")}
                              checked={wbChecked}
                              onChange={(next) => {
                                setWbChecked(false);
                                setWb((current) => ({ ...current, [aKey]: next }));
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
            {wbShow && (
              <ul className="cv-list">
                {UNIT_18_WORD_BUILDING.map((row) => (
                  <li key={`wb-${row.noun}`} className="cv-feedback" data-tone="ok">
                    {row.noun} · {row.verb} · {row.adjective}
                  </li>
                ))}
              </ul>
            )}
            <ExerciseActions
              letter="1.3"
              checked={wbChecked}
              show={wbShow}
              onToggleCheck={() => setWbChecked((value) => !value)}
              onToggleShow={() => setWbShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Error warning">
          <div className="cv-note" data-kind="error">
            <p className="cv-note-title">Error warning</p>
            <p className="cv-body">
              A <strong>convict</strong> is a person who is in prison. To <strong>convict</strong>{" "}
              someone is to find them guilty in a court of law. You <em>commit a crime</em> or{" "}
              <em>convict a criminal</em>, not <s className="cv-strike">convict a crime</s>. We talk
              about <em>criminal acts</em>, NOT <s className="cv-strike">criminal actions</s>.
            </p>
          </div>
        </aside>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.4</span>
          <span className="cv-instruction">
            Complete the sentences with a suitable word from the table in 1.3.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_18_EX_1_4.filter((item) => !("dualPair" in item && item.dualPair)).map((item) => {
            if ("dual" in item && item.dual) {
              const pair = UNIT_18_EX_1_4.find(
                (entry) => "dualPair" in entry && entry.dualPair === item.id,
              );
              if (!pair) return null;
              const aValue = g14Show ? item.answers[0]! : (g14[item.id] ?? "");
              const bValue = g14Show ? pair.answers[0]! : (g14[pair.id] ?? "");
              const aOk = matches(g14[item.id] ?? "", item.answers);
              const bOk = matches(g14[pair.id] ?? "", pair.answers);
              return (
                <li key={item.id}>
                  <span className="cv-body">
                    {item.before}
                    <input
                      className="cv-gap"
                      aria-label="1.4 gap 4a"
                      value={aValue}
                      data-result={
                        g14Show ? "correct" : g14Checked ? (aOk ? "correct" : "wrong") : undefined
                      }
                      readOnly={g14Show}
                      onChange={(event) => {
                        setG14Checked(false);
                        setG14((current) => ({ ...current, [item.id]: event.target.value }));
                      }}
                    />
                    {item.after}
                    <input
                      className="cv-gap"
                      aria-label="1.4 gap 4b"
                      value={bValue}
                      data-result={
                        g14Show ? "correct" : g14Checked ? (bOk ? "correct" : "wrong") : undefined
                      }
                      readOnly={g14Show}
                      onChange={(event) => {
                        setG14Checked(false);
                        setG14((current) => ({ ...current, [pair.id]: event.target.value }));
                      }}
                    />
                    {pair.after}
                  </span>
                  {g14Show && (
                    <p className="cv-feedback" data-tone="ok">
                      Answer: {item.answers.join(" / ")}, {pair.answers[0]}
                    </p>
                  )}
                </li>
              );
            }
            const value = g14Show ? item.answers[0]! : (g14[item.id] ?? "");
            const ok = matches(g14[item.id] ?? "", item.answers);
            return (
              <li key={item.id}>
                <span className="cv-body">
                  {item.before}
                  <input
                    className="cv-gap"
                    aria-label={`1.4 gap ${item.id}`}
                    value={value}
                    data-result={
                      g14Show ? "correct" : g14Checked ? (ok ? "correct" : "wrong") : undefined
                    }
                    readOnly={g14Show}
                    onChange={(event) => {
                      setG14Checked(false);
                      setG14((current) => ({ ...current, [item.id]: event.target.value }));
                    }}
                  />
                  {item.after}
                </span>
                {g14Show && (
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
          letter="1.4"
          checked={g14Checked}
          show={g14Show}
          onToggleCheck={() => setG14Checked((value) => !value)}
          onToggleShow={() => setG14Show((value) => !value)}
        />
      </div>
    </section>
  );
}
