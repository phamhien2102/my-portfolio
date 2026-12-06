"use client";

import { Fragment, useState, type ReactNode } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U8 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { TimeClocksFigure } from "./exercise-figure";
import { TrackAudio } from "./track-audio";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_8_EX_1_2,
  UNIT_8_EX_1_2_CHOICES,
  UNIT_8_EX_1_2_OPTIONS,
  UNIT_8_EX_1_3,
  UNIT_8_EX_1_3_BANK,
  UNIT_8_EX_1_4,
  UNIT_8_EX_1_4_CHOICES,
} from "./unit-8-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

/** Bold the `[[word]]` target in §1.4 sentences. */
function renderBoldMarked(text: string): ReactNode[] {
  const parts = text.split(/(\[\[.+?\]\])/g);
  return parts.map((part, index) => {
    const match = /^\[\[(.+?)\]\]$/.exec(part);
    if (match) {
      return <strong key={index}>{match[1]}</strong>;
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

/** Unit 8 · Time (book §1.1–1.4, p. 42). */
export function Unit8Time() {
  const [punctual, setPunctual] = useCvPersistedState<Record<string, string>>("unit-8-time:punctual", {});
  const [punctualChecked, setPunctualChecked] = useState(false);
  const [punctualShow, setPunctualShow] = useState(false);

  const [phrases, setPhrases] = useCvPersistedState<Record<string, string>>("unit-8-time:phrases", {});
  const [phraseChecked, setPhraseChecked] = useState(false);
  const [phraseShow, setPhraseShow] = useState(false);

  const [timing, setTiming] = useCvPersistedState<Record<string, string>>("unit-8-time:timing", {});
  const [timingChecked, setTimingChecked] = useState(false);
  const [timingShow, setTimingShow] = useState(false);

  const setPhrase = (id: string, value: string) => {
    setPhraseChecked(false);
    setPhrases((current) => ({ ...current, [id]: value }));
  };

  return (
    <section id={CV_U8.time} className="chapter">
      {/* Book p. 42: Time wash + 1.1 prompt left; clocks strip top-right. */}
      <div className="cv-u8-time-opener">
        <div className="cv-u8-time-copy">
          <p className="lead">
            <span className="cv-wash">Time</span>
          </p>
          <div className="cv-exercise cv-u8-time-11">
            <h2>
              <span className="cv-exercise-letter">1.1</span>
              <span className="cv-instruction">Which of the statements are true for you?</span>
            </h2>
          </div>
        </div>
        <TimeClocksFigure />
      </div>

      <div className="cv-exercise">
        <ol className="cv-list">
          <li className="cv-body">
            <strong>A</strong> I wear a digital watch. <strong>B</strong> I wear an analogue watch.{" "}
            <strong>C</strong> I don&apos;t wear a watch.
          </li>
          <li className="cv-body">
            <strong>A</strong> I write important dates on my calendar. <strong>B</strong> I keep a
            diary. <strong>C</strong> I don&apos;t use either.
          </li>
          <li className="cv-body">
            <strong>A</strong> I am very punctual. <strong>B</strong> I am often in a hurry.{" "}
            <strong>C</strong> I am always late.
          </li>
        </ol>
        <p className="cv-muted-hint">Self-check — answers vary.</p>
      </div>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.2</span>
              <TrackAudio track="8a" />
              <span className="cv-instruction">
                Listen to three people speaking about punctuality and decide whether they are
              </span>
            </h2>
            <ul className="cv-u8-abc" aria-label="Punctuality options">
              {UNIT_8_EX_1_2_OPTIONS.map((option) => (
                <li key={option.id} className="cv-body">
                  <strong>{option.id}</strong> {option.label}
                </li>
              ))}
            </ul>
            <ul className="cv-u8-speakers">
              {UNIT_8_EX_1_2.map((item) => {
                const value = punctual[item.id] ?? "";
                const ok = matches(value, item.answers);
                return (
                  <li key={item.id}>
                    <span className="cv-body cv-speaker-line">
                      {item.prompt}{" "}
                      <ChoiceGap
                        aria-label={item.prompt}
                        value={value}
                        choices={UNIT_8_EX_1_2_CHOICES}
                        result={punctualChecked ? (ok ? "correct" : "wrong") : undefined}
                        onChange={(next) => {
                          setPunctualChecked(false);
                          setPunctual((current) => ({ ...current, [item.id]: next }));
                        }}
                      />
                    </span>
                    {punctualShow && (
                      <p className="cv-feedback" data-tone="ok">
                        Answer: {item.answers[0]}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
            <ExerciseActions
              letter="1.2"
              checked={punctualChecked}
              show={punctualShow}
              onToggleCheck={() => setPunctualChecked((value) => !value)}
              onToggleShow={() => setPunctualShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Error warning">
          <div className="cv-note" data-kind="error">
            <p className="cv-note-title">Error warning</p>
            <p className="cv-body">
              We use <em>take</em> + <em>time</em> in the following ways:{" "}
              <em>Take your time</em> (= don&apos;t hurry), <em>Take a long time / too much time</em>
              . <strong>NB</strong> We can say{" "}
              <em>It took a lot of time / so much time / too much time</em>, but be careful when you
              use <em>long</em>: it took{" "}
              <em>
                <u className="cv-ul">a long time</u>
              </em>{" "}
              / It took{" "}
              <em>
                <u className="cv-ul">too long</u>
              </em>{" "}
              / It took{" "}
              <em>
                <u className="cv-ul">so long</u>
              </em>
              . NOT{" "}
              <s className="cv-strike">
                <em>It took too long time</em>
              </s>{" "}
              /{" "}
              <s className="cv-strike">
                <em>It took so long time</em>
              </s>
              . We can also say <em>I took three hours to get there</em> or{" "}
              <em>It took (me) three hours to get there</em>.
            </p>
          </div>
        </aside>
      </div>

      {/* Book: 1.3 left column, 1.4 right column. */}
      <div className="cv-u8-time-cols">
        <div className="cv-exercise">
          <h2>
            <span className="cv-exercise-letter">1.3</span>
            <TrackAudio track="8a" />
            <span className="cv-instruction">
              Listen again and circle each of the phrases in the box as you hear them. Then complete
              the sentences below using the correct phrase.
            </span>
          </h2>
          <div className="cv-word-box" role="list" aria-label="Time phrases">
            {UNIT_8_EX_1_3_BANK.map((word) => (
              <span key={word} className="cv-word-box-item" role="listitem">
                {word}
              </span>
            ))}
          </div>
          <ol className="cv-list">
            {UNIT_8_EX_1_3.map((item, index) => {
              const id = `u8-13-${index + 1}`;
              const value = phrases[id] ?? "";
              const ok = matches(value, item.answers);
              const dual = "mid" in item && item.mid;
              const id2 = `${id}b`;
              const value2 = phrases[id2] ?? "";
              const ok2 = dual && "answers2" in item ? matches(value2, item.answers2) : true;
              return (
                <li key={id}>
                  <span className="cv-body">
                    {item.before}
                    <ChoiceGap
                      aria-label={`Exercise 1.3, question ${index + 1}`}
                      value={value}
                      choices={UNIT_8_EX_1_3_BANK}
                      result={phraseChecked ? (ok ? "correct" : "wrong") : undefined}
                      onChange={(next) => setPhrase(id, next)}
                    />
                    {dual ? (
                      <>
                        {item.mid}
                        <ChoiceGap
                          aria-label={`Exercise 1.3, question ${index + 1}b`}
                          value={value2}
                          choices={UNIT_8_EX_1_3_BANK}
                          result={phraseChecked ? (ok2 ? "correct" : "wrong") : undefined}
                          onChange={(next) => setPhrase(id2, next)}
                        />
                      </>
                    ) : null}
                    {item.after}
                  </span>
                  {phraseShow && (
                    <p className="cv-feedback" data-tone="ok">
                      {dual && "answers2" in item
                        ? `${item.answers[0]} · ${item.answers2[0]}`
                        : item.answers[0]}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
          <ExerciseActions
            letter="1.3"
            checked={phraseChecked}
            show={phraseShow}
            onToggleCheck={() => setPhraseChecked((value) => !value)}
            onToggleShow={() => setPhraseShow((value) => !value)}
          />
        </div>

        <div className="cv-exercise">
          <h2>
            <span className="cv-exercise-letter">1.4</span>
            <span className="cv-instruction">
              Say whether the words in bold are closest in meaning to <em>before</em> or{" "}
              <em>after</em>.
            </span>
          </h2>
          <ol className="cv-list">
            {UNIT_8_EX_1_4.map((item, index) => {
              const id = `u8-14-${index + 1}`;
              const value = timing[id] ?? "";
              const ok = matches(value, item.answers);
              return (
                <li key={id}>
                  <span className="cv-body">
                    {renderBoldMarked(item.text)}{" "}
                    <ChoiceGap
                      aria-label={`Before or after ${index + 1}`}
                      value={value}
                      choices={UNIT_8_EX_1_4_CHOICES}
                      result={timingChecked ? (ok ? "correct" : "wrong") : undefined}
                      onChange={(next) => {
                        setTimingChecked(false);
                        setTiming((current) => ({ ...current, [id]: next }));
                      }}
                    />
                  </span>
                  {timingShow && (
                    <p className="cv-feedback" data-tone="ok">
                      Answer: {item.answers[0]}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
          <ExerciseActions
            letter="1.4"
            checked={timingChecked}
            show={timingShow}
            onToggleCheck={() => setTimingChecked((value) => !value)}
            onToggleShow={() => setTimingShow((value) => !value)}
          />
        </div>
      </div>
    </section>
  );
}
