"use client";

import { Fragment, useState, type ReactNode } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U13 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { AustraliaAgeFigure, PopulationTrendFigure } from "./exercise-figure";
import { BankClozeExercise } from "./practice-widgets";
import { TrackAudio } from "./track-audio";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_13_ARTICLE,
  UNIT_13_EX_2_1,
  UNIT_13_EX_2_2,
  UNIT_13_EX_2_3,
  UNIT_13_EX_2_3_TEXT,
  UNIT_13_EX_2_4,
  UNIT_13_EX_2_4_BANK,
  UNIT_13_EX_2_4_TEXT,
  UNIT_13_EX_3_1,
  UNIT_13_STRESS_CHOICES,
  UNIT_13_STRESS_PATTERNS,
  UNIT_13_YN,
} from "./unit-13-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

/**
 * Book stress key: letter above a filled ● on the stressed syllable, with
 * one underscore per syllable (Cambridge Vocab p. 70).
 */
function StressMarks({ count, stress }: { count: number; stress: number }) {
  return (
    <span className="cv-u13-stress-marks" aria-hidden="true" data-count={count}>
      <span className="cv-u13-stress-dots">
        {Array.from({ length: count }, (_, index) => (
          <span
            key={`d-${index}`}
            className="cv-u13-stress-dot"
            data-on={index === stress ? "true" : undefined}
          />
        ))}
      </span>
      <span className="cv-u13-stress-bars">
        {Array.from({ length: count }, (_, index) => (
          <span
            key={`b-${index}`}
            className="cv-u13-stress-bar"
            data-stress={index === stress ? "true" : undefined}
          />
        ))}
      </span>
    </span>
  );
}

function renderRich(text: string, keyPrefix: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/g).map((chunk, index) => {
    const bold = /^\*\*([^*]+)\*\*$/.exec(chunk);
    if (bold) return <strong key={`${keyPrefix}-b${index}`}>{bold[1]}</strong>;
    const underline = /^\[\[([^\]]+)\]\]$/.exec(chunk);
    if (underline) {
      return (
        <u key={`${keyPrefix}-u${index}`} className="cv-ul">
          {underline[1]}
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

function renderMistakeText(showAnswers: boolean): ReactNode[] {
  return UNIT_13_EX_2_3_TEXT.split(/(\{\{\d+\}\})/g).map((part, index) => {
    const match = /^\{\{(\d+)\}\}$/.exec(part);
    if (!match) return <Fragment key={`t-${index}`}>{part}</Fragment>;
    const id = match[1];
    const item = UNIT_13_EX_2_3.find((row) => row.id === id);
    if (!item) return null;
    const isExample = "example" in item && item.example;
    // Book strikes the worked example immediately; other mistakes only after Show answers.
    const strike = isExample || showAnswers;
    return (
      <span key={`m-${id}`} className="cv-u13-mistake">
        {strike ? <s className="cv-strike">{item.wrong}</s> : item.wrong}
      </span>
    );
  });
}

/** Unit 13 · Changing attitudes and trends (book §2.1–3.2). */
export function Unit13Trends() {
  const [yn, setYn] = useCvPersistedState<Record<string, string>>("unit-13-trends:yn", {});
  const [ynChecked, setYnChecked] = useState(false);
  const [ynShow, setYnShow] = useState(false);
  const [para, setPara] = useCvPersistedState<Record<string, string>>("unit-13-trends:para", {});
  const [paraChecked, setParaChecked] = useState(false);
  const [paraShow, setParaShow] = useState(false);
  const [fix, setFix] = useCvPersistedState<Record<string, string>>("unit-13-trends:fix", {});
  const [fixChecked, setFixChecked] = useState(false);
  const [fixShow, setFixShow] = useState(false);
  const [stress, setStress] = useCvPersistedState<Record<string, string>>(
    "unit-13-trends:stress",
    {},
  );
  const [stressChecked, setStressChecked] = useState(false);
  const [stressShow, setStressShow] = useState(false);

  return (
    <section id={CV_U13.trends} className="chapter">
      <p className="lead">
        <span className="cv-wash">Changing attitudes and trends</span>
      </p>

      <div className="cv-exercise cv-u13-21">
        <aside className="cv-u13-21-figure" aria-label="Population trend chart">
          <PopulationTrendFigure />
        </aside>
        <h2>
          <span className="cv-exercise-letter">2.1</span>
          <span className="cv-instruction">
            Read the article and then look at the statements below. Write <strong>Yes</strong> if
            the statement agrees with the opinions in the text and <strong>No</strong> if it
            contradicts them. Underline the part of the text that gave you your answer.
          </span>
        </h2>
        <div className="cv-article-body cv-u13-article">{renderArticle(UNIT_13_ARTICLE)}</div>
        <ol className="cv-list cv-u13-21-qs">
          {UNIT_13_EX_2_1.map((item, index) => {
            const id = `u13-21-${index + 1}`;
            const isExample = "example" in item && item.example;
            const value = isExample ? item.answers[0] : (yn[id] ?? "");
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {item.parts.map((part, partIndex) =>
                    "bold" in part && part.bold ? (
                      <strong key={`${id}-b${partIndex}`}>{part.text}</strong>
                    ) : (
                      <span key={`${id}-t${partIndex}`}>{part.text}</span>
                    ),
                  )}{" "}
                  {isExample ? (
                    <span className="cv-exam-example">{item.answers[0]}</span>
                  ) : (
                    <ChoiceGap
                      aria-label={`Statement ${index + 1}`}
                      value={value}
                      choices={UNIT_13_YN}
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

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">2.2</span>
              <span className="cv-instruction">
                Look at the words in bold in the eight statements and find the words or phrases in
                the text that are similar in meaning, or the opposite. The first one has been done
                for you.
              </span>
            </h2>
            <ol className="cv-list">
              {UNIT_13_EX_2_2.map((item, index) => {
                const isExample = "example" in item && item.example;
                return (
                  <li key={`u13-22-${index + 1}`}>
                    <span className="cv-body">
                      <strong>{item.prompt}</strong> ={" "}
                      {isExample ? (
                        <span className="cv-exam-example">{item.answers[0][0]}</span>
                      ) : (
                        item.answers.map((gapAnswers, gapIndex) => {
                          const id = `u13-22-${index + 1}-${gapIndex}`;
                          const value = para[id] ?? "";
                          const ok = matches(value, gapAnswers);
                          return (
                            <Fragment key={id}>
                              {gapIndex > 0 ? " · " : null}
                              <input
                                className="cv-gap"
                                aria-label={`Paraphrase ${index + 1}${item.answers.length > 1 ? ` part ${gapIndex + 1}` : ""}`}
                                value={value}
                                data-result={paraChecked ? (ok ? "correct" : "wrong") : undefined}
                                onChange={(event) => {
                                  setParaChecked(false);
                                  setPara((current) => ({
                                    ...current,
                                    [id]: event.target.value,
                                  }));
                                }}
                              />
                            </Fragment>
                          );
                        })
                      )}
                      {!isExample && item.answers.length > 1 ? (
                        <span className="cv-muted-hint"> (×{item.answers.length})</span>
                      ) : null}
                    </span>
                    {!isExample && paraShow && (
                      <p className="cv-feedback" data-tone="ok">
                        Answer: {item.answers.map((gap) => gap[0]).join(" · ")}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
            <ExerciseActions
              letter="2.2"
              checked={paraChecked}
              show={paraShow}
              onToggleCheck={() => setParaChecked((value) => !value)}
              onToggleShow={() => setParaShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Error warning">
          <div className="cv-note" data-kind="error">
            <p className="cv-note-title">Error warning</p>
            <p className="cv-body">
              <em>Per cent</em> is the word form of the symbol %. We can write 20% or 20 per cent.{" "}
              <em>Percentage</em> is the noun form:{" "}
              <em>The percentage of women in Parliament increased in 2001.</em> NOT{" "}
              <s className="cv-strike">The percent of women…</s>
            </p>
          </div>
        </aside>
      </div>

      <div className="cv-spread cv-u13-23-spread">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">2.3</span>
              <span className="cv-instruction">
                Correct the six mistakes in the text. Use the information in unit 23 to help you.
              </span>
            </h2>
            <p className="cv-body cv-u13-fix-text">{renderMistakeText(fixShow)}</p>
            <ol className="cv-list cv-u13-fix-answers">
              {UNIT_13_EX_2_3.map((item) => {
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
              letter="2.3"
              checked={fixChecked}
              show={fixShow}
              onToggleCheck={() => setFixChecked((value) => !value)}
              onToggleShow={() => setFixShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Australia age groups chart">
          <AustraliaAgeFigure />
        </aside>
      </div>

      <BankClozeExercise
        letter="2.4"
        instruction="Complete the text with suitable words from the box."
        bank={UNIT_13_EX_2_4_BANK}
        items={UNIT_13_EX_2_4}
        template={UNIT_13_EX_2_4_TEXT}
        persistKey="unit-13-trends:gaps"
        lead={
          <p className="cv-bank-cloze-prompt">
            Statistics show that in many countries the population will decline in the next 50 years.
            The population of these countries will also age rapidly. What effect will this have on
            those countries?
          </p>
        }
      />

      <div className="cv-exercise cv-u13-31">
        <h2>
          <span className="cv-exercise-letter">3.1</span>
          <span className="cv-skill">PRONUNCIATION</span>
          <span className="cv-instruction">
            Which of the patterns (A–F) matches the number of syllables and the stress pattern of
            the words below? (For example, pattern A matches the word <em>global</em> because it has
            two syllables with a stress on the first syllable.)
          </span>
        </h2>
        <ul className="cv-u13-stress-key" aria-label="Stress patterns A to F">
          {UNIT_13_STRESS_PATTERNS.map((pattern) => (
            <li key={pattern.id} className="cv-u13-stress-card">
              <span className="cv-u13-stress-letter">{pattern.id}</span>
              <StressMarks count={pattern.count} stress={pattern.stress} />
              <span className="sr-only">
                {pattern.count} syllables, stress on syllable {pattern.stress + 1}
              </span>
            </li>
          ))}
        </ul>
        <div className="cv-u13-stress-grid" role="list" aria-label="Words to match">
          {UNIT_13_EX_3_1.map((item) => {
            const isExample = "example" in item && item.example;
            const value = isExample ? item.answers[0] : (stress[item.word] ?? "");
            const ok = matches(value, item.answers);
            return (
              <label key={item.word} className="cv-u13-stress-item" role="listitem">
                <span className="cv-u13-stress-word">{item.word}</span>
                {isExample ? (
                  <span className="cv-exam-example">{item.answers[0]}</span>
                ) : (
                  <ChoiceGap
                    aria-label={`Stress pattern for ${item.word}`}
                    value={value}
                    choices={UNIT_13_STRESS_CHOICES}
                    result={stressChecked ? (ok ? "correct" : "wrong") : undefined}
                    onChange={(next) => {
                      setStressChecked(false);
                      setStress((current) => ({ ...current, [item.word]: next }));
                    }}
                  />
                )}
                {stressShow && !isExample ? (
                  <span className="cv-feedback" data-tone="ok">
                    {item.answers[0]}
                  </span>
                ) : null}
              </label>
            );
          })}
        </div>
        <ExerciseActions
          letter="3.1"
          checked={stressChecked}
          show={stressShow}
          onToggleCheck={() => setStressChecked((value) => !value)}
          onToggleShow={() => setStressShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3.2</span>
          <TrackAudio track="13b" />
          <span className="cv-instruction">
            Now listen and check your answers, then practise saying the words.
          </span>
        </h2>
        <p className="cv-muted-hint">Listen to Recording 13b, then repeat each word aloud.</p>
      </div>
    </section>
  );
}
