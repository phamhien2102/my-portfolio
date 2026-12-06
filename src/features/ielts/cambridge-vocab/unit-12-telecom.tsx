"use client";

import { useMemo, useState, type KeyboardEvent } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U12 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { FirstMobileFigure } from "./exercise-figure";
import { SpeakingPromptList } from "./speaking-recorder";
import { TrackAudio } from "./track-audio";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_12_CROSSWORD,
  UNIT_12_EX_1_1,
  UNIT_12_EX_1_2,
  UNIT_12_EX_1_5,
  UNIT_12_EX_1_5_SUFFIX,
  UNIT_12_PHONE_CHOICES,
} from "./unit-12-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

type CellOwner = {
  id: string;
  index: number;
  example: boolean;
  number?: string;
};

function buildCrosswordCells() {
  const map = new Map<string, CellOwner[]>();
  let maxRow = 0;
  let maxCol = 0;
  for (const word of UNIT_12_CROSSWORD) {
    for (let index = 0; index < word.answer.length; index += 1) {
      const row = word.direction === "Across" ? word.row : word.row + index;
      const col = word.direction === "Across" ? word.col + index : word.col;
      maxRow = Math.max(maxRow, row);
      maxCol = Math.max(maxCol, col);
      const key = `${row}:${col}`;
      const owners = map.get(key) ?? [];
      owners.push({
        id: word.id,
        index,
        example: "example" in word && Boolean(word.example),
        number: index === 0 ? word.id : undefined,
      });
      map.set(key, owners);
    }
  }
  return { map, maxRow, maxCol };
}

function wordValue(
  word: (typeof UNIT_12_CROSSWORD)[number],
  values: Record<string, string>,
  show: boolean,
) {
  if ("example" in word && word.example) return word.answer;
  if (show) return word.answer;
  const raw = values[word.id] ?? "";
  return raw.toUpperCase().padEnd(word.answer.length, " ").slice(0, word.answer.length);
}

/** Unit 12 · Telecommunications (book §1.1–1.5). */
export function Unit12Telecom() {
  const [phones, setPhones] = useCvPersistedState<Record<string, string>>(
    "unit-12-telecom:phones",
    {},
  );
  const [phonesChecked, setPhonesChecked] = useState(false);
  const [phonesShow, setPhonesShow] = useState(false);
  const [para, setPara] = useCvPersistedState<Record<string, string>>("unit-12-telecom:para", {});
  const [paraChecked, setParaChecked] = useState(false);
  const [paraShow, setParaShow] = useState(false);
  const [cross, setCross] = useCvPersistedState<Record<string, string>>(
    "unit-12-telecom:cross",
    {},
  );
  const [crossChecked, setCrossChecked] = useState(false);
  const [crossShow, setCrossShow] = useState(false);
  const [gadgets, setGadgets] = useCvPersistedState<Record<string, string>>(
    "unit-12-telecom:gadgets",
    {},
  );
  const [gadgetsChecked, setGadgetsChecked] = useState(false);
  const [gadgetsShow, setGadgetsShow] = useState(false);
  const [focusCell, setFocusCell] = useState<string | null>(null);

  const { map: cellMap, maxRow, maxCol } = useMemo(() => buildCrosswordCells(), []);

  function letterAt(owners: CellOwner[]) {
    for (const owner of owners) {
      const word = UNIT_12_CROSSWORD.find((item) => item.id === owner.id);
      if (!word) continue;
      const filled = wordValue(word, cross, crossShow);
      const letter = filled[owner.index]?.trim() ?? "";
      if (letter) return letter;
    }
    return "";
  }

  function setCrossLetterAt(owners: CellOwner[], letter: string) {
    setCrossChecked(false);
    setCross((values) => {
      const next = { ...values };
      for (const owner of owners) {
        const word = UNIT_12_CROSSWORD.find((item) => item.id === owner.id);
        if (!word || ("example" in word && word.example)) continue;
        const current = (next[word.id] ?? "").toUpperCase().padEnd(word.answer.length, " ");
        next[word.id] =
          `${current.slice(0, owner.index)}${letter}${current.slice(owner.index + 1)}`.trimEnd();
      }
      return next;
    });
  }

  function onCellKeyDown(
    event: KeyboardEvent<HTMLInputElement>,
    row: number,
    col: number,
    owners: CellOwner[],
  ) {
    if (owners.every((owner) => owner.example)) return;
    const editable = owners.find((owner) => !owner.example) ?? owners[0];
    const word = UNIT_12_CROSSWORD.find((item) => item.id === editable.id);
    if (!word) return;

    if (event.key === "Backspace") {
      event.preventDefault();
      setCrossLetterAt(owners, " ");
      return;
    }

    const delta =
      event.key === "ArrowRight"
        ? [0, 1]
        : event.key === "ArrowLeft"
          ? [0, -1]
          : event.key === "ArrowDown"
            ? [1, 0]
            : event.key === "ArrowUp"
              ? [-1, 0]
              : null;
    if (delta) {
      event.preventDefault();
      const [dr, dc] = delta;
      const next = `${row + dr}:${col + dc}`;
      if (cellMap.has(next)) setFocusCell(next);
      return;
    }

    if (/^[a-zA-Z]$/.test(event.key)) {
      event.preventDefault();
      setCrossLetterAt(owners, event.key.toUpperCase());
      const step = word.direction === "Across" ? [0, 1] : [1, 0];
      const next = `${row + step[0]}:${col + step[1]}`;
      if (cellMap.has(next)) setFocusCell(next);
    }
  }

  return (
    <section id={CV_U12.telecom} className="chapter">
      <p className="lead">
        <span className="cv-wash">Telecommunications</span>
      </p>

      <div className="cv-spread cv-u12-11-spread">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.1</span>
              <span className="cv-instruction">Before you listen, answer these questions.</span>
            </h2>
            <SpeakingPromptList
              letter="1.1"
              persistScope="unit-12-telecom:1.1"
              prompts={UNIT_12_EX_1_1}
            />
            <p className="cv-muted-hint">Speaking practice — answers vary.</p>
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Early mobile phone">
          <FirstMobileFigure />
        </aside>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <TrackAudio track="12a" />
          <span className="cv-instruction">
            Listen to a conversation about two different mobile phones and say whether the questions
            below apply to
          </span>
        </h2>
        <ul className="cv-u12-phone-key" aria-label="Phone choices">
          <li>
            <strong>A</strong> the Smart Phone
          </li>
          <li>
            <strong>B</strong> the Optima
          </li>
          <li>
            <strong>C</strong> both the Smart Phone and the Optima.
          </li>
        </ul>
        <p className="cv-body">
          <strong>Which phone</strong>
        </p>
        <ol className="cv-list">
          {UNIT_12_EX_1_2.map((item, index) => {
            const id = `u12-12-${index + 1}`;
            const isExample = "example" in item && item.example;
            const value = isExample ? item.answers[0] : (phones[id] ?? "");
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.parts.map((part, partIndex) =>
                    "underline" in part && part.underline ? (
                      <u key={`${id}-p${partIndex}`} className="cv-ul">
                        {part.text}
                      </u>
                    ) : (
                      <span key={`${id}-p${partIndex}`}>{part.text}</span>
                    ),
                  )}{" "}
                  {isExample ? (
                    <span className="cv-exam-example">
                      ({item.answers[0]}) {item.paraphrase[0]}
                    </span>
                  ) : (
                    <ChoiceGap
                      aria-label={`Phone question ${index + 1}`}
                      value={value}
                      choices={UNIT_12_PHONE_CHOICES}
                      result={phonesChecked ? (ok ? "correct" : "wrong") : undefined}
                      onChange={(next) => {
                        setPhonesChecked(false);
                        setPhones((current) => ({ ...current, [id]: next }));
                      }}
                    />
                  )}
                </span>
                {!isExample && phonesShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="1.2"
          checked={phonesChecked}
          show={phonesShow}
          onToggleCheck={() => setPhonesChecked((value) => !value)}
          onToggleShow={() => setPhonesShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.3</span>
          <TrackAudio track="12a" />
          <span className="cv-instruction">
            Now listen again and next to your answers in 1.2 write the words that paraphrase the
            underlined words.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_12_EX_1_2.map((item, index) => {
            const id = `u12-13-${index + 1}`;
            const isExample = "example" in item && item.example;
            const value = isExample ? item.paraphrase[0] : (para[id] ?? "");
            const ok = matches(value, item.paraphrase);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.parts.map((part, partIndex) =>
                    "underline" in part && part.underline ? (
                      <u key={`${id}-p${partIndex}`} className="cv-ul">
                        {part.text}
                      </u>
                    ) : (
                      <span key={`${id}-p${partIndex}`}>{part.text}</span>
                    ),
                  )}{" "}
                  {isExample ? (
                    <span className="cv-exam-example">{item.paraphrase[0]}</span>
                  ) : (
                    <input
                      className="cv-gap"
                      aria-label={`Paraphrase ${index + 1}`}
                      value={value}
                      data-result={paraChecked ? (ok ? "correct" : "wrong") : undefined}
                      onChange={(event) => {
                        setParaChecked(false);
                        setPara((current) => ({ ...current, [id]: event.target.value }));
                      }}
                    />
                  )}
                </span>
                {!isExample && paraShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.paraphrase[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="1.3"
          checked={paraChecked}
          show={paraShow}
          onToggleCheck={() => setParaChecked((value) => !value)}
          onToggleShow={() => setParaShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.4</span>
          <span className="cv-instruction">
            Complete the crossword with words from the recording.
          </span>
        </h2>
        <div className="cv-u12-crossword-layout">
          <div
            className="cv-u12-cross-grid"
            role="grid"
            aria-label="Crossword"
            style={{ ["--cv-cross-cols" as string]: String(maxCol + 1) }}
          >
            {Array.from({ length: (maxRow + 1) * (maxCol + 1) }, (_, index) => {
              const row = Math.floor(index / (maxCol + 1));
              const col = index % (maxCol + 1);
              const key = `${row}:${col}`;
              const owners = cellMap.get(key);
              if (!owners) {
                return <span key={key} className="cv-u12-cross-empty" aria-hidden="true" />;
              }
              const number = owners.find((owner) => owner.number)?.number;
              const example = owners.some((owner) => owner.example);
              const expected = owners
                .map((owner) => {
                  const word = UNIT_12_CROSSWORD.find((item) => item.id === owner.id);
                  return word?.answer[owner.index] ?? "";
                })
                .find(Boolean)!;
              const letter = example || crossShow ? expected : letterAt(owners);
              const result =
                example || !crossChecked || !letter
                  ? undefined
                  : letter === expected
                    ? "correct"
                    : "wrong";
              return (
                <label key={key} className="cv-u12-cross-cell" data-result={result}>
                  {number ? <span className="cv-u12-cross-num">{number}</span> : null}
                  <input
                    className="cv-u12-cross-input"
                    aria-label={`Crossword ${row + 1}, ${col + 1}`}
                    value={letter}
                    maxLength={1}
                    readOnly={example || crossShow}
                    data-focus={focusCell === key ? "true" : undefined}
                    ref={(node) => {
                      if (node && focusCell === key) node.focus();
                    }}
                    onFocus={() => setFocusCell(key)}
                    onChange={() => {
                      /* handled in onKeyDown so each keystroke maps cleanly */
                    }}
                    onKeyDown={(event) => onCellKeyDown(event, row, col, owners)}
                  />
                </label>
              );
            })}
          </div>
          <div className="cv-u12-crossword" aria-label="Crossword clues">
            <div>
              <p className="cv-body">
                <strong>Across</strong>
              </p>
              <ol className="cv-list cv-u12-cross-list">
                {UNIT_12_CROSSWORD.filter((item) => item.direction === "Across").map((item) => (
                  <li key={`clue-a-${item.id}`} value={Number(item.id)}>
                    <span className="cv-body">{item.clue}</span>
                    {crossShow && !("example" in item && item.example) ? (
                      <p className="cv-feedback" data-tone="ok">
                        Answer: {item.answer}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <p className="cv-body">
                <strong>Down</strong>
              </p>
              <ol className="cv-list cv-u12-cross-list">
                {UNIT_12_CROSSWORD.filter((item) => item.direction === "Down").map((item) => (
                  <li key={`clue-d-${item.id}`} value={Number(item.id)}>
                    <span className="cv-body">{item.clue}</span>
                    {crossShow ? (
                      <p className="cv-feedback" data-tone="ok">
                        Answer: {item.answer}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
        <ExerciseActions
          letter="1.4"
          checked={crossChecked}
          show={crossShow}
          onToggleCheck={() => setCrossChecked((value) => !value)}
          onToggleShow={() => setCrossShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.5</span>
          <TrackAudio track="12b" />
          <span className="cv-instruction">
            Listen to five people speaking. Each one has forgotten the name for something. What is
            the word they need to use?
          </span>
        </h2>
        <ol className="cv-list" style={{ listStyle: "none", paddingLeft: 0 }}>
          {UNIT_12_EX_1_5.map((item) => {
            const id = `u12-15-${item.speaker}`;
            const value = gadgets[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  <strong>Speaker {item.speaker}:</strong> {item.before}{" "}
                  <input
                    className="cv-gap"
                    aria-label={`Speaker ${item.speaker} gadget`}
                    value={value}
                    data-result={gadgetsChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setGadgetsChecked(false);
                      setGadgets((current) => ({ ...current, [id]: event.target.value }));
                    }}
                  />
                  {item.after ? ` ${item.after}` : ""}
                </span>
                {gadgetsShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <p className="cv-body">
          Which two of the words you have used needed the suffix <strong>-or</strong>?
        </p>
        {gadgetsShow && (
          <p className="cv-feedback" data-tone="ok">
            Answer: {UNIT_12_EX_1_5_SUFFIX.join(" and ")}
          </p>
        )}
        <ExerciseActions
          letter="1.5"
          checked={gadgetsChecked}
          show={gadgetsShow}
          onToggleCheck={() => setGadgetsChecked((value) => !value)}
          onToggleShow={() => setGadgetsShow((value) => !value)}
        />
      </div>
    </section>
  );
}
