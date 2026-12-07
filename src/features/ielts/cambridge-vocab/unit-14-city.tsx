"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U14 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { MegacityFigure } from "./exercise-figure";
import { BankClozeExercise } from "./practice-widgets";
import { SpeakingPromptList } from "./speaking-recorder";
import { TrackAudio } from "./track-audio";
import { ChoiceGap, MatchExercise } from "./unit-1-widgets";
import {
  UNIT_14_EX_2_1,
  UNIT_14_EX_2_1_BANK,
  UNIT_14_EX_2_1_TEXT,
  UNIT_14_EX_2_2,
  UNIT_14_EX_3_1,
  UNIT_14_EX_3_2,
  UNIT_14_EX_4,
  UNIT_14_WORD_BUILDING,
} from "./unit-14-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

/** Accept full answer or the remainder after a printed seed letter. */
function matchesSeeded(value: string, seed: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  if (answers.some((answer) => norm(answer) === n)) return true;
  const s = norm(seed);
  return answers.some((answer) => {
    const a = norm(answer);
    return a.startsWith(s) && a.slice(s.length) === n;
  });
}

function GapCell({
  id,
  answers,
  value,
  checked,
  onChange,
  wide,
}: {
  id: string;
  answers: readonly string[];
  value: string;
  checked: boolean;
  onChange: (next: string) => void;
  wide?: boolean;
}) {
  const ok = matches(value, answers);
  return (
    <input
      className="cv-gap"
      style={wide ? { minWidth: "11rem", width: "min(100%, 16rem)" } : undefined}
      aria-label={`Gap ${id}`}
      value={value}
      data-result={checked ? (ok ? "correct" : "wrong") : undefined}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

/** Unit 14 · Big city life (book pp. 73–74). */
export function Unit14City() {
  const [wb, setWb] = useCvPersistedState<Record<string, string>>("unit-14-city:wb-v2", {});
  const [wbChecked, setWbChecked] = useState(false);
  const [wbShow, setWbShow] = useState(false);

  const [cloze, setCloze] = useCvPersistedState<Record<string, string>>(
    "unit-14-city:3.2-seeded",
    {},
  );
  const [clozeChecked, setClozeChecked] = useState(false);
  const [clozeShow, setClozeShow] = useState(false);

  const [sound, setSound] = useCvPersistedState<Record<string, string>>("unit-14-city:4", {});
  const [soundChecked, setSoundChecked] = useState(false);
  const [soundShow, setSoundShow] = useState(false);

  return (
    <section id={CV_U14.city} className="chapter">
      <p className="lead">
        <span className="cv-wash">Big city life</span>
      </p>

      <BankClozeExercise
        letter="2.1"
        instruction="Complete the text with suitable adjectives from the box. More than one adjective may be possible."
        bank={UNIT_14_EX_2_1_BANK}
        items={UNIT_14_EX_2_1}
        template={UNIT_14_EX_2_1_TEXT}
        persistKey="unit-14-city:2.1"
        lead={
          <>
            <div className="cv-u14-21-figure">
              <MegacityFigure />
            </div>
            <h3 className="cv-article-title cv-u14-21-title">Megacities</h3>
          </>
        }
      />

      <MatchExercise
        letter="2.2"
        instruction="Find words or phrases in the text that mean the same as the following."
        items={UNIT_14_EX_2_2.map((item) => ({
          id: item.id,
          prompt: item.prompt,
          answers: item.answers,
        }))}
        persistKey="unit-14-city:2.2"
      />

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.3</span>
          <span className="cv-skill">WORD BUILDING</span>
          <span className="cv-instruction">Complete the table.</span>
        </h2>
        <div className="cv-table-scroll">
          <table className="cv-table cv-word-table cv-u14-wb">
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
              {UNIT_14_WORD_BUILDING.map((row, index) => {
                const nKey = `n${index}`;
                const vKey = `v${index}`;
                const aKey = `a${index}`;
                const nounAnswers = [row.noun, row.noun.replace(/sation$/, "zation")];
                const verbAnswers = row.verbGapAnswers ?? [row.verb];
                const adjAnswers = [row.adjective];
                const verbDash = row.verb === "—";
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
                          wide
                          onChange={(next) => {
                            setWbChecked(false);
                            setWb((current) => ({ ...current, [nKey]: next }));
                          }}
                        />
                      )}
                    </td>
                    <td>
                      {row.verbFixed || verbDash ? (
                        <em className="cv-wb-fixed">{row.verb}</em>
                      ) : row.verbAfter ? (
                        <span className="cv-u14-wb-verb-seed">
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
                          wide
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
                          wide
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
            {UNIT_14_WORD_BUILDING.map((row) => (
              <li key={`wb-${row.noun}`} className="cv-feedback" data-tone="ok">
                {row.noun} · {row.verb} · {row.adjective}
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

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">3.1</span>
              <span className="cv-instruction">
                Answer these questions. Write one or two sentences for each.
              </span>
            </h2>
            <SpeakingPromptList
              letter="3.1"
              persistScope="unit-14-city:3.1"
              prompts={[...UNIT_14_EX_3_1]}
            />
            <p className="cv-muted-hint">Writing / speaking practice — answers vary.</p>
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Vocabulary note">
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">
              We can use <em>the</em> + adjective to talk about a group of people: <em>the poor</em>
              , <em>the elderly</em>, <em>the unemployed</em>. The adjective is plural in meaning
              and takes a plural verb: <em>The poor need help.</em>
            </p>
          </div>
        </aside>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.2</span>
          <span className="cv-instruction">
            Now complete these answers to the questions with suitable words from 2.3.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_14_EX_3_2.map((item) => {
            const parts = item.template.split(/(\{\{\d+\}\})/g);
            return (
              <li key={item.id}>
                <span className="cv-body">
                  {parts.map((part, index) => {
                    const gapMatch = /^\{\{(\d+)\}\}$/.exec(part);
                    if (!gapMatch) return <span key={`${item.id}-t${index}`}>{part}</span>;
                    const gapId = `${item.id}-${gapMatch[1]}`;
                    const gap = item.gaps.find((entry) => entry.id === gapMatch[1]);
                    if (!gap) return null;
                    const value = cloze[gapId] ?? "";
                    const ok = matchesSeeded(value, gap.seed, gap.answers);
                    const shown = clozeShow ? gap.answers[0]!.slice(gap.seed.length) : value;
                    const wide = gap.answers[0]!.length > 12;
                    return (
                      <span
                        key={gapId}
                        className="cv-cloze-blank cv-u14-32-blank"
                        data-wide={wide ? "true" : undefined}
                      >
                        <span className="cv-cloze-seed">{gap.seed}</span>
                        <input
                          className="cv-cloze-input"
                          aria-label={`3.2 paragraph ${item.id} gap ${gapMatch[1]}`}
                          value={shown}
                          data-result={
                            clozeShow
                              ? "correct"
                              : clozeChecked
                                ? ok
                                  ? "correct"
                                  : "wrong"
                                : undefined
                          }
                          readOnly={clozeShow}
                          autoComplete="off"
                          spellCheck={false}
                          onChange={(event) => {
                            setClozeChecked(false);
                            setCloze((current) => ({
                              ...current,
                              [gapId]: event.target.value,
                            }));
                          }}
                        />
                      </span>
                    );
                  })}
                </span>
                {clozeShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.gaps.map((gap) => gap.answers[0]).join("; ")}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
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
          <TrackAudio track="14b" />
          <span className="cv-instruction">
            <strong>PRONUNCIATION</strong> Listen and decide whether the final <em>-ed</em> in these
            words is pronounced /t/ or /d/.
          </span>
        </h2>
        <div className="cv-u14-ed-grid" role="list" aria-label="-ed pronunciation">
          {UNIT_14_EX_4.map((item) => {
            const value = sound[item.word] ?? "";
            const ok = matches(value, item.answers);
            return (
              <label key={item.word} className="cv-stress-item" role="listitem">
                <span className="cv-stress-label">{item.word}</span>
                <ChoiceGap
                  aria-label={`${item.word} ending sound`}
                  value={soundShow ? item.answers[0]! : value}
                  choices={["t", "d"]}
                  result={
                    soundShow ? "correct" : soundChecked ? (ok ? "correct" : "wrong") : undefined
                  }
                  onChange={(next) => {
                    setSoundChecked(false);
                    setSound((current) => ({ ...current, [item.word]: next }));
                  }}
                />
              </label>
            );
          })}
        </div>
        {soundShow && (
          <div className="cv-u14-ed-key">
            <p className="cv-feedback" data-tone="ok">
              /d/:{" "}
              {UNIT_14_EX_4.filter((item) => item.answers[0] === "d")
                .map((item) => item.word)
                .join(", ")}
            </p>
            <p className="cv-feedback" data-tone="ok">
              /t/:{" "}
              {UNIT_14_EX_4.filter((item) => item.answers[0] === "t")
                .map((item) => item.word)
                .join(", ")}
            </p>
          </div>
        )}
        <ExerciseActions
          letter="4"
          checked={soundChecked}
          show={soundShow}
          onToggleCheck={() => setSoundChecked((value) => !value)}
          onToggleShow={() => setSoundShow((value) => !value)}
        />
      </div>
    </section>
  );
}
