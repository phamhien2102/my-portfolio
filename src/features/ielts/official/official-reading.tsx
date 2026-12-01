"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

import { Countdown, ExamTools, ReviewDialog, SIZES, Stat, useUi } from "../mock/exam-parts";
import { MarkablePassage, MarkableScope, MarkableText } from "../mock/highlights";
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
import { numbersOfGroup, type OfficialReading as ReadingData } from "./types";

interface OfficialReadingRun extends RunState {
  scope?: PracticeScope;
}

const EMPTY_OFFICIAL_RUN: OfficialReadingRun = { ...EMPTY_RUN, scope: "full" };

const MINUTES = 60;

const RULES = [
  "Full test: 3 passages, 40 questions (60 minutes) — or practice any single Passage (20 minutes) on its own.",
  "There is no extra time to copy answers: write them directly into the spaces as you read.",
  "Spelling counts; capital letters do not. Every finished attempt is saved to History below so you can review or delete it anytime.",
  "Select any words in passages or questions to bold-highlight in colour, save to Flashcards, or add a Note.",
];

export function OfficialReadingTest({
  slug,
  title,
  test,
}: {
  slug: string;
  title: string;
  test: ReadingData;
}) {
  const [run, setRun] = usePersisted<OfficialReadingRun>(
    `ielts.official.reading.${slug}`,
    EMPTY_OFFICIAL_RUN,
  );
  const {
    items: allHistory,
    recordAttempt,
    deleteAttempt,
    updateAttemptHighlights,
  } = useOfficialHistory();
  const [reviewTarget, setReviewTarget] = useHistoryReviewTarget();
  const [ui, setUi] = useUi();
  const now = useNow();
  const [tab, setTab] = useState(0);
  const [current, setCurrent] = useState(1);
  const [reviewing, setReviewing] = useState(false);

  const passageOf = useMemo(() => {
    const map = new Map<number, number>();
    test.passages.forEach((p, pi) => {
      for (const g of p.groups) {
        for (const n of numbersOfGroup(g)) map.set(n, pi);
      }
    });
    return map;
  }, [test]);

  const numsByPassage = useMemo(
    () =>
      test.passages.map((_, pi) =>
        [...passageOf.entries()]
          .filter(([, idx]) => idx === pi)
          .map(([n]) => n)
          .sort((a, b) => a - b),
      ),
    [test, passageOf],
  );

  const totalAll = passageOf.size;
  const flags = run.flags ?? [];
  const highlights = run.highlights ?? [];
  const setHighlights = (next: Highlight[]) => setRun((r) => ({ ...r, highlights: next }));

  const options = useMemo<ScopeOption[]>(
    () => [
      {
        scope: "full",
        label: "Full test",
        meta: `Passages 1–3 · ${totalAll} questions`,
        minutes: MINUTES,
      },
      ...test.passages.map((_, i) => ({
        scope: i,
        label: `Passage ${i + 1}`,
        meta: `Questions ${numsByPassage[i][0]}–${numsByPassage[i][numsByPassage[i].length - 1]}`,
        minutes: 20,
      })),
    ],
    [test, totalAll, numsByPassage],
  );

  const skillHistory = useMemo(
    () =>
      allHistory.filter(
        (x): x is ScoredHistoryItem =>
          resolvePaperSlug(x.paperSlug) === slug && x.skill === "reading",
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
    (r: OfficialReadingRun, finishedAt: number): ScoredHistoryItem => {
      const scope: PracticeScope =
        typeof r.scope === "number" && test.passages[r.scope] ? r.scope : "full";
      const sections = scope === "full" ? test.passages : [test.passages[scope]];
      const m = markSections(sections, r.answers, "reading");
      const scopeLabel = scope === "full" ? "Full test" : `Passage ${scope + 1}`;
      return {
        id: makeAttemptId(slug, "reading", scope, r.startedAt),
        paperSlug: slug,
        paperTitle: title,
        skill: "reading",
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
      typeof params.scope === "number" && test.passages[params.scope] ? params.scope : "full";
    const sections = validScope === "full" ? test.passages : [test.passages[validScope]];
    const marked = markSections(sections, params.answers, "reading");
    const used = params.finishedAt && params.startedAt ? params.finishedAt - params.startedAt : 0;
    const heading =
      validScope === "full"
        ? "Reading result · Full test"
        : `Reading result · Passage ${validScope + 1}`;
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
        chapterId={`${title} · Reading`}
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
              test.passages.map((p, i) => {
                const rows = marked.rows.filter((r) => r.section === i);
                return (
                  <Stat
                    key={p.title}
                    label={`Passage ${i + 1}`}
                    value={`${rows.filter((r) => r.correct).length} / ${rows.length}`}
                  />
                );
              })}
          </div>

          <div className="mx-table-wrap">
            <table className="mx-review">
              <thead>
                <tr>
                  <th>Q</th>
                  <th>Your answer</th>
                  <th>Official key</th>
                  <th>Evidence in passage</th>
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
                      <MarkableText scope={`r-why:${r.n}`} text={r.why} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
          title={`${title} · Academic Reading`}
          rules={RULES}
          options={options}
          historyItems={skillHistory}
          onStart={(scope, timed, minutes) => {
            const firstIdx = typeof scope === "number" ? scope : 0;
            const firstQ = numsByPassage[firstIdx]?.[0] ?? 1;
            setTab(firstIdx);
            setCurrent(firstQ);
            setReviewTarget(() => ({ attemptId: null }));
            setRun(() => ({ ...startRun(timed, minutes), scope }));
          }}
        />
        <SkillHistoryCard
          skillLabel="Reading"
          options={options}
          items={skillHistory}
          onReview={(item) => setReviewTarget(() => ({ attemptId: item.id }))}
          onDelete={(id) => deleteAttempt(id)}
        />
      </div>
    );
  }

  const runScope: PracticeScope =
    typeof run.scope === "number" && test.passages[run.scope] ? run.scope : "full";
  const activeIndices = runScope === "full" ? test.passages.map((_, i) => i) : [runScope];
  const activeTab = runScope === "full" ? (activeIndices.includes(tab) ? tab : 0) : runScope;
  const activeNums = activeIndices.flatMap((i) => numsByPassage[i]);
  const activeCurrent = activeNums.includes(current) ? current : (activeNums[0] ?? 1);

  const passage = test.passages[activeTab];
  const answered = activeNums.filter((n) => (run.answers[n] ?? "").trim()).length;
  const remaining = run.endsAt - now;

  const go = (n: number) => {
    if (activeNums.length === 0) return;
    const clamped = Math.min(activeNums[activeNums.length - 1], Math.max(activeNums[0], n));
    const target = activeNums.includes(clamped) ? clamped : activeNums[0];
    setReviewing(false);
    setCurrent(target);
    if (runScope === "full") setTab(passageOf.get(target) ?? 0);
    requestAnimationFrame(() =>
      document.getElementById(`q-${target}`)?.scrollIntoView({ block: "center" }),
    );
  };

  const stepQuestion = (delta: -1 | 1) => {
    const idx = activeNums.indexOf(activeCurrent);
    const nextIdx = Math.min(activeNums.length - 1, Math.max(0, (idx === -1 ? 0 : idx) + delta));
    go(activeNums[nextIdx]);
  };

  const drag = (e: ReactPointerEvent<HTMLDivElement>) => {
    const split = e.currentTarget.parentElement;
    if (!split) return;
    const box = split.getBoundingClientRect();
    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) =>
      setUi((u) => ({
        ...u,
        pct: Math.min(72, Math.max(28, ((ev.clientX - box.left) / box.width) * 100)),
      }));
    const up = () => {
      target.removeEventListener("pointermove", move);
      target.removeEventListener("pointerup", up);
    };
    target.addEventListener("pointermove", move);
    target.addEventListener("pointerup", up);
  };

  return (
    <MarkableScope
      chapterId={`${title} · Reading`}
      highlights={highlights}
      onChange={setHighlights}
    >
      <div className="mx-run" style={{ ["--mx-zoom" as string]: SIZES[ui.size] }}>
        <div className="mx-bar">
          <b className="mx-title">Reading</b>
          <div className="mx-tabs" role="tablist" aria-label="Passages">
            {activeIndices.map((pi) => {
              const p = test.passages[pi];
              return (
                <button
                  key={p.title}
                  role="tab"
                  type="button"
                  aria-selected={pi === activeTab}
                  onClick={() => {
                    setTab(pi);
                    setCurrent(numsByPassage[pi]?.[0] ?? activeCurrent);
                  }}
                >
                  Passage {pi + 1}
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

        <div className="mx-split" style={{ ["--mx-left" as string]: `${ui.pct}%` }}>
          <article className="mx-passage" aria-label={`Passage ${activeTab + 1}`}>
            <h2>
              <MarkableText scope={`p:${activeTab}:title`} text={passage.title} />
            </h2>
            {passage.subtitle && (
              <p className="mx-sub">
                <MarkableText scope={`p:${activeTab}:sub`} text={passage.subtitle} />
              </p>
            )}
            <p className="mx-hint">
              Select words to bold-highlight in colour, add a flashcard, or attach a note.
            </p>
            <MarkablePassage
              key={activeTab}
              paragraphs={passage.paragraphs}
              passage={activeTab}
              highlights={highlights}
              onChange={setHighlights}
            />
            {passage.footnotes && passage.footnotes.length > 0 && (
              <footer className="of-footnotes" aria-label="Glossary">
                {passage.footnotes.map((fn, fi) => (
                  <p key={fn}>
                    <MarkableText scope={`p:${activeTab}:fn:${fi}`} text={fn} />
                  </p>
                ))}
              </footer>
            )}
          </article>
          <div
            className="mx-gutter"
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize the passage and the questions"
            tabIndex={0}
            onPointerDown={drag}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") setUi((u) => ({ ...u, pct: Math.max(28, u.pct - 3) }));
              if (e.key === "ArrowRight") setUi((u) => ({ ...u, pct: Math.min(72, u.pct + 3) }));
            }}
          />
          <section className="mx-questions" aria-label="Questions">
            {passage.groups.map((g, gi) => (
              <OfficialQuestionGroup
                key={g.title}
                group={g}
                scopePrefix={`r:${activeTab}:${gi}`}
                answers={run.answers}
                flags={flags}
                onAnswer={onAnswer}
                onAnswers={onAnswers}
                onFlag={onFlag}
                onCurrent={setCurrent}
              />
            ))}
          </section>
        </div>

        <nav className="mx-palette" aria-label="Question numbers">
          {activeIndices.map((pi) => {
            const p = test.passages[pi];
            const nums = numsByPassage[pi];
            const done = nums.filter((n) => (run.answers[n] ?? "").trim()).length;
            return (
              <div key={p.title} className="mx-part">
                <span className="mx-part-name">
                  Part {pi + 1}{" "}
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
