"use client";

import { useState } from "react";
import { useCvPersistedState } from "./answers-store";

import { CV_U14 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { McqExercise } from "./mcq-exercise";
import {
  UNIT_14_READING_BYLINE,
  UNIT_14_READING_PASSAGE,
  UNIT_14_READING_TITLE,
  UNIT_14_TEST_FLOW,
  UNIT_14_TEST_MCQ,
  UNIT_14_TEST_NOTES,
} from "./unit-14-content";

function norm(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'").replace(/-/g, " ").replace(/\s+/g, " ");
}

function matches(value: string, answers: readonly string[]) {
  const n = norm(value);
  if (!n) return false;
  return answers.some((answer) => norm(answer) === n);
}

/** Unit 14 · Test practice — Academic / GT Reading Section 3 (book pp. 75–77). */
export function Unit14Test() {
  const [notes, setNotes] = useCvPersistedState<Record<number, string>>("unit-14-test:notes", {});
  const [notesChecked, setNotesChecked] = useState(false);
  const [notesShow, setNotesShow] = useState(false);

  const [flow, setFlow] = useCvPersistedState<Record<number, string>>("unit-14-test:flow", {});
  const [flowChecked, setFlowChecked] = useState(false);
  const [flowShow, setFlowShow] = useState(false);

  const setNote = (id: number, value: string) => {
    setNotesChecked(false);
    setNotes((current) => ({ ...current, [id]: value }));
  };

  const setFlowAnswer = (id: number, value: string) => {
    setFlowChecked(false);
    setFlow((current) => ({ ...current, [id]: value }));
  };

  const noteResult = (id: number) => {
    if (!notesChecked) return undefined;
    const item = UNIT_14_TEST_NOTES.find((entry) => entry.id === id);
    if (!item) return undefined;
    return matches(notes[id] ?? "", item.answers) ? "correct" : "wrong";
  };

  const dustPairOk = () => {
    const values = [norm(flow[10] ?? ""), norm(flow[11] ?? "")].filter(Boolean);
    if (values.length < 2) return false;
    const set = new Set(values);
    return set.has("dust") && set.has("cinders");
  };

  const flowResult = (id: number) => {
    if (!flowChecked) return undefined;
    if (id === 10 || id === 11) return dustPairOk() ? "correct" : "wrong";
    const item = UNIT_14_TEST_FLOW.find((entry) => entry.id === id);
    if (!item) return undefined;
    return matches(flow[id] ?? "", item.answers) ? "correct" : "wrong";
  };

  const gap = (id: number, source: "notes" | "flow", size: "sm" | "md" | "lg" = "md") => (
    <span className="cv-exam-slot">
      <span className="cv-exam-num">({id})</span>
      <input
        className={`cv-exam-gap cv-exam-gap-${size}`}
        aria-label={`Question ${id}`}
        value={(source === "notes" ? notes[id] : flow[id]) ?? ""}
        data-result={source === "notes" ? noteResult(id) : flowResult(id)}
        autoComplete="off"
        spellCheck={false}
        onChange={(event) =>
          source === "notes"
            ? setNote(id, event.target.value)
            : setFlowAnswer(id, event.target.value)
        }
      />
    </span>
  );

  const notesScore = notesChecked
    ? UNIT_14_TEST_NOTES.filter((item) => matches(notes[item.id] ?? "", item.answers)).length
    : null;

  const flowScore = flowChecked
    ? UNIT_14_TEST_FLOW.filter((item) => {
        if (item.id === 10 || item.id === 11) return dustPairOk();
        return matches(flow[item.id] ?? "", item.answers);
      }).length
    : null;

  const paragraphs = UNIT_14_READING_PASSAGE.split("\n\n");

  return (
    <section id={CV_U14.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">Academic Reading</h2>

      {/* Book p.75: GT tip floats right of the passage title/opening. */}
      <div className="cv-exam">
        <div className="cv-exam-paper cv-u14-passage" data-kind="reading">
          <aside className="cv-u14-tip-margin" aria-label="Test tip">
            <div className="cv-note" data-kind="tip">
              <p className="cv-note-title">Test tip</p>
              <p className="cv-body">
                This reading text is also good practice for General Training section 3.
              </p>
            </div>
          </aside>
          <h3 className="cv-u14-passage-title">{UNIT_14_READING_TITLE}</h3>
          <p className="cv-u14-byline">{UNIT_14_READING_BYLINE}</p>
          {paragraphs.map((paragraph, index) => (
            <p key={`p-${index}`} className="cv-body">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {/* Notes-completion tip sits above Questions 1–7. */}
      <aside className="cv-note" data-kind="tip" aria-label="Notes completion tip">
        <p className="cv-note-title">Test tip</p>
        <p className="cv-body">
          For notes completion items, make sure that you stick to the word limit. Do not write extra
          unnecessary words. Check you have copied the words correctly from the text.
        </p>
      </aside>

      <div className="cv-exam">
        <h3 className="cv-exam-qs">Questions 1–7</h3>
        <p className="cv-exam-rubric">
          Complete the notes using <strong>NO MORE THAN TWO WORDS</strong> from the text.
        </p>
        <div className="cv-exam-paper" data-kind="notes">
          <h3 className="cv-exam-form-title">The history of recycling in the UK</h3>

          <h4 className="cv-exam-section">Eighteenth-century Britain</h4>
          <ul className="cv-exam-bullets">
            <li>
              People recycled products such as
              <ul>
                <li>used {gap(1, "notes")}</li>
                <li>{gap(2, "notes", "lg")}</li>
                <li>anything made from {gap(3, "notes")}</li>
                <li>old cloth</li>
              </ul>
            </li>
            <li>The {gap(4, "notes")} business relied heavily on recycled materials.</li>
            <li>
              Recycling had two main advantages:
              <ul>
                <li>it provided necessary {gap(5, "notes", "lg")}</li>
                <li>it helped {gap(6, "notes")}</li>
              </ul>
            </li>
          </ul>

          <h4 className="cv-exam-section">Nineteenth-century Britain</h4>
          <ul className="cv-exam-bullets">
            <li>
              More refuse was created by an increase in the number of
              <ul>
                <li>i) big cities</li>
                <li>ii) inhabitants</li>
                <li>and</li>
                <li>iii) increasing {gap(7, "notes", "lg")}</li>
              </ul>
            </li>
          </ul>
        </div>

        {notesChecked && notesScore !== null ? (
          <p className="cv-exam-score" data-tone={notesScore === 7 ? "ok" : "warn"}>
            Score: <strong>{notesScore} / 7</strong>
          </p>
        ) : null}

        {notesShow ? (
          <ol className="cv-exam-key">
            {UNIT_14_TEST_NOTES.map((item) => (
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
        ) : null}

        <ExerciseActions
          letter="1–7"
          checked={notesChecked}
          show={notesShow}
          onToggleCheck={() => setNotesChecked((value) => !value)}
          onToggleShow={() => setNotesShow((value) => !value)}
        />
      </div>

      <div className="cv-exam">
        <h3 className="cv-exam-qs">Questions 8–13</h3>
        <p className="cv-exam-rubric">
          Complete the flowchart below using <strong>NO MORE THAN TWO WORDS</strong> from the text.
        </p>
        <div className="cv-u14-flow">
          <h3 className="cv-u14-flow-title">The processing of waste up until the 1900s</h3>

          {/* Book p.76: single horizontal flowchart, no outer paper border. */}
          <div className="cv-u14-flowchart" role="group" aria-label="Waste processing flowchart">
            <div className="cv-u14-fc-box cv-u14-fc-b1">
              <p className="cv-body">Waste collected by {gap(8, "flow", "sm")}</p>
            </div>
            <span className="cv-u14-fc-arrow cv-u14-fc-a1" aria-hidden="true" />

            <div className="cv-u14-fc-box cv-u14-fc-b2">
              <p className="cv-body">Waste taken to the {gap(9, "flow", "sm")}</p>
            </div>
            <span className="cv-u14-fc-arrow cv-u14-fc-a2" aria-hidden="true" />

            <div className="cv-u14-fc-box cv-u14-fc-b3">
              <p className="cv-body">Refuse checked for valuables</p>
            </div>
            <span className="cv-u14-fc-arrow cv-u14-fc-a3" aria-hidden="true" />
            <span className="cv-u14-fc-arrow-v cv-u14-fc-ad" aria-hidden="true" />
            <div className="cv-u14-fc-box cv-u14-fc-sold">
              <p className="cv-body">Sold to merchants</p>
            </div>

            <div className="cv-u14-fc-box cv-u14-fc-b4">
              <p className="cv-body">{gap(10, "flow", "sm")}</p>
              <p className="cv-body">and</p>
              <p className="cv-body">{gap(11, "flow", "sm")}</p>
              <p className="cv-body">left behind</p>
            </div>

            <div className="cv-u14-fc-or" aria-hidden="true">
              {/* Whole arm rotates together so the head cannot detach from the shaft. */}
              <span className="cv-u14-fc-or-arm cv-u14-fc-or-up" />
              <strong>or</strong>
              <span className="cv-u14-fc-or-arm cv-u14-fc-or-down" />
            </div>

            <div className="cv-u14-fc-box cv-u14-fc-b12">
              <p className="cv-body">Remains used in agriculture or as {gap(12, "flow", "sm")}</p>
            </div>
            <div className="cv-u14-fc-box cv-u14-fc-b13">
              <p className="cv-body">
                Remains disposed of on the ground or in the {gap(13, "flow", "sm")}
              </p>
            </div>
          </div>
        </div>

        {flowChecked && flowScore !== null ? (
          <p className="cv-exam-score" data-tone={flowScore === 6 ? "ok" : "warn"}>
            Score: <strong>{flowScore} / 6</strong>
            {flowScore < 6 ? " — 10 and 11 are dust / cinders in either order." : null}
          </p>
        ) : null}

        {flowShow ? (
          <ol className="cv-exam-key" start={8}>
            {UNIT_14_TEST_FLOW.map((item) => (
              <li key={item.id}>
                {item.id === 10 || item.id === 11
                  ? "dust / cinders (in either order)"
                  : item.answers[0]}
                {item.id !== 10 && item.id !== 11 && item.answers.length > 1 ? (
                  <span className="cv-exam-alt"> (also: {item.answers.slice(1).join(", ")})</span>
                ) : null}
              </li>
            ))}
          </ol>
        ) : null}

        <ExerciseActions
          letter="8–13"
          checked={flowChecked}
          show={flowShow}
          onToggleCheck={() => setFlowChecked((value) => !value)}
          onToggleShow={() => setFlowShow((value) => !value)}
        />
      </div>

      <h3 className="cv-exam-qs">Question 14</h3>
      <p className="cv-exam-rubric">Choose the correct answer A, B, C or D.</p>
      <McqExercise
        letter="14"
        instruction="Choose the correct answer A, B, C or D."
        hideHeader
        start={14}
        items={UNIT_14_TEST_MCQ.map((item, index) => ({
          id: `u14-mcq-${index + 14}`,
          prompt: item.prompt,
          options: item.options.map((option) => ({
            id: option.letter,
            label: option.text,
          })),
          answers: item.answers,
        }))}
      />
    </section>
  );
}
