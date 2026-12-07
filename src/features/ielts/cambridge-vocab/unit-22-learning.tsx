"use client";

import { Fragment, useMemo, useState } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U22 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { TrackAudio } from "./track-audio";
import { ChoiceGap, MatchExercise } from "./unit-1-widgets";
import {
  UNIT_22_EX_1_3_NOUN_OR_VERB,
  UNIT_22_EX_1_3_POS,
  UNIT_22_EX_1_3_POS_CHOICES,
  UNIT_22_EX_1_3_PREFIXES,
  UNIT_22_EX_1_4,
  UNIT_22_EX_1_5,
  UNIT_22_EX_1_6,
  UNIT_22_EX_1_7,
  UNIT_22_EX_1_7_BANK,
  UNIT_22_EX_1_7_TEXT,
  UNIT_22_EX_1_8,
  UNIT_22_EX_1_9_ENDINGS,
  UNIT_22_EX_1_9_PREFIXES,
  UNIT_22_EX_1_2,
  UNIT_22_STUDY_TIP_1_6,
  UNIT_22_STUDY_TIP_1_7,
  UNIT_22_STUDY_TIP_1_8,
  UNIT_22_WEEK_WORDS,
  type Unit22WbCell,
} from "./unit-22-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matchesLoose(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => {
    const a = norm(answer);
    if (n === a) return true;
    const split = (s: string) =>
      s
        .split(/[,+/]| and /g)
        .map((part) => part.trim())
        .filter(Boolean)
        .sort()
        .join("|");
    return split(n) === split(a);
  });
}

function renderSustainCloze(
  template: string,
  answers: Record<string, string>,
  checked: boolean,
  show: boolean,
  onChange: (id: string, value: string) => void,
) {
  return template.split(/(\{\{\d+\}\})/g).map((part, index) => {
    const match = /^\{\{(\d+)\}\}$/.exec(part);
    if (!match) return <Fragment key={`t-${index}`}>{part}</Fragment>;
    const id = match[1]!;
    const item = UNIT_22_EX_1_7.find((row) => row.id === id);
    if (!item) return null;
    const isExample = "example" in item && item.example;
    const value = isExample ? item.answers[0]! : (answers[id] ?? "");
    const ok = matchesLoose(value, item.answers);
    const answerLen = Math.max(...item.answers.map((answer) => answer.length), 8);
    if (isExample) {
      return (
        <span key={id} className="cv-u22-17-blank" data-example="true">
          <span className="cv-u22-17-num" aria-hidden="true">
            {id}
          </span>
          <span className="cv-exam-example">{item.answers[0]}</span>
        </span>
      );
    }
    return (
      <span key={id} className="cv-u22-17-blank">
        <span className="cv-u22-17-num" aria-hidden="true">
          {id}
        </span>
        <input
          className="cv-gap"
          style={{ width: `${answerLen + 1}ch`, minWidth: `${Math.min(answerLen, 10)}ch` }}
          aria-label={`1.7 gap ${id}`}
          value={show ? item.answers[0]! : value}
          data-result={show ? "correct" : checked ? (ok ? "correct" : "wrong") : undefined}
          onChange={(event) => onChange(id, event.target.value)}
          readOnly={show}
        />
      </span>
    );
  });
}

function WbGap({
  cell,
  value,
  checked,
  show,
  label,
  onChange,
}: {
  cell: Unit22WbCell;
  value: string;
  checked: boolean;
  show: boolean;
  label: string;
  onChange: (next: string) => void;
}) {
  if (cell.shaded) return <span className="cv-muted-hint">—</span>;
  if (cell.fixed) return <span>{cell.fixed}</span>;
  const answers = cell.answers ?? [];
  const display = show ? (answers[0] ?? "") : value;
  const ok = matchesLoose(value, answers);
  return (
    <input
      className="cv-gap"
      aria-label={label}
      value={display}
      data-result={show ? "correct" : checked ? (ok ? "correct" : "wrong") : undefined}
      onChange={(event) => onChange(event.target.value)}
      readOnly={show}
    />
  );
}

/** Unit 22 · Learning vocabulary (book pages 114–116). */
export function Unit22Learning() {
  const weekChoices = useMemo(() => [...UNIT_22_WEEK_WORDS] as const, []);

  const [pos, setPos] = useCvPersistedState<Record<string, string>>("unit-22-learning:1.3-pos", {});
  const [posExtra, setPosExtra] = useCvPersistedState<Record<string, string>>(
    "unit-22-learning:1.3-extra",
    {},
  );
  const [posChecked, setPosChecked] = useState(false);
  const [posShow, setPosShow] = useState(false);

  const [wb, setWb] = useCvPersistedState<Record<string, string>>("unit-22-learning:1.4", {});
  const [wbChecked, setWbChecked] = useState(false);
  const [wbShow, setWbShow] = useState(false);

  const [listen, setListen] = useCvPersistedState<Record<string, string>>(
    "unit-22-learning:1.5",
    {},
  );
  const [listenChecked, setListenChecked] = useState(false);
  const [listenShow, setListenShow] = useState(false);

  const [spell, setSpell] = useCvPersistedState<Record<string, string>>("unit-22-learning:1.6", {});
  const [spellChecked, setSpellChecked] = useState(false);
  const [spellShow, setSpellShow] = useState(false);

  const [cloze, setCloze] = useCvPersistedState<Record<string, string>>("unit-22-learning:1.7", {});
  const [clozeChecked, setClozeChecked] = useState(false);
  const [clozeShow, setClozeShow] = useState(false);

  const [endings, setEndings] = useCvPersistedState<Record<string, string>>(
    "unit-22-learning:1.9-endings",
    {},
  );
  const [prefixes, setPrefixes] = useCvPersistedState<Record<string, string>>(
    "unit-22-learning:1.9-prefixes",
    {},
  );
  const [e9Checked, setE9Checked] = useState(false);
  const [e9Show, setE9Show] = useState(false);

  return (
    <section id={CV_U22.learning} className="chapter">
      <p className="lead">
        <span className="cv-wash">Learning vocabulary</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.1</span>
          <span className="cv-instruction">Create a list.</span>
        </h2>
        <p className="cv-body">
          Each week, try to build up a list of new words you have seen or read. These may be words
          you are familiar with, but don’t know well enough to use actively or accurately. Don’t
          make the list too long — ten should be enough. Here are ten useful words for this week.
        </p>
        <ol className="cv-list cv-u22-week-words">
          {UNIT_22_WEEK_WORDS.map((word) => (
            <li key={word}>
              <span className="cv-body">{word}</span>
            </li>
          ))}
        </ol>
      </div>

      <MatchExercise
        letter="1.2"
        listType="A"
        instruction="Check the meaning. Make sure you understand the meaning of each of the words in 1.1. Which of them is closest in meaning to each of the following?"
        choices={weekChoices}
        items={UNIT_22_EX_1_2.map((item) => ({
          id: item.id,
          prompt: item.prompt,
          answers: item.answers,
        }))}
        persistKey="unit-22-learning:1.2"
      />

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.3</span>
          <span className="cv-instruction">Find out the different forms of each word.</span>
        </h2>
        <ol className="cv-list">
          <li>
            <span className="cv-body">
              Look again at the words 1–10 in <strong>1.1</strong>. Write <strong>N</strong> next to
              the nouns, <strong>V</strong> next to the verbs and <strong>A</strong> next to the
              adjectives.
            </span>
            <ol className="cv-list">
              {UNIT_22_EX_1_3_POS.map((item) => {
                const value = pos[item.id] ?? "";
                const ok = matchesLoose(value, item.answers);
                return (
                  <li key={item.id}>
                    <span className="cv-body">
                      {item.word}{" "}
                      <ChoiceGap
                        aria-label={`${item.word} part of speech`}
                        value={posShow ? item.answers[0]! : value}
                        choices={UNIT_22_EX_1_3_POS_CHOICES}
                        result={
                          posShow ? "correct" : posChecked ? (ok ? "correct" : "wrong") : undefined
                        }
                        onChange={(next) => {
                          setPosChecked(false);
                          setPos((current) => ({ ...current, [item.id]: next }));
                        }}
                      />
                    </span>
                  </li>
                );
              })}
            </ol>
          </li>
          <li>
            <span className="cv-body">
              Which word can be a noun or a verb?{" "}
              <input
                className="cv-gap"
                aria-label="Noun or verb word"
                value={posShow ? UNIT_22_EX_1_3_NOUN_OR_VERB.answers[0]! : (posExtra.nv ?? "")}
                data-result={
                  posShow
                    ? "correct"
                    : posChecked
                      ? matchesLoose(posExtra.nv ?? "", UNIT_22_EX_1_3_NOUN_OR_VERB.answers)
                        ? "correct"
                        : "wrong"
                      : undefined
                }
                onChange={(event) => {
                  setPosChecked(false);
                  setPosExtra((current) => ({ ...current, nv: event.target.value }));
                }}
                readOnly={posShow}
              />
            </span>
          </li>
          <li>
            <span className="cv-body">
              {UNIT_22_EX_1_3_PREFIXES.prompt}{" "}
              <input
                className="cv-gap"
                style={{ minWidth: "18rem" }}
                aria-label="Words with in or re prefixes"
                value={posShow ? UNIT_22_EX_1_3_PREFIXES.display : (posExtra.prefix ?? "")}
                data-result={
                  posShow
                    ? "correct"
                    : posChecked
                      ? matchesLoose(posExtra.prefix ?? "", UNIT_22_EX_1_3_PREFIXES.answers)
                        ? "correct"
                        : "wrong"
                      : undefined
                }
                onChange={(event) => {
                  setPosChecked(false);
                  setPosExtra((current) => ({ ...current, prefix: event.target.value }));
                }}
                readOnly={posShow}
              />
            </span>
            {posShow && (
              <p className="cv-feedback" data-tone="ok">
                Answer: {UNIT_22_EX_1_3_PREFIXES.display}
              </p>
            )}
          </li>
        </ol>
        <ExerciseActions
          letter="1.3"
          checked={posChecked}
          show={posShow}
          onToggleCheck={() => setPosChecked((value) => !value)}
          onToggleShow={() => setPosShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.4</span>
          <span className="cv-skill">WORD BUILDING</span>
          <span className="cv-instruction">
            Complete the table with the different forms of each of the words in 1.1.
          </span>
        </h2>
        <div className="cv-table-scroll">
          <table className="cv-table cv-word-table">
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
              {UNIT_22_EX_1_4.map((row, index) => (
                <tr key={`wb-${index}`}>
                  {(["noun", "verb", "adjective"] as const).map((column) => {
                    const cell = row[column];
                    const key = `${column[0]}${index}`;
                    return (
                      <td
                        key={column}
                        className={cell.shaded ? "cv-cell-shade" : undefined}
                        aria-label={cell.shaded ? "No form" : undefined}
                      >
                        <WbGap
                          cell={cell}
                          value={wb[key] ?? ""}
                          checked={wbChecked}
                          show={wbShow}
                          label={`Row ${index + 1} ${column}`}
                          onChange={(next) => {
                            setWbChecked(false);
                            setWb((current) => ({ ...current, [key]: next }));
                          }}
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {wbShow && (
          <ul className="cv-list">
            {UNIT_22_EX_1_4.map((row, index) => (
              <li key={`wb-key-${index}`} className="cv-feedback" data-tone="ok">
                {[row.noun, row.verb, row.adjective]
                  .map((cell) => (cell.shaded ? "—" : (cell.fixed ?? cell.answers?.[0] ?? "")))
                  .join(" · ")}
              </li>
            ))}
          </ul>
        )}
        <ExerciseActions
          letter="1.4"
          checked={wbChecked}
          show={wbShow}
          onToggleCheck={() => setWbChecked((value) => !value)}
          onToggleShow={() => setWbShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.5</span>
          <span className="cv-instruction">Learn how to pronounce the words.</span>
        </h2>
        <ol className="cv-list">
          <li>
            <span className="cv-body">
              <TrackAudio track="22a" /> Listen and practise saying each word.
            </span>
          </li>
          <li>
            <span className="cv-body">
              <TrackAudio track="22b" /> Now listen to ten sentences (a–j). Each contains a word
              from <strong>1.1</strong>, but in a different form. Write down each word and its form
              (noun, verb etc.).
            </span>
            <ol className="cv-list cv-u22-listen-grid" type="A">
              {UNIT_22_EX_1_5.map((item) => {
                const isExample = "example" in item && item.example;
                const value = isExample ? item.answers[0]! : (listen[item.id] ?? "");
                const ok = matchesLoose(value, item.answers);
                return (
                  <li key={item.id}>
                    <span className="cv-body">
                      {isExample ? (
                        <span className="cv-exam-example">{item.answers[0]}</span>
                      ) : (
                        <input
                          className="cv-gap"
                          style={{ minWidth: "14rem" }}
                          aria-label={`1.5 ${item.id}`}
                          value={listenShow ? item.answers[0]! : value}
                          data-result={
                            listenShow
                              ? "correct"
                              : listenChecked
                                ? ok
                                  ? "correct"
                                  : "wrong"
                                : undefined
                          }
                          onChange={(event) => {
                            setListenChecked(false);
                            setListen((current) => ({
                              ...current,
                              [item.id]: event.target.value,
                            }));
                          }}
                          readOnly={listenShow}
                        />
                      )}
                    </span>
                  </li>
                );
              })}
            </ol>
          </li>
          <li>
            <span className="cv-body">
              <TrackAudio track="22b" /> Now listen to the sentences again and mark the stress on
              each of the words you have written. Practise saying the sentences.
            </span>
          </li>
        </ol>
        <ExerciseActions
          letter="1.5"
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
              <span className="cv-exercise-letter">1.6</span>
              <span className="cv-instruction">
                Know how to spell the words. Study the spellings of words 1–10 in{" "}
                <strong>1.1</strong>, then cover up the words. Now underline the correct spellings
                below.
              </span>
            </h2>
            <ol className="cv-list">
              {UNIT_22_EX_1_6.map((item) => {
                const isExample = "example" in item && item.example;
                const value = isExample ? item.answers[0]! : (spell[item.id] ?? "");
                return (
                  <li key={item.id}>
                    <span
                      className="cv-body cv-slash"
                      role="group"
                      aria-label={`Spelling ${item.id}`}
                    >
                      {item.choices.map((choice, index) => {
                        const picked = value === choice;
                        const ok = matchesLoose(choice, item.answers);
                        let result: "correct" | "wrong" | undefined;
                        if (isExample && choice === item.answers[0]) result = "correct";
                        else if (!isExample && spellShow && ok) result = "correct";
                        else if (!isExample && spellChecked && picked)
                          result = ok ? "correct" : "wrong";
                        return (
                          <Fragment key={choice}>
                            {index > 0 ? <span className="cv-slash-sep"> / </span> : null}
                            <button
                              type="button"
                              className="cv-slash-opt"
                              data-picked={picked ? "true" : undefined}
                              data-result={result}
                              disabled={Boolean(isExample)}
                              aria-pressed={picked}
                              onClick={() => {
                                if (isExample) return;
                                setSpellChecked(false);
                                setSpell((current) => ({ ...current, [item.id]: choice }));
                              }}
                            >
                              {choice}
                            </button>
                          </Fragment>
                        );
                      })}
                    </span>
                  </li>
                );
              })}
            </ol>
            <ExerciseActions
              letter="1.6"
              checked={spellChecked}
              show={spellShow}
              onToggleCheck={() => setSpellChecked((value) => !value)}
              onToggleShow={() => setSpellShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Study tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Study tip</p>
            <p className="cv-body">{UNIT_22_STUDY_TIP_1_6}</p>
          </div>
        </aside>
      </div>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise cv-u22-17">
            <h2>
              <span className="cv-exercise-letter">1.7</span>
              <span className="cv-instruction">
                Use the words. Complete this text with the correct form of the words in 1.1.
              </span>
            </h2>
            <div className="cv-word-box" role="list" aria-label="Word forms from 1.1">
              {UNIT_22_EX_1_7_BANK.map((word) => (
                <span key={word} className="cv-word-box-item" role="listitem">
                  {word}
                </span>
              ))}
            </div>
            <div className="cv-body cv-u22-cloze">
              {UNIT_22_EX_1_7_TEXT.split(/\n\n+/).map((paragraph, paragraphIndex) => (
                <p key={`p-${paragraphIndex}`}>
                  {renderSustainCloze(paragraph, cloze, clozeChecked, clozeShow, (id, value) => {
                    setClozeChecked(false);
                    setCloze((current) => ({ ...current, [id]: value }));
                  })}
                </p>
              ))}
            </div>
            <ExerciseActions
              letter="1.7"
              checked={clozeChecked}
              show={clozeShow}
              onToggleCheck={() => setClozeChecked((value) => !value)}
              onToggleShow={() => setClozeShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Study tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Study tip</p>
            <p className="cv-body">{UNIT_22_STUDY_TIP_1_7}</p>
          </div>
        </aside>
      </div>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <MatchExercise
            letter="1.8"
            track="22b"
            instruction="Remember the context. Look at the following ideas or contexts, which were all used in the sentences in 1.4. Which words from 1.4 do you associate them with? Listen again to check your answers."
            items={UNIT_22_EX_1_8.map((item) => ({
              id: item.id,
              prompt: item.prompt,
              answers: item.answers,
              example: "example" in item ? item.example : undefined,
            }))}
            persistKey="unit-22-learning:1.8"
          />
        </div>
        <aside className="cv-spread-margin" aria-label="Study tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Study tip</p>
            <p className="cv-body">{UNIT_22_STUDY_TIP_1_8}</p>
          </div>
        </aside>
      </div>

      <div className="cv-exercise cv-u22-19">
        <h2>
          <span className="cv-exercise-letter">1.9</span>
          <span className="cv-instruction">Use spelling rules to help you edit your work.</span>
        </h2>

        <p className="cv-body cv-u22-19-lead">
          <strong>1</strong> Change these words by adding the endings in brackets.
        </p>
        <ol className="cv-u22-19-grid" aria-label="Add endings">
          {UNIT_22_EX_1_9_ENDINGS.map((item) => {
            const isExample = "example" in item && item.example;
            const value = isExample ? item.answers[0]! : (endings[item.id] ?? "");
            const ok = matchesLoose(value, item.answers);
            return (
              <li key={`e-${item.id}`} className="cv-u22-19-row" data-has-ending="true">
                <span className="cv-u22-19-letter" aria-hidden="true">
                  {item.id}
                </span>
                <span className="cv-u22-19-stem">{item.prompt}</span>
                {isExample ? (
                  <span className="cv-exam-example cv-u22-19-gap">{item.answers[0]}</span>
                ) : (
                  <input
                    className="cv-gap cv-u22-19-gap"
                    aria-label={`${item.id} ${item.prompt} ${item.ending}`}
                    value={e9Show ? item.answers[0]! : value}
                    data-result={
                      e9Show ? "correct" : e9Checked ? (ok ? "correct" : "wrong") : undefined
                    }
                    onChange={(event) => {
                      setE9Checked(false);
                      setEndings((current) => ({ ...current, [item.id]: event.target.value }));
                    }}
                    readOnly={e9Show}
                  />
                )}
                <span className="cv-u22-19-ending">{item.ending}</span>
              </li>
            );
          })}
        </ol>

        <p className="cv-body cv-u22-19-lead">
          <strong>2</strong> Add an appropriate prefix (<em>dis, im, in</em> or <em>un</em>) to
          these words.
        </p>
        <ol className="cv-u22-19-grid" aria-label="Add prefixes">
          {UNIT_22_EX_1_9_PREFIXES.map((item) => {
            const isExample = "example" in item && item.example;
            const value = isExample ? item.answers[0]! : (prefixes[item.id] ?? "");
            const ok = matchesLoose(value, item.answers);
            return (
              <li key={`p-${item.id}`} className="cv-u22-19-row">
                <span className="cv-u22-19-letter" aria-hidden="true">
                  {item.id}
                </span>
                <span className="cv-u22-19-stem">{item.prompt}</span>
                {isExample ? (
                  <span className="cv-exam-example cv-u22-19-gap">{item.answers[0]}</span>
                ) : (
                  <input
                    className="cv-gap cv-u22-19-gap"
                    aria-label={`${item.id} ${item.prompt}`}
                    value={e9Show ? item.answers[0]! : value}
                    data-result={
                      e9Show ? "correct" : e9Checked ? (ok ? "correct" : "wrong") : undefined
                    }
                    onChange={(event) => {
                      setE9Checked(false);
                      setPrefixes((current) => ({ ...current, [item.id]: event.target.value }));
                    }}
                    readOnly={e9Show}
                  />
                )}
              </li>
            );
          })}
        </ol>

        <ExerciseActions
          letter="1.9"
          checked={e9Checked}
          show={e9Show}
          onToggleCheck={() => setE9Checked((value) => !value)}
          onToggleShow={() => setE9Show((value) => !value)}
        />
      </div>
    </section>
  );
}
