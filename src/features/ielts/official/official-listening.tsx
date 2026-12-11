"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";

import { Countdown, ExamTools, ReviewDialog, SIZES, Stat, useUi } from "../mock/exam-parts";
import { MarkableScope, MarkableText } from "../mock/highlights";
import { EMPTY_RUN, startRun, type Highlight, type RunState } from "../mock/run";
import { clock, useNow, usePersisted } from "../mock/store";
import {
  formatAttemptDate,
  makeAttemptId,
  resolvePaperSlug,
  useHistoryReviewTarget,
  useOfficialHistory,
  type PracticeScope,
  type ScoredHistoryItem,
} from "./history";
import { ScopeIntro, SkillHistoryCard, type ScopeOption } from "./history-ui";
import { markSections, type Answers } from "./marking";
import { OfficialQuestionGroup } from "./question-groups";
import {
  numbersOfGroup,
  type ListeningPart,
  type OfficialListening as ListeningData,
} from "./types";

interface OfficialListeningRun extends RunState {
  scope?: PracticeScope;
}

const EMPTY_OFFICIAL_RUN: OfficialListeningRun = { ...EMPTY_RUN, scope: "full" };

const RATES = [0.75, 0.9, 1, 1.1, 1.25, 1.5];

const RULES = [
  "Full test: 4 parts, 40 questions (40 minutes) — or choose any individual Part (10 questions, 10 minutes) for focused practice.",
  "In single-part practice, the audio cues to that part and stops before the next part begins.",
  "Spelling counts; capital letters do not. Every finished attempt is saved to History below so you can review or delete it anytime.",
  "Select any words in questions or transcripts to bold-highlight in colour, save to Flashcards, or add a Note.",
];

function fmtSec(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Absolute end of a part clip; `null` means play through to the end of the file. */
function partClipEnd(test: ListeningData, partIndex: number): number | null {
  const next = test.parts[partIndex + 1];
  return next ? next.audioStartSec : null;
}

function AudioPlayerBar({
  src,
  initialStartSec = 0,
  /** When set, playback and seeking stay inside [initialStartSec, endSec). */
  endSec = null,
  scriptParts = [],
}: {
  src: string;
  initialStartSec?: number;
  endSec?: number | null;
  scriptParts?: readonly ListeningPart[];
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const cuedRef = useRef(false);
  const seekingRef = useRef(false);
  const scriptId = useId();
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(initialStartSec);
  const [duration, setDuration] = useState(0);
  const [rate, setRate] = useState(1);
  const [scriptOn, setScriptOn] = useState(false);

  const clipEnd = endSec != null && endSec > initialStartSec ? endSec : null;
  const rangeMax = clipEnd ?? (duration > 0 ? duration : 0);
  const rangeMin = initialStartSec;
  const hasScript = scriptParts.some((p) => p.transcript.length > 0);
  const canSeek = duration > 0 && rangeMax > rangeMin;
  const scrubValue = Math.min(Math.max(time, rangeMin), canSeek ? rangeMax : rangeMin);
  const scrubProgress =
    canSeek && rangeMax > rangeMin
      ? Math.min(100, Math.max(0, ((scrubValue - rangeMin) / (rangeMax - rangeMin)) * 100))
      : 0;

  const clampTime = (to: number) => {
    const hi = clipEnd ?? (duration || Infinity);
    return Math.max(rangeMin, Math.min(hi, to));
  };

  const seek = (to: number) => {
    const el = audioRef.current;
    if (!el) return;
    const clamped = clampTime(to);
    el.currentTime = clamped;
    setTime(clamped);
  };

  const onTimeUpdate = (current: number) => {
    // Don't fight the thumb while the user is dragging the scrubber.
    if (seekingRef.current) return;
    if (clipEnd != null && current >= clipEnd - 0.05) {
      const el = audioRef.current;
      if (el) {
        el.pause();
        el.currentTime = clipEnd;
      }
      setTime(clipEnd);
      setPlaying(false);
      return;
    }
    setTime(current);
  };

  const onScrub = (raw: number) => {
    const clamped = clampTime(raw);
    setTime(clamped);
    const el = audioRef.current;
    if (el) el.currentTime = clamped;
  };

  const endScrub = () => {
    seekingRef.current = false;
  };

  return (
    <div className="of-audio-stack" data-script={scriptOn && hasScript ? "open" : undefined}>
      <div className="of-audio-bar" role="region" aria-label="Listening audio player">
        <audio
          ref={audioRef}
          src={src}
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onTimeUpdate={(e) => onTimeUpdate(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => {
            const el = e.currentTarget;
            setDuration(el.duration);
            if (!cuedRef.current && initialStartSec > 0) {
              cuedRef.current = true;
              el.currentTime = Math.min(initialStartSec, el.duration || initialStartSec);
              setTime(el.currentTime);
            }
          }}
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
            onClick={() => {
              const el = audioRef.current;
              if (!el) return;
              if (playing) {
                el.pause();
                return;
              }
              // Reached the part clip end — restart from the part start.
              if (clipEnd != null && el.currentTime >= clipEnd - 0.15) {
                el.currentTime = rangeMin;
                setTime(rangeMin);
              }
              void el.play();
            }}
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
          min={rangeMin}
          max={canSeek ? rangeMax : rangeMin + 1}
          step={0.1}
          value={scrubValue}
          disabled={!canSeek}
          style={{ ["--of-seek-progress" as string]: `${scrubProgress}%` }}
          onPointerDown={() => {
            seekingRef.current = true;
          }}
          onPointerUp={endScrub}
          onPointerCancel={endScrub}
          onChange={(e) => onScrub(Number(e.target.value))}
          onInput={(e) => onScrub(Number((e.target as HTMLInputElement).value))}
        />

        <span className="of-audio-time">
          {fmtSec(Math.max(0, time - rangeMin))} / {fmtSec(Math.max(0, rangeMax - rangeMin))}
        </span>

        <button
          type="button"
          className="of-audio-script-btn"
          aria-label={
            hasScript ? (scriptOn ? "Hide script" : "Show script") : "Script unavailable"
          }
          aria-pressed={hasScript ? scriptOn : undefined}
          aria-controls={hasScript ? scriptId : undefined}
          title={hasScript ? "Script" : "No script for this audio"}
          disabled={!hasScript}
          onClick={() => setScriptOn((v) => !v)}
        >
          Script
        </button>

        <select
          className="mx-select of-audio-rate"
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
      </div>

      {scriptOn && hasScript ? (
        <div id={scriptId} className="of-audio-script" role="region" aria-label="Audioscript">
          {scriptParts.map((scriptPart) => (
            <div key={scriptPart.part} className="of-audio-script-part">
              <p className="of-audio-script-title">Part {scriptPart.part} audioscript</p>
              <div className="of-audio-script-body">
                {scriptPart.transcript.map((line, li) => (
                  <p key={li} className="of-audio-script-line">
                    {line.speaker ? (
                      <strong className="of-audio-script-speaker">{line.speaker}: </strong>
                    ) : null}
                    {line.text}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : null}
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
  const [run, setRun] = usePersisted<OfficialListeningRun>(
    `ielts.official.listening.${slug}`,
    EMPTY_OFFICIAL_RUN,
  );
  const {
    items: allHistory,
    recordAttempt,
    deleteAttempt,
    updateAttemptHighlights,
  } = useOfficialHistory();
  const [reviewTarget, setReviewTarget] = useHistoryReviewTarget();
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

  const numsByPart = useMemo(
    () =>
      test.parts.map((_, pi) =>
        [...partOf.entries()]
          .filter(([, idx]) => idx === pi)
          .map(([n]) => n)
          .sort((a, b) => a - b),
      ),
    [test, partOf],
  );

  const totalAll = partOf.size;
  const flags = run.flags ?? [];
  const highlights = run.highlights ?? [];
  const setHighlights = (next: Highlight[]) => setRun((r) => ({ ...r, highlights: next }));

  const options = useMemo<ScopeOption[]>(
    () => [
      {
        scope: "full",
        label: "Full test",
        meta: `Parts 1–4 · ${totalAll} questions`,
        minutes: test.durationMinutes,
      },
      ...test.parts.map((p, i) => ({
        scope: i,
        label: `Part ${p.part}`,
        meta: `Questions ${numsByPart[i][0]}–${numsByPart[i][numsByPart[i].length - 1]}`,
        minutes: 10,
      })),
    ],
    [test, totalAll, numsByPart],
  );

  const skillHistory = useMemo(
    () =>
      allHistory.filter(
        (x): x is ScoredHistoryItem =>
          resolvePaperSlug(x.paperSlug) === slug && x.skill === "listening",
      ),
    [allHistory, slug],
  );

  const viewingItem = useMemo(
    () =>
      reviewTarget.attemptId
        ? (skillHistory.find((x) => x.id === reviewTarget.attemptId) ?? null)
        : null,
    [reviewTarget.attemptId, skillHistory],
  );

  const buildHistoryEntry = useCallback(
    (r: OfficialListeningRun, finishedAt: number): ScoredHistoryItem => {
      const scope: PracticeScope =
        typeof r.scope === "number" && test.parts[r.scope] ? r.scope : "full";
      const sections = scope === "full" ? test.parts : [test.parts[scope]];
      const m = markSections(sections, r.answers, "listening");
      const scopeLabel = scope === "full" ? "Full test" : `Part ${test.parts[scope].part}`;
      return {
        id: makeAttemptId(slug, "listening", scope, r.startedAt),
        paperSlug: slug,
        paperTitle: title,
        skill: "listening",
        scope,
        scopeLabel,
        timed: r.timed,
        startedAt: r.startedAt,
        finishedAt,
        answers: r.answers,
        raw: m.raw,
        total: m.total,
        band: scope === "full" ? m.band : null,
        highlights: r.highlights ?? [],
      };
    },
    [slug, title, test],
  );

  const finish = () => {
    const finishedAt = Date.now();
    const entry = buildHistoryEntry(run, finishedAt);
    recordAttempt(entry);
    setReviewing(false);
    setRun(() => EMPTY_OFFICIAL_RUN);
    setReviewTarget(() => ({ attemptId: entry.id }));
  };

  const timeUp = run.phase === "running" && run.timed && now > 0 && now >= run.endsAt;
  useEffect(() => {
    if (!timeUp) return;
    const finishedAt = Date.now();
    const entry = buildHistoryEntry(run, finishedAt);
    recordAttempt(entry);
    setRun(() => EMPTY_OFFICIAL_RUN);
    setReviewTarget(() => ({ attemptId: entry.id }));
  }, [timeUp, run, buildHistoryEntry, recordAttempt, setRun, setReviewTarget]);

  useEffect(() => {
    if (run.phase === "done") setRun(() => EMPTY_OFFICIAL_RUN);
  }, [run.phase, setRun]);

  const onAnswer = (n: number, value: string) =>
    setRun((r) => ({ ...r, answers: { ...r.answers, [n]: value } }));
  const onAnswers = (patch: Record<number, string>) =>
    setRun((r) => ({ ...r, answers: { ...r.answers, ...patch } }));
  const onFlag = (n: number) =>
    setRun((r) => {
      const f = r.flags ?? [];
      return { ...r, flags: f.includes(n) ? f.filter((x) => x !== n) : [...f, n] };
    });

  const renderResultView = (params: {
    scope: PracticeScope;
    answers: Answers;
    startedAt: number;
    finishedAt: number;
    historyId?: string;
    attemptHighlights?: Highlight[];
  }) => {
    const validScope: PracticeScope =
      typeof params.scope === "number" && test.parts[params.scope] ? params.scope : "full";
    const sections = validScope === "full" ? test.parts : [test.parts[validScope]];
    const marked = markSections(sections, params.answers, "listening");
    const used = params.finishedAt && params.startedAt ? params.finishedAt - params.startedAt : 0;
    const heading =
      validScope === "full"
        ? "Listening result · Full test"
        : `Listening result · Part ${test.parts[validScope].part}`;
    const initialSec = validScope === "full" ? 0 : test.parts[validScope].audioStartSec;
    const endSec = validScope === "full" ? null : partClipEnd(test, validScope);
    const pct = marked.total > 0 ? Math.round((marked.raw / marked.total) * 100) : 0;
    const activeHighlights = params.historyId ? (params.attemptHighlights ?? []) : highlights;
    const onChangeHighlights = params.historyId
      ? (next: Highlight[]) => updateAttemptHighlights(params.historyId!, next)
      : setHighlights;

    const closeReview = () => {
      setReviewTarget(() => ({ attemptId: null }));
      if (run.phase === "done") setRun(() => EMPTY_OFFICIAL_RUN);
    };

    return (
      <MarkableScope
        chapterId={`${title} · Listening`}
        highlights={activeHighlights}
        onChange={onChangeHighlights}
      >
        <section className="mx-card" data-testid="mx-result">
          <div className="of-result-head">
            <div>
              {params.finishedAt > 0 && (
                <span className="mx-eyebrow">Completed {formatAttemptDate(params.finishedAt)}</span>
              )}
              <h2>{heading}</h2>
            </div>
            <button type="button" className="mx-btn" onClick={closeReview}>
              ← Practice &amp; history
            </button>
          </div>

          <div className="mx-stats">
            <Stat label="Score" value={`${marked.raw} / ${marked.total}`} />
            {validScope === "full" ? (
              <Stat label="Band" value={marked.band.toFixed(1)} />
            ) : (
              <Stat label="Accuracy" value={`${pct}%`} />
            )}
            {used > 0 && <Stat label="Time used" value={clock(used)} />}
            {validScope === "full" &&
              test.parts.map((p, i) => {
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

          <AudioPlayerBar
            key={`res-${validScope}-${params.startedAt}`}
            src={test.audioSrc}
            initialStartSec={initialSec}
            endSec={endSec}
            scriptParts={sections}
          />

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
            <div className="of-result-head">
              <h3>Audioscript{sections.length > 1 ? "s" : ""}</h3>
              <Link
                href={`/ielts-hub/practice?paper=${encodeURIComponent(slug)}&part=${sections[0]?.part ?? 1}`}
                className="mx-btn"
              >
                🎙️ Shadow &amp; Dictate Transcript →
              </Link>
            </div>
            {sections.map((p) => (
              <details key={p.part} open={sections.length === 1}>
                <summary>Part {p.part}</summary>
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

          <div className="of-result-actions">
            <button type="button" className="mx-btn primary" onClick={closeReview}>
              ← Back to practice &amp; history
            </button>
            {params.historyId && (
              <button
                type="button"
                className="mx-tool of-del-btn"
                data-testid="of-result-delete"
                onClick={() => {
                  deleteAttempt(params.historyId!);
                  closeReview();
                }}
              >
                Delete from history
              </button>
            )}
          </div>
        </section>
      </MarkableScope>
    );
  };

  if (run.phase !== "running" && viewingItem) {
    return renderResultView({
      scope: viewingItem.scope,
      answers: viewingItem.answers,
      startedAt: viewingItem.startedAt,
      finishedAt: viewingItem.finishedAt,
      historyId: viewingItem.id,
      attemptHighlights: viewingItem.highlights,
    });
  }

  if (run.phase !== "running") {
    return (
      <div className="of-intro-stack">
        <ScopeIntro
          title={`${title} · Listening`}
          rules={RULES}
          options={options}
          historyItems={skillHistory}
          onStart={(scope, timed, minutes) => {
            const firstIdx = typeof scope === "number" ? scope : 0;
            const firstQ = numsByPart[firstIdx]?.[0] ?? 1;
            setTab(firstIdx);
            setCurrent(firstQ);
            setReviewTarget(() => ({ attemptId: null }));
            setRun(() => ({ ...startRun(timed, minutes), scope }));
          }}
        />
        <SkillHistoryCard
          skillLabel="Listening"
          options={options}
          items={skillHistory}
          onReview={(item) => setReviewTarget(() => ({ attemptId: item.id }))}
          onDelete={(id) => deleteAttempt(id)}
        />
      </div>
    );
  }

  const runScope: PracticeScope =
    typeof run.scope === "number" && test.parts[run.scope] ? run.scope : "full";
  const activeIndices = runScope === "full" ? test.parts.map((_, i) => i) : [runScope];
  const activeTab = runScope === "full" ? (activeIndices.includes(tab) ? tab : 0) : runScope;
  const activeNums = activeIndices.flatMap((i) => numsByPart[i]);
  const activeCurrent = activeNums.includes(current) ? current : (activeNums[0] ?? 1);

  const part = test.parts[activeTab];
  const answered = activeNums.filter((n) => (run.answers[n] ?? "").trim()).length;
  const remaining = run.endsAt - now;

  const go = (n: number) => {
    if (activeNums.length === 0) return;
    const clamped = Math.min(activeNums[activeNums.length - 1], Math.max(activeNums[0], n));
    const target = activeNums.includes(clamped) ? clamped : activeNums[0];
    setReviewing(false);
    setCurrent(target);
    if (runScope === "full") setTab(partOf.get(target) ?? 0);
    requestAnimationFrame(() =>
      document.getElementById(`q-${target}`)?.scrollIntoView({ block: "center" }),
    );
  };

  const stepQuestion = (delta: -1 | 1) => {
    const idx = activeNums.indexOf(activeCurrent);
    const nextIdx = Math.min(activeNums.length - 1, Math.max(0, (idx === -1 ? 0 : idx) + delta));
    go(activeNums[nextIdx]);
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
            {activeIndices.map((pi) => {
              const p = test.parts[pi];
              return (
                <button
                  key={p.part}
                  role="tab"
                  type="button"
                  aria-selected={pi === activeTab}
                  onClick={() => {
                    setTab(pi);
                    setCurrent(numsByPart[pi]?.[0] ?? activeCurrent);
                  }}
                >
                  Part {p.part}
                </button>
              );
            })}
          </div>
          <Countdown timed={run.timed} remaining={remaining} />
          <ExamTools leaveHref="/ielts-hub/official" onLeave={() => setRun(() => EMPTY_OFFICIAL_RUN)} />
          <span className="mx-count">
            {answered} / {activeNums.length}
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

        <AudioPlayerBar
          key={`run-${runScope}-${run.startedAt}`}
          src={test.audioSrc}
          initialStartSec={runScope === "full" ? 0 : test.parts[runScope].audioStartSec}
          endSec={runScope === "full" ? null : partClipEnd(test, runScope)}
          scriptParts={[part]}
        />

        <div className="of-listening-sheet" aria-label={`Part ${part.part} questions`}>
          <h2>Part {part.part}</h2>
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
          {activeIndices.map((pi) => {
            const p = test.parts[pi];
            const nums = numsByPart[pi];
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
                        n === activeCurrent ? "is-current" : "",
                      ].join(" ")}
                      aria-label={`Question ${n}${flags.includes(n) ? ", flagged" : ""}`}
                      aria-current={n === activeCurrent ? "true" : undefined}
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
              onClick={() => stepQuestion(-1)}
            >
              ←
            </button>
            <button
              type="button"
              className="mx-tool"
              aria-label="Next question"
              onClick={() => stepQuestion(1)}
            >
              →
            </button>
          </span>
        </nav>

        {reviewing && (
          <ReviewDialog
            total={activeNums.length}
            questionNumbers={activeNums}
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
