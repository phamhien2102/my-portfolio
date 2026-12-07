"use client";

import { Fragment, useState, type DragEvent, type ReactNode } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U19 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { SpeakingPromptList, SpeakingRecorder } from "./speaking-recorder";
import { TrackAudio } from "./track-audio";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_19_EX_2_1_BANK,
  UNIT_19_EX_2_1_FORMS,
  UNIT_19_EX_2_2,
  UNIT_19_EX_3_1_BANK,
  UNIT_19_EX_3_1_COLUMNS,
  UNIT_19_EX_3_2_PROMPTS,
  UNIT_19_EX_3_3,
  UNIT_19_EX_3_3_ANSWERS,
  UNIT_19_EX_4_1,
  UNIT_19_SOUND_CHOICES,
  UNIT_19_SOUND_KEYS,
} from "./unit-19-content";

type SortColumn = (typeof UNIT_19_EX_3_1_COLUMNS)[number]["id"];
type DropZone = SortColumn | "pool";

const DRAG_MIME = "application/x-cv-u19-word";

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
  const s = norm(seed);
  return answers.some((answer) => {
    const a = norm(answer);
    return n === a || n === a.slice(s.length) || s + n === a;
  });
}

function columnForWord(word: string): SortColumn | null {
  for (const column of UNIT_19_EX_3_1_COLUMNS) {
    if (matches(word, column.answers)) return column.id;
  }
  return null;
}

/** Unit 19 · Fame (book pp. 99–100). */
export function Unit19Fame() {
  const [forms, setForms] = useCvPersistedState<Record<string, string>>("unit-19-fame:2.1", {});
  const [formsShow, setFormsShow] = useState(false);

  const [g22, setG22] = useCvPersistedState<Record<string, string>>("unit-19-fame:2.2", {});
  const [g22Checked, setG22Checked] = useState(false);
  const [g22Show, setG22Show] = useState(false);

  /** word → Positive / Negative (Unit 9 · 1.2 drag pattern). */
  const [cols, setCols] = useCvPersistedState<Record<string, string>>("unit-19-fame:3.1-dnd", {});
  const [colsChecked, setColsChecked] = useState(false);
  const [colsShow, setColsShow] = useState(false);
  const [dragWord, setDragWord] = useState<string | null>(null);
  const [dropOver, setDropOver] = useState<DropZone | null>(null);
  const [pickedWord, setPickedWord] = useState<string | null>(null);

  const [g33, setG33] = useCvPersistedState<Record<string, string>>("unit-19-fame:3.3", {});
  const [g33Checked, setG33Checked] = useState(false);
  const [g33Show, setG33Show] = useState(false);

  const [sound, setSound] = useCvPersistedState<Record<string, string>>("unit-19-fame:4.1", {});
  const [soundChecked, setSoundChecked] = useState(false);
  const [soundShow, setSoundShow] = useState(false);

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

  const renderSeededGap = (id: string): ReactNode => {
    const item = UNIT_19_EX_3_3.find((row) => row.id === id);
    if (!item) return null;
    const typed = g33[id] ?? "";
    const ok = matchesSeeded(typed, item.seed, item.answers);
    return (
      <span key={`g-${id}`} className="cv-u19-33-gap">
        <sup className="cv-u19-gap-num">{id}</sup>
        <span className="cv-cloze-blank cv-u19-seed-blank">
          <span className="cv-cloze-seed" aria-hidden>
            {item.seed}
          </span>
          <input
            className="cv-cloze-input"
            aria-label={`3.3 gap ${id}`}
            value={g33Show ? item.answers[0].slice(item.seed.length) : typed}
            data-result={g33Show ? "correct" : g33Checked ? (ok ? "correct" : "wrong") : undefined}
            readOnly={g33Show}
            autoComplete="off"
            spellCheck={false}
            onChange={(event) => {
              setG33Checked(false);
              setG33((current) => ({ ...current, [id]: event.target.value }));
            }}
          />
        </span>
      </span>
    );
  };

  const renderClozeText = (text: string) =>
    text.split(/(\{\{\d+\}\})/g).map((part, index) => {
      const match = /^\{\{(\d+)\}\}$/.exec(part);
      if (!match) return <Fragment key={`t-${index}`}>{part}</Fragment>;
      return <Fragment key={`g-${match[1]}`}>{renderSeededGap(match[1]!)}</Fragment>;
    });

  return (
    <section id={CV_U19.fame} className="chapter">
      <p className="lead">
        <span className="cv-wash">Fame</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.1</span>
          <span className="cv-instruction">
            Use a dictionary to check the meaning of these verbs. Find out the noun and adjective
            forms and write them in your notebook.
          </span>
        </h2>
        <div className="cv-word-box" role="list" aria-label="Verbs">
          {UNIT_19_EX_2_1_BANK.map((word) => (
            <span key={word} className="cv-word-box-item" role="listitem">
              {word}
            </span>
          ))}
        </div>
        <div className="cv-table-scroll">
          <table className="cv-table cv-word-table cv-u19-notebook">
            <thead>
              <tr>
                <th scope="col">
                  <em>Verb</em>
                </th>
                <th scope="col">
                  <em>Noun</em>
                </th>
                <th scope="col">
                  <em>Adjective</em>
                </th>
              </tr>
            </thead>
            <tbody>
              {UNIT_19_EX_2_1_FORMS.map((row) => {
                const nKey = `${row.verb}-n`;
                const aKey = `${row.verb}-a`;
                return (
                  <tr key={row.verb}>
                    <th scope="row">
                      <em className="cv-wb-fixed">{row.verb}</em>
                    </th>
                    <td>
                      <input
                        className="cv-gap"
                        aria-label={`Noun form of ${row.verb}`}
                        value={formsShow ? row.noun : (forms[nKey] ?? "")}
                        data-result={formsShow ? "correct" : undefined}
                        readOnly={formsShow}
                        onChange={(event) =>
                          setForms((current) => ({ ...current, [nKey]: event.target.value }))
                        }
                      />
                    </td>
                    <td>
                      <input
                        className="cv-gap"
                        aria-label={`Adjective form of ${row.verb}`}
                        value={formsShow ? row.adjective : (forms[aKey] ?? "")}
                        data-result={formsShow ? "correct" : undefined}
                        readOnly={formsShow}
                        onChange={(event) =>
                          setForms((current) => ({ ...current, [aKey]: event.target.value }))
                        }
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {formsShow ? (
          <p className="cv-muted-hint">
            The book has no key for 2.1 — these are common dictionary forms. Your own notes return
            when you hide them.
          </p>
        ) : null}
        <ExerciseActions
          letter="2.1"
          checked={false}
          show={formsShow}
          hideCheck
          onToggleCheck={() => undefined}
          onToggleShow={() => setFormsShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.2</span>
          <span className="cv-instruction">
            Use a suitable form of the words in 2.1 to replace the words in bold.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_19_EX_2_2.map((item) => {
            const isExample = "example" in item && item.example;
            const typed = g22[item.id] ?? "";
            const ok = matches(typed, item.answers);
            return (
              <li key={item.id}>
                <span className="cv-body">
                  {item.before}
                  <strong>{item.bold}</strong>{" "}
                  {isExample ? (
                    <span className="cv-exam-example">{item.answers[0]}</span>
                  ) : (
                    <input
                      className="cv-gap"
                      aria-label={`2.2 sentence ${item.id}`}
                      value={g22Show ? item.answers[0] : typed}
                      data-result={
                        g22Show ? "correct" : g22Checked ? (ok ? "correct" : "wrong") : undefined
                      }
                      readOnly={g22Show}
                      onChange={(event) => {
                        setG22Checked(false);
                        setG22((current) => ({ ...current, [item.id]: event.target.value }));
                      }}
                    />
                  )}
                  {item.after}
                </span>
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="2.2"
          checked={g22Checked}
          show={g22Show}
          onToggleCheck={() => setG22Checked((value) => !value)}
          onToggleShow={() => setG22Show((value) => !value)}
        />
      </div>

      <div className="cv-spread cv-spread-note cv-u19-31-spread">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">3.1</span>
              <span className="cv-instruction">
                These adjectives can be used to talk about the media or people in the media. Decide
                whether they are used in a negative or a positive way and put them in the correct
                box.
              </span>
            </h2>
            <p className="cv-u9-sort-hint">
              Drag words into <em>Positive</em> or <em>Negative</em>. On touch: tap a word, then tap
              a column. Drop back on the word strip to remove.
            </p>
            <div
              className="cv-u9-sort-pool"
              role="list"
              aria-label="Media adjectives"
              data-over={dropOver === "pool" ? "true" : undefined}
              onDragOver={(event) => allowDrop(event, "pool")}
              onDragLeave={() => setDropOver((current) => (current === "pool" ? null : current))}
              onDrop={(event) => onZoneDrop(event, "pool")}
              onClick={() => onZoneClick("pool")}
            >
              {UNIT_19_EX_3_1_BANK.filter((word) => !(cols[word] ?? "")).map((word) => (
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
              {UNIT_19_EX_3_1_BANK.every((word) => cols[word]) ? (
                <span className="cv-u9-sort-empty">All words placed — drop here to remove</span>
              ) : null}
            </div>
            <div className="cv-u9-sort-table cv-u19-sort-table" aria-label="Positive or negative">
              {UNIT_19_EX_3_1_COLUMNS.map((column) => (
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
                    {UNIT_19_EX_3_1_BANK.filter((word) => (cols[word] ?? "") === column.id).map(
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
            {colsShow ? (
              <ul className="cv-list">
                {UNIT_19_EX_3_1_COLUMNS.map((column) => (
                  <li key={`key-${column.id}`} className="cv-feedback" data-tone="ok">
                    <em>{column.label}</em>: {column.answers.join(", ")}
                  </li>
                ))}
              </ul>
            ) : null}
            <ExerciseActions
              letter="3.1"
              checked={colsChecked}
              show={colsShow}
              onToggleCheck={() => setColsChecked((value) => !value)}
              onToggleShow={() => setColsShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Vocabulary note and error warning">
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">
              We say something/someone <strong>has a / is a</strong> <em>good/bad/positive</em> or{" "}
              <em>negative</em> <strong>influence on</strong> someone/something:{" "}
              <em>
                John’s new friends <strong>are a</strong> really bad <strong>influence on</strong>{" "}
                him.
              </em>{" "}
              <em>Influence</em> can be a verb or a noun:{" "}
              <em>
                The media <strong>influences</strong> the way many people think. The media{" "}
                <strong>has a</strong> major <strong>influence on</strong> the way many people
                think.
              </em>
            </p>
            <p className="cv-body">
              Remember that <em>effect</em> is a noun and <em>affect</em> is a verb. These can be
              used in a similar way to <em>influence</em>:{" "}
              <em>
                The media <strong>affects</strong> the way many people think. The media{" "}
                <strong>has a</strong> major <strong>effect on</strong> the way many people think.
              </em>
            </p>
          </div>
          <div className="cv-note" data-kind="error">
            <p className="cv-note-title">Error warning</p>
            <p className="cv-body">
              We say <strong>on</strong> <em>the radio</em>, <strong>on</strong> <em>television</em>
              , <strong>on</strong> <em>screen</em>, <strong>on</strong> <em>the computer</em>,{" "}
              <strong>on</strong> <em>the Internet</em>. We use <strong>in</strong> with printed
              media:{" "}
              <em>
                We learn all about celebrities <strong>in</strong> magazines or <strong>on</strong>{" "}
                television.
              </em>{" "}
              NOT{" "}
              <em>
                <s className="cv-strike">in magazines or television</s>
              </em>
              .{" "}
              <em>
                These materials are freely available <strong>on</strong> the Internet.
              </em>{" "}
              NOT{" "}
              <em>
                <s className="cv-strike">in the Internet</s>
              </em>
              .
            </p>
          </div>
        </aside>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.2</span>
          <span className="cv-instruction">
            Think about your answers to these questions. Try to use as many of the adjectives from
            3.1 as you can.
          </span>
        </h2>
        <SpeakingPromptList
          letter="3.2"
          persistScope="unit-19-fame:3.2"
          prompts={[...UNIT_19_EX_3_2_PROMPTS]}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.3</span>
          <TrackAudio track="19b" />
          <span className="cv-instruction">
            Complete these answers to the questions in 3.2 with a suitable word or phrase. Then
            listen and check your answers.
          </span>
        </h2>
        <ol className="cv-list cv-u19-33">
          {UNIT_19_EX_3_3_ANSWERS.map((paragraph) => (
            <li key={paragraph.slice(0, 32)}>
              <p className="cv-body cv-u19-cloze-text">{renderClozeText(paragraph)}</p>
            </li>
          ))}
        </ol>
        {g33Show ? (
          <p className="cv-feedback" data-tone="ok">
            {UNIT_19_EX_3_3.map((item) => `${item.id} ${item.answers[0]}`).join(" · ")}
          </p>
        ) : null}
        <ExerciseActions
          letter="3.3"
          checked={g33Checked}
          show={g33Show}
          onToggleCheck={() => setG33Checked((value) => !value)}
          onToggleShow={() => setG33Show((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">4.1</span>
          <span className="cv-skill">PRONUNCIATION</span>
          <span className="cv-instruction">
            Which of the following sounds do these words have:{" "}
            {UNIT_19_SOUND_KEYS.map((key, index) => (
              <Fragment key={key.ipa}>
                {index > 0 ? (index === UNIT_19_SOUND_KEYS.length - 1 ? " or " : ", ") : null}
                <span className="cv-ipa">{key.ipa}</span> ({key.before}
                <u className="cv-ul">{key.mark}</u>
                {key.after})
              </Fragment>
            ))}
            ?
          </span>
        </h2>
        <ul className="cv-u19-sound-grid" aria-label="Pronunciation words">
          {UNIT_19_EX_4_1.map((item) => {
            const isExample = "example" in item && item.example;
            const typed = sound[item.word] ?? "";
            const ok = typed === item.answer;
            return (
              <li key={item.word} className="cv-u19-sound-item">
                <span className="cv-body">
                  {item.before}
                  <u className="cv-ul">{item.mark}</u>
                  {item.after}
                </span>{" "}
                {isExample ? (
                  <span className="cv-exam-example cv-ipa">{item.answer}</span>
                ) : (
                  <ChoiceGap
                    aria-label={`Sound in ${item.word}`}
                    value={soundShow ? item.answer : typed}
                    choices={UNIT_19_SOUND_CHOICES}
                    result={
                      soundShow
                        ? "correct"
                        : soundChecked && typed
                          ? ok
                            ? "correct"
                            : "wrong"
                          : undefined
                    }
                    onChange={(next) => {
                      setSoundChecked(false);
                      setSound((current) => ({ ...current, [item.word]: next }));
                    }}
                  />
                )}
              </li>
            );
          })}
        </ul>
        <ExerciseActions
          letter="4.1"
          checked={soundChecked}
          show={soundShow}
          onToggleCheck={() => setSoundChecked((value) => !value)}
          onToggleShow={() => setSoundShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">4.2</span>
          <TrackAudio track="19c" />
          <span className="cv-instruction">Now listen and practise saying the words.</span>
        </h2>
        <SpeakingRecorder label="4.2 · Practise the words" persistKey="unit-19-fame:4.2" />
      </div>
    </section>
  );
}
