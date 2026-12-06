"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U11 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { HomesFigure } from "./exercise-figure";
import { SpeakingPromptList, SpeakingRecorder } from "./speaking-recorder";
import { TrackAudio } from "./track-audio";
import {
  UNIT_11_EX_1_1,
  UNIT_11_EX_1_2,
  UNIT_11_EX_2_1,
  UNIT_11_EX_2_1_COLS,
  UNIT_11_EX_2_2,
} from "./unit-11-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 11 · Building (book §1.1–2.2). */
export function Unit11Building() {
  const [order, setOrder] = useCvPersistedState<Record<string, string>>(
    "unit-11-building:order",
    {},
  );
  const [orderChecked, setOrderChecked] = useState(false);
  const [orderShow, setOrderShow] = useState(false);
  const [table, setTable] = useCvPersistedState<Record<string, string>>(
    "unit-11-building:table",
    {},
  );
  const [tableChecked, setTableChecked] = useState(false);
  const [tableShow, setTableShow] = useState(false);
  const [qs, setQs] = useCvPersistedState<Record<string, string>>("unit-11-building:qs", {});
  const [qsChecked, setQsChecked] = useState(false);
  const [qsShow, setQsShow] = useState(false);

  return (
    <section id={CV_U11.building} className="chapter">
      <p className="lead">
        <span className="cv-wash">Building</span>
      </p>

      {/* Book p.58: 1.1 adjective groups left; home sketches right. */}
      <div className="cv-u11-building-opener">
        <div className="cv-exercise cv-u11-11">
          <h2>
            <span className="cv-exercise-letter">1.1</span>
            <span className="cv-instruction">Which adjectives best describe your home?</span>
          </h2>
          <div className="cv-u11-adj-groups" aria-label="Adjective groups">
            <p className="cv-body">
              <strong>A</strong> old · traditional · modern
            </p>
            <p className="cv-body">
              <strong>B</strong> concrete · brick · steel · timber
            </p>
            <p className="cv-body">
              <strong>C</strong> single-storey · two-storey · multi-storey / high-rise
            </p>
          </div>
          <SpeakingPromptList
            letter="1.1"
            persistScope="unit-11-building:1.1"
            prompts={UNIT_11_EX_1_1}
          />
          <p className="cv-muted-hint">Speaking practice — answers vary.</p>
        </div>
        <HomesFigure />
      </div>

      <div className="cv-spread cv-spread-note cv-u11-12-spread">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.2</span>
              <span className="cv-instruction">
                Complete the sentences using the words in brackets in the correct order.
              </span>
            </h2>
            <ol className="cv-list">
              {UNIT_11_EX_1_2.map((item, index) => {
                const id = `u11-12-${index + 1}`;
                const value = order[id] ?? "";
                const ok = matches(value, item.answers);
                return (
                  <li key={id}>
                    <span className="cv-body">
                      {item.before}
                      <input
                        className="cv-gap"
                        aria-label={`Sentence ${index + 1}`}
                        value={value}
                        data-result={orderChecked ? (ok ? "correct" : "wrong") : undefined}
                        onChange={(event) => {
                          setOrderChecked(false);
                          setOrder((current) => ({ ...current, [id]: event.target.value }));
                        }}
                      />
                      {item.after}
                    </span>
                    {orderShow && (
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
              checked={orderChecked}
              show={orderShow}
              onToggleCheck={() => setOrderChecked((value) => !value)}
              onToggleShow={() => setOrderShow((value) => !value)}
            />
          </div>

          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.3</span>
              <span className="cv-instruction">
                Now make a similar sentence about your own home.
              </span>
            </h2>
            <p className="cv-body">I live in ………………………… but I&apos;d rather live in ………………………… .</p>
            <SpeakingRecorder label="1.3 · Your home" persistKey="unit-11-building:1.3" />
            <p className="cv-muted-hint">Speaking practice — answers vary.</p>
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Vocabulary note">
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">
              If we use more than one adjective they are normally in the following order: opinion,
              size, age, shape, colour, origin, material, type:{" "}
              <em>An ugly, old, brown, plastic shopping bag.</em> However, more than four adjectives
              together can sound awkward. NOT{" "}
              <s className="cv-strike">
                An ugly, big, old, rectangular, brown, Italian, plastic bag.
              </s>
            </p>
          </div>
        </aside>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.1</span>
          <TrackAudio track="11a" />
          <span className="cv-instruction">
            Listen to three people describing their homes and complete the table below.
          </span>
        </h2>
        <table className="cv-table cv-u11-home-table">
          <thead>
            <tr>
              <th scope="col">Speaker</th>
              {UNIT_11_EX_2_1_COLS.map((col) => (
                <th key={col} scope="col">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {UNIT_11_EX_2_1.map((row) => (
              <tr key={row.speaker}>
                <td>
                  <strong>{row.speaker}</strong>
                </td>
                {row.answers.map((answers, colIndex) => {
                  const id = `u11-21-${row.speaker}-${colIndex}`;
                  const value = table[id] ?? "";
                  const ok = matches(value, answers);
                  return (
                    <td key={id}>
                      <input
                        className="cv-gap"
                        aria-label={`Speaker ${row.speaker}, ${UNIT_11_EX_2_1_COLS[colIndex]}`}
                        value={value}
                        data-result={tableChecked ? (ok ? "correct" : "wrong") : undefined}
                        onChange={(event) => {
                          setTableChecked(false);
                          setTable((current) => ({ ...current, [id]: event.target.value }));
                        }}
                      />
                      {tableShow && (
                        <p className="cv-feedback" data-tone="ok">
                          {answers[0]}
                        </p>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <ExerciseActions
          letter="2.1"
          checked={tableChecked}
          show={tableShow}
          onToggleCheck={() => setTableChecked((value) => !value)}
          onToggleShow={() => setTableShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.2</span>
          <TrackAudio track="11a" />
          <span className="cv-instruction">
            Listen again and answer the questions. Include the words from the recording that give
            you your answers.
          </span>
        </h2>
        {UNIT_11_EX_2_2.map((block) => (
          <div key={block.speaker} className="cv-u11-speaker-block">
            <h3 className="cv-exam-qs">{block.speaker}</h3>
            <ol className="cv-list">
              {block.items.map((item, index) => {
                const id = `u11-22-${block.speaker}-${index + 1}`;
                const value = qs[id] ?? "";
                const ok = matches(value, item.answers);
                return (
                  <li key={id}>
                    <span className="cv-body">
                      {item.prompt}{" "}
                      <input
                        className="cv-gap"
                        aria-label={`${block.speaker} question ${index + 1}`}
                        value={value}
                        data-result={qsChecked ? (ok ? "correct" : "wrong") : undefined}
                        onChange={(event) => {
                          setQsChecked(false);
                          setQs((current) => ({ ...current, [id]: event.target.value }));
                        }}
                      />
                    </span>
                    {qsShow && (
                      <p className="cv-feedback" data-tone="ok">
                        Answer: {item.answers[0]}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
        <ExerciseActions
          letter="2.2"
          checked={qsChecked}
          show={qsShow}
          onToggleCheck={() => setQsChecked((value) => !value)}
          onToggleShow={() => setQsShow((value) => !value)}
        />
      </div>
    </section>
  );
}
