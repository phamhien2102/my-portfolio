"use client";

import { Fragment, useState, type ReactNode } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U12 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { ComputerJunkFigure } from "./exercise-figure";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_12_ARTICLE,
  UNIT_12_EX_2_1,
  UNIT_12_EX_2_2,
  UNIT_12_EX_2_3,
  UNIT_12_EX_2_3_A,
  UNIT_12_EX_2_3_B,
  UNIT_12_EX_2_4,
  UNIT_12_EX_2_4_TEXT,
  UNIT_12_YN,
} from "./unit-12-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

function renderRich(text: string, keyPrefix: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/g).map((chunk, index) => {
    const bold = /^\*\*([^*]+)\*\*$/.exec(chunk);
    if (bold) return <strong key={`${keyPrefix}-b${index}`}>{bold[1]}</strong>;
    const underline = /^\[\[([^\]]+)\]\]$/.exec(chunk);
    if (underline) {
      return (
        <u key={`${keyPrefix}-u${index}`} className="cv-ul">
          {renderRich(underline[1], `${keyPrefix}-u${index}`)}
        </u>
      );
    }
    return <Fragment key={`${keyPrefix}-t${index}`}>{chunk}</Fragment>;
  });
}

function renderArticle(text: string): ReactNode[] {
  return text.split("\n\n").map((paragraph, index) => (
    <p key={`p-${index}`} className="cv-body">
      {renderRich(paragraph, `p${index}`)}
    </p>
  ));
}

function renderMistakeText(): ReactNode[] {
  const parts = UNIT_12_EX_2_4_TEXT.split(/(\{\{\d+\}\})/g);
  return parts.map((part, index) => {
    const match = /^\{\{(\d+)\}\}$/.exec(part);
    if (!match) {
      return (
        <Fragment key={`t-${index}`}>
          {part.split("\n\n").map((paragraph, pIndex, all) => (
            <Fragment key={`p-${index}-${pIndex}`}>
              {paragraph}
              {pIndex < all.length - 1 ? (
                <>
                  <br />
                  <br />
                </>
              ) : null}
            </Fragment>
          ))}
        </Fragment>
      );
    }
    const id = match[1];
    const item = UNIT_12_EX_2_4.find((row) => row.id === id);
    if (!item) return null;
    return (
      <span key={`m-${id}`} className="cv-u12-mistake">
        <sup className="cv-u12-mistake-num">{id}</sup>
        <u className="cv-ul">{item.wrong}</u>
      </span>
    );
  });
}

/** Unit 12 · Computers and technology (book §2.1–2.4). */
export function Unit12Computers() {
  const [yn, setYn] = useCvPersistedState<Record<string, string>>("unit-12-computers:yn", {});
  const [ynChecked, setYnChecked] = useState(false);
  const [ynShow, setYnShow] = useState(false);
  const [defs, setDefs] = useCvPersistedState<Record<string, string>>("unit-12-computers:defs", {});
  const [defsChecked, setDefsChecked] = useState(false);
  const [defsShow, setDefsShow] = useState(false);
  const [comp, setComp] = useCvPersistedState<Record<string, string>>("unit-12-computers:comp", {});
  const [compChecked, setCompChecked] = useState(false);
  const [compShow, setCompShow] = useState(false);
  const [fix, setFix] = useCvPersistedState<Record<string, string>>("unit-12-computers:fix", {});
  const [fixChecked, setFixChecked] = useState(false);
  const [fixShow, setFixShow] = useState(false);

  return (
    <section id={CV_U12.computers} className="chapter">
      <p className="lead">
        <span className="cv-wash">Computers and technology</span>
      </p>

      <div className="cv-exercise cv-u12-21">
        {/* Book p.65: junk pile floats top-right; rubric + article wrap beside then under. */}
        <aside className="cv-u12-21-figure" aria-label="Discarded computers">
          <ComputerJunkFigure />
        </aside>
        <h2>
          <span className="cv-exercise-letter">2.1</span>
          <span className="cv-instruction">
            Read this article and then look at the statements below. Write <strong>Yes</strong> if
            the statement agrees with the opinions in the text and <strong>No</strong> if it
            contradicts them. Underline the part of the text that gave you your answer.
          </span>
        </h2>
        <div className="cv-article-body cv-u12-article">{renderArticle(UNIT_12_ARTICLE)}</div>
        <ol className="cv-list cv-u12-21-qs">
          {UNIT_12_EX_2_1.map((item, index) => {
            const id = `u12-21-${index + 1}`;
            const isExample = "example" in item && item.example;
            const value = isExample ? item.answers[0] : (yn[id] ?? "");
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.prompt}{" "}
                  {isExample ? (
                    <span className="cv-exam-example">{item.answers[0]}</span>
                  ) : (
                    <ChoiceGap
                      aria-label={`Statement ${index + 1}`}
                      value={value}
                      choices={UNIT_12_YN}
                      result={ynChecked ? (ok ? "correct" : "wrong") : undefined}
                      onChange={(next) => {
                        setYnChecked(false);
                        setYn((current) => ({ ...current, [id]: next }));
                      }}
                    />
                  )}
                </span>
                {!isExample && ynShow && (
                  <>
                    <p className="cv-feedback" data-tone="ok">
                      Answer: {item.answers[0]}
                    </p>
                    <p className="cv-feedback" data-tone="ok">
                      Underline: {item.evidence}
                    </p>
                  </>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="2.1"
          checked={ynChecked}
          show={ynShow}
          onToggleCheck={() => setYnChecked((value) => !value)}
          onToggleShow={() => setYnShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.2</span>
          <span className="cv-instruction">
            Now match the words in bold in the text with these definitions.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_12_EX_2_2.map((item, index) => {
            const id = `u12-22-${index + 1}`;
            const value = defs[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.prompt}{" "}
                  <input
                    className="cv-gap"
                    aria-label={`Definition ${index + 1}`}
                    value={value}
                    data-result={defsChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setDefsChecked(false);
                      setDefs((current) => ({ ...current, [id]: event.target.value }));
                    }}
                  />
                </span>
                {defsShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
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
          <span className="cv-skill">COMPOUND WORDS</span>
          <span className="cv-instruction">
            Match a word from box A with a word from box B and use the compound words to complete
            the sentences below.
          </span>
        </h2>
        <div className="cv-compound-banks">
          <div className="cv-word-box" role="list" aria-label="Box A" data-label="A">
            {UNIT_12_EX_2_3_A.map((word) => (
              <span key={`a-${word}`} className="cv-word-box-item" role="listitem">
                {word}
              </span>
            ))}
          </div>
          <div className="cv-word-box" role="list" aria-label="Box B" data-label="B">
            {UNIT_12_EX_2_3_B.map((word) => (
              <span key={`b-${word}`} className="cv-word-box-item" role="listitem">
                {word}
              </span>
            ))}
          </div>
        </div>
        <ol className="cv-list">
          {UNIT_12_EX_2_3.map((item, index) => {
            const id = `u12-23-${index + 1}`;
            const value = comp[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.before}
                  <input
                    className="cv-gap"
                    aria-label={`Compound ${index + 1}`}
                    value={value}
                    data-result={compChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setCompChecked(false);
                      setComp((current) => ({ ...current, [id]: event.target.value }));
                    }}
                  />
                  {item.after}
                </span>
                {compShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="2.3"
          checked={compChecked}
          show={compShow}
          onToggleCheck={() => setCompChecked((value) => !value)}
          onToggleShow={() => setCompShow((value) => !value)}
        />
      </div>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">2.4</span>
              <span className="cv-instruction">
                Correct the mistakes in the text. Use <strong>ONE WORD</strong> only. Hyphenated
                words (e.g. state-of-the-art) count as one word.
              </span>
            </h2>
            <p className="cv-body cv-u12-fix-text">{renderMistakeText()}</p>
            <ol className="cv-list cv-u12-fix-answers">
              {UNIT_12_EX_2_4.map((item) => {
                const isExample = "example" in item && item.example;
                const value = isExample ? item.answers[0] : (fix[item.id] ?? "");
                const ok = matches(value, item.answers);
                return (
                  <li key={item.id} value={Number(item.id)}>
                    <span className="cv-body">
                      {isExample ? (
                        <span className="cv-exam-example">{item.answers[0]}</span>
                      ) : (
                        <input
                          className="cv-gap"
                          aria-label={`Correction ${item.id}`}
                          value={value}
                          data-result={fixChecked ? (ok ? "correct" : "wrong") : undefined}
                          onChange={(event) => {
                            setFixChecked(false);
                            setFix((current) => ({ ...current, [item.id]: event.target.value }));
                          }}
                        />
                      )}
                    </span>
                    {!isExample && fixShow && (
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
              letter="2.4"
              checked={fixChecked}
              show={fixShow}
              onToggleCheck={() => setFixChecked((value) => !value)}
              onToggleShow={() => setFixShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Error warning">
          <div className="cv-note" data-kind="error">
            <p className="cv-note-title">Error warning</p>
            <p className="cv-body">
              Note the following spellings of the word <em>program</em>: computer <em>program</em>{" "}
              (UK and US spelling), television <em>programme</em> (UK spelling only). Note the
              different forms of computer: <em>computerise</em> (verb); <em>computerisation</em>{" "}
              (noun); <em>computerised</em> (adj): <em>We use a computerised system.</em> NOT{" "}
              <s className="cv-strike">a computerise system</s>. <em>Automated</em> can be used in a
              similar way, but includes machines as well as computers:{" "}
              <em>Our processing system is fully automated.</em> We talk about the{" "}
              <em>computer era</em>, the <em>digital era</em> or the <em>technological era</em>. NOT{" "}
              <s className="cv-strike">the technology era</s>.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
