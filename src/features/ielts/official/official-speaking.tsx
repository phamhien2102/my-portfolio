"use client";

import { useEffect, useRef, useState } from "react";

import { MarkableScope, MarkableText } from "../mock/highlights";
import type { Highlight } from "../mock/run";
import { clock, useNow, usePersisted } from "../mock/store";
import type { OfficialSpeaking as SpeakingData } from "./types";

const EMPTY_HL: Highlight[] = [];

export interface SpeakingProgressState {
  done: boolean;
  checks: boolean[];
}

export const EMPTY_SPEAKING_STATE: SpeakingProgressState = {
  done: false,
  checks: [false, false, false, false],
};

export function speakingStateKey(slug: string): string {
  return `ielts.official.speaking.${slug}.state`;
}

function PartTimer({ seconds, label }: { seconds: number; label: string }) {
  const now = useNow();
  const [endsAt, setEndsAt] = useState(0);
  const left = endsAt ? endsAt - now : seconds * 1000;
  const running = endsAt > 0 && left > 0;
  return (
    <div className="mx-timer">
      <span className={`mx-clock${endsAt && left <= 0 ? "is-low" : ""}`}>
        {clock(Math.max(0, left))}
      </span>
      <button
        type="button"
        className="mx-btn"
        onClick={() => setEndsAt(running ? 0 : Date.now() + seconds * 1000)}
      >
        {running ? "Stop" : `Start ${label}`}
      </button>
    </div>
  );
}

function Recorder({ name }: { name: string }) {
  const [state, setState] = useState<"idle" | "recording" | "ready" | "blocked">("idle");
  const [url, setUrl] = useState("");
  const rec = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);

  useEffect(() => () => rec.current?.stream.getTracks().forEach((t) => t.stop()), []);

  async function start() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(stream);
      chunks.current = [];
      r.ondataavailable = (e) => chunks.current.push(e.data);
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        setUrl((old) => {
          if (old) URL.revokeObjectURL(old);
          return URL.createObjectURL(
            new Blob(chunks.current, { type: r.mimeType || "audio/webm" }),
          );
        });
        setState("ready");
      };
      rec.current = r;
      r.start();
      setState("recording");
    } catch {
      setState("blocked");
    }
  }

  return (
    <div className="mx-recorder">
      {state !== "recording" ? (
        <button type="button" className="mx-btn" onClick={start}>
          {state === "ready" ? "Record again" : "Record myself"}
        </button>
      ) : (
        <button type="button" className="mx-btn primary" onClick={() => rec.current?.stop()}>
          Stop recording
        </button>
      )}
      {state === "recording" && <span className="mx-rec">● recording</span>}
      {state === "blocked" && (
        <span className="mx-note">The microphone is blocked or not available here.</span>
      )}
      {state === "ready" && url && (
        <>
          <audio controls src={url} />
          <a href={url} download={`${name}.webm`}>
            Download
          </a>
        </>
      )}
    </div>
  );
}

export function OfficialSpeakingTest({
  slug,
  title,
  test,
}: {
  slug: string;
  title?: string;
  test: SpeakingData;
}) {
  const [highlights, setHighlights] = usePersisted<Highlight[]>(
    `ielts.official.speaking.${slug}.hl`,
    EMPTY_HL,
  );
  const [progress, setProgress] = usePersisted<SpeakingProgressState>(
    speakingStateKey(slug),
    EMPTY_SPEAKING_STATE,
  );
  const [partFilter, setPartFilter] = useState<"all" | 1 | 2 | 3>("all");

  return (
    <MarkableScope
      chapterId={title ? `${title} · Speaking` : `Speaking · ${slug}`}
      highlights={highlights}
      onChange={(next) => setHighlights(() => next)}
    >
      <div className="mx-speaking">
        <section className="mx-card">
          <h2>How to take this Speaking test</h2>
          <ul>
            <li>Speak out loud as if an examiner were across the table (11–14 minutes total).</li>
            <li>
              Part 1: 2–3 natural sentences per question. Part 2: 1 minute to make notes, then speak
              for 1–2 minutes uninterrupted. Part 3: develop abstract arguments with reasons and
              examples.
            </li>
            <li>
              Record each part right in your browser, play it back, and self-check at the end.
            </li>
            <li>
              Select any words in questions or the cue card to bold-highlight in colour, save to
              Flashcards, or add a Note.
            </li>
          </ul>
          <div className="of-speaking-filter" role="tablist" aria-label="Speaking practice part">
            {(
              [
                ["all", "All parts (1–3)"],
                [1, "Part 1 · Interview"],
                [2, "Part 2 · Cue card"],
                [3, "Part 3 · Discussion"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={String(id)}
                type="button"
                role="tab"
                className="mx-tool"
                aria-selected={partFilter === id}
                onClick={() => setPartFilter(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </section>

        {(partFilter === "all" || partFilter === 1) && (
          <section className="mx-card">
            <h2>Part 1 · Introduction and interview (4–5 minutes)</h2>
            {test.part1.map((t, ti) => (
              <div key={t.topic} className="mx-topic">
                <h3>
                  <MarkableText scope={`sp:p1:${ti}:topic`} text={t.topic} />
                </h3>
                <ol>
                  {t.questions.map((q, qi) => (
                    <li key={q}>
                      <MarkableText scope={`sp:p1:${ti}:q:${qi}`} text={q} />
                    </li>
                  ))}
                </ol>
              </div>
            ))}
            <Recorder name={`${slug}-speaking-part-1`} />
          </section>
        )}

        {(partFilter === "all" || partFilter === 2) && (
          <section className="mx-card">
            <h2>Part 2 · Individual long turn (3–4 minutes)</h2>
            <div className="mx-cue">
              <p>
                <b>
                  <MarkableText scope="sp:p2:cue" text={test.part2.cue} />
                </b>
              </p>
              <p>You should say:</p>
              <ul>
                {test.part2.bullets.map((b, bi) => (
                  <li key={b}>
                    <MarkableText scope={`sp:p2:b:${bi}`} text={b} />
                  </li>
                ))}
              </ul>
              {test.part2.followUp && (
                <p>
                  <MarkableText scope="sp:p2:follow" text={test.part2.followUp} />
                </p>
              )}
            </div>
            <div className="mx-two">
              <div>
                <h4>Prepare (1 minute)</h4>
                <PartTimer seconds={60} label="1-min prep" />
              </div>
              <div>
                <h4>Speak (1 to 2 minutes)</h4>
                <PartTimer seconds={120} label="2-min turn" />
              </div>
            </div>
            <Recorder name={`${slug}-speaking-part-2`} />
          </section>
        )}

        {(partFilter === "all" || partFilter === 3) && (
          <section className="mx-card">
            <h2>Part 3 · Two-way discussion (4–5 minutes)</h2>
            {test.part3.map((t, ti) => (
              <div key={t.topic} className="mx-topic">
                <h3>
                  <MarkableText scope={`sp:p3:${ti}:topic`} text={t.topic} />
                </h3>
                <ol>
                  {t.questions.map((q, qi) => (
                    <li key={q}>
                      <MarkableText scope={`sp:p3:${ti}:q:${qi}`} text={q} />
                    </li>
                  ))}
                </ol>
              </div>
            ))}
            <Recorder name={`${slug}-speaking-part-3`} />
          </section>
        )}

        <section className="mx-card">
          <h2>Self-assessment criteria</h2>
          <ul className="mx-check">
            {[
              "Fluency & Coherence: I spoke at length without long hesitation and linked ideas naturally.",
              "Lexical Resource: I paraphrased effectively and used natural collocations instead of repeating basic words.",
              "Grammatical Range & Accuracy: I mixed simple and complex structures with clear tense control.",
              "Pronunciation: My word stress, sentence rhythm and intonation stayed clear throughout.",
            ].map((t, ci) => (
              <li key={t}>
                <label>
                  <input
                    type="checkbox"
                    checked={Boolean(progress.checks[ci])}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      setProgress((prev) => {
                        const nextChecks = [0, 1, 2, 3].map((idx) =>
                          idx === ci ? checked : Boolean(prev.checks[idx]),
                        );
                        return { ...prev, checks: nextChecks };
                      });
                    }}
                  />{" "}
                  {t}
                </label>
              </li>
            ))}
          </ul>
          <div className="of-speaking-complete">
            <button
              type="button"
              className={progress.done ? "mx-btn of-speaking-done-btn" : "mx-btn primary"}
              data-testid="of-speaking-complete-btn"
              onClick={() => setProgress((prev) => ({ ...prev, done: !prev.done }))}
            >
              {progress.done
                ? "✓ Speaking completed (click to undo)"
                : "Mark Speaking as completed ✓"}
            </button>
          </div>
        </section>
      </div>
    </MarkableScope>
  );
}
