"use client";

import { Fragment, useState, type ReactNode } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U10 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { GapExercise } from "./practice-widgets";
import { TrackAudio } from "./track-audio";
import { ChoiceGap, TRUE_FALSE_CHOICES } from "./unit-1-widgets";
import {
  UNIT_10_EX_2_1,
  UNIT_10_EX_2_2,
  UNIT_10_EX_2_4,
  UNIT_10_EX_3,
  UNIT_10_EX_4,
  UNIT_10_EX_4_LEAD,
  UNIT_10_EX_4_TEXT,
  UNIT_10_SCHWA,
  UNIT_10_SKYLAB,
  UNIT_10_WORD_BUILDING,
} from "./unit-10-content";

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

/** Render book underlines marked as [[phrase]] in the Skylab report. */
function renderUnderlined(text: string): ReactNode[] {
  const parts = text.split(/(\[\[.+?\]\])/g);
  return parts.map((part, index) => {
    const match = /^\[\[(.+?)\]\]$/.exec(part);
    if (match) {
      return (
        <u key={index} className="cv-ul">
          {match[1]}
        </u>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

function TableGap({
  gap,
  value,
  checked,
  onChange,
}: {
  gap: { id: string; answers: readonly string[] };
  value: string;
  checked: boolean;
  onChange: (next: string) => void;
}) {
  const ok = matches(value, gap.answers);
  return (
    <span className="cv-exam-slot">
      <span className="cv-exam-num">{gap.id}</span>
      <input
        className="cv-exam-gap"
        value={value}
        data-result={checked ? (ok ? "correct" : "wrong") : undefined}
        autoComplete="off"
        spellCheck={false}
        aria-label={`Table gap ${gap.id}`}
        onChange={(event) => onChange(event.target.value)}
      />
    </span>
  );
}

/** Unit 10 · The planets (book §2.1–5). */
export function Unit10Planets() {
  const [table, setTable] = useCvPersistedState<Record<string, string>>("unit-10-planets:table", {});
  const [tableChecked, setTableChecked] = useState(false);
  const [tableShow, setTableShow] = useState(false);
  const [wb, setWb] = useCvPersistedState<Record<string, string>>("unit-10-planets:wb", {});
  const [wbChecked, setWbChecked] = useState(false);
  const [wbShow, setWbShow] = useState(false);
  const [sent, setSent] = useCvPersistedState<Record<string, string>>("unit-10-planets:sent", {});
  const [sentChecked, setSentChecked] = useState(false);
  const [sentShow, setSentShow] = useState(false);
  const [tf, setTf] = useCvPersistedState<Record<string, string>>("unit-10-planets:tf", {});
  const [reason, setReason] = useCvPersistedState<Record<string, string>>("unit-10-planets:reason", {});
  const [tfChecked, setTfChecked] = useState(false);
  const [tfShow, setTfShow] = useState(false);
  const [essay, setEssay] = useCvPersistedState<Record<string, string>>("unit-10-planets:essay", {});
  const [essayChecked, setEssayChecked] = useState(false);
  const [essayShow, setEssayShow] = useState(false);
  const [schwaPick, setSchwaPick] = useCvPersistedState<Record<string, number[]>>("unit-10-planets:schwaPick", {});
  const [schwaChecked, setSchwaChecked] = useState(false);
  const [schwaShow, setSchwaShow] = useState(false);

  const setWbGap = (id: string, value: string) => {
    setWbChecked(false);
    setWb((current) => ({ ...current, [id]: value }));
  };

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

  const renderSchwaWord = (word: string, underline: readonly number[], tone?: "ok" | "bad") =>
    word.split("").map((letter, index) => (
      <span
        key={`${word}-${index}`}
        className={underline.includes(index) ? "cv-schwa-ul" : undefined}
        data-tone={underline.includes(index) ? tone : undefined}
      >
        {letter}
      </span>
    ));

  const essayById = Object.fromEntries(UNIT_10_EX_4.map((item) => [item.id, item]));
  const essayParagraphs = UNIT_10_EX_4_TEXT.split("\n\n").map((paragraph, paragraphIndex) => {
    const chunks = paragraph.split(/(\{\{\d+\}\})/g);
    return (
      <p key={`u10-4-p-${paragraphIndex}`} className="cv-body cv-essay-p">
        {chunks.map((chunk, index) => {
          const mark = chunk.match(/^\{\{(\d+)\}\}$/);
          if (!mark) return <span key={`t-${paragraphIndex}-${index}`}>{chunk}</span>;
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
                {item.seed2 ? (
                  <>
                    <span className="cv-cloze-seed-gap" aria-hidden>
                      …
                    </span>
                    <span className="cv-cloze-seed">{item.seed2}</span>
                  </>
                ) : null}
                <input
                  className="cv-cloze-input"
                  aria-label={`Essay gap ${id}`}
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
        })}
      </p>
    );
  });

  const tableGaps = UNIT_10_EX_2_1.flatMap((row) =>
    [...row.features, ...row.disadvantages].flatMap((cell) => {
      const gaps = [];
      if (cell.gap) gaps.push(cell.gap);
      if (cell.gap2) gaps.push(cell.gap2);
      return gaps;
    }),
  );

  const setTableGap = (id: string, next: string) => {
    setTableChecked(false);
    setTable((current) => ({ ...current, [id]: next }));
  };

  const renderCellLine = (cell: (typeof UNIT_10_EX_2_1)[number]["features"][number], key: string) => (
    <li key={key}>
      {cell.text}
      {cell.gap ? (
        <TableGap
          gap={cell.gap}
          value={table[cell.gap.id] ?? ""}
          checked={tableChecked}
          onChange={(next) => setTableGap(cell.gap!.id, next)}
        />
      ) : null}
      {cell.after ?? null}
      {cell.gap2 ? (
        <TableGap
          gap={cell.gap2}
          value={table[cell.gap2.id] ?? ""}
          checked={tableChecked}
          onChange={(next) => setTableGap(cell.gap2!.id, next)}
        />
      ) : null}
    </li>
  );

  return (
    <section id={CV_U10.planets} className="chapter">
      <p className="lead">
        <span className="cv-wash">The planets</span>
      </p>

      {/* Book: tip beside the 2.1 rubric; table stays full-width underneath. */}
      <div className="cv-exercise">
        <div className="cv-spread cv-spread-note cv-u10-21-spread">
          <div className="cv-spread-main">
            <h2>
              <span className="cv-exercise-letter">2.1</span>
              <TrackAudio track="10a" />
              <span className="cv-instruction">
                Listen to someone talking about the problems of forming colonies on other planets.
                Complete the table with <strong>NO MORE THAN TWO WORDS</strong> from the talk.
              </span>
            </h2>
          </div>
          <aside className="cv-spread-margin" aria-label="Error warning">
            <div className="cv-note" data-kind="error">
              <p className="cv-note-title">Error warning</p>
              <p className="cv-body">
                <strong>Earth</strong> is the name of our planet and has a capital letter, but the
                sun does not. We say <em>the Earth</em> but not{" "}
                <s className="cv-strike">our earth</s>. <em>The Earth</em> moves around the sun. We
                must take care of our planet. NOT{" "}
                <s className="cv-strike">We must take care of our earth.</s>
              </p>
            </div>
          </aside>
        </div>
        <table className="cv-table cv-u10-planet-table">
          <thead>
            <tr>
              <th scope="col">Planet</th>
              <th scope="col">Physical features</th>
              <th scope="col">Disadvantages</th>
            </tr>
          </thead>
          <tbody>
            {UNIT_10_EX_2_1.map((row) => (
              <tr key={row.planet}>
                <td>
                  <strong>{row.planet}</strong>
                </td>
                <td>
                  <ul className="cv-u10-cell-list">
                    {row.features.map((cell, index) =>
                      renderCellLine(cell, `${row.planet}-f-${index}`),
                    )}
                  </ul>
                </td>
                <td>
                  <ul className="cv-u10-cell-list">
                    {row.disadvantages.map((cell, index) =>
                      renderCellLine(cell, `${row.planet}-d-${index}`),
                    )}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {tableShow && (
          <ul className="cv-list">
            {tableGaps.map((gap) => (
              <li key={`key-${gap.id}`} className="cv-feedback" data-tone="ok">
                {gap.id} {gap.answers[0]}
              </li>
            ))}
          </ul>
        )}
        <ExerciseActions
          letter="2.1"
          checked={tableChecked}
          show={tableShow}
          onToggleCheck={() => setTableChecked((value) => !value)}
          onToggleShow={() => setTableShow((value) => !value)}
        />
      </div>

      <GapExercise
        letter="2.2"
        instruction="Listen again and complete the sentences below."
        track="10a"
        items={UNIT_10_EX_2_2.map((item, index) => ({
          id: `u10-22-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />

      {/* Book: 2.3 word-building table left; 2.4 sentences right (+ Vocab note under table). */}
      <div className="cv-word-pair cv-u10-wb-pair">
        <div className="cv-exercise">
          <h2>
            <span className="cv-exercise-letter">2.3</span>
            <span className="cv-instruction">WORD BUILDING Complete the table.</span>
          </h2>
          <table className="cv-table cv-word-table">
            <thead>
              <tr>
                <th scope="col">Noun</th>
                <th scope="col">Adjective</th>
              </tr>
            </thead>
            <tbody>
              {UNIT_10_WORD_BUILDING.map((row, index) => {
                const nKey = `n${index}`;
                const aKey = `a${index}`;
                return (
                  <tr key={`${row.noun}-${row.adjective}`}>
                    <td>
                      {row.nounFixed ? (
                        <em className="cv-wb-fixed">{row.noun}</em>
                      ) : (
                        <GapCell
                          id={nKey}
                          answers={[row.noun]}
                          value={wb[nKey] ?? ""}
                          checked={wbChecked}
                          onChange={(value) => setWbGap(nKey, value)}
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
              {UNIT_10_WORD_BUILDING.map((row) => (
                <li key={`wb-${row.noun}`} className="cv-feedback" data-tone="ok">
                  {row.noun} → {row.adjective}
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
          <div className="cv-note cv-u10-vocab-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">
              The suffix <em>-ic</em> tells us that a word is an adjective. How many adjectives in
              2.3 end in <em>-ic</em>? Other common examples are: <em>economic, scenic, tragic.</em>
            </p>
          </div>
        </div>

        <div className="cv-exercise">
          <h2>
            <span className="cv-exercise-letter">2.4</span>
            <span className="cv-instruction">
              Complete the sentences with suitable words from the table in 2.3.
            </span>
          </h2>
          <ol className="cv-list">
            {UNIT_10_EX_2_4.map((item, index) => {
              const id = `u10-24-${index + 1}`;
              const value = sent[id] ?? "";
              const ok = matches(value, item.answers);
              return (
                <li key={id}>
                  <span className="cv-body">
                    {item.before}
                    <input
                      className="cv-gap"
                      aria-label={`Sentence ${index + 1}`}
                      value={value}
                      data-result={sentChecked ? (ok ? "correct" : "wrong") : undefined}
                      onChange={(event) => {
                        setSentChecked(false);
                        setSent((current) => ({ ...current, [id]: event.target.value }));
                      }}
                    />
                    {item.after}
                  </span>
                  {sentShow && (
                    <p className="cv-feedback" data-tone="ok">
                      Answer: {item.answers[0]}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
          <ExerciseActions
            letter="2.4"
            checked={sentChecked}
            show={sentShow}
            onToggleCheck={() => setSentChecked((value) => !value)}
            onToggleShow={() => setSentShow((value) => !value)}
          />
        </div>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3</span>
          <span className="cv-instruction">
            Read this news report and decide whether the following statements are true or false.
            Give a reason for each answer using one of the underlined words in the text. Then check
            the meaning of any of the underlined words you don&apos;t know and write them in your
            notebook.
          </span>
        </h2>
        <p className="cv-body cv-article-body">{renderUnderlined(UNIT_10_SKYLAB)}</p>
        <table className="cv-table cv-u10-tf-table">
          <thead>
            <tr>
              <th scope="col">Statements</th>
              <th scope="col">True/False</th>
              <th scope="col">Reason</th>
            </tr>
          </thead>
          <tbody>
            {UNIT_10_EX_3.map((item) => {
              const tfValue = tf[item.id] ?? "";
              const reasonValue = reason[item.id] ?? "";
              const tfOk = matches(tfValue, item.answers);
              const reasonOk = matches(reasonValue, item.reasonAnswers);
              return (
                <tr key={item.id}>
                  <td>
                    <span className="cv-body">
                      <strong>{item.id}</strong> {item.prompt}
                    </span>
                  </td>
                  <td>
                    <ChoiceGap
                      aria-label={`True/False ${item.id}`}
                      value={tfValue}
                      choices={TRUE_FALSE_CHOICES}
                      result={tfChecked ? (tfOk ? "correct" : "wrong") : undefined}
                      onChange={(next) => {
                        setTfChecked(false);
                        setTf((current) => ({ ...current, [item.id]: next }));
                      }}
                    />
                  </td>
                  <td>
                    <span className="cv-body">
                      {item.reasonLead}
                      <input
                        className="cv-gap"
                        aria-label={`Reason ${item.id}`}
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
                      {item.reasonAfter}
                    </span>
                    {tfShow && (
                      <p className="cv-feedback" data-tone="ok">
                        {item.answers[0]} — {item.reasonAnswers[0]}
                      </p>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <ExerciseActions
          letter="3"
          checked={tfChecked}
          show={tfShow}
          onToggleCheck={() => setTfChecked((value) => !value)}
          onToggleShow={() => setTfShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">4</span>
          <span className="cv-instruction">
            Complete the text using suitable words from this unit.
          </span>
        </h2>
        <p className="cv-body cv-essay-lead">
          <strong>{UNIT_10_EX_4_LEAD}</strong>
        </p>
        <div className="cv-essay">{essayParagraphs}</div>
        {essayShow && (
          <ul className="cv-list">
            {UNIT_10_EX_4.map((item) => (
              <li key={`essay-key-${item.id}`} className="cv-feedback" data-tone="ok">
                {item.id} {item.answers[0]}
              </li>
            ))}
          </ul>
        )}
        <ExerciseActions
          letter="4"
          checked={essayChecked}
          show={essayShow}
          onToggleCheck={() => setEssayChecked((value) => !value)}
          onToggleShow={() => setEssayShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">5</span>
          <TrackAudio track="10b" />
          <span className="cv-instruction">
            PRONUNCIATION Each of the following words has a weak sound (ə) or schwa, e.g.{" "}
            <em>
              <u className="cv-ul">a</u>bout
            </em>
            . Underline the schwa in each word, then listen and check your answers. Practise saying
            the words. There may be more than one schwa in each word or phrase.
          </span>
        </h2>
        <p className="cv-muted-hint cv-schwa-hint">Click a letter to underline / clear it.</p>
        <div className="cv-word-box cv-schwa-box" role="list" aria-label="Schwa practice words">
          {UNIT_10_SCHWA.map((item) => {
            if (item.example) {
              return (
                <div key={item.word} className="cv-schwa-word" role="listitem" data-example="true">
                  <span className="cv-schwa-letters" aria-label={`${item.word} (example)`}>
                    {renderSchwaWord(item.word, item.schwa, "ok")}
                  </span>
                </div>
              );
            }
            const picked = schwaPick[item.word] ?? [];
            const ok = schwaMatches(item.word, item.schwa);
            const result =
              schwaChecked && picked.length > 0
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
                        aria-label={`${letter === " " ? "space" : letter} in ${item.word}`}
                        data-on={on ? "true" : undefined}
                        onClick={() => toggleSchwaLetter(item.word, index)}
                      >
                        {letter === " " ? "\u00a0" : letter}
                      </button>
                    );
                  })}
                </span>
              </div>
            );
          })}
        </div>
        {schwaShow && (
          <ul className="cv-list cv-schwa-key">
            {UNIT_10_SCHWA.map((item) => (
              <li key={`key-${item.word}`} className="cv-feedback" data-tone="ok">
                {renderSchwaWord(item.word, item.schwa, "ok")}
              </li>
            ))}
          </ul>
        )}
        <ExerciseActions
          letter="5"
          checked={schwaChecked}
          show={schwaShow}
          onToggleCheck={() => setSchwaChecked((value) => !value)}
          onToggleShow={() => setSchwaShow((value) => !value)}
        />
      </div>
    </section>
  );
}
