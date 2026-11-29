"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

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
import { numbersOfGroup, type OfficialListening as ListeningData } from "./types";

interface OfficialListeningRun extends RunState {
  scope?: PracticeScope;
}

const EMPTY_OFFICIAL_RUN: OfficialListeningRun = { ...EMPTY_RUN, scope: "full" };

const RATES = [0.75, 0.9, 1, 1.1, 1.25, 1.5];

const RULES = [
  "Full test: 4 parts, 40 questions (40 minutes) — or choose any individual Part (10 questions, 10 minutes) for focused practice.",
  "In single-part practice, the audio player automatically cues right to the start of that part.",
  "Spelling counts; capital letters do not. Every finished attempt is saved to History below so you can review or delete it anytime.",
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
  initialStartSec = 0,
  onSelectPart,
}: {
  src: string;
  parts: ListeningData["parts"];
  initialStartSec?: number;
  onSelectPart?: (partNum: number) => void;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const cuedRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(initialStartSec);
  const [duration, setDuration] = useState(0);
  const [rate, setRate] = useState(1);

  const seek = (to: number) => {
    const el = audioRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(duration || Infinity, to));
    el.currentTime = clamped;
    setTime(clamped);
  };

  const jumpToPart = (partNum: number, sec: number) => {
    onSelectPart?.(partNum);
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
        {parts.map((p) => (
          <button
            key={p.part}
            type="button"
            className="mx-tool"
            title={`Seek to Part ${p.part} (${fmtSec(p.audioStartSec)})`}
            onClick={() => jumpToPart(p.part, p.audioStartSec)}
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
  const [run, setRun] = usePersisted<OfficialListeningRun>(
    `ielts.official.listening.${slug}`,
    EMPTY_OFFICIAL_RUN,
  );
  const { items: allHistory, recordAttempt, deleteAttempt } = useOfficialHistory();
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
      };
    },
    [slug, title, test],
  );

  const finish = () => {
    const finishedAt = Date.now();
    const entry = buildHistoryEntry(run, finishedAt);
    recordAttempt(entry);
    setReviewing(false);
    setRun((r) => ({ ...r, phase: "done", finishedAt }));
  };

  const timeUp = run.phase === "running" && run.timed && now > 0 && now >= run.endsAt;
  useEffect(() => {
    if (!timeUp) return;
    const finishedAt = Date.now();
    recordAttempt(buildHistoryEntry(run, finishedAt));
    setRun((r) => ({ ...r, phase: "done", finishedAt }));
  }, [timeUp, run, buildHistoryEntry, recordAttempt, setRun]);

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
    const pct = marked.total > 0 ? Math.round((marked.raw / marked.total) * 100) : 0;

    const closeReview = () => {
      setReviewTarget(() => ({ attemptId: null }));
      if (run.phase === "done") setRun(() => EMPTY_OFFICIAL_RUN);
    };

    return (
      <MarkableScope
        chapterId={`${title} · Listening`}
        highlights={highlights}
        onChange={setHighlights}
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
            parts={sections}
            initialStartSec={initialSec}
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
            <h3>Audioscript{sections.length > 1 ? "s" : ""}</h3>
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
    });
  }

  if (run.phase === "intro") {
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

  if (run.phase === "done") {
    const scope = run.scope ?? "full";
    const currentId = makeAttemptId(slug, "listening", scope, run.startedAt);
    const existsInHistory = skillHistory.some((x) => x.id === currentId);
    return renderResultView({
      scope,
      answers: run.answers,
      startedAt: run.startedAt,
      finishedAt: run.finishedAt,
      historyId: existsInHistory ? currentId : undefined,
    });
  }

  const runScope: PracticeScope =
    typeof run.scope === "number" && test.parts[run.scope] ? run.scope : "full";
  const activeIndices = runScope === "full" ? test.parts.map((_, i) => i) : [runScope];
  const activeTab = runScope === "full" ? (activeIndices.includes(tab) ? tab : 0) : runScope;
  const activeParts = activeIndices.map((i) => test.parts[i]);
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
          <ExamTools leaveHref="/ielts/official" onLeave={() => setRun(() => EMPTY_OFFICIAL_RUN)} />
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
          parts={activeParts}
          initialStartSec={runScope === "full" ? 0 : test.parts[runScope].audioStartSec}
          onSelectPart={(partNum) => {
            const idx = test.parts.findIndex((p) => p.part === partNum);
            if (idx >= 0 && activeIndices.includes(idx)) setTab(idx);
          }}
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
