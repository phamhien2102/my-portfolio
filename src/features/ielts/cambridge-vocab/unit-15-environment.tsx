"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U15 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { LeafletFigure } from "./exercise-figure";
import { SpeakingPromptList } from "./speaking-recorder";
import { TrackAudio } from "./track-audio";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_15_EX_1_1,
  UNIT_15_EX_1_2,
  UNIT_15_EX_1_3_BANK,
  UNIT_15_EX_1_3_COLUMNS,
  UNIT_15_VOCAB_NOTE_1,
} from "./unit-15-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 15 · The environment (book p. 78). */
export function Unit15Environment() {
  const [mine, setMine] = useCvPersistedState<Record<string, string>>(
    "unit-15-environment:1.2-mine",
    {},
  );
  const [speakers, setSpeakers] = useCvPersistedState<Record<string, string>>(
    "unit-15-environment:1.2-speakers",
    {},
  );
  const [listenChecked, setListenChecked] = useState(false);
  const [listenShow, setListenShow] = useState(false);

  const [cols, setCols] = useCvPersistedState<Record<string, string[]>>(
    "unit-15-environment:1.3",
    {},
  );
  const [colsChecked, setColsChecked] = useState(false);
  const [colsShow, setColsShow] = useState(false);

  const setSpeaker = (key: string, value: string) => {
    setListenChecked(false);
    setSpeakers((current) => ({ ...current, [key]: value }));
  };

  const setColSlot = (colId: string, index: number, value: string) => {
    setColsChecked(false);
    setCols((current) => {
      const column = UNIT_15_EX_1_3_COLUMNS.find((entry) => entry.id === colId);
      const slots = column?.answers.length ?? 0;
      const next = [...(current[colId] ?? Array(slots).fill(""))];
      next[index] = value;
      return { ...current, [colId]: next };
    });
  };

  const columnResults = (colId: string) => {
    const column = UNIT_15_EX_1_3_COLUMNS.find((entry) => entry.id === colId);
    if (!column) return [];
    const values = cols[colId] ?? Array(column.answers.length).fill("");
    if (!colsChecked) return values.map(() => undefined as "correct" | "wrong" | undefined);
    const remaining = column.answers.map((word) => norm(word));
    return values.map((value) => {
      const n = norm(value);
      if (!n) return "wrong" as const;
      const hit = remaining.indexOf(n);
      if (hit >= 0) {
        remaining.splice(hit, 1);
        return "correct" as const;
      }
      return "wrong" as const;
    });
  };

  return (
    <section id={CV_U15.environment} className="chapter">
      <p className="lead">
        <span className="cv-wash">The environment</span>
      </p>

      <div className="cv-spread cv-u15-11-spread">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.1</span>
              <span className="cv-instruction">
                Discuss how far you agree with these statements.
              </span>
            </h2>
            <ol className="cv-list">
              {UNIT_15_EX_1_1.map((statement) => (
                <li key={statement}>
                  <span className="cv-body">{statement}</span>
                </li>
              ))}
            </ol>
            <SpeakingPromptList
              letter="1.1"
              persistScope="unit-15-environment:1.1"
              prompts={[...UNIT_15_EX_1_1]}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Leaflet illustration">
          <LeafletFigure />
        </aside>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <TrackAudio track="15a" />
          <span className="cv-instruction">
            Write your own opinions in the table then listen carefully to the recording and write
            the opinions of Speaker A and Speaker B.
          </span>
        </h2>
        <div className="cv-table-scroll">
          <table className="cv-table cv-u15-opinion-table">
            <thead>
              <tr>
                <th scope="col">Statement</th>
                <th scope="col">My opinion</th>
                <th scope="col">Speaker A</th>
                <th scope="col">Speaker B</th>
              </tr>
            </thead>
            <tbody>
              {UNIT_15_EX_1_2.map((row) => {
                const aKey = `${row.id}-a`;
                const bKey = `${row.id}-b`;
                const aValue = speakers[aKey] ?? "";
                const bValue = speakers[bKey] ?? "";
                const aOk = matches(aValue, row.speakerA);
                const bOk = matches(bValue, row.speakerB);
                const choices = [...row.pair];
                return (
                  <tr key={row.id}>
                    <th scope="row">
                      {row.id}
                      <span className="cv-u15-pair-hint">
                        {" "}
                        {row.pair[0]} / {row.pair[1]}?
                      </span>
                    </th>
                    <td>
                      <ChoiceGap
                        aria-label={`Statement ${row.id} my opinion`}
                        value={mine[row.id] ?? ""}
                        choices={choices}
                        onChange={(next) => setMine((current) => ({ ...current, [row.id]: next }))}
                      />
                    </td>
                    <td>
                      <ChoiceGap
                        aria-label={`Statement ${row.id} Speaker A`}
                        value={listenShow ? row.speakerA[0]! : aValue}
                        choices={choices}
                        result={
                          listenShow
                            ? "correct"
                            : listenChecked
                              ? aOk
                                ? "correct"
                                : "wrong"
                              : undefined
                        }
                        onChange={(next) => setSpeaker(aKey, next)}
                      />
                    </td>
                    <td>
                      <ChoiceGap
                        aria-label={`Statement ${row.id} Speaker B`}
                        value={listenShow ? row.speakerB[0]! : bValue}
                        choices={choices}
                        result={
                          listenShow
                            ? "correct"
                            : listenChecked
                              ? bOk
                                ? "correct"
                                : "wrong"
                              : undefined
                        }
                        onChange={(next) => setSpeaker(bKey, next)}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {listenShow && (
          <ol className="cv-exam-key">
            {UNIT_15_EX_1_2.map((row) => (
              <li key={`key-${row.id}`}>
                Speaker A: {row.speakerA[0]}; Speaker B: {row.speakerB[0]}
              </li>
            ))}
          </ol>
        )}
        <ExerciseActions
          letter="1.2"
          checked={listenChecked}
          show={listenShow}
          onToggleCheck={() => setListenChecked((value) => !value)}
          onToggleShow={() => setListenShow((value) => !value)}
        />
      </div>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.3</span>
              <TrackAudio track="15a" />
              <span className="cv-instruction">
                Write the words in the correct columns. (You can listen again to check which
                synonyms the speakers used.)
              </span>
            </h2>
            <div className="cv-word-box" role="list" aria-label="Synonym bank">
              {UNIT_15_EX_1_3_BANK.map((word) => (
                <span key={word} className="cv-word-box-item" role="listitem">
                  {word}
                </span>
              ))}
            </div>
            <div className="cv-u15-syn-grid" aria-label="Synonym columns">
              {UNIT_15_EX_1_3_COLUMNS.map((column) => {
                const results = columnResults(column.id);
                const values = cols[column.id] ?? Array(column.answers.length).fill("");
                return (
                  <div key={column.id} className="cv-sort-col">
                    <p className="cv-sort-title">{column.label}</p>
                    <ul className="cv-sort-list">
                      {column.seed.map((word) => (
                        <li key={`seed-${column.id}-${word}`} className="cv-sort-seed">
                          {word}
                        </li>
                      ))}
                      {column.answers.map((_, index) => (
                        <li key={`${column.id}-${index}`}>
                          <input
                            className="cv-gap"
                            aria-label={`${column.label} synonym ${index + 1}`}
                            value={colsShow ? column.answers[index]! : (values[index] ?? "")}
                            data-result={colsShow ? "correct" : results[index]}
                            readOnly={colsShow}
                            onChange={(event) => setColSlot(column.id, index, event.target.value)}
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
            {colsShow && (
              <div className="cv-u15-syn-key">
                {UNIT_15_EX_1_3_COLUMNS.map((column) => (
                  <p key={`key-${column.id}`} className="cv-feedback" data-tone="ok">
                    {column.label}: {[...column.seed, ...column.answers].join(", ")}
                  </p>
                ))}
              </div>
            )}
            <ExerciseActions
              letter="1.3"
              checked={colsChecked}
              show={colsShow}
              onToggleCheck={() => setColsChecked((value) => !value)}
              onToggleShow={() => setColsShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Vocabulary note">
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">{UNIT_15_VOCAB_NOTE_1}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
