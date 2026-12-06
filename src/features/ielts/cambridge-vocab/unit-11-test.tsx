"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U11 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_11_HEADING_QS,
  UNIT_11_HEADINGS,
  UNIT_11_PERIOD_QS,
  UNIT_11_PERIODS,
  UNIT_11_READING_SECTIONS,
} from "./unit-11-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  return answers.some((answer) => norm(answer) === n);
}

const HEADING_CHOICES = UNIT_11_HEADINGS.map((item) => item.id);
const PERIOD_CHOICES = UNIT_11_PERIODS.map((item) => item.id);

/** Unit 11 · Test practice — Academic Reading (book pp. 61–63). */
export function Unit11Test() {
  const [heads, setHeads] = useCvPersistedState<Record<string, string>>("unit-11-test:heads", {});
  const [headsChecked, setHeadsChecked] = useState(false);
  const [headsShow, setHeadsShow] = useState(false);
  const [periods, setPeriods] = useCvPersistedState<Record<string, string>>("unit-11-test:periods", {});
  const [periodsChecked, setPeriodsChecked] = useState(false);
  const [periodsShow, setPeriodsShow] = useState(false);

  return (
    <section id={CV_U11.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">Academic Reading</h2>

      <div className="cv-spread cv-spread-note cv-u11-test-qs">
        <div className="cv-spread-main">
          <h3 className="cv-exam-qs">Questions 1–5</h3>
          <p className="cv-exam-rubric">
            The reading passage has five sections, <strong>A–E</strong>. Choose the correct heading
            for each section from the list of headings below. Write the correct number,{" "}
            <strong>i–viii</strong>, next to questions <strong>1–5</strong>.
          </p>
          <div className="cv-u11-heading-box" role="list" aria-label="List of headings">
            <p className="cv-u11-heading-box-title">List of headings</p>
            {UNIT_11_HEADINGS.map((item) => (
              <div key={item.id} className="cv-u11-heading-row" role="listitem">
                <span className="cv-u11-heading-num">{item.id}</span>
                <span className="cv-u11-heading-text">{item.label}</span>
              </div>
            ))}
          </div>
          <ol className="cv-list">
            {UNIT_11_HEADING_QS.map((item, index) => {
              const id = `u11-h-${index + 1}`;
              const value = heads[id] ?? "";
              const ok = matches(value, item.answers);
              return (
                <li key={id}>
                  <span className="cv-body">
                    Section {item.section}{" "}
                    <ChoiceGap
                      aria-label={`Heading for section ${item.section}`}
                      value={value}
                      choices={HEADING_CHOICES}
                      result={headsChecked ? (ok ? "correct" : "wrong") : undefined}
                      onChange={(next) => {
                        setHeadsChecked(false);
                        setHeads((current) => ({ ...current, [id]: next }));
                      }}
                    />
                  </span>
                  {headsShow && (
                    <p className="cv-feedback" data-tone="ok">
                      Answer: {item.answers[0]}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
          <ExerciseActions
            letter="1–5"
            checked={headsChecked}
            show={headsShow}
            onToggleCheck={() => setHeadsChecked((value) => !value)}
            onToggleShow={() => setHeadsShow((value) => !value)}
          />
        </div>
        <aside className="cv-spread-margin" aria-label="Test tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">
              The headings in this type of question must represent the ideas expressed throughout
              each section, not just in one sentence.
            </p>
          </div>
        </aside>
      </div>

      <div className="cv-exam">
        <div className="cv-exam-paper" data-kind="reading">
          <h3 className="cv-u9-passage-title">The house of the future, then and now</h3>
          {UNIT_11_READING_SECTIONS.map((section) => (
            <div key={section.id} className="cv-u9-section">
              <p className="cv-u9-section-letter">{section.id}</p>
              {section.text.split("\n\n").map((paragraph) => (
                <p key={paragraph.slice(0, 48)} className="cv-body">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="cv-u11-period-qs">
        <h3 className="cv-exam-qs">Questions 6–13</h3>
        <p className="cv-exam-rubric">
          Look at the following list of statements (questions <strong>6–13</strong>).
          <br />
          Match each statement or prediction with the correct time period, <strong>A–E</strong>.
          <br />
          Write the correct letter, <strong>A–E</strong>, next to questions <strong>6–13</strong>.
          <br />
          <strong>NB</strong> You may use any letter more than once.
        </p>
        <ol className="cv-list" start={6}>
          {UNIT_11_PERIOD_QS.map((item, index) => {
            const id = `u11-p-${index + 6}`;
            const value = periods[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.prompt}{" "}
                  <ChoiceGap
                    aria-label={`Question ${index + 6}`}
                    value={value}
                    choices={PERIOD_CHOICES}
                    result={periodsChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(next) => {
                      setPeriodsChecked(false);
                      setPeriods((current) => ({ ...current, [id]: next }));
                    }}
                  />
                </span>
                {periodsShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <div className="cv-u11-period-box" role="list" aria-label="List of time periods">
          <p className="cv-u11-heading-box-title">List of time periods</p>
          {UNIT_11_PERIODS.map((period) => (
            <div key={period.id} className="cv-u11-heading-row" role="listitem">
              <span className="cv-u11-heading-num">{period.id}</span>
              <span className="cv-u11-heading-text">{period.label}</span>
            </div>
          ))}
        </div>
        <ExerciseActions
          letter="6–13"
          checked={periodsChecked}
          show={periodsShow}
          onToggleCheck={() => setPeriodsChecked((value) => !value)}
          onToggleShow={() => setPeriodsShow((value) => !value)}
        />
      </div>
    </section>
  );
}
