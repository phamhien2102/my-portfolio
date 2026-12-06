"use client";

import { CV_U12 } from "./data";
import { SpeakingPromptList, SpeakingRecorder } from "./speaking-recorder";
import {
  UNIT_12_SPEAKING_CARD,
  UNIT_12_SPEAKING_PART1,
  UNIT_12_SPEAKING_PART3,
} from "./unit-12-content";

/** Unit 12 · Test practice — Speaking Parts 1–3 (book p. 67). */
export function Unit12Test() {
  return (
    <section id={CV_U12.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">Speaking Test</h2>

      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <h3 className="cv-exam-qs">Part 1 (4–5 minutes)</h3>
          <SpeakingPromptList
            letter="Part 1"
            persistScope="unit-12-test:part1"
            prompts={UNIT_12_SPEAKING_PART1}
          />
        </div>
        <aside className="cv-spread-margin" aria-label="Speaking test tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">
              Ask a friend to help you practise. Stick to the time limit and record your interview.
              Give as much information as you can for each answer.
            </p>
          </div>
        </aside>
      </div>

      <div className="cv-exercise">
        <h3 className="cv-exam-qs">Part 2 (3–4 minutes)</h3>
        <p className="cv-exam-rubric">
          In this part of the test you are going to talk about a topic for about 2 minutes. Here is
          a card with some questions on it. You have about one minute to prepare and you can make
          notes if you wish.
        </p>
        <div className="cv-cue-card">
          <p className="cv-cue-title">{UNIT_12_SPEAKING_CARD.title}</p>
          <p className="cv-body">
            <strong>You should say</strong>
          </p>
          <ul className="cv-list">
            {UNIT_12_SPEAKING_CARD.prompts.slice(0, 3).map((prompt) => (
              <li key={prompt}>{prompt}</li>
            ))}
          </ul>
          <p className="cv-body">{UNIT_12_SPEAKING_CARD.prompts[3]}</p>
        </div>
        <textarea
          className="cv-notes"
          rows={5}
          aria-label="Speaking Part 2 notes"
          placeholder="Notes…"
        />
        <SpeakingRecorder
          label="Speaking Part 2 · your talk"
          hint="Record your 1–2 minute answer, then play it back"
          persistKey="unit-12-test:part2"
        />
      </div>

      <div className="cv-exercise">
        <h3 className="cv-exam-qs">Part 3 (4–5 minutes)</h3>
        <SpeakingPromptList
          letter="Part 3"
          persistScope="unit-12-test:part3"
          prompts={UNIT_12_SPEAKING_PART3}
        />
      </div>
    </section>
  );
}
