"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { Countdown, ExamTools, Intro, ReviewDialog, SIZES, Stat, useUi } from "../mock/exam-parts";
import { MarkableScope, MarkableText } from "../mock/highlights";
import { EMPTY_RUN, startRun, type Highlight } from "../mock/run";
import { clock, useNow, usePersisted } from "../mock/store";
import { markSections } from "./marking";
import { OfficialQuestionGroup } from "./question-groups";
import { numbersOfGroup, type OfficialListening as ListeningData } from "./types";

const RATES = [0.75, 0.9, 1, 1.1, 1.25, 1.5];

const RULES = [
  "4 parts, 40 questions: roughly 30 minutes of audio plus check time (40 minutes total).",
  "In real exam conditions, play the recording from start to finish once without pausing.",
  "Spelling counts; capital letters do not. Respect the word limit in every section.",
  "Select any words in questions or transcripts to bold-highlight in colour, save to Flashcards, or add a Note.",
];

function fmtSec(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function AudioPlayerBar({
  src,
  parts,
  onSelectPart,
}: {
  src: string;
  parts: ListeningData["parts"];
  onSelectPart?: (idx: number) => void;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [rate, setRate] = useState(1);

  const seek = (to: number) => {
    const el = audioRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(duration || Infinity, to));
    el.currentTime = clamped;
    setTime(clamped);
  };

  const jumpToPart = (idx: number, sec: number) => {
    onSelectPart?.(idx);
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = sec;
    setTime(sec);
    void el.play();
  };

  return (
    <div className="of-audio-bar" role="region" aria-label="Listening audio player">
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onDurationChange={(e) => setDuration(e.currentTarget.duration)}
      />
      <div className="of-audio-controls">
        <button
          type="button"
          className="mx-tool"
          aria-label="Back 10 seconds"
          onClick={() => seek(time - 10)}
        >
          −10s
        </button>
        <button
          type="button"
          className="mx-btn primary"
          onClick={() => (playing ? audioRef.current?.pause() : void audioRef.current?.play())}
        >
          {playing ? "Pause ❚❚" : "Play audio ▶"}
        </button>
        <button
          type="button"
          className="mx-tool"
          aria-label="Forward 10 seconds"
          onClick={() => seek(time + 10)}
        >
          +10s
        </button>
      </div>

      <input
        type="range"
        className="of-audio-seek"
        aria-label="Audio progress"
        min={0}
        max={duration > 0 ? duration : 0}
        step={0.5}
        value={Math.min(time, duration || 0)}
        disabled={!duration}
        onChange={(e) => seek(Number(e.target.value))}
      />

      <span className="of-audio-time">
        {fmtSec(time)} / {fmtSec(duration)}
      </span>

      <select
        className="mx-select"
        aria-label="Playback speed"
        value={rate}
        onChange={(e) => {
          const next = Number(e.target.value);
          setRate(next);
          if (audioRef.current) audioRef.current.playbackRate = next;
        }}
      >
        {RATES.map((r) => (
          <option key={r} value={r}>
            {r}×
          </option>
        ))}
      </select>

      <div className="of-audio-jumps">
        <span>Jump:</span>
        {parts.map((p, i) => (
          <button
            key={p.part}
            type="button"
            className="mx-tool"
            title={`Seek to Part ${p.part} (${fmtSec(p.audioStartSec)})`}
            onClick={() => jumpToPart(i, p.audioStartSec)}
          >
            P{p.part}
          </button>
        ))}
      </div>
    </div>
  );
}

export function OfficialListeningTest({
  slug,
  title,
  test,
}: {
  slug: string;
  title: string;
  test: ListeningData;
}) {
  const [run, setRun] = usePersisted(`ielts.official.listening.${slug}`, EMPTY_RUN);
  const [ui] = useUi();
  const now = useNow();
  const [tab, setTab] = useState(0);
  const [current, setCurrent] = useState(1);
  const [reviewing, setReviewing] = useState(false);

  const partOf = useMemo(() => {
    const map = new Map<number, number>();
    test.parts.forEach((p, pi) => {
      for (const g of p.groups) {
        for (const n of numbersOfGroup(g)) map.set(n, pi);
      }
    });
    return map;
  }, [test]);

  const total = partOf.size;
  const flags = run.flags ?? [];
  const highlights = run.highlights ?? [];
  const setHighlights = (next: Highlight[]) => setRun((r) => ({ ...r, highlights: next }));

  const finish = () => {
    setReviewing(false);
    setRun((r) => ({ ...r, phase: "done", finishedAt: Date.now() }));
  };

  const timeUp = run.phase === "running" && run.timed && now > 0 && now >= run.endsAt;
  useEffect(() => {
    if (timeUp) setRun((r) => ({ ...r, phase: "done", finishedAt: Date.now() }));
  }, [timeUp, setRun]);

  const marked = useMemo(
    () => (run.phase === "done" ? markSections(test.parts, run.answers, "listening") : null),
    [run.phase, run.answers, test],
  );

  const onAnswer = (n: number, value: string) =>
    setRun((r) => ({ ...r, answers: { ...r.answers, [n]: value } }));
  const onAnswers = (patch: Record<number, string>) =>
    setRun((r) => ({ ...r, answers: { ...r.answers, ...patch } }));
  const onFlag = (n: number) =>
    setRun((r) => {
      const f = r.flags ?? [];
      return { ...r, flags: f.includes(n) ? f.filter((x) => x !== n) : [...f, n] };
    });

  if (run.phase === "intro") {
    return (
      <Intro
        title={`${title} · Listening`}
        minutes={test.durationMinutes}
        rules={RULES}
        onStart={(timed) => setRun(() => startRun(timed, test.durationMinutes))}
      />
    );
  }

  if (run.phase === "done" && marked) {
    const used = run.finishedAt && run.startedAt ? run.finishedAt - run.startedAt : 0;
    return (
      <MarkableScope
        chapterId={`${title} · Listening`}
        highlights={highlights}
        onChange={setHighlights}
      >
        <section className="mx-card" data-testid="mx-result">
          <h2>Listening result</h2>
          <div className="mx-stats">
            <Stat label="Raw score" value={`${marked.raw} / ${marked.total}`} />
            <Stat label="Band" value={marked.band.toFixed(1)} />
            {used > 0 && <Stat label="Time used" value={clock(used)} />}
            {test.parts.map((p, i) => {
              const rows = marked.rows.filter((r) => r.section === i);
              return (
                <Stat
                  key={p.part}
                  label={`Part ${p.part}`}
                  value={`${rows.filter((r) => r.correct).length} / ${rows.length}`}
                />
              );
            })}
          </div>

          <AudioPlayerBar src={test.audioSrc} parts={test.parts} />

          <div className="mx-table-wrap">
            <table className="mx-review">
              <thead>
                <tr>
                  <th>Q</th>
                  <th>Your answer</th>
                  <th>Official key</th>
                  <th>Evidence in recording</th>
                </tr>
              </thead>
              <tbody>
                {marked.rows.map((r) => (
                  <tr key={r.n} className={r.correct ? "is-right" : "is-wrong"}>
                    <td>
                      <b>{r.n}</b>{" "}
                      <span aria-label={r.correct ? "correct" : "wrong"}>
                        {r.correct ? "✓" : "✗"}
                      </span>
                    </td>
                    <td>{r.given || <i>no answer</i>}</td>
                    <td>{r.expected}</td>
                    <td>
                      <MarkableText scope={`l-why:${r.n}`} text={r.why} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="of-transcript">
            <h3>Audioscripts</h3>
            {test.parts.map((p) => (
              <details key={p.part}>
                <summary>
                  Part {p.part} · {p.title}
                </summary>
                <div className="of-transcript-lines">
                  {p.transcript.map((line, li) => (
                    <p key={li}>
                      {line.speaker && <span className="of-speaker">{line.speaker}:</span>}
                      <MarkableText scope={`l-tr:${p.part}:${li}`} text={line.text} />
                    </p>
                  ))}
                </div>
              </details>
            ))}
          </div>

          <button type="button" className="mx-btn" onClick={() => setRun(() => EMPTY_RUN)}>
            Take it again
          </button>
        </section>
      </MarkableScope>
    );
  }

  const part = test.parts[tab];
  const answered = Object.values(run.answers).filter((v) => v.trim()).length;
  const remaining = run.endsAt - now;

  const go = (n: number) => {
    const next = Math.min(total, Math.max(1, n));
    setReviewing(false);
    setCurrent(next);
    setTab(partOf.get(next) ?? 0);
    requestAnimationFrame(() =>
      document.getElementById(`q-${next}`)?.scrollIntoView({ block: "center" }),
    );
  };

  return (
    <MarkableScope
      chapterId={`${title} · Listening`}
      highlights={highlights}
      onChange={setHighlights}
    >
      <div className="mx-run mx-listening" style={{ ["--mx-zoom" as string]: SIZES[ui.size] }}>
        <div className="mx-bar">
          <b className="mx-title">Listening</b>
          <div className="mx-tabs" role="tablist" aria-label="Listening parts">
            {test.parts.map((p, i) => (
              <button
                key={p.part}
                role="tab"
                type="button"
                aria-selected={i === tab}
                onClick={() => setTab(i)}
              >
                Part {p.part}
              </button>
            ))}
          </div>
          <Countdown timed={run.timed} remaining={remaining} />
          <ExamTools leaveHref="/ielts/official" onLeave={() => setRun(() => EMPTY_RUN)} />
          <span className="mx-count">
            {answered} / {total}
          </span>
          <button
            type="button"
            className="mx-btn primary"
            data-testid="mx-review"
            onClick={() => setReviewing(true)}
          >
            Review
          </button>
        </div>

        <AudioPlayerBar src={test.audioSrc} parts={test.parts} onSelectPart={setTab} />

        <div className="of-listening-sheet" aria-label={`Part ${part.part} questions`}>
          <h2>
            <MarkableText
              scope={`l-part:${part.part}:title`}
              text={`Part ${part.part} · ${part.title}`}
            />
          </h2>
          <p className="mx-hint">
            Select words in any question to bold-highlight in colour, add a flashcard, or attach a
            note.
          </p>
          {part.groups.map((g, gi) => (
            <OfficialQuestionGroup
              key={g.title}
              group={g}
              scopePrefix={`l:${part.part}:${gi}`}
              answers={run.answers}
              flags={flags}
              onAnswer={onAnswer}
              onAnswers={onAnswers}
              onFlag={onFlag}
              onCurrent={setCurrent}
            />
          ))}
        </div>

        <nav className="mx-palette" aria-label="Question numbers">
          {test.parts.map((p, i) => {
            const nums = [...partOf.entries()]
              .filter(([, pi]) => pi === i)
              .map(([n]) => n)
              .sort((a, b) => a - b);
            const done = nums.filter((n) => (run.answers[n] ?? "").trim()).length;
            return (
              <div key={p.part} className="mx-part">
                <span className="mx-part-name">
                  Part {p.part}{" "}
                  <small>
                    {done} of {nums.length}
                  </small>
                </span>
                <span className="mx-part-nums">
                  {nums.map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={[
                        (run.answers[n] ?? "").trim() ? "is-done" : "",
                        flags.includes(n) ? "is-flagged" : "",
                        n === current ? "is-current" : "",
                      ].join(" ")}
                      aria-label={`Question ${n}${flags.includes(n) ? ", flagged" : ""}`}
                      aria-current={n === current}
                      onClick={() => go(n)}
                    >
                      {n}
                    </button>
                  ))}
                </span>
              </div>
            );
          })}
          <span className="mx-arrows">
            <button
              type="button"
              className="mx-tool"
              aria-label="Previous question"
              onClick={() => go(current - 1)}
            >
              ←
            </button>
            <button
              type="button"
              className="mx-tool"
              aria-label="Next question"
              onClick={() => go(current + 1)}
            >
              →
            </button>
          </span>
        </nav>

        {reviewing && (
          <ReviewDialog
            total={total}
            answers={run.answers}
            flags={flags}
            onGo={go}
            onSubmit={finish}
            onClose={() => setReviewing(false)}
          />
        )}
      </div>
    </MarkableScope>
  );
}
