"use client";

import { Fragment, useState, type ReactNode } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U7 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { GapExercise } from "./practice-widgets";
import { TrackAudio } from "./track-audio";
import {
  UNIT_7_EX_2_1,
  UNIT_7_EX_2_1_TEXT,
  UNIT_7_EX_2_2,
  UNIT_7_EX_2_3,
  UNIT_7_EX_2_3_BANK,
  UNIT_7_EX_2_3_ESSAY,
  UNIT_7_EX_2_3_LEAD,
  UNIT_7_OU_BOXES,
  UNIT_7_OU_WORDS,
  UNIT_7_TRAVEL_ADVICE,
  UNIT_7_TRAVEL_VOCAB,
  type OuSound,
} from "./unit-7-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

function renderStruck(text: string): ReactNode[] {
  const parts = text.split(/(\[\[.+?\]\])/g);
  return parts.map((part, index) => {
    const match = /^\[\[(.+?)\]\]$/.exec(part);
    if (match) {
      return (
        <s key={index} className="cv-strike">
          {match[1]}
        </s>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

/** Book Travel advice — bold the §2.2 answer words marked `[[…]]`. */
function renderAdviceBold(text: string): ReactNode[] {
  const parts = text.split(/(\[\[.+?\]\])/g);
  return parts.map((part, index) => {
    const match = /^\[\[(.+?)\]\]$/.exec(part);
    if (match) {
      return <strong key={index}>{match[1]}</strong>;
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

function EssayCloze({
  values,
  checked,
  onChange,
}: {
  values: Record<string, string>;
  checked: boolean;
  onChange: (id: string, value: string) => void;
}) {
  const byId = Object.fromEntries(UNIT_7_EX_2_3.map((item) => [item.id, item]));
  return (
    <div className="cv-essay">
      {UNIT_7_EX_2_3_ESSAY.split("\n\n").map((paragraph, paragraphIndex) => (
        <p key={`u7-23-p-${paragraphIndex}`} className="cv-body cv-essay-p">
          {paragraph.split(/(\[\[\d\]\])/g).map((chunk, index) => {
            const mark = /^\[\[(\d)\]\]$/.exec(chunk);
            if (!mark) return <Fragment key={`t-${paragraphIndex}-${index}`}>{chunk}</Fragment>;
            const id = mark[1]!;
            const item = byId[id];
            if (!item) return null;
            const value = values[id] ?? "";
            const ok = matches(value, item.answers);
            return (
              <span key={id} className="cv-exam-slot">
                <span className="cv-exam-num">({id})</span>
                <input
                  className="cv-exam-gap cv-exam-gap-md"
                  value={value}
                  data-result={checked ? (ok ? "correct" : "wrong") : undefined}
                  autoComplete="off"
                  spellCheck={false}
                  aria-label={`Essay gap ${id}`}
                  onChange={(event) => onChange(id, event.target.value)}
                />
              </span>
            );
          })}
        </p>
      ))}
    </div>
  );
}

/** Unit 7 · Travel (book §2.1–3, p. 39–40). */
export function Unit7Travel() {
  const [fix, setFix] = useCvPersistedState<Record<string, string>>("unit-7-travel:fix", {});
  const [fixChecked, setFixChecked] = useState(false);
  const [fixShow, setFixShow] = useState(false);
  const [essay, setEssay] = useCvPersistedState<Record<string, string>>("unit-7-travel:essay", {});
  const [essayChecked, setEssayChecked] = useState(false);
  const [essayShow, setEssayShow] = useState(false);

  const slotCount = (box: (typeof UNIT_7_OU_BOXES)[number]) => box.words.length;
  const [sound, setSound] = useCvPersistedState<Record<OuSound, string[]>>("unit-7-travel:sound", () =>
    Object.fromEntries(
      UNIT_7_OU_BOXES.map((box) => [box.id, Array.from({ length: slotCount(box) }, () => "")]),
    ) as Record<OuSound, string[]>,);
  const [soundChecked, setSoundChecked] = useState(false);
  const [soundShow, setSoundShow] = useState(false);

  return (
    <section id={CV_U7.travel} className="chapter">
      <p className="lead">
        <span className="cv-wash">Travel</span>
      </p>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">2.1</span>
              <span className="cv-instruction">
                Correct the seven vocabulary mistakes in the text.
              </span>
            </h2>
            <p className="cv-body cv-article-body">{renderStruck(UNIT_7_EX_2_1_TEXT)}</p>
            <div className="cv-form-grid">
              {UNIT_7_EX_2_1.map((item) => {
                const id = String(item.n);
                const value = fix[id] ?? "";
                const ok = matches(value, item.answers);
                return (
                  <div key={id} className="cv-form-slot">
                    <span className="cv-form-num">{item.n}</span>
                    {"example" in item && item.example ? (
                      <span className="cv-form-example">{item.answers[0]}</span>
                    ) : (
                      <input
                        className="cv-form-gap"
                        aria-label={`Correction ${item.n}`}
                        value={value}
                        data-result={fixChecked ? (ok ? "correct" : "wrong") : undefined}
                        onChange={(event) => {
                          setFixChecked(false);
                          setFix((current) => ({ ...current, [id]: event.target.value }));
                        }}
                      />
                    )}
                    {fixShow && !("example" in item && item.example) && (
                      <p className="cv-feedback" data-tone="ok">
                        {item.answers.join(" / ")}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
            <ExerciseActions
              letter="2.1"
              checked={fixChecked}
              show={fixShow}
              onToggleCheck={() => setFixChecked((value) => !value)}
              onToggleShow={() => setFixShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="Vocabulary note and error warning">
          <div className="cv-note">
            <p className="cv-note-title">Vocabulary note</p>
            {UNIT_7_TRAVEL_VOCAB.map((entry) => (
              <p key={entry.term} className="cv-body">
                <strong>{entry.term}</strong> = {entry.body}
              </p>
            ))}
          </div>
          <div className="cv-note" data-kind="error">
            <p className="cv-note-title">Error warning</p>
            <p className="cv-body">
              <em>Travel/Travelling</em> = moving from one place to another:{" "}
              <em>
                I think <strong>travel/travelling</strong> helps to educate you about the world.
              </em>{" "}
              NOT{" "}
              <s className="cv-strike">
                <em>I think tourism helps to educate you.</em>
              </s>{" "}
              <strong>NB</strong> <em>Travelling</em> = UK spelling, <em>Traveling</em> = US
              spelling.
            </p>
            <p className="cv-body">
              <em>Luggage</em> is uncountable and refers to all of your bags:{" "}
              <em>Put your luggage/suitcases here.</em> Not{" "}
              <s className="cv-strike">
                <em>Put your luggages …</em>
              </s>
            </p>
          </div>
        </aside>
      </div>

      <GapExercise
        letter="2.2"
        instruction="Think of a suitable word or words to complete the sentences. Then read the following travel advice and check your answers."
        items={UNIT_7_EX_2_2.map((item, index) => ({
          id: `u7-22-${index + 1}`,
          before: item.before,
          after: item.after,
          answers: item.answers,
        }))}
      />
      <aside className="cv-u7-advice" aria-label="Travel advice">
        <p className="cv-advice-title">Travel advice</p>
        <p className="cv-body cv-u7-advice-body">{renderAdviceBold(UNIT_7_TRAVEL_ADVICE)}</p>
      </aside>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">2.3</span>
          <span className="cv-instruction">
            Complete the essay below with suitable words from the box. Then, in your notebook, write
            a conclusion for the essay.
          </span>
        </h2>
        <div className="cv-word-box" role="list" aria-label="Word box">
          {UNIT_7_EX_2_3_BANK.map((word) => (
            <span key={word} className="cv-word-box-item" role="listitem">
              {word}
            </span>
          ))}
        </div>
        <p className="cv-body cv-essay-lead">{UNIT_7_EX_2_3_LEAD}</p>
        <EssayCloze
          values={essay}
          checked={essayChecked}
          onChange={(id, value) => {
            setEssayChecked(false);
            setEssay((current) => ({ ...current, [id]: value }));
          }}
        />
        {essayShow && (
          <ol className="cv-exam-key">
            {UNIT_7_EX_2_3.map((item) => (
              <li key={item.id}>
                {item.answers[0]}
                {item.answers.length > 1 ? ` (also: ${item.answers.slice(1).join(", ")})` : ""}
              </li>
            ))}
          </ol>
        )}
        <p className="cv-muted-hint">Write a short conclusion in your notes when you finish.</p>
        <ExerciseActions
          letter="2.3"
          checked={essayChecked}
          show={essayShow}
          onToggleCheck={() => setEssayChecked((value) => !value)}
          onToggleShow={() => setEssayShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">3</span>
          <TrackAudio track="7b" />
          <span className="cv-instruction">
            <strong>PRONUNCIATION</strong> All of these words contain the letters <em>ou</em>, but
            they are not all pronounced in the same way. Put these words into the correct box
            according to their pronunciation. Then listen and check.
          </span>
        </h2>
        <div className="cv-word-box" role="list" aria-label="Words to sort">
          {UNIT_7_OU_WORDS.map((word) => (
            <span key={word} className="cv-word-box-item" role="listitem">
              {word === "journey" ? <s className="cv-strike">{word}</s> : word}
            </span>
          ))}
        </div>
        <div className="cv-sort-grid cv-u7-ou-grid">
          {UNIT_7_OU_BOXES.map((box) => {
            const slots = sound[box.id] ?? [];
            return (
              <div key={box.id} className="cv-sort-col">
                <p className="cv-sort-title">
                  <span className="cv-ipa">{box.ipa}</span>{" "}
                  <span className="cv-sort-sub">
                    (as in <em>{box.example}</em>)
                  </span>
                </p>
                <ul className="cv-sort-list">
                  {box.seed ? (
                    <li className="cv-sort-seed">
                      <em>{box.seed}</em>
                    </li>
                  ) : null}
                  {box.words.map((expected, index) => {
                    const value = slots[index] ?? "";
                    const ok = norm(value) === norm(expected);
                    return (
                      <li key={`${box.id}-${index}`}>
                        <input
                          className="cv-gap"
                          aria-label={`${box.ipa} word ${index + 1}`}
                          value={soundShow ? expected : value}
                          data-result={
                            soundShow
                              ? "correct"
                              : soundChecked
                                ? ok
                                  ? "correct"
                                  : "wrong"
                                : undefined
                          }
                          readOnly={soundShow}
                          onChange={(event) => {
                            setSoundChecked(false);
                            const next = event.target.value;
                            setSound((current) => ({
                              ...current,
                              [box.id]: current[box.id].map((entry, i) =>
                                i === index ? next : entry,
                              ),
                            }));
                          }}
                        />
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
        <ExerciseActions
          letter="3"
          checked={soundChecked}
          show={soundShow}
          onToggleCheck={() => setSoundChecked((value) => !value)}
          onToggleShow={() => setSoundShow((value) => !value)}
        />
      </div>
    </section>
  );
}
