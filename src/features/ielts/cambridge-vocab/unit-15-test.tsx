"use client";

import { useState } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U15 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { AluminiumFlowFigure } from "./exercise-figure";
import {
  UNIT_15_WRITING_MODEL,
  UNIT_15_WRITING_TIP,
  UNIT_15_WRITING_WORD_COUNT,
} from "./unit-15-content";

const WORD_TARGET = 150;

function countWords(text: string) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

/** Unit 15 · Test practice — Academic Writing Task 1 process (book p. 81). */
export function Unit15Test() {
  const [showModel, setShowModel] = useState(false);
  const [draft, setDraft] = useCvPersistedState("unit-15-test:writing", "");
  const words = countWords(draft);
  const met = words >= WORD_TARGET;

  return (
    <section id={CV_U15.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">Academic Writing Task 1</h2>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <p className="cv-exam-rubric">You should spend about 20 minutes on this task.</p>
          <p className="cv-body">
            Write a report for a university lecturer describing the information below.
          </p>
          <p className="cv-exam-rubric">Write at least 150 words.</p>
        </div>
        <aside className="cv-spread-margin" aria-label="Writing test tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">{UNIT_15_WRITING_TIP}</p>
          </div>
        </aside>
      </div>

      <div className="cv-u15-flow-wrap">
        <AluminiumFlowFigure />
      </div>

      <div className="cv-writing-frame">
        <textarea
          className="cv-notes cv-writing"
          rows={14}
          aria-label="Academic Writing Task 1 report"
          aria-describedby="cv-u15-writing-count"
          placeholder="Write your report…"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <p
          id="cv-u15-writing-count"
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
          {UNIT_15_WRITING_MODEL.split("\n\n").map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="cv-body">
              {paragraph}
            </p>
          ))}
          <p className="cv-muted-hint">[{UNIT_15_WRITING_WORD_COUNT} words]</p>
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
