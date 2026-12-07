"use client";

import { useState } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U18 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import {
  UNIT_18_WRITING_MODEL,
  UNIT_18_WRITING_PROMPT,
  UNIT_18_WRITING_TIP_1,
  UNIT_18_WRITING_TIP_2,
  UNIT_18_WRITING_WORD_COUNT,
} from "./unit-18-content";

const WORD_TARGET = 250;

function countWords(text: string) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

/** Unit 18 · Test practice — GT Writing Task 2 (book p. 97). */
export function Unit18Test() {
  const [showModel, setShowModel] = useState(false);
  const [draft, setDraft] = useCvPersistedState("unit-18-test:writing", "");
  const words = countWords(draft);
  const met = words >= WORD_TARGET;

  return (
    <section id={CV_U18.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">General Training Writing Task 2</h2>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <p className="cv-exam-rubric">You should spend about 40 minutes on this task.</p>
          <p className="cv-body">Write about the following topic.</p>
          <p className="cv-exam-topic">{UNIT_18_WRITING_PROMPT}</p>
          <p className="cv-body">
            Give reasons for your answer and include any relevant examples from your experience.
          </p>
          <p className="cv-exam-rubric">You should write at least 250 words.</p>
        </div>
        <aside className="cv-spread-margin cv-u18-tip-stack" aria-label="Writing test tips">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">{UNIT_18_WRITING_TIP_1}</p>
          </div>
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">{UNIT_18_WRITING_TIP_2}</p>
          </div>
        </aside>
      </div>

      <div className="cv-writing-frame">
        <textarea
          className="cv-notes cv-writing"
          rows={18}
          aria-label="General Training Writing Task 2 essay"
          aria-describedby="cv-u18-writing-count"
          placeholder="Write your essay…"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <p
          id="cv-u18-writing-count"
          className="cv-writing-count"
          data-met={met ? "true" : undefined}
          aria-live="polite"
        >
          {`${words}/${WORD_TARGET} words`}
        </p>
      </div>

      {showModel && (
        <div className="cv-model">
          <p className="cv-note-title">Model answer</p>
          {UNIT_18_WRITING_MODEL.split("\n\n").map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="cv-body">
              {paragraph}
            </p>
          ))}
          <p className="cv-muted-hint">[{UNIT_18_WRITING_WORD_COUNT} words]</p>
        </div>
      )}
      <ExerciseActions
        letter="Writing"
        checked={false}
        show={showModel}
        hideCheck
        onToggleCheck={() => undefined}
        onToggleShow={() => setShowModel((value) => !value)}
      />
    </section>
  );
}
