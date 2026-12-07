"use client";

import { useState } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U13 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { GdpGrowthFigure } from "./exercise-figure";
import { UNIT_13_WRITING_MODEL, UNIT_13_WRITING_PROMPT } from "./unit-13-content";

const WORD_TARGET = 150;

function countWords(text: string) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

/** Unit 13 · Test practice — Academic Writing Task 1 (book p. 71). */
export function Unit13Test() {
  const [showModel, setShowModel] = useState(false);
  const [draft, setDraft] = useCvPersistedState("unit-13-test:writing", "");
  const words = countWords(draft);
  const met = words >= WORD_TARGET;

  return (
    <section id={CV_U13.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">Academic Writing Task 1</h2>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <p className="cv-exam-rubric">You should spend about 20 minutes on this task.</p>
          <p className="cv-body">{UNIT_13_WRITING_PROMPT}</p>
          <p className="cv-body">
            Write a report for a university lecturer describing the information below.
          </p>
          <p className="cv-exam-rubric">Write at least 150 words.</p>
        </div>
        <aside className="cv-spread-margin" aria-label="Writing test tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">
              Don&apos;t copy information from the question paper, use your own words. Make sure
              that you describe the most important information and that your figures are accurate.
              Check your spelling when you have finished and make sure you have written at least 150
              words. Study the information in unit 23 before you begin.
            </p>
          </div>
        </aside>
      </div>

      <div className="cv-u13-gdp-wrap">
        <GdpGrowthFigure />
        <p className="cv-body cv-u13-gdp-key">
          <strong>Key</strong>
          <br />
          Globalisers = developing countries adopting a global approach to business.
          <br />
          Non-globalisers = developing countries adopting a non-global approach to business.
        </p>
      </div>

      <div className="cv-writing-frame">
        <textarea
          className="cv-notes cv-writing"
          rows={14}
          aria-label="Academic Writing Task 1 report"
          aria-describedby="cv-u13-writing-count"
          placeholder="Write your report…"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <p
          id="cv-u13-writing-count"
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
          {UNIT_13_WRITING_MODEL.split("\n\n").map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="cv-body">
              {paragraph}
            </p>
          ))}
          <p className="cv-muted-hint">[211 words]</p>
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
