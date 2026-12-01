"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { Task1Chart } from "../mock/chart";
import { Countdown, ExamTools } from "../mock/exam-parts";
import { MarkableScope, MarkableText } from "../mock/highlights";
import type { Highlight } from "../mock/run";
import { clock, useNow, usePersisted, wordCount } from "../mock/store";
import {
  formatAttemptDate,
  makeAttemptId,
  resolvePaperSlug,
  useHistoryReviewTarget,
  useOfficialHistory,
  type PracticeScope,
  type WritingHistoryItem,
} from "./history";
import { ScopeIntro, SkillHistoryCard, type ScopeOption } from "./history-ui";
import type { OfficialWriting as WritingData } from "./types";

const MINUTES = 60;

interface WritingRun {
  phase: "intro" | "running" | "done";
  scope?: PracticeScope;
  timed: boolean;
  startedAt: number;
  endsAt: number;
  finishedAt: number;
  t1: string;
  t2: string;
  highlights?: Highlight[];
}

const EMPTY: WritingRun = {
  phase: "intro",
  scope: "full",
  timed: true,
  startedAt: 0,
  endsAt: 0,
  finishedAt: 0,
  t1: "",
  t2: "",
  highlights: [],
};

const OPTIONS: ScopeOption[] = [
  {
    scope: "full",
    label: "Full test",
    meta: "Tasks 1 & 2 · 400+ words",
    minutes: MINUTES,
  },
  {
    scope: 0,
    label: "Task 1",
    meta: "150+ words",
    minutes: 20,
  },
  {
    scope: 1,
    label: "Task 2",
    meta: "250+ words",
    minutes: 40,
  },
];

const CHECK_1 = [
  "An introduction that paraphrases the task prompt in your own words.",
  "A clear overview summarising the main trends, stages or layout changes without minor detail.",
  "Key features selected, grouped logically and compared accurately.",
  "Appropriate data/spatial/process language and accurate verb tenses.",
  "At least 150 words.",
];

const CHECK_2 = [
  "Every part of the prompt is addressed, with a clear position sustained from start to finish.",
  "Well-developed body paragraphs supported by clear explanations and relevant examples.",
  "Logical paragraphing and varied cohesive devices without mechanical repetition.",
  "Accurate, natural collocations and a wide range of complex sentence structures.",
  "At least 250 words.",
];

function Task1VisualBlock({ visual }: { visual: WritingData["task1"]["visual"] }) {
  if (visual.kind === "image") {
    return (
      <figure className="mx-figure">
        {visual.caption && <figcaption>{visual.caption}</figcaption>}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={visual.src} alt={visual.alt} className="of-diagram" />
      </figure>
    );
  }
  return <Task1Chart visual={visual} />;
}

function Checklist({ items, name }: { items: string[]; name: string }) {
  const [ticked, setTicked] = useState<boolean[]>(() => items.map(() => false));
  return (
    <ul className="mx-check" aria-label={`${name} checklist`}>
      {items.map((t, i) => (
        <li key={t}>
          <label>
            <input
              type="checkbox"
              checked={ticked[i]}
              onChange={() => setTicked((c) => c.map((v, j) => (j === i ? !v : v)))}
            />
            {t}
          </label>
        </li>
      ))}
    </ul>
  );
}

function SampleComparison({
  taskNum,
  modelAnswer,
  candidateSample,
}: {
  taskNum: 1 | 2;
  modelAnswer: string;
  candidateSample?: WritingData["task1"]["candidateSample"];
}) {
  const [view, setView] = useState<"model" | "candidate">("model");
  return (
    <div>
      {candidateSample ? (
        <div className="of-sample-tabs" role="tablist" aria-label="Reference answers">
          <button
            type="button"
            role="tab"
            className="mx-tool"
            aria-selected={view === "model"}
            onClick={() => setView("model")}
          >
            Band 8.5 model
          </button>
          <button
            type="button"
            role="tab"
            className="mx-tool"
            aria-selected={view === "candidate"}
            onClick={() => setView("candidate")}
          >
            Candidate sample (Band {candidateSample.band})
          </button>
        </div>
      ) : (
        <h4>Model answer</h4>
      )}

      {view === "model" || !candidateSample ? (
        <p className="mx-essay">
          <MarkableText scope={`w:t${taskNum}:model`} text={modelAnswer} preLine />
        </p>
      ) : (
        <>
          <p className="mx-essay">
            <MarkableText scope={`w:t${taskNum}:cand`} text={candidateSample.essay} preLine />
          </p>
          <div className="of-examiner-box">
            <b>Official examiner comment (Band {candidateSample.band}):</b>
            {"\n"}
            <MarkableText
              scope={`w:t${taskNum}:comment`}
              text={
                candidateSample.examinerComment +
                (candidateSample.exampleOverview
                  ? `\n\nExample overview:\n${candidateSample.exampleOverview}`
                  : "")
              }
              preLine
            />
          </div>
        </>
      )}
    </div>
  );
}

export function OfficialWritingTest({
  slug,
  title,
  test,
}: {
  slug: string;
  title: string;
  test: WritingData;
}) {
  const [run, setRun] = usePersisted<WritingRun>(`ielts.official.writing.${slug}`, EMPTY);
  const {
    items: allHistory,
    recordAttempt,
    deleteAttempt,
    updateAttemptHighlights,
  } = useOfficialHistory();
  const [reviewTarget, setReviewTarget] = useHistoryReviewTarget();
  const now = useNow();
  const [tab, setTab] = useState<1 | 2>(1);
  const [ideas, setIdeas] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const highlights = run.highlights ?? [];
  const setHighlights = (next: Highlight[]) => setRun((r) => ({ ...r, highlights: next }));

  const skillHistory = useMemo(
    () =>
      allHistory.filter(
        (x): x is WritingHistoryItem =>
          resolvePaperSlug(x.paperSlug) === slug && x.skill === "writing",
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
    (r: WritingRun, finishedAt: number): WritingHistoryItem => {
      const scope: PracticeScope = r.scope === 0 || r.scope === 1 ? r.scope : "full";
      const c1 = wordCount(r.t1);
      const c2 = wordCount(r.t2);
      const words = scope === 0 ? c1 : scope === 1 ? c2 : c1 + c2;
      const scopeLabel = scope === 0 ? "Task 1" : scope === 1 ? "Task 2" : "Full test";
      return {
        id: makeAttemptId(slug, "writing", scope, r.startedAt),
        paperSlug: slug,
        paperTitle: title,
        skill: "writing",
        scope,
        scopeLabel,
        timed: r.timed,
        startedAt: r.startedAt,
        finishedAt,
        t1: r.t1,
        t2: r.t2,
        words,
        highlights: r.highlights ?? [],
      };
    },
    [slug, title],
  );

  const finish = () => {
    const finishedAt = Date.now();
    const entry = buildHistoryEntry(run, finishedAt);
    recordAttempt(entry);
    setConfirming(false);
    setRun(() => EMPTY);
    setReviewTarget(() => ({ attemptId: entry.id }));
  };

  const timeUp = run.phase === "running" && run.timed && now > 0 && now >= run.endsAt;
  useEffect(() => {
    if (!timeUp) return;
    const finishedAt = Date.now();
    const entry = buildHistoryEntry(run, finishedAt);
    recordAttempt(entry);
    setRun(() => EMPTY);
    setReviewTarget(() => ({ attemptId: entry.id }));
  }, [timeUp, run, buildHistoryEntry, recordAttempt, setRun, setReviewTarget]);

  useEffect(() => {
    if (run.phase === "done") setRun(() => EMPTY);
  }, [run.phase, setRun]);

  const renderResultView = (params: {
    scope: PracticeScope;
    t1: string;
    t2: string;
    startedAt: number;
    finishedAt: number;
    historyId?: string;
    attemptHighlights?: Highlight[];
  }) => {
    const validScope: PracticeScope =
      params.scope === 0 || params.scope === 1 ? params.scope : "full";
    const taskNums: (1 | 2)[] = validScope === 0 ? [1] : validScope === 1 ? [2] : [1, 2];
    const c1 = wordCount(params.t1);
    const c2 = wordCount(params.t2);
    const used = params.finishedAt && params.startedAt ? params.finishedAt - params.startedAt : 0;
    const activeHighlights = params.historyId ? (params.attemptHighlights ?? []) : highlights;
    const onChangeHighlights = params.historyId
      ? (next: Highlight[]) => updateAttemptHighlights(params.historyId!, next)
      : setHighlights;

    const closeReview = () => {
      setReviewTarget(() => ({ attemptId: null }));
      if (run.phase === "done") setRun(() => EMPTY);
    };

    return (
      <MarkableScope
        chapterId={`${title} · Writing`}
        highlights={activeHighlights}
        onChange={onChangeHighlights}
      >
        <section className="mx-card" data-testid="mx-result">
          <div className="of-result-head">
            <div>
              {params.finishedAt > 0 && (
                <span className="mx-eyebrow">Completed {formatAttemptDate(params.finishedAt)}</span>
              )}
              <h2>
                Writing review ·{" "}
                {validScope === 0 ? "Task 1" : validScope === 1 ? "Task 2" : "Full test"}
              </h2>
            </div>
            <button type="button" className="mx-btn" onClick={closeReview}>
              ← Practice &amp; history
            </button>
          </div>

          <p className="mx-note">
            {used > 0 ? `Time used ${clock(used)}. ` : ""}
            {taskNums.includes(1) && `Task 1: ${c1} words (150+ required). `}
            {taskNums.includes(2) && `Task 2: ${c2} words (250+ required).`}
          </p>

          {taskNums.map((n) => {
            const task = n === 1 ? test.task1 : test.task2;
            const text = n === 1 ? params.t1 : params.t2;
            return (
              <div key={n} className="mx-task-review">
                <h3>Task {n}</h3>
                <p className="mx-prompt">
                  <MarkableText scope={`w:t${n}:prompt`} text={task.prompt} preLine />
                </p>
                {n === 1 && <Task1VisualBlock visual={test.task1.visual} />}
                <div className="mx-two">
                  <div>
                    <h4>Your answer ({n === 1 ? c1 : c2} words)</h4>
                    <p className="mx-essay">{text || <i>You wrote nothing for this task.</i>}</p>
                  </div>
                  <SampleComparison
                    taskNum={n}
                    modelAnswer={task.modelAnswer}
                    candidateSample={task.candidateSample}
                  />
                </div>
                <Checklist
                  items={task.checklist ?? (n === 1 ? CHECK_1 : CHECK_2)}
                  name={`Task ${n}`}
                />
              </div>
            );
          })}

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
      t1: viewingItem.t1,
      t2: viewingItem.t2,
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
          title={`${title} · Academic Writing`}
          rules={[
            "Full test: 2 tasks, 60 minutes — or practice Task 1 (20 min, 150+ words) or Task 2 (40 min, 250+ words) individually.",
            "Task 2 carries twice the weight of Task 1 in your Writing band score.",
            "When you submit, your draft is saved to History and compared against both a Band 8.5 model and a graded candidate sample with examiner commentary.",
            "Select words in prompts or model essays to bold-highlight in colour, save to Flashcards, or add a Note.",
          ]}
          options={OPTIONS}
          historyItems={skillHistory}
          onStart={(scope, timed, minutes) => {
            setTab(scope === 1 ? 2 : 1);
            setReviewTarget(() => ({ attemptId: null }));
            setRun(() => ({
              ...EMPTY,
              phase: "running",
              scope,
              timed,
              startedAt: Date.now(),
              endsAt: Date.now() + minutes * 60_000,
            }));
          }}
        />
        <SkillHistoryCard
          skillLabel="Writing"
          options={OPTIONS}
          items={skillHistory}
          onReview={(item) => setReviewTarget(() => ({ attemptId: item.id }))}
          onDelete={(id) => deleteAttempt(id)}
        />
      </div>
    );
  }

  const w1 = wordCount(run.t1);
  const w2 = wordCount(run.t2);

  const runScope: PracticeScope = run.scope === 0 || run.scope === 1 ? run.scope : "full";
  const activeTaskNums: (1 | 2)[] = runScope === 0 ? [1] : runScope === 1 ? [2] : [1, 2];
  const activeTab: 1 | 2 = activeTaskNums.includes(tab) ? tab : activeTaskNums[0];
  const remaining = run.endsAt - now;
  const task = activeTab === 1 ? test.task1 : test.task2;
  const text = activeTab === 1 ? run.t1 : run.t2;
  const min = activeTab === 1 ? 150 : 250;
  const words = activeTab === 1 ? w1 : w2;

  return (
    <MarkableScope
      chapterId={`${title} · Writing`}
      highlights={highlights}
      onChange={setHighlights}
    >
      <div className="mx-run mx-writing">
        <div className="mx-bar">
          <div className="mx-tabs" role="tablist" aria-label="Tasks">
            {activeTaskNums.map((n) => (
              <button
                key={n}
                role="tab"
                type="button"
                aria-selected={activeTab === n}
                onClick={() => setTab(n)}
              >
                Task {n}
              </button>
            ))}
          </div>
          <Countdown timed={run.timed} remaining={remaining} />
          <ExamTools size={false} leaveHref="/ielts-hub/official" onLeave={() => setRun(() => EMPTY)} />
          <button
            type="button"
            className="mx-btn primary"
            data-testid="mx-submit"
            onClick={() => setConfirming(true)}
          >
            Finish
          </button>
        </div>
        <div className="mx-split">
          <article className="mx-passage">
            <h2>Writing Task {activeTab}</h2>
            <p className="mx-hint">
              Select words in the prompt to bold-highlight in colour, add a flashcard, or attach a
              note.
            </p>
            <p className="mx-prompt">
              <MarkableText scope={`w:t${activeTab}:prompt`} text={task.prompt} preLine />
            </p>
            {activeTab === 1 ? (
              <Task1VisualBlock visual={test.task1.visual} />
            ) : (
              <>
                <button type="button" className="mx-btn" onClick={() => setIdeas((v) => !v)}>
                  {ideas ? "Hide planning ideas" : "Need planning ideas?"}
                </button>
                {ideas && (
                  <ul className="mx-ideas">
                    {test.task2.ideas.map((idea, ii) => (
                      <li key={idea}>
                        <MarkableText scope={`w:t2:idea:${ii}`} text={idea} />
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </article>
          <section className="mx-questions">
            <textarea
              className="mx-textarea"
              aria-label={`Task ${activeTab} answer`}
              value={text}
              spellCheck={false}
              placeholder={`Write your Task ${activeTab} answer here (at least ${min} words).`}
              onChange={(e) =>
                setRun((r) =>
                  activeTab === 1 ? { ...r, t1: e.target.value } : { ...r, t2: e.target.value },
                )
              }
            />
            <p className={`mx-words${words >= min ? "is-ok" : ""}`}>
              {words} words {words >= min ? "✓" : `· ${min - words} to go`}
            </p>
          </section>
        </div>

        {confirming && (
          <div className="mx-overlay" onClick={() => setConfirming(false)}>
            <div
              className="mx-dialog mx-leave-dialog"
              role="dialog"
              aria-modal="true"
              aria-label="Submit Writing"
              onClick={(e) => e.stopPropagation()}
            >
              <h2>Submit your writing?</h2>
              <p className="mx-note">
                Your response ({activeTaskNums.includes(1) ? `Task 1: ${w1}w` : ""}
                {activeTaskNums.length === 2 ? " · " : ""}
                {activeTaskNums.includes(2) ? `Task 2: ${w2}w` : ""}) will be saved to History and
                opened side-by-side with the model and examiner commentary.
              </p>
              <div className="mx-dialog-actions">
                <button type="button" className="mx-btn" onClick={() => setConfirming(false)}>
                  Keep writing
                </button>
                <button
                  type="button"
                  className="mx-btn primary"
                  data-testid="of-writing-confirm"
                  onClick={finish}
                >
                  Submit &amp; compare
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </MarkableScope>
  );
}
