"use client";

import { useState } from "react";

import { useCvPersistedState } from "./answers-store";
import { CV_U19 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import {
  UNIT_19_WRITING_MODEL,
  UNIT_19_WRITING_PROMPT,
  UNIT_19_WRITING_TIP,
  UNIT_19_WRITING_WORD_COUNT,
} from "./unit-19-content";

const WORD_TARGET = 250;

function countWords(text: string) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

/** Unit 19 · Test practice — Academic Writing Task 2 (book p. 101). */
export function Unit19Test() {
  const [showModel, setShowModel] = useState(false);
  const [draft, setDraft] = useCvPersistedState("unit-19-test:writing", "");
  const words = countWords(draft);

  return (
    <section id={CV_U19.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">Academic Writing Task 2</h2>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <p className="cv-exam-rubric">You should spend about 40 minutes on this task.</p>
          <p className="cv-body">
            <strong>
              Present a written argument or case to an educated reader with no specialist knowledge
              of the following topic.
            </strong>
          </p>
          {UNIT_19_WRITING_PROMPT.split("\n\n").map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="cv-body">
              {paragraph}
            </p>
          ))}
          <p className="cv-body">
            <strong>
              You should use your own ideas, knowledge and experience and support your arguments
              with examples and relevant evidence.
            </strong>
          </p>
          <p className="cv-exam-rubric">Write at least 250 words.</p>
        </div>
        <aside className="cv-spread-margin" aria-label="Writing test tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">{UNIT_19_WRITING_TIP}</p>
          </div>
        </aside>
      </div>

      <div className="cv-writing-frame">
        <textarea
          className="cv-notes cv-writing"
          rows={18}
          aria-label="Academic Writing Task 2 essay"
          aria-describedby="cv-u19-writing-count"
          placeholder="Write your essay…"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <p
          id="cv-u19-writing-count"
          className="cv-writing-count"
          data-met={words >= WORD_TARGET ? "true" : undefined}
          aria-live="polite"
        >
          {`${words}/${WORD_TARGET} words`}
        </p>
      </div>

      {showModel && (
        <div className="cv-model">
          <p className="cv-note-title">Model answer</p>
          {UNIT_19_WRITING_MODEL.split("\n\n").map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="cv-body">
              {paragraph}
            </p>
          ))}
          <p className="cv-muted-hint">[{UNIT_19_WRITING_WORD_COUNT} words]</p>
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
