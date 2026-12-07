"use client";

import { Fragment, useState, type ReactNode } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U20 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { SpeakingRecorder } from "./speaking-recorder";
import { TrackAudio } from "./track-audio";
import {
  UNIT_20_CUE_CARD,
  UNIT_20_EX_2_1,
  UNIT_20_EX_2_1_BLOCKS,
  UNIT_20_EX_2_2,
  UNIT_20_EX_3_2,
  UNIT_20_EX_3_2_TEXT,
  UNIT_20_SCHWA,
  UNIT_20_WORD_BUILDING,
  type Unit20WbCell,
} from "./unit-20-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

type Tone = "correct" | "wrong" | undefined;

function tone(show: boolean, checked: boolean, value: string, answers: readonly string[]): Tone {
  if (show) return "correct";
  if (!checked) return undefined;
  return matches(value, answers) ? "correct" : "wrong";
}

const WB_COLUMNS = ["noun", "verb", "adjective"] as const;

/** Unit 20 · The performing arts (book pp. 103–104). */
export function Unit20Performing() {
  const [notes, setNotes] = useCvPersistedState<Record<string, string>>(
    "unit-20-performing:2.1",
    {},
  );
  const [notesChecked, setNotesChecked] = useState(false);
  const [notesShow, setNotesShow] = useState(false);

  const [defs, setDefs] = useCvPersistedState<Record<string, string>>("unit-20-performing:2.2", {});
  const [defsChecked, setDefsChecked] = useState(false);
  const [defsShow, setDefsShow] = useState(false);

  const [wb, setWb] = useCvPersistedState<Record<string, string>>("unit-20-performing:2.3", {});
  const [wbChecked, setWbChecked] = useState(false);
  const [wbShow, setWbShow] = useState(false);

  const [cloze, setCloze] = useCvPersistedState<Record<string, string>>(
    "unit-20-performing:3.2",
    {},
  );
  const [clozeChecked, setClozeChecked] = useState(false);
  const [clozeShow, setClozeShow] = useState(false);

  /** Selected letter indices per schwa word (Unit 9 · 4 pattern). */
  const [schwaPick, setSchwaPick] = useCvPersistedState<Record<string, number[]>>(
    "unit-20-performing:4",
    {},
  );
  const [schwaChecked, setSchwaChecked] = useState(false);
  const [schwaShow, setSchwaShow] = useState(false);

  const toggleSchwaLetter = (word: string, index: number) => {
    setSchwaChecked(false);
    setSchwaPick((current) => {
      const selected = new Set(current[word] ?? []);
      if (selected.has(index)) selected.delete(index);
      else selected.add(index);
      return { ...current, [word]: [...selected].sort((a, b) => a - b) };
    });
  };

  const schwaMatches = (word: string, answers: readonly number[]) => {
    const picked = schwaPick[word] ?? [];
    if (picked.length !== answers.length) return false;
    return answers.every((index, i) => picked[i] === index);
  };

  const renderNoteGap = (id: string): ReactNode => {
    const item = UNIT_20_EX_2_1.find((row) => row.id === id);
    if (!item) return null;
    const typed = notes[id] ?? "";
    return (
      <span key={`n-${id}`} className="cv-u20-note-gap">
        ({id}){" "}
        <input
          className="cv-gap cv-u20-note-input"
          aria-label={`2.1 gap ${id}`}
          value={notesShow ? item.answers[0] : typed}
          data-result={tone(notesShow, notesChecked, typed, item.answers)}
          readOnly={notesShow}
          autoComplete="off"
          spellCheck={false}
          onChange={(event) => {
            setNotesChecked(false);
            setNotes((current) => ({ ...current, [id]: event.target.value }));
          }}
        />
      </span>
    );
  };

  const renderNoteLine = (text: string): ReactNode => {
    const bold = /^\*\*(.+)\*\*$/.exec(text);
    const body = bold ? bold[1]! : text;
    const parts = body.split(/(\{\{\d+\}\})/g).map((part, index) => {
      const match = /^\{\{(\d+)\}\}$/.exec(part);
      if (!match) return <Fragment key={`t-${index}`}>{part}</Fragment>;
      return <Fragment key={`g-${match[1]}`}>{renderNoteGap(match[1]!)}</Fragment>;
    });
    return bold ? <strong>{parts}</strong> : parts;
  };

  const renderClozeGap = (id: string): ReactNode => {
    const item = UNIT_20_EX_3_2.find((row) => row.id === id);
    if (!item) return null;
    const typed = cloze[id] ?? "";
    return (
      <span key={`c-${id}`} className="cv-u20-cloze-gap">
        <sup className="cv-u19-gap-num">{id}</sup>
        <input
          className="cv-gap cv-u20-cloze-input"
          aria-label={`3.2 gap ${id}`}
          value={clozeShow ? item.answers[0] : typed}
          data-result={tone(clozeShow, clozeChecked, typed, item.answers)}
          readOnly={clozeShow}
          autoComplete="off"
          spellCheck={false}
          onChange={(event) => {
            setClozeChecked(false);
            setCloze((current) => ({ ...current, [id]: event.target.value }));
          }}
        />
      </span>
    );
  };

  const renderWbCell = (cell: Unit20WbCell, key: string, label: string): ReactNode => {
    if (cell.shaded) return null;
    if (cell.fixed) return <em className="cv-wb-fixed">{cell.fixed}</em>;
    const answers = cell.answers ?? [];
    const typed = wb[key] ?? "";
    return (
      <input
        className="cv-gap"
        aria-label={label}
        value={wbShow ? (answers[0] ?? "") : typed}
        data-result={tone(wbShow, wbChecked, typed, answers)}
        readOnly={wbShow}
        onChange={(event) => {
          setWbChecked(false);
          setWb((current) => ({ ...current, [key]: event.target.value }));
        }}
      />
    );
  };

  return (
    <section id={CV_U20.performing} className="chapter">
      <p className="lead">
        <span className="cv-wash">The performing arts</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.1</span>
          <TrackAudio track="20a" />
          <span className="cv-instruction">
            You will hear a radio broadcast about three different arts festivals on Bethania island.
            Listen and complete column A below. Write <strong>NO MORE THAN ONE WORD</strong> for
            each answer.
          </span>
        </h2>
        <div className="cv-table-scroll">
          <table className="cv-table cv-u20-festival">
            <thead>
              <tr>
                <th scope="col">
                  <em>A</em>
                </th>
                <th scope="col">
                  <em>B</em>
                </th>
              </tr>
            </thead>
            <tbody>
              {UNIT_20_EX_2_1_BLOCKS.map((block) => (
                <tr key={block.id}>
                  <td className="cv-u20-festival-a">
                    {block.heading ? (
                      <p className="cv-body cv-u20-festival-head">
                        <strong>{renderNoteLine(block.heading)}</strong>
                      </p>
                    ) : null}
                    <ul className="cv-list cv-u20-festival-lines">
                      {block.lines.map((line) => (
                        <li key={line}>
                          <span className="cv-body">{renderNoteLine(line)}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="cv-u20-festival-b">
                    <ul className="cv-u20-defs">
                      {UNIT_20_EX_2_2.filter((item) => item.block === block.id).map((item) => {
                        const typed = defs[item.id] ?? "";
                        return (
                          <li key={item.id} className="cv-u20-def">
                            <span className="cv-u20-def-num">{item.id}</span>
                            <span className="cv-body">
                              <em>{item.prompt}</em> ={" "}
                              <input
                                className="cv-gap cv-u20-def-input"
                                aria-label={`2.2 definition ${item.id}`}
                                value={defsShow ? item.answers[0] : typed}
                                data-result={tone(defsShow, defsChecked, typed, item.answers)}
                                readOnly={defsShow}
                                autoComplete="off"
                                spellCheck={false}
                                onChange={(event) => {
                                  setDefsChecked(false);
                                  setDefs((current) => ({
                                    ...current,
                                    [item.id]: event.target.value,
                                  }));
                                }}
                              />
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ExerciseActions
          letter="2.1"
          checked={notesChecked}
          show={notesShow}
          onToggleCheck={() => setNotesChecked((value) => !value)}
          onToggleShow={() => setNotesShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.2</span>
          <TrackAudio track="20a" />
          <span className="cv-instruction">
            Now listen again and find words or phrases to match the definitions in column B.
          </span>
        </h2>
        <ExerciseActions
          letter="2.2"
          checked={defsChecked}
          show={defsShow}
          onToggleCheck={() => setDefsChecked((value) => !value)}
          onToggleShow={() => setDefsShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.3</span>
          <span className="cv-skill">WORD BUILDING</span>
          <span className="cv-instruction">Complete the table.</span>
        </h2>
        <div className="cv-table-scroll">
          <table className="cv-table cv-word-table cv-u20-wb">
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
              {UNIT_20_WORD_BUILDING.map((row, index) => (
                <tr key={`wb-${index}`}>
                  {WB_COLUMNS.map((column) => (
                    <td
                      key={column}
                      className={row[column].shaded ? "cv-cell-shade" : undefined}
                      aria-label={row[column].shaded ? "No verb form" : undefined}
                    >
                      {renderWbCell(
                        row[column],
                        `${column[0]}${index}`,
                        `Row ${index + 1} ${column}`,
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {wbShow && (
          <ul className="cv-list">
            {UNIT_20_WORD_BUILDING.map((row, index) => (
              <li key={`wb-key-${index}`} className="cv-feedback" data-tone="ok">
                {WB_COLUMNS.map((column) => {
                  const cell = row[column];
                  return cell.shaded ? "—" : (cell.fixed ?? cell.answers?.[0] ?? "");
                }).join(" · ")}
              </li>
            ))}
          </ul>
        )}
        <ExerciseActions
          letter="2.3"
          checked={wbChecked}
          show={wbShow}
          onToggleCheck={() => setWbChecked((value) => !value)}
          onToggleShow={() => setWbShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.1</span>
          <span className="cv-instruction">
            Try to talk for two minutes about the following topic. Use words from the table in 2.3
            if you can.
          </span>
        </h2>
        <div className="cv-cue-card">
          <p className="cv-body">{UNIT_20_CUE_CARD.title} You should say</p>
          <ul className="cv-list">
            {UNIT_20_CUE_CARD.prompts.map((prompt) => (
              <li key={prompt}>{prompt}</li>
            ))}
          </ul>
        </div>
        <textarea className="cv-notes" rows={4} aria-label="3.1 notes" placeholder="Notes…" />
        <SpeakingRecorder
          label="3.1 · Your two-minute talk"
          hint="Record your answer, then play it back"
          persistKey="unit-20-performing:3.1"
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.2</span>
          <TrackAudio track="20b" />
          <span className="cv-instruction">
            You will hear somebody answering the question in 3.1. Listen and complete the text with
            no more than two words from the text. You may need to listen twice.
          </span>
        </h2>
        <p className="cv-body cv-u20-cloze-text">
          {UNIT_20_EX_3_2_TEXT.split(/(\{\{\d+\}\})/g).map((part, index) => {
            const match = /^\{\{(\d+)\}\}$/.exec(part);
            if (!match) return <Fragment key={`t-${index}`}>{part}</Fragment>;
            return <Fragment key={`g-${match[1]}`}>{renderClozeGap(match[1]!)}</Fragment>;
          })}
        </p>
        <ExerciseActions
          letter="3.2"
          checked={clozeChecked}
          show={clozeShow}
          onToggleCheck={() => setClozeChecked((value) => !value)}
          onToggleShow={() => setClozeShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">4</span>
          <span className="cv-skill">PRONUNCIATION</span>
          <TrackAudio track="20c" />
          <span className="cv-instruction">
            Each of the following words has a weak sound or <em>schwa</em> (ə), e.g.{" "}
            <em>
              <u className="cv-ul">a</u>bout
            </em>
            . Underline the weak sounds in each word then listen and check your answers. Practise
            saying the words. There may be more than one schwa in each word.
          </span>
        </h2>
        <p className="cv-muted-hint cv-schwa-hint">Click a letter to underline / clear it.</p>
        <div className="cv-word-box cv-schwa-box" role="list" aria-label="Schwa practice words">
          {UNIT_20_SCHWA.map((item) => {
            const picked = schwaShow ? [...item.schwa] : (schwaPick[item.word] ?? []);
            const ok = schwaMatches(item.word, item.schwa);
            const result = schwaShow
              ? ("correct" as const)
              : schwaChecked && picked.length > 0
                ? ok
                  ? ("correct" as const)
                  : ("wrong" as const)
                : undefined;
            return (
              <div key={item.word} className="cv-schwa-word" role="listitem" data-result={result}>
                <span className="cv-schwa-letters" role="group" aria-label={item.word}>
                  {item.word.split("").map((letter, index) => {
                    const on = picked.includes(index);
                    return (
                      <button
                        key={`${item.word}-${index}`}
                        type="button"
                        className="cv-schwa-letter"
                        aria-pressed={on}
                        aria-label={`${letter} in ${item.word}`}
                        data-on={on ? "true" : undefined}
                        disabled={schwaShow}
                        onClick={() => toggleSchwaLetter(item.word, index)}
                      >
                        {letter}
                      </button>
                    );
                  })}
                </span>
              </div>
            );
          })}
        </div>
        <SpeakingRecorder label="4 · Practise the words" persistKey="unit-20-performing:4-speak" />
        <ExerciseActions
          letter="4"
          checked={schwaChecked}
          show={schwaShow}
          onToggleCheck={() => setSchwaChecked((value) => !value)}
          onToggleShow={() => setSchwaShow((value) => !value)}
        />
      </div>
    </section>
  );
}
