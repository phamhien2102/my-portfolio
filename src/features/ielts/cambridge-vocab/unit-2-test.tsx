"use client";

import { useState } from "react";

import { CV_U2 } from "./data";
import { ExerciseActions } from "./exercise-actions";
import { SpeakingRecorder } from "./speaking-recorder";
import {
  UNIT_2_SPEAKING_CARD,
  UNIT_2_WRITING_AD,
  UNIT_2_WRITING_BULLETS,
  UNIT_2_WRITING_MODEL,
} from "./unit-2-content";

/** Unit 2 · Test practice — Speaking Part 2 + GT Writing Task 1. */
export function Unit2Test() {
  const [showModel, setShowModel] = useState(false);

  return (
    <section id={CV_U2.test} className="chapter">
      <p className="lead">
        <span className="cv-wash">Test practice</span>
      </p>

      <h2 className="cv-exam-head">Speaking Part 2</h2>

      {/* Book: Test tip sits in the right margin beside the cue card. */}
      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <div className="cv-cue-card">
            <p className="cv-cue-title">{UNIT_2_SPEAKING_CARD.title}</p>
            <p className="cv-body">
              <strong>You should say:</strong>
            </p>
            <ul className="cv-list">
              {UNIT_2_SPEAKING_CARD.prompts.map((prompt) => (
                <li key={prompt}>{prompt}</li>
              ))}
            </ul>
            <p className="cv-body">
              <strong>
                You will have to talk about the topic for 1–2 minutes. You have one minute to think
                about what you are going to say. You can make notes if you wish.
              </strong>
            </p>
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
            persistKey="unit-2-test:part2"
          />
        </div>
        <aside className="cv-spread-margin" aria-label="Speaking test tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">
              Answer the question as fully as possible. Time yourself to see if you can talk for two
              minutes. Remember that you will be given up to one minute to prepare for this part of
              the test. You can make notes if you want, but you don&apos;t have to. Use the prompts
              on the card to give you ideas and help you plan your answer.
            </p>
          </div>
        </aside>
      </div>

      <h2 className="cv-exam-head">General Training Writing Task 1</h2>

      {/* Book: Test tip sits beside the advertisement prompt. */}
      <div className="cv-spread cv-spread-note">
        <div className="cv-spread-main">
          <p className="cv-exam-rubric">You should spend about 20 minutes on this task.</p>

          <blockquote className="cv-ad">
            <p className="cv-body">{UNIT_2_WRITING_AD}</p>
            <p className="cv-body">
              Apply in writing to: <em>Memory Course organisers</em>
            </p>
          </blockquote>
        </div>
        <aside className="cv-spread-margin" aria-label="Writing test tip">
          <div className="cv-note" data-kind="tip">
            <p className="cv-note-title">Test tip</p>
            <p className="cv-body">
              Make sure that you address all the points in the question. Organise your ideas before
              you start to write and when you have finished, check your spelling and the number of
              words you have used.
            </p>
          </div>
        </aside>
      </div>

      <p className="cv-body">
        You see the above advertisement for a course designed to help improve your memory. Write a
        letter to the organisers of the course. In the letter
      </p>
      <ul className="cv-list">
        {UNIT_2_WRITING_BULLETS.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      <p className="cv-exam-rubric">
        You should write at least 150 words. You do not need to write any addresses. You should
        begin your letter <strong>Dear Sir or Madam</strong>
      </p>

      <textarea
        className="cv-notes cv-writing"
        rows={12}
        aria-label="GT Writing Task 1 letter"
        defaultValue={"Dear Sir or Madam\n\n"}
      />

      {showModel && (
        <div className="cv-model">
          <p className="cv-note-title">Model answer</p>
          {UNIT_2_WRITING_MODEL.split("\n\n").map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="cv-body">
              {paragraph}
            </p>
          ))}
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
