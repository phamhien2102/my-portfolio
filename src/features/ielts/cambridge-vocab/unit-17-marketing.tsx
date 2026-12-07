"use client";

import { Fragment, useState, type DragEvent, type ReactNode } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U17 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { MeetingFigure } from "./exercise-figure";
import { TrackAudio } from "./track-audio";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_17_EX_2_1,
  UNIT_17_EX_2_2_TEXT,
  UNIT_17_EX_2_2_TITLE,
  UNIT_17_EX_3_1,
  UNIT_17_EX_3_1_BANK,
  UNIT_17_EX_3_2,
  UNIT_17_EX_3_2_PROMPT,
  UNIT_17_EX_3_2_TEXT,
  UNIT_17_EX_4_1,
  UNIT_17_EX_4_1_BANK,
} from "./unit-17-content";

type SortColumn = (typeof UNIT_17_EX_4_1)[number]["id"];
type DropZone = SortColumn | "pool";

const DRAG_MIME = "application/x-cv-u17-word";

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

/** §2.2 key words stay plain until Show answers; then match the book bold. */
function renderBold(text: string, show: boolean): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((chunk, index) => {
    const bold = /^\*\*([^*]+)\*\*$/.exec(chunk);
    if (bold) {
      return show ? (
        <strong key={`b-${index}`}>{bold[1]}</strong>
      ) : (
        <Fragment key={`t-${index}`}>{bold[1]}</Fragment>
      );
    }
    return <Fragment key={`t-${index}`}>{chunk}</Fragment>;
  });
}

function columnForWord(word: string): SortColumn | null {
  for (const column of UNIT_17_EX_4_1) {
    if (matches(word, column.answers)) return column.id;
  }
  return null;
}

/** Unit 17 · Management and marketing (book pp. 91–92). */
export function Unit17Marketing() {
  const [defs, setDefs] = useCvPersistedState<Record<string, string>>("unit-17-marketing:2.1", {});
  const [defsChecked, setDefsChecked] = useState(false);
  const [defsShow, setDefsShow] = useState(false);

  const [articleShow, setArticleShow] = useState(false);

  const [choice, setChoice] = useCvPersistedState<Record<string, string>>(
    "unit-17-marketing:3.1",
    {},
  );
  const [choiceChecked, setChoiceChecked] = useState(false);
  const [choiceShow, setChoiceShow] = useState(false);

  const [fix, setFix] = useCvPersistedState<Record<string, string>>("unit-17-marketing:3.2", {});
  const [fixChecked, setFixChecked] = useState(false);
  const [fixShow, setFixShow] = useState(false);

  /** word → sound column id (Unit 9 · 1.2 drag pattern). */
  const [sort, setSort] = useCvPersistedState<Record<string, string>>("unit-17-marketing:4.1-dnd", {});
  const [sortChecked, setSortChecked] = useState(false);
  const [sortShow, setSortShow] = useState(false);
  const [dragWord, setDragWord] = useState<string | null>(null);
  const [dropOver, setDropOver] = useState<DropZone | null>(null);
  const [pickedWord, setPickedWord] = useState<string | null>(null);

  const placeWord = (word: string, column: SortColumn) => {
    setSortChecked(false);
    setSort((current) => ({ ...current, [word]: column }));
    setPickedWord(null);
  };

  const clearWord = (word: string) => {
    setSortChecked(false);
    setSort((current) => {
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

  /** Book marks every numbered mistake with a superscript + underline (Unit 12 / 18 style). */
  const renderMistakeText = (text: string): ReactNode[] => {
    return text.split(/(\{\{\d+\}\})/g).map((part, index) => {
      const match = /^\{\{(\d+)\}\}$/.exec(part);
      if (!match) return <Fragment key={`t-${index}`}>{part}</Fragment>;
      const id = match[1]!;
      const item = UNIT_17_EX_3_2.find((row) => row.id === id);
      if (!item) return null;
      return (
        <span key={`m-${id}`} className="cv-u17-mistake">
          <sup className="cv-u17-mistake-num">{id}</sup>
          <u className="cv-ul">
            <em>{item.wrong}</em>
          </u>
        </span>
      );
    });
  };

  return (
    <section id={CV_U17.marketing} className="chapter">
      <p className="lead">
        <span className="cv-wash">Management and marketing</span>
      </p>

      <div className="cv-spread cv-u17-21-spread">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">2.1</span>
              <span className="cv-instruction">
                Think of a word or phrase that matches the definitions below. The first letter has
                been given to help you.
              </span>
            </h2>
            <ol className="cv-list">
              {UNIT_17_EX_2_1.map((item) => {
                const typed = defs[item.id] ?? "";
                const ok = matchesSeeded(typed, item.seed, item.answers);
                const shown = defsShow ? item.answers[0]!.slice(item.seed.length) : typed;
                return (
                  <li key={item.id}>
                    <span className="cv-body">
                      {item.prompt}{" "}
                      <span className="cv-cloze-blank cv-u17-seed-blank">
                        <span className="cv-cloze-seed">{item.seed}</span>
                        <input
                          className="cv-cloze-input"
                          aria-label={`2.1 definition ${item.id}`}
                          value={shown}
                          data-result={
                            defsShow
                              ? "correct"
                              : defsChecked
                                ? ok
                                  ? "correct"
                                  : "wrong"
                                : undefined
                          }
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
                    </span>
                    {defsShow && (
                      <p className="cv-feedback" data-tone="ok">
                        Answer: {item.answers[0]}
                        {item.answers.length > 1
                          ? ` (also: ${item.answers.slice(1).join(" / ")})`
                          : ""}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
            <ExerciseActions
              letter="2.1"
              checked={defsChecked}
              show={defsShow}
              onToggleCheck={() => setDefsChecked((value) => !value)}
              onToggleShow={() => setDefsShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Business meeting illustration">
          <MeetingFigure />
        </aside>
      </div>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">2.2</span>
              <span className="cv-instruction">
                Now read the following text and check your answers to 2.1.
              </span>
            </h2>
            <article className="cv-u17-article">
              <h3 className="cv-article-title cv-u17-article-title">{UNIT_17_EX_2_2_TITLE}</h3>
              <p className="cv-body">{renderBold(UNIT_17_EX_2_2_TEXT, articleShow)}</p>
            </article>
            <ExerciseActions
              letter="2.2"
              checked={false}
              show={articleShow}
              hideCheck
              onToggleCheck={() => undefined}
              onToggleShow={() => setArticleShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Error warning">
          <div className="cv-note" data-kind="error">
            <p className="cv-note-title">Error warning</p>
            <p className="cv-body">
              <em>Products</em> is used to refer to things that are produced to be sold – the focus
              is on the company producing them. <em>Goods</em> is used to refer to things that are
              sold – the focus is on the buying or selling of these. <em>Goods</em> cannot be used
              in the singular.{" "}
              <em>
                We have tested each <strong>product</strong>.
              </em>{" "}
              NOT{" "}
              <em>
                <s className="cv-strike">We have tested each goods/good.</s>
              </em>
            </p>
          </div>
        </aside>
      </div>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">3.1</span>
              <span className="cv-instruction">
                Use a dictionary to check the meaning of the words in the box, then choose the
                correct word in the sentences.
              </span>
            </h2>
            <div className="cv-word-box" role="list" aria-label="Money words">
              {UNIT_17_EX_3_1_BANK.map((word) => (
                <span key={word} className="cv-word-box-item" role="listitem">
                  {word}
                </span>
              ))}
            </div>
            <ol className="cv-list">
              {UNIT_17_EX_3_1.map((item) => {
                const typed = choice[item.id] ?? "";
                const value = choiceShow ? item.answers[0]! : typed;
                const ok = matches(typed, item.answers);
                return (
                  <li key={item.id}>
                    <span className="cv-body">
                      {item.before}
                      <ChoiceGap
                        aria-label={`3.1 sentence ${item.id}`}
                        value={value}
                        choices={[...item.choices]}
                        result={
                          choiceShow
                            ? "correct"
                            : choiceChecked
                              ? ok
                                ? "correct"
                                : "wrong"
                              : undefined
                        }
                        onChange={(next) => {
                          setChoiceChecked(false);
                          setChoice((current) => ({ ...current, [item.id]: next }));
                        }}
                      />
                      {item.after}
                    </span>
                  </li>
                );
              })}
            </ol>
            <ExerciseActions
              letter="3.1"
              checked={choiceChecked}
              show={choiceShow}
              onToggleCheck={() => setChoiceChecked((value) => !value)}
              onToggleShow={() => setChoiceShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Error warning and vocabulary note">
          <div className="cv-note" data-kind="error">
            <p className="cv-note-title">Error warning</p>
            <p className="cv-body">
              <em>Economical</em> = something that does not use a lot of fuel or money:{" "}
              <em>My new car is really economical to use.</em> <em>Economic</em> = the money of a
              country:{" "}
              <em>
                A strong government needs good <strong>economic</strong> policies.
              </em>{" "}
              NOT <s className="cv-strike">economical policies</s>
            </p>
          </div>
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">
              <em>Advertisement</em> or <em>advert</em> = a picture or short film used to persuade
              people to buy a product or apply for a job:{" "}
              <em>
                Did you see the <strong>advertisement</strong> in the paper?
              </em>{" "}
              <em>Advertising</em> = the business of trying to persuade people to buy things.
            </p>
          </div>
        </aside>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.2</span>
          <span className="cv-instruction">
            Correct the mistakes in the text. There may be more than one possible answer.
          </span>
        </h2>
        <p className="cv-body cv-fix-lead">{UNIT_17_EX_3_2_PROMPT}</p>
        {UNIT_17_EX_3_2_TEXT.split("\n\n").map((paragraph) => (
          <p key={paragraph.slice(0, 48)} className="cv-body cv-u17-fix-text">
            {renderMistakeText(paragraph)}
          </p>
        ))}
        <div className="cv-fix-grid cv-u17-fix-grid" role="list">
          {UNIT_17_EX_3_2.map((item) => {
            const isExample = "example" in item && item.example;
            if (isExample) {
              return (
                <div key={item.id} className="cv-fix-slot" role="listitem">
                  <span className="cv-fix-num">{item.id}</span>
                  <span className="cv-fix-example">{item.answers[0]}</span>
                </div>
              );
            }
            const value = fix[item.id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <div key={item.id} className="cv-fix-slot" role="listitem">
                <span className="cv-fix-num">{item.id}</span>
                <input
                  className="cv-gap cv-fix-gap"
                  aria-label={`Correction ${item.id}`}
                  value={value}
                  data-result={fixChecked ? (ok ? "correct" : "wrong") : undefined}
                  onChange={(event) => {
                    setFixChecked(false);
                    setFix((current) => ({ ...current, [item.id]: event.target.value }));
                  }}
                />
              </div>
            );
          })}
        </div>
        {fixShow ? (
          <div className="cv-feedback cv-fix-key" data-tone="ok">
            {UNIT_17_EX_3_2.map((item) => (
              <p key={item.id}>
                <strong>
                  {item.id}. {item.wrong}
                </strong>{" "}
                → {item.answers[0]}
                {item.answers.length > 1 ? ` / ${item.answers.slice(1).join(" / ")}` : ""}
                {"example" in item && item.example ? " (example)" : ""}
              </p>
            ))}
          </div>
        ) : null}
        <ExerciseActions
          letter="3.2"
          checked={fixChecked}
          show={fixShow}
          onToggleCheck={() => setFixChecked((value) => !value)}
          onToggleShow={() => setFixShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">4.1</span>
          <TrackAudio track="17b" />
          <span className="cv-skill">PRONUNCIATION</span>
          <span className="cv-instruction">
            Put the words into the correct box according to their sound, then practise saying the
            words. Listen and check your answers.
          </span>
        </h2>
        <p className="cv-u9-sort-hint">
          Drag words into a sound column. On touch: tap a word, then tap a column. Drop back on the
          word strip to remove.
        </p>
        <div
          className="cv-u9-sort-pool"
          role="list"
          aria-label="Words to sort"
          data-over={dropOver === "pool" ? "true" : undefined}
          onDragOver={(event) => allowDrop(event, "pool")}
          onDragLeave={() => setDropOver((current) => (current === "pool" ? null : current))}
          onDrop={(event) => onZoneDrop(event, "pool")}
          onClick={() => onZoneClick("pool")}
        >
          {UNIT_17_EX_4_1_BANK.filter((word) => !(sort[word] ?? "")).map((word) => (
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
          {UNIT_17_EX_4_1_BANK.every((word) => sort[word]) ? (
            <span className="cv-u9-sort-empty">All words placed — drop here to remove</span>
          ) : null}
        </div>
        <div className="cv-u9-sort-table cv-u17-pron-table" aria-label="Pronunciation sound columns">
          {UNIT_17_EX_4_1.map((column) => (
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
                <span className="cv-ipa">{column.ipa}</span>{" "}
                <span className="cv-sort-sub">
                  (as in <em>{column.example}</em>)
                </span>
              </p>
              <div className="cv-u9-sort-body">
                <span className="cv-u17-pron-seed">
                  <em>{column.example}</em>
                </span>
                {UNIT_17_EX_4_1_BANK.filter((word) => (sort[word] ?? "") === column.id).map(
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
                        data-result={sortChecked ? (ok ? "correct" : "wrong") : undefined}
                        aria-label={`${word}, ${column.ipa}. Drag to move, or click to pick up`}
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
        {sortShow ? (
          <ul className="cv-list">
            {UNIT_17_EX_4_1.map((column) => (
              <li key={`key-${column.id}`} className="cv-feedback" data-tone="ok">
                {column.ipa} ({column.example}): {column.answers.join(", ")}
              </li>
            ))}
          </ul>
        ) : null}
        <ExerciseActions
          letter="4.1"
          checked={sortChecked}
          show={sortShow}
          onToggleCheck={() => setSortChecked((value) => !value)}
          onToggleShow={() => setSortShow((value) => !value)}
        />
      </div>
    </section>
  );
}
