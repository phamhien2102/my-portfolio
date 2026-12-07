"use client";

import { useState } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U17 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { JobsFigure } from "./exercise-figure";
import { GapExercise } from "./practice-widgets";
import { SpeakingPromptList } from "./speaking-recorder";
import { TrackAudio } from "./track-audio";
import {
  UNIT_17_EX_1_1,
  UNIT_17_EX_1_1_PROMPTS,
  UNIT_17_EX_1_2,
  UNIT_17_EX_1_2_BANK,
  UNIT_17_EX_1_3,
  UNIT_17_EX_1_4,
  UNIT_17_VOCAB_NOTE_JOB,
} from "./unit-17-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

/** Accept adjective lists with flexible comma/space separators. */
function matchesAdjectives(value: string, answers: readonly string[]) {
  const n = norm(value).replace(/,/g, " ").replace(/\s+/g, " ").trim();
  if (!n) return false;
  return answers.some((answer) => {
    const a = norm(answer).replace(/,/g, " ").replace(/\s+/g, " ").trim();
    const nParts = n.split(" ").filter(Boolean).sort().join(" ");
    const aParts = a.split(" ").filter(Boolean).sort().join(" ");
    return nParts === aParts;
  });
}

/** Unit 17 · Employment (book pp. 90–91). */
export function Unit17Employment() {
  const [listen, setListen] = useCvPersistedState<Record<string, string>>(
    "unit-17-employment:1.2",
    {},
  );
  const [listenChecked, setListenChecked] = useState(false);
  const [listenShow, setListenShow] = useState(false);

  return (
    <section id={CV_U17.employment} className="chapter">
      <p className="lead">
        <span className="cv-wash">Employment</span>
      </p>

      <div className="cv-spread cv-u17-11-spread">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.1</span>
              <span className="cv-instruction">
                Answer these questions. Have you ever worked in any of these places? If not, would
                you like to?
              </span>
            </h2>
            <ol className="cv-list" type="A">
              {UNIT_17_EX_1_1.map((place) => (
                <li key={place}>{place}</li>
              ))}
            </ol>
            <SpeakingPromptList
              letter="1.1"
              persistScope="unit-17-employment:1.1"
              prompts={[...UNIT_17_EX_1_1_PROMPTS]}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Workplace illustration">
          <JobsFigure />
        </aside>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <TrackAudio track="17a" />
          <span className="cv-instruction">
            Listen and match the speakers to the correct industry. Write your answers in the second
            column. In the third column, write the adjectives the speakers use to describe their
            job.
          </span>
        </h2>
        <div className="cv-word-box" role="list" aria-label="Industry bank">
          {UNIT_17_EX_1_2_BANK.map((word) => (
            <span key={word} className="cv-word-box-item" role="listitem">
              {word}
            </span>
          ))}
        </div>
        <div className="cv-table-scroll">
          <table className="cv-table cv-u17-12-table">
            <thead>
              <tr>
                <th scope="col">Speaker</th>
                <th scope="col">Type of industry</th>
                <th scope="col">Adjectives used to describe work</th>
              </tr>
            </thead>
            <tbody>
              {UNIT_17_EX_1_2.map((row) => {
                const indKey = `${row.id}-ind`;
                const adjKey = `${row.id}-adj`;
                const indTyped = listen[indKey] ?? "";
                const adjTyped = listen[adjKey] ?? "";
                const indValue = listenShow ? row.industry[0]! : indTyped;
                const adjValue = listenShow ? row.adjectives[0]! : adjTyped;
                const indOk = matches(indTyped, row.industry);
                const adjOk = matchesAdjectives(adjTyped, row.adjectives);
                return (
                  <tr key={row.id}>
                    <th scope="row">{row.id}</th>
                    <td>
                      <input
                        className="cv-gap"
                        list="u17-12-industries"
                        aria-label={`Speaker ${row.id} industry`}
                        value={indValue}
                        data-result={
                          listenShow
                            ? "correct"
                            : listenChecked
                              ? indOk
                                ? "correct"
                                : "wrong"
                              : undefined
                        }
                        readOnly={listenShow}
                        autoComplete="off"
                        spellCheck={false}
                        onChange={(event) => {
                          setListenChecked(false);
                          setListen((current) => ({
                            ...current,
                            [indKey]: event.target.value,
                          }));
                        }}
                      />
                    </td>
                    <td>
                      <input
                        className="cv-gap cv-u17-12-adj"
                        aria-label={`Speaker ${row.id} adjectives`}
                        value={adjValue}
                        data-result={
                          listenShow
                            ? "correct"
                            : listenChecked
                              ? adjOk
                                ? "correct"
                                : "wrong"
                              : undefined
                        }
                        readOnly={listenShow}
                        autoComplete="off"
                        spellCheck={false}
                        onChange={(event) => {
                          setListenChecked(false);
                          setListen((current) => ({
                            ...current,
                            [adjKey]: event.target.value,
                          }));
                        }}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <datalist id="u17-12-industries">
          {UNIT_17_EX_1_2_BANK.map((word) => (
            <option key={word} value={word} />
          ))}
        </datalist>
        <ExerciseActions
          letter="1.2"
          checked={listenChecked}
          show={listenShow}
          onToggleCheck={() => setListenChecked((value) => !value)}
          onToggleShow={() => setListenShow((value) => !value)}
        />
      </div>

      <GapExercise
        letter="1.3"
        track="17a"
        instruction="Complete the sentences with words from the recording. If necessary, listen to the speakers again."
        items={UNIT_17_EX_1_3.map((item) => ({
          id: item.id,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
        persistKey="unit-17-employment:1.3"
      />

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <GapExercise
            letter="1.4"
            instruction="Complete the sentences using the correct form of the word employ."
            items={UNIT_17_EX_1_4.map((item) => ({
              id: item.id,
              before: item.before,
              after: item.after,
              answers: item.answers,
            }))}
            persistKey="unit-17-employment:1.4"
          />
        </div>
        <aside className="cv-spread-margin" aria-label="Vocabulary note">
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            {UNIT_17_VOCAB_NOTE_JOB.map((entry) => (
              <p key={entry.term} className="cv-body">
                <strong>{entry.term}</strong> = {entry.body}
              </p>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
