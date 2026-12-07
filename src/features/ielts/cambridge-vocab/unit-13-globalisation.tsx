"use client";

import { useState, type ReactNode } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U13 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { GlobeFigure } from "./exercise-figure";
import { SpeakingPromptList } from "./speaking-recorder";
import { TrackAudio } from "./track-audio";
import { ChoiceGap } from "./unit-1-widgets";
import {
  UNIT_13_AB,
  UNIT_13_BRAND_COUNTRIES,
  UNIT_13_BRANDS,
  UNIT_13_EX_1_1,
  UNIT_13_EX_1_2,
  UNIT_13_WORD_BUILDING,
} from "./unit-13-content";

function norm(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[…]/g, "...")
    .replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

function renderParts(
  parts: readonly { text: string; bold?: boolean }[],
  keyPrefix: string,
): ReactNode[] {
  return parts.map((part, index) =>
    part.bold ? (
      <strong key={`${keyPrefix}-b${index}`}>{part.text}</strong>
    ) : (
      <span key={`${keyPrefix}-t${index}`}>{part.text}</span>
    ),
  );
}

function GapCell({
  id,
  answers,
  value,
  checked,
  onChange,
  wide,
}: {
  id: string;
  answers: readonly string[];
  value: string;
  checked: boolean;
  onChange: (next: string) => void;
  wide?: boolean;
}) {
  const ok = matches(value, answers);
  return (
    <input
      className="cv-gap"
      style={wide ? { minWidth: "12rem", width: "min(100%, 18rem)" } : undefined}
      aria-label={`Gap ${id}`}
      value={value}
      data-result={checked ? (ok ? "correct" : "wrong") : undefined}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

/** Unit 13 · Globalisation (book §1.1–1.4). */
export function Unit13Globalisation() {
  const [who, setWho] = useCvPersistedState<Record<string, string>>(
    "unit-13-globalisation:who",
    {},
  );
  const [whoChecked, setWhoChecked] = useState(false);
  const [whoShow, setWhoShow] = useState(false);
  const [para, setPara] = useCvPersistedState<Record<string, string>>(
    "unit-13-globalisation:para",
    {},
  );
  const [paraChecked, setParaChecked] = useState(false);
  const [paraShow, setParaShow] = useState(false);
  const [wb, setWb] = useCvPersistedState<Record<string, string>>("unit-13-globalisation:wb", {});
  const [wbChecked, setWbChecked] = useState(false);
  const [wbShow, setWbShow] = useState(false);
  const [countriesShow, setCountriesShow] = useState(false);

  return (
    <section id={CV_U13.globalisation} className="chapter">
      <p className="lead">
        <span className="cv-wash">Globalisation</span>
      </p>

      <div className="cv-spread cv-u13-11-spread">
        <div className="cv-spread-main">
          <div className="cv-exercise">
            <h2>
              <span className="cv-exercise-letter">1.1</span>
              <span className="cv-instruction">Answer these questions.</span>
            </h2>
            <SpeakingPromptList
              letter="1.1"
              persistScope="unit-13-globalisation:1.1"
              prompts={UNIT_13_EX_1_1}
            />
            <p className="cv-muted-hint">Speaking practice — answers vary.</p>
            {countriesShow && (
              <ul className="cv-list">
                {UNIT_13_BRANDS.map((brand) => (
                  <li key={brand} className="cv-feedback" data-tone="ok">
                    {brand} = {UNIT_13_BRAND_COUNTRIES[brand]}
                  </li>
                ))}
              </ul>
            )}
            <ExerciseActions
              letter="1.1 countries"
              checked={false}
              show={countriesShow}
              hideCheck
              onToggleCheck={() => undefined}
              onToggleShow={() => setCountriesShow((value) => !value)}
            />
          </div>
        </div>
        <aside className="cv-spread-margin" aria-label="People around a globe">
          <GlobeFigure />
        </aside>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.2</span>
          <TrackAudio track="13a" />
          <span className="cv-instruction">
            Listen to two people, Amy and Bill, discussing globalisation. Who expresses the
            following opinions? Write <strong>A</strong> for Amy and <strong>B</strong> for Bill.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_13_EX_1_2.map((item, index) => {
            const id = `u13-12-${index + 1}`;
            const isExample = "example" in item && item.example;
            const value = isExample ? item.answers[0] : (who[id] ?? "");
            const ok = matches(value, item.answers);
            return (
              <li key={id}>
                <span className="cv-body">
                  {renderParts(item.parts, id)}{" "}
                  {isExample ? (
                    <span className="cv-exam-example">({item.answers[0]})</span>
                  ) : (
                    <ChoiceGap
                      aria-label={`Opinion ${index + 1}`}
                      value={value}
                      choices={UNIT_13_AB}
                      result={whoChecked ? (ok ? "correct" : "wrong") : undefined}
                      onChange={(next) => {
                        setWhoChecked(false);
                        setWho((current) => ({ ...current, [id]: next }));
                      }}
                    />
                  )}
                </span>
                {!isExample && whoShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.answers[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="1.2"
          checked={whoChecked}
          show={whoShow}
          onToggleCheck={() => setWhoChecked((value) => !value)}
          onToggleShow={() => setWhoShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.3</span>
          <TrackAudio track="13a" />
          <span className="cv-instruction">
            Now listen again and write the words or phrases from the conversation that mean the same
            as the words in bold in 1.2.
          </span>
        </h2>
        <ol className="cv-list">
          {UNIT_13_EX_1_2.map((item, index) => {
            const id = `u13-13-${index + 1}`;
            const isExample = "example" in item && item.example;
            const bold = item.parts
              .flatMap((part) =>
                "bold" in part && (part as { bold?: boolean }).bold ? [part.text] : [],
              )
              .join(" / ");
            const value = isExample ? item.paraphrase[0] : (para[id] ?? "");
            return (
              <li key={id}>
                <span className="cv-body">
                  <strong>{bold}</strong> ={" "}
                  {isExample ? (
                    <span className="cv-exam-example">{item.paraphrase[0]}</span>
                  ) : (
                    <GapCell
                      id={id}
                      answers={item.paraphrase}
                      value={value}
                      checked={paraChecked}
                      wide
                      onChange={(next) => {
                        setParaChecked(false);
                        setPara((current) => ({ ...current, [id]: next }));
                      }}
                    />
                  )}
                </span>
                {!isExample && paraShow && (
                  <p className="cv-feedback" data-tone="ok">
                    Answer: {item.paraphrase[0]}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <ExerciseActions
          letter="1.3"
          checked={paraChecked}
          show={paraShow}
          onToggleCheck={() => setParaChecked((value) => !value)}
          onToggleShow={() => setParaShow((value) => !value)}
        />
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">1.4</span>
          <span className="cv-skill">WORD BUILDING</span>
          <span className="cv-instruction">Complete the table.</span>
        </h2>
        <div className="cv-table-scroll">
          <table className="cv-table">
            <thead>
              <tr>
                <th scope="col">Noun</th>
                <th scope="col">Adjective</th>
              </tr>
            </thead>
            <tbody>
              {UNIT_13_WORD_BUILDING.map((row, index) => {
                const nKey = `n${index}`;
                const aKey = `a${index}`;
                const nounAnswers = [row.noun, row.noun.replace(/sation$/, "zation")];
                const adjAnswers = [row.adjective];
                return (
                  <tr key={row.noun}>
                    <td>
                      {row.nounFixed ? (
                        row.noun
                      ) : (
                        <GapCell
                          id={nKey}
                          answers={nounAnswers}
                          value={wb[nKey] ?? ""}
                          checked={wbChecked}
                          onChange={(next) => {
                            setWbChecked(false);
                            setWb((current) => ({ ...current, [nKey]: next }));
                          }}
                        />
                      )}
                    </td>
                    <td>
                      {row.adjFixed ? (
                        row.adjective
                      ) : (
                        <GapCell
                          id={aKey}
                          answers={adjAnswers}
                          value={wb[aKey] ?? ""}
                          checked={wbChecked}
                          onChange={(next) => {
                            setWbChecked(false);
                            setWb((current) => ({ ...current, [aKey]: next }));
                          }}
                        />
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {wbShow && (
          <ul className="cv-list">
            {UNIT_13_WORD_BUILDING.map((row) => (
              <li key={`wb-${row.noun}`} className="cv-feedback" data-tone="ok">
                {row.noun} → {row.adjective}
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
    </section>
  );
}
