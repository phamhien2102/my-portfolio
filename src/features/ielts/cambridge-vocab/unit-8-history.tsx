"use client";

import { Fragment, useState, type ReactNode } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U8 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { StonehengeFigure } from "./exercise-figure";
import { GapExercise } from "./practice-widgets";
import { SpeakingPromptList } from "./speaking-recorder";
import {
  UNIT_8_EX_2_1,
  UNIT_8_EX_2_2,
  UNIT_8_EX_2_3,
  UNIT_8_EX_2_3_BANK,
  UNIT_8_EX_3_1,
  UNIT_8_EX_3_2,
  UNIT_8_STONEHENGE_P1,
  UNIT_8_STONEHENGE_P2,
} from "./unit-8-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

/** Italicise book mistakes marked `[[…]]`. */
function renderItalicMarked(text: string): ReactNode[] {
  const parts = text.split(/(\[\[.+?\]\])/g);
  return parts.map((part, index) => {
    const match = /^\[\[(.+?)\]\]$/.exec(part);
    if (match) {
      return <em key={index}>{match[1]}</em>;
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

function StonehengeTimeline() {
  return (
    <figure className="cv-u8-timeline" aria-label="Timeline of the building of Stonehenge">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ielts/cambridge-vocab/unit-8/stonehenge-timeline.webp?v=1"
        alt="Timeline from 8000 BC to 1000 BC marking Ice age ending, postholes, and Phases 1–3"
        loading="lazy"
        decoding="async"
        width={847}
        height={151}
      />
      <figcaption className="cv-u8-timeline-caption">
        Timeline of the building of Stonehenge
      </figcaption>
    </figure>
  );
}

/** Unit 8 · History (book §2.1–3.2, pp. 43–44). */
export function Unit8History() {
  const [q21, setQ21] = useCvPersistedState<Record<string, string>>("unit-8-history:q21", {});
  const [q21Checked, setQ21Checked] = useState(false);
  const [q21Show, setQ21Show] = useState(false);

  const [defs, setDefs] = useCvPersistedState<Record<string, string>>("unit-8-history:defs", {});
  const [defsChecked, setDefsChecked] = useState(false);
  const [defsShow, setDefsShow] = useState(false);

  const [fixes, setFixes] = useCvPersistedState<Record<string, string>>("unit-8-history:fixes", {});
  const [fixChecked, setFixChecked] = useState(false);
  const [fixShow, setFixShow] = useState(false);

  return (
    <section id={CV_U8.history} className="chapter">
      <p className="lead">
        <span className="cv-wash">History</span>
      </p>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.1</span>
          <span className="cv-instruction">Read the text and then answer the questions below.</span>
        </h2>

        <div className="cv-spread">
          <div className="cv-spread-main">
            <StonehengeFigure />
          </div>
          <aside className="cv-spread-margin" aria-label="Vocabulary note">
            <div className="cv-note">
              <p className="cv-note-title">Vocabulary note</p>
              <p className="cv-body">
                <strong>BC</strong> is used in the Christian calendar to refer to the time before
                the birth of Jesus Christ. <strong>AD</strong> is used to refer to the time after
                Christ was born. <strong>Circa</strong> is used to mean about or approximately and
                is sometimes written simply <em>c.</em> <strong>NB</strong> We do not use an
                apostrophe to talk about decades: <em>the 1960s</em> NOT{" "}
                <s className="cv-strike">
                  <em>the 1960&apos;s</em>
                </s>
                .
              </p>
            </div>
          </aside>
        </div>

        <p className="cv-body cv-article-body">{UNIT_8_STONEHENGE_P1}</p>
        <StonehengeTimeline />
        <p className="cv-body cv-article-body">{UNIT_8_STONEHENGE_P2}</p>

        <ol className="cv-list">
          {UNIT_8_EX_2_1.map((item, index) => {
            const id = `u8-21-${index + 1}`;
            const value = q21[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.prompt}{" "}
                  <input
                    className="cv-gap"
                    aria-label={`Question ${index + 1}`}
                    value={value}
                    data-result={q21Checked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(event) => {
                      setQ21Checked(false);
                      setQ21((current) => ({ ...current, [id]: event.target.value }));
                    }}
                  />
                </span>
                {q21Show && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="2.1"
          checked={q21Checked}
          show={q21Show}
          onToggleCheck={() => setQ21Checked((value) => !value)}
          onToggleShow={() => setQ21Show((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.2</span>
          <span className="cv-instruction">
            Read the text again and find a word or words that match these definitions.
          </span>
        </h2>
        <ol className="cv-list cv-u8-defs">
          {UNIT_8_EX_2_2.map((item, index) => {
            const id = `u8-22-${index + 1}`;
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

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <GapExercise
            letter="2.3"
            instruction="Complete the sentences with suitable words from the box. You do not need to use all of the words. Use a dictionary and make a note of the different meanings in your notebook."
            bank={UNIT_8_EX_2_3_BANK}
            items={UNIT_8_EX_2_3.map((item, index) => ({
              id: `u8-23-${index + 1}`,
              before: item.before,
              after: item.after,
              answers: item.answers,
            }))}
          />
        </div>
        <aside className="cv-spread-margin" aria-label="Vocabulary note">
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            <p className="cv-body">
              <strong>Age</strong> = a particular period of history: <em>the Victorian age</em>,{" "}
              <em>the digital age</em>.
            </p>
            <p className="cv-body">
              <strong>Era</strong> = a period of time that is remembered for particular events:{" "}
              <em>The arrival of moving pictures marked the end of an era for live theatre</em>.
            </p>
            <p className="cv-body">
              <strong>Middle-aged</strong> = people in their middle years of life:{" "}
              <em>Most companies are run by middle-aged men</em>.
            </p>
            <p className="cv-body">
              <strong>The Middle Ages</strong> = a period of European history between 1000 and 1500
              AD.
            </p>
          </div>
        </aside>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.1</span>
          <span className="cv-instruction">Answer the questions in your notebook.</span>
        </h2>
        <SpeakingPromptList
          letter="3.1"
          persistScope="unit-8-history:3.1"
          prompts={[...UNIT_8_EX_3_1]}
        />
        <p className="cv-muted-hint">Speaking / notebook practice — answers vary.</p>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.2</span>
          <span className="cv-instruction">
            Correct the mistakes in <em>italics</em> in these answers to the questions in 3.1. Use a
            dictionary to help you.
          </span>
        </h2>
        {/* Book: numbered answer paragraphs first; correction columns sit underneath. */}
        <ol className="cv-list cv-u8-32-answers">
          {UNIT_8_EX_3_2.map((item, index) => (
            <li key={`u8-32-p-${index + 1}`}>
              <p className="cv-body cv-u8-fix-text">{renderItalicMarked(item.text)}</p>
            </li>
          ))}
        </ol>
        <div className="cv-u8-32-grid" role="group" aria-label="Corrections">
          {UNIT_8_EX_3_2.map((item, index) => (
            <div key={`u8-32-col-${index + 1}`} className="cv-u8-32-col">
              <span className="cv-form-num">{index + 1}</span>
              <div className="cv-u8-32-lines">
                {item.fixes.map((fix, fixIndex) => {
                  const id = `u8-32-${index + 1}-${fixIndex + 1}`;
                  const example = "example" in fix ? fix.example : undefined;
                  if (example) {
                    return (
                      <span key={id} className="cv-form-example">
                        {example}
                      </span>
                    );
                  }
                  const value = fixes[id] ?? "";
                  const ok = matches(value, fix.answers);
                  return (
                    <span key={id} className="cv-u8-32-line">
                      <input
                        className="cv-gap cv-u8-32-gap"
                        aria-label={`Correction ${index + 1}.${fixIndex + 1}`}
                        value={value}
                        data-result={fixChecked ? (ok ? "correct" : "wrong") : undefined}
                        onChange={(event) => {
                          setFixChecked(false);
                          setFixes((current) => ({ ...current, [id]: event.target.value }));
                        }}
                      />
                      {fixShow && (
                        <p className="cv-feedback" data-tone="ok">
                          {fix.answers[0]}
                        </p>
                      )}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <ExerciseActions
          letter="3.2"
          checked={fixChecked}
          show={fixShow}
          onToggleCheck={() => setFixChecked((value) => !value)}
          onToggleShow={() => setFixShow((value) => !value)}
        />
      </div>
    </section>
  );
}
