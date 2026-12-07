"use client";

import { useState } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U17 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import {
  UNIT_17_GT_BULLETS,
  UNIT_17_GT_MODEL,
  UNIT_17_GT_SITUATION,
  UNIT_17_GT_TIP,
  UNIT_17_GT_WORD_COUNT,
  UNIT_17_TASK2_MODEL,
  UNIT_17_TASK2_PROMPT,
  UNIT_17_TASK2_TIP,
  UNIT_17_TASK2_WORD_COUNT,
} from "./unit-17-content";

const GT_TARGET = 150;
const TASK2_TARGET = 250;

function countWords(text: string) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

/** Unit 17 · Test practice — GT Writing Task 1 + Academic Writing Task 2 (book p. 93). */
export function Unit17Test() {
  const [showGt, setShowGt] = useState(false);
  const [showTask2, setShowTask2] = useState(false);
  const [gtDraft, setGtDraft] = useCvPersistedState("unit-17-test:gt", "Dear Mr Smith\n\n");
  const [task2Draft, setTask2Draft] = useCvPersistedState("unit-17-test:task2", "");
  const gtWords = countWords(gtDraft);
  const task2Words = countWords(task2Draft);

  return (
    <section id={CV_U17.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">General Training Writing Task 1</h2>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <p className="cv-exam-rubric">You should spend about 20 minutes on this task.</p>
          <p className="cv-body">{UNIT_17_GT_SITUATION}</p>
          <p className="cv-body">Write a letter to your employer. In the letter</p>
          <ul className="cv-list">
            {UNIT_17_GT_BULLETS.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
          <p className="cv-exam-rubric">
            You should write at least 150 words.
            <br />
            You do <strong>NOT</strong> need to write any addresses.
            <br />
            Begin your letter as follows:
          </p>
          <p className="cv-body">
            <em>Dear Mr Smith</em>
          </p>
        </div>
        <aside className="cv-spread-margin" aria-label="GT Writing test tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">{UNIT_17_GT_TIP}</p>
          </div>
        </aside>
      </div>

      <div className="cv-writing-frame">
        <textarea
          className="cv-notes cv-writing"
          rows={14}
          aria-label="GT Writing Task 1 letter"
          aria-describedby="cv-u17-gt-count"
          value={gtDraft}
          onChange={(event) => setGtDraft(event.target.value)}
        />
        <p
          id="cv-u17-gt-count"
          className="cv-writing-count"
          data-met={gtWords >= GT_TARGET ? "true" : undefined}
          aria-live="polite"
        >
          {`${gtWords}/${GT_TARGET} words`}
        </p>
      </div>

      {showGt && (
        <div className="cv-model">
          <p className="cv-note-title">Model answer</p>
          {UNIT_17_GT_MODEL.split("\n\n").map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="cv-body">
              {paragraph}
            </p>
          ))}
          <p className="cv-muted-hint">[{UNIT_17_GT_WORD_COUNT} words]</p>
        </div>
      )}
      <ExerciseActions
        letter="GT Writing"
        checked={false}
        show={showGt}
        hideCheck
        onToggleCheck={() => undefined}
        onToggleShow={() => setShowGt((value) => !value)}
      />

      <h2 className="cv-exam-head">Academic Writing Task 2</h2>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <p className="cv-exam-rubric">You should spend about 40 minutes on this task.</p>
          <p className="cv-body">
            Present a written argument or case to an educated reader with no specialist knowledge of
            the following topic.
          </p>
          {UNIT_17_TASK2_PROMPT.split("\n\n").map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="cv-body">
              <strong>{paragraph}</strong>
            </p>
          ))}
          <p className="cv-body">
            You should use your own ideas, knowledge and experience and support your arguments with
            examples and relevant evidence.
          </p>
          <p className="cv-exam-rubric">Write at least 250 words.</p>
        </div>
        <aside className="cv-spread-margin" aria-label="Task 2 writing tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">{UNIT_17_TASK2_TIP}</p>
          </div>
        </aside>
      </div>

      <div className="cv-writing-frame">
        <textarea
          className="cv-notes cv-writing"
          rows={16}
          aria-label="Academic Writing Task 2 essay"
          aria-describedby="cv-u17-task2-count"
          placeholder="Write your essay…"
          value={task2Draft}
          onChange={(event) => setTask2Draft(event.target.value)}
        />
        <p
          id="cv-u17-task2-count"
          className="cv-writing-count"
          data-met={task2Words >= TASK2_TARGET ? "true" : undefined}
          aria-live="polite"
        >
          {`${task2Words}/${TASK2_TARGET} words`}
        </p>
      </div>

      {showTask2 && (
        <div className="cv-model">
          <p className="cv-note-title">Model answer</p>
          {UNIT_17_TASK2_MODEL.split("\n\n").map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="cv-body">
              {paragraph}
            </p>
          ))}
          <p className="cv-muted-hint">[{UNIT_17_TASK2_WORD_COUNT} words]</p>
        </div>
      )}
      <ExerciseActions
        letter="Task 2"
        checked={false}
        show={showTask2}
        hideCheck
        onToggleCheck={() => undefined}
        onToggleShow={() => setShowTask2((value) => !value)}
      />
    </section>
  );
}
