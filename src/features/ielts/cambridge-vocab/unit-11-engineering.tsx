"use client";

import { useState, type ReactNode } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U11 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { OtisElevatorFigure } from "./exercise-figure";
import { renderScanArticle } from "./scan-marks";
import { TrackAudio } from "./track-audio";
import { ChoiceGap, TRUE_FALSE_CHOICES } from "./unit-1-widgets";
import {
  slashForms,
  UNIT_11_ELEVATOR,
  UNIT_11_EX_3_2,
  UNIT_11_EX_3_3,
  UNIT_11_EX_3_3_DEFS,
  UNIT_11_EX_3_4,
  UNIT_11_EX_3_6,
  UNIT_11_EX_3_6_TEXT,
  UNIT_11_PRONUNCIATION,
  UNIT_11_SCAN_WORDS,
  UNIT_11_WORD_BUILDING,
} from "./unit-11-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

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

const LETTER_CHOICES = UNIT_11_EX_3_3_DEFS.map((def) => def.id);

/** Underline the book target letter inside a pronunciation item. */
function PronLabel({ word, mark }: { word: string; mark: string }): ReactNode {
  const matched = /^(.*?)(\s*\([^)]+\))?$/.exec(word);
  const base = matched?.[1] ?? word;
  const suffix = matched?.[2] ?? "";
  const index = base.toLowerCase().indexOf(mark.toLowerCase());
  if (index < 0) return word;
  return (
    <>
      {base.slice(0, index)}
      <u className="cv-ul">{base.slice(index, index + 1)}</u>
      {base.slice(index + 1)}
      {suffix}
    </>
  );
}

/** Unit 11 · Engineering (book §3.1–4). */
export function Unit11Engineering() {
  const [scanShow, setScanShow] = useState(false);
  const [tf, setTf] = useCvPersistedState<Record<string, string>>("unit-11-engineering:tf", {});
  const [reason, setReason] = useCvPersistedState<Record<string, string>>("unit-11-engineering:reason", {});
  const [tfChecked, setTfChecked] = useState(false);
  const [tfShow, setTfShow] = useState(false);
  const [match, setMatch] = useCvPersistedState<Record<string, string>>("unit-11-engineering:match", { "1": "F" });
  const [matchChecked, setMatchChecked] = useState(false);
  const [matchShow, setMatchShow] = useState(false);
  const [choose, setChoose] = useCvPersistedState<Record<string, string>>("unit-11-engineering:choose", {});
  const [chooseChecked, setChooseChecked] = useState(false);
  const [chooseShow, setChooseShow] = useState(false);
  const [wb, setWb] = useCvPersistedState<Record<string, string>>("unit-11-engineering:wb", {});
  const [wbChecked, setWbChecked] = useState(false);
  const [wbShow, setWbShow] = useState(false);
  const [essay, setEssay] = useCvPersistedState<Record<string, string>>("unit-11-engineering:essay", {});
  const [essayChecked, setEssayChecked] = useState(false);
  const [essayShow, setEssayShow] = useState(false);
  const [pron, setPron] = useCvPersistedState<Record<string, string>>("unit-11-engineering:pron", {});
  const [pronChecked, setPronChecked] = useState(false);
  const [pronShow, setPronShow] = useState(false);

  const setWbGap = (id: string, value: string) => {
    setWbChecked(false);
    setWb((current) => ({ ...current, [id]: value }));
  };

  const essayById = Object.fromEntries(UNIT_11_EX_3_6.map((item) => [item.id, item]));
  const essayParagraph = UNIT_11_EX_3_6_TEXT.split(/(\{\{\d+\}\})/g).map((chunk, index) => {
    const mark = chunk.match(/^\{\{(\d+)\}\}$/);
    if (!mark) return <span key={`t-${index}`}>{chunk}</span>;
    const id = mark[1]!;
    const item = essayById[id];
    if (!item) return null;
    const value = essay[id] ?? "";
    const ok = matchesSeeded(value, item.seed, item.answers);
    return (
      <span key={`g-${id}`} className="cv-exam-slot">
        <span className="cv-exam-num">({id})</span>
        <span className="cv-cloze-blank">
          <span className="cv-cloze-seed">{item.seed}</span>
          <input
            className="cv-cloze-input"
            aria-label={`Gap ${id}`}
            value={value}
            data-result={essayChecked ? (ok ? "correct" : "wrong") : undefined}
            autoComplete="off"
            spellCheck={false}
            onChange={(event) => {
              setEssayChecked(false);
              setEssay((current) => ({ ...current, [id]: event.target.value }));
            }}
          />
        </span>
      </span>
    );
  });

  return (
    <section id={CV_U11.engineering} className="chapter">
      <p className="lead">
        <span className="cv-wash">Engineering</span>
      </p>

      {/* Book p.59: Error warning left; Otis elevator engraving right (above 3.1). */}
      <div className="cv-u11-eng-opener">
        <aside className="cv-u11-error" aria-label="Error warning">
          <div className="cv-note" data-kind="error">
            <p className="cv-note-title">Error warning</p>
            <p className="cv-body">
              We say that you <em>build a house / a hospital</em> etc, NOT{" "}
              <s className="cv-strike">build a building</s>. <em>Build up</em> is not used to talk
              about construction. It refers to increasing or developing something:{" "}
              <em>
                He went to the gym to build up his muscles. We are trying to build up a relationship
                with a company in Japan. I had to build up the confidence to apply for the
                manager&apos;s job.
              </em>{" "}
              NOT <s className="cv-strike">We need to build up a hospital.</s>
            </p>
          </div>
        </aside>
        <OtisElevatorFigure />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.1</span>
          <span className="cv-instruction">Scan the article and underline these words.</span>
        </h2>
        <div className="cv-word-box" role="list" aria-label="Words to underline">
          {UNIT_11_SCAN_WORDS.map((word) => (
            <span key={word} className="cv-word-box-item" role="listitem">
              {word}
            </span>
          ))}
        </div>
        <h3 className="cv-exam-qs">The elevator</h3>
        {UNIT_11_ELEVATOR.split("\n\n").map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="cv-body cv-article-body">
            {renderScanArticle(paragraph, scanShow)}
          </p>
        ))}
        <ExerciseActions
          letter="3.1"
          checked={false}
          show={scanShow}
          hideCheck
          onToggleCheck={() => undefined}
          onToggleShow={() => setScanShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.2</span>
          <span className="cv-instruction">
            Decide if the following statements are true or false. Write the words you have
            underlined that helped you.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_11_EX_3_2.map((item) => {
            const isExample = "example" in item && item.example;
            const tfValue = isExample ? "True" : (tf[item.id] ?? "");
            const reasonValue = isExample ? "invented" : (reason[item.id] ?? "");
            const tfOk = matches(tfValue, item.answers);
            const reasonOk = matches(reasonValue, item.reasonAnswers);
            return (
              <li key={item.id}>
                <span className="cv-body">
                  {item.prompt}{" "}
                  {isExample ? (
                    <span className="cv-exam-example">True (invented)</span>
                  ) : (
                    <>
                      <ChoiceGap
                        aria-label={`True/False ${item.id}`}
                        value={tfValue}
                        choices={TRUE_FALSE_CHOICES}
                        result={tfChecked ? (tfOk ? "correct" : "wrong") : undefined}
                        onChange={(next) => {
                          setTfChecked(false);
                          setTf((current) => ({ ...current, [item.id]: next }));
                        }}
                      />{" "}
                      <input
                        className="cv-gap"
                        aria-label={`Reason ${item.id}`}
                        placeholder="underlined word(s)"
                        value={reasonValue}
                        data-result={tfChecked ? (reasonOk ? "correct" : "wrong") : undefined}
                        onChange={(event) => {
                          setTfChecked(false);
                          setReason((current) => ({
                            ...current,
                            [item.id]: event.target.value,
                          }));
                        }}
                      />
                    </>
                  )}
                </span>
                {tfShow && !isExample && (
                  <p className="cv-feedback" data-tone="ok">
                    {item.answers[0]} ({item.reasonAnswers[0]})
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="3.2"
          checked={tfChecked}
          show={tfShow}
          onToggleCheck={() => setTfChecked((value) => !value)}
          onToggleShow={() => setTfShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.3</span>
          <span className="cv-instruction">
            Match the verbs (1–8) in column <strong>A</strong> with the definitions (A–H) in column{" "}
            <strong>B</strong>.
          </span>
        </h2>
        <div className="cv-match-cols">
          <div className="cv-match-col">
            <p className="cv-match-heading">A</p>
            <ol className="cv-list">
              {UNIT_11_EX_3_3.map((item) => {
                const isExample = "example" in item && item.example;
                const value = isExample ? "F" : (match[item.id] ?? "");
                const ok = matches(value, item.answers);
                return (
                  <li key={item.id}>
                    <span className="cv-body">
                      {item.prompt}{" "}
                      {isExample ? (
                        <span className="cv-exam-example">F</span>
                      ) : (
                        <ChoiceGap
                          aria-label={`Match ${item.prompt}`}
                          value={value}
                          choices={LETTER_CHOICES}
                          result={matchChecked ? (ok ? "correct" : "wrong") : undefined}
                          onChange={(next) => {
                            setMatchChecked(false);
                            setMatch((current) => ({ ...current, [item.id]: next }));
                          }}
                        />
                      )}
                    </span>
                    {matchShow && !isExample && (
                      <p className="cv-feedback" data-tone="ok">
                        Answer: {item.answers[0]}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
          <div className="cv-match-col">
            <p className="cv-match-heading">B</p>
            <ol className="cv-list cv-defs" type="A">
              {UNIT_11_EX_3_3_DEFS.map((def) => (
                <li key={def.id}>
                  <span className="cv-body">{def.label}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <ExerciseActions
          letter="3.3"
          checked={matchChecked}
          show={matchShow}
          onToggleCheck={() => setMatchChecked((value) => !value)}
          onToggleShow={() => setMatchShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.4</span>
          <span className="cv-instruction">Choose the correct words.</span>
        </h2>
        <ol className="cv-list">
          {UNIT_11_EX_3_4.map((item, index) => {
            const id = `u11-34-${index + 1}`;
            const value = choose[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.before}
                  <ChoiceGap
                    aria-label={`Choose ${index + 1}`}
                    value={value}
                    choices={item.options}
                    result={chooseChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(next) => {
                      setChooseChecked(false);
                      setChoose((current) => ({ ...current, [id]: next }));
                    }}
                  />
                  {item.after}
                </span>
                {chooseShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="3.4"
          checked={chooseChecked}
          show={chooseShow}
          onToggleCheck={() => setChooseChecked((value) => !value)}
          onToggleShow={() => setChooseShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.5</span>
          <span className="cv-instruction">WORD BUILDING Complete the table.</span>
        </h2>
        <table className="cv-table cv-word-table">
          <thead>
            <tr>
              <th scope="col">Noun/person</th>
              <th scope="col">Verb</th>
              <th scope="col">Adjective or past participle</th>
            </tr>
          </thead>
          <tbody>
            {UNIT_11_WORD_BUILDING.map((row, index) => {
              const nKey = `n${index}`;
              const vKey = `v${index}`;
              const aKey = `a${index}`;
              return (
                <tr key={row.noun}>
                  <td>
                    {row.nounFixed ? (
                      <em className="cv-wb-fixed">{row.nounStem ?? row.noun}</em>
                    ) : (
                      <GapCell
                        id={nKey}
                        answers={slashForms(row.noun)}
                        value={wb[nKey] ?? ""}
                        checked={wbChecked}
                        onChange={(value) => setWbGap(nKey, value)}
                      />
                    )}
                  </td>
                  <td>
                    {row.verbFixed ? (
                      <em className="cv-wb-fixed">{row.verb}</em>
                    ) : (
                      <GapCell
                        id={vKey}
                        answers={[row.verb]}
                        value={wb[vKey] ?? ""}
                        checked={wbChecked}
                        onChange={(value) => setWbGap(vKey, value)}
                      />
                    )}
                  </td>
                  <td>
                    {row.adjFixed ? (
                      <em className="cv-wb-fixed">{row.adjective}</em>
                    ) : (
                      <GapCell
                        id={aKey}
                        answers={[row.adjective]}
                        value={wb[aKey] ?? ""}
                        checked={wbChecked}
                        onChange={(value) => setWbGap(aKey, value)}
                      />
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {wbShow && (
          <ul className="cv-list">
            {UNIT_11_WORD_BUILDING.map((row) => (
              <li key={`wb-${row.noun}`} className="cv-feedback" data-tone="ok">
                {row.noun} → {row.verb} → {row.adjective}
              </li>
            ))}
          </ul>
        )}
        <ExerciseActions
          letter="3.5"
          checked={wbChecked}
          show={wbShow}
          onToggleCheck={() => setWbChecked((value) => !value)}
          onToggleShow={() => setWbShow((value) => !value)}
        />
      </div>

      <div className="cv-u11-36-4">
        <div className="cv-exercise">
          <h2>
            <span className="cv-exercise-letter">3.6</span>
            <span className="cv-instruction">Complete the text with words from 3.5.</span>
          </h2>
          <p className="cv-body cv-exam-paragraph">{essayParagraph}</p>
          {essayShow && (
            <ul className="cv-list">
              {UNIT_11_EX_3_6.map((item) => (
                <li key={`key-${item.id}`} className="cv-feedback" data-tone="ok">
                  {item.id} {item.answers[0]}
                </li>
              ))}
            </ul>
          )}
          <ExerciseActions
            letter="3.6"
            checked={essayChecked}
            show={essayShow}
            onToggleCheck={() => setEssayChecked((value) => !value)}
            onToggleShow={() => setEssayShow((value) => !value)}
          />
        </div>

        <div className="cv-exercise">
          <h2>
            <span className="cv-exercise-letter">4</span>
            <TrackAudio track="11b" />
            <span className="cv-instruction">
              <strong>PRONUNCIATION</strong> Tick the correct sound for each of the letters
              underlined. Listen and check your answers, then practise saying the words correctly.
            </span>
          </h2>
          <ol className="cv-list cv-u11-pron">
            {UNIT_11_PRONUNCIATION.map((item, index) => {
              const id = `u11-4-${index + 1}`;
              const value = pron[id] ?? "";
              const ok = matches(value, item.answers);
              return (
                <li key={id}>
                  <span className="cv-body">
                    <span className="cv-u11-pron-word">
                      <PronLabel word={item.word} mark={item.mark} />
                    </span>
                    <ChoiceGap
                      aria-label={`Sound for ${item.word}`}
                      value={value}
                      choices={["s", "z"]}
                      result={pronChecked ? (ok ? "correct" : "wrong") : undefined}
                      onChange={(next) => {
                        setPronChecked(false);
                        setPron((current) => ({ ...current, [id]: next }));
                      }}
                    />
                  </span>
                  {pronShow ? (
                    <p className="cv-feedback" data-tone="ok">
                      Answer: /{item.answers[0]}/
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ol>
          <ExerciseActions
            letter="4"
            checked={pronChecked}
            show={pronShow}
            onToggleCheck={() => setPronChecked((value) => !value)}
            onToggleShow={() => setPronShow((value) => !value)}
          />
        </div>
      </div>
    </section>
  );
}
