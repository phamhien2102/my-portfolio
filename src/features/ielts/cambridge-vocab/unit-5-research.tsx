"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U5 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { TrackAudio } from "./track-audio";
import { UNIT_5_EX_3_1, UNIT_5_EX_3_2, UNIT_5_STRESS, stressOptionLabel } from "./unit-5-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

/** Book: NO MORE THAN TWO WORDS. */
function withinWordLimit(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return true;
  return trimmed.split(/\s+/).filter(Boolean).length <= 2;
}

function Gap({
  n,
  value,
  result,
  width = "md",
  onChange,
}: {
  n: string;
  value: string;
  result?: "correct" | "wrong" | "over";
  width?: "sm" | "md" | "lg";
  onChange: (next: string) => void;
}) {
  return (
    <span className="cv-exam-slot">
      <span className="cv-exam-num">({n})</span>
      <input
        className={`cv-exam-gap cv-exam-gap-${width}`}
        value={value}
        data-result={result}
        autoComplete="off"
        spellCheck={false}
        aria-label={`Gap ${n}`}
        onChange={(event) => onChange(event.target.value)}
      />
    </span>
  );
}

/** Unit 5 · Research (book §3.1–4). */
export function Unit5Research() {
  const [notes, setNotes] = useCvPersistedState<Record<string, string>>("unit-5-research:notes", {});
  const [notesChecked, setNotesChecked] = useState(false);
  const [notesShow, setNotesShow] = useState(false);
  const [synLines, setSynLines] = useCvPersistedState<Record<number, string>>("unit-5-research:synLines", {});
  const [synShow, setSynShow] = useState(false);
  const [stress, setStress] = useCvPersistedState<Record<string, string>>("unit-5-research:stress", {});
  const [stressChecked, setStressChecked] = useState(false);
  const [stressShow, setStressShow] = useState(false);

  const setNote = (id: string, value: string) => {
    setNotesChecked(false);
    setNotes((current) => ({ ...current, [id]: value }));
  };

  const noteResult = (id: string) => {
    if (!notesChecked) return undefined;
    const item = UNIT_5_EX_3_1.find((entry) => entry.id === id);
    if (!item) return undefined;
    const value = notes[id] ?? "";
    if (!withinWordLimit(value)) return "over";
    return matches(value, item.answers) ? "correct" : "wrong";
  };

  const gap = (id: string, width: "sm" | "md" | "lg" = "md") => (
    <Gap
      n={id}
      width={width}
      value={notes[id] ?? ""}
      result={noteResult(id)}
      onChange={(value) => setNote(id, value)}
    />
  );

  const synBlankCount = UNIT_5_EX_3_2.filter((item) => !("example" in item && item.example)).length;

  return (
    <section id={CV_U5.research} className="chapter">
      <p className="lead">
        <span className="cv-wash">Research</span>
      </p>

      {/* Book: 3.1 notes left; 3.2 synonym lines right. */}
      <div className="cv-word-pair cv-u5-research-pair">
        <div className="cv-exercise">
          <h2>
            <span className="cv-exercise-letter">3.1</span>
            <TrackAudio track="5b" />
            <span className="cv-instruction">
              You will hear part of a talk for students. Listen and complete the notes below. Write{" "}
              <strong>NO MORE THAN TWO WORDS</strong> for each answer.
            </span>
          </h2>

          <div className="cv-exam">
            <div className="cv-exam-paper" data-kind="notes">
              <h3 className="cv-exam-form-title">
                Continuing your studies <em>after graduation</em>
              </h3>
              <p className="cv-exam-subtitle">
                Writing your <em>dissertation</em>
              </p>

              <h4 className="cv-exam-section">Important considerations:</h4>
              <ul className="cv-exam-bullets">
                <li>Many students struggle to find a research {gap("1")} .</li>
                <li>
                  Writing a {gap("2")} <em>is easier</em> if you make the right choice.
                </li>
              </ul>

              <h4 className="cv-exam-section">You need to:</h4>
              <ul className="cv-exam-bullets">
                <li>Study the {gap("3", "lg")} .</li>
                <li>
                  Have a <em>wide</em> {gap("4")} of your <em>field of study</em>.
                </li>
                <li>
                  <em>Establish</em> what is {gap("5")} in your field.
                </li>
                <li>Have a clear idea of the {gap("6")} of your study.</li>
                <li>
                  <em>Consider</em> whether there are any {gap("7", "lg")} in existing research.
                </li>
                <li>
                  <em>Think about</em> your {gap("8", "lg")} carefully.
                </li>
                <li>Ask about {gap("9")} from outside sources.</li>
                <li>
                  Ask your {gap("10")} to check your <em>results</em>.
                </li>
              </ul>
            </div>

            {notesShow && (
              <ol className="cv-exam-key">
                {UNIT_5_EX_3_1.map((item) => (
                  <li key={item.id}>
                    {item.answers[0]}
                    {item.answers.length > 1 ? (
                      <span className="cv-exam-alt">
                        {" "}
                        (also: {item.answers.slice(1).join(", ")})
                      </span>
                    ) : null}
                  </li>
                ))}
              </ol>
            )}

            <ExerciseActions
              letter="3.1"
              checked={notesChecked}
              show={notesShow}
              onToggleCheck={() => setNotesChecked((value) => !value)}
              onToggleShow={() => setNotesShow((value) => !value)}
            />
          </div>
        </div>

        <div className="cv-exercise">
          <h2>
            <span className="cv-exercise-letter">3.2</span>
            <TrackAudio track="5b" />
            <span className="cv-instruction">
              Listen to the talk again and write synonyms for the words in italics in 3.1.
            </span>
          </h2>

          <div className="cv-syn-pad" aria-label="Synonym lines">
            <p className="cv-syn-example">
              <em>after graduation</em> = <span className="cv-cloze-example">postgraduate</span>,
            </p>
            {Array.from({ length: synBlankCount }, (_, index) => (
              <input
                key={index}
                className="cv-syn-line"
                aria-label={`Synonym line ${index + 1}`}
                value={synLines[index] ?? ""}
                autoComplete="off"
                spellCheck={false}
                onChange={(event) =>
                  setSynLines((current) => ({ ...current, [index]: event.target.value }))
                }
              />
            ))}
          </div>

          {synShow && (
            <ul className="cv-list">
              {UNIT_5_EX_3_2.filter((item) => !("example" in item && item.example)).map((item) => (
                <li key={item.italic} className="cv-feedback" data-tone="ok">
                  <em>{item.italic}</em> = {item.answers[0]}
                  {item.answers.length > 1 ? (
                    <span className="cv-exam-alt"> (also: {item.answers.slice(1).join(", ")})</span>
                  ) : null}
                </li>
              ))}
            </ul>
          )}

          <ExerciseActions
            letter="3.2"
            checked={false}
            show={synShow}
            hideCheck
            onToggleCheck={() => undefined}
            onToggleShow={() => setSynShow((value) => !value)}
          />
        </div>
      </div>

      <div className="cv-exercise">
        <h2>
          <span className="cv-exercise-letter">4</span>
          <TrackAudio track="5c" />
          <span className="cv-instruction">
            PRONUNCIATION Mark the stress on these words. Then listen and check to see if you were
            correct. Practise saying the words.
          </span>
        </h2>
        <div className="cv-stress-box" role="list" aria-label="Pronunciation words">
          {UNIT_5_STRESS.map((item) => {
            const isExample = "example" in item && item.example;
            const value = isExample ? String(item.answers[0]) : (stress[item.id] ?? "");
            const picked = value === "" ? undefined : Number(value);
            const ok =
              picked !== undefined &&
              !Number.isNaN(picked) &&
              (item.answers as readonly number[]).includes(picked);
            const result =
              isExample || !stressChecked || value === ""
                ? undefined
                : ok
                  ? ("correct" as const)
                  : ("wrong" as const);

            return (
              <label key={item.id} className="cv-stress-item" role="listitem">
                <span className="cv-stress-label">{item.label}</span>
                {isExample ? (
                  <span className="cv-stress-example" aria-label="Example stress">
                    {stressOptionLabel(item.syllables, item.answers[0])}
                  </span>
                ) : (
                  <select
                    className="cv-gap cv-stress-select"
                    aria-label={`Stress for ${item.label}`}
                    value={value}
                    data-result={result}
                    onChange={(event) => {
                      setStressChecked(false);
                      setStress((current) => ({ ...current, [item.id]: event.target.value }));
                    }}
                  >
                    <option value="">— syllable —</option>
                    {item.syllables.map((_, index) => (
                      <option key={index} value={String(index)}>
                        {stressOptionLabel(item.syllables, index)}
                      </option>
                    ))}
                  </select>
                )}
              </label>
            );
          })}
        </div>
        {stressShow && (
          <ul className="cv-list">
            {UNIT_5_STRESS.map((item) => (
              <li key={item.id} className="cv-feedback" data-tone="ok">
                {item.label}:{" "}
                {item.answers.map((index) => stressOptionLabel(item.syllables, index)).join(" / ")}
              </li>
            ))}
          </ul>
        )}
        <ExerciseActions
          letter="4"
          checked={stressChecked}
          show={stressShow}
          onToggleCheck={() => setStressChecked((value) => !value)}
          onToggleShow={() => setStressShow((value) => !value)}
        />
      </div>
    </section>
  );
}
