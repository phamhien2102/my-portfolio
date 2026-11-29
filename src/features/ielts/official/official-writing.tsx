"use client";

import { useEffect, useState } from "react";

import { Task1Chart } from "../mock/chart";
import { Countdown, ExamTools, Intro } from "../mock/exam-parts";
import { MarkableScope, MarkableText } from "../mock/highlights";
import type { Highlight } from "../mock/run";
import { clock, useNow, usePersisted, wordCount } from "../mock/store";
import type { OfficialWriting as WritingData } from "./types";

const MINUTES = 60;

interface WritingRun {
  phase: "intro" | "running" | "done";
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
  timed: true,
  startedAt: 0,
  endsAt: 0,
  finishedAt: 0,
  t1: "",
  t2: "",
  highlights: [],
};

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
            Cambridge sample (Band {candidateSample.band})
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
  const [run, setRun] = usePersisted(`ielts.official.writing.${slug}`, EMPTY);
  const now = useNow();
  const [tab, setTab] = useState<1 | 2>(1);
  const [ideas, setIdeas] = useState(false);

  const highlights = run.highlights ?? [];
  const setHighlights = (next: Highlight[]) => setRun((r) => ({ ...r, highlights: next }));

  const timeUp = run.phase === "running" && run.timed && now > 0 && now >= run.endsAt;
  useEffect(() => {
    if (timeUp) setRun((r) => ({ ...r, phase: "done", finishedAt: Date.now() }));
  }, [timeUp, setRun]);

  if (run.phase === "intro") {
    return (
      <Intro
        title={`${title} · Academic Writing`}
        minutes={MINUTES}
        rules={[
          "2 tasks, 60 minutes: spend about 20 minutes on Task 1 (150+ words) and 40 minutes on Task 2 (250+ words).",
          "Task 2 carries twice the weight of Task 1 in your Writing band score.",
          "When you submit, compare your writing against both a Band 8.5 reference essay and Cambridge's graded candidate response with examiner commentary.",
          "Select words in prompts or model essays to bold-highlight in colour, save to Flashcards, or add a Note.",
        ]}
        onStart={(timed) =>
          setRun(() => ({
            ...EMPTY,
            phase: "running",
            timed,
            startedAt: Date.now(),
            endsAt: Date.now() + MINUTES * 60_000,
          }))
        }
      />
    );
  }

  const w1 = wordCount(run.t1);
  const w2 = wordCount(run.t2);

  if (run.phase === "done") {
    const used = run.finishedAt && run.startedAt ? run.finishedAt - run.startedAt : 0;
    return (
      <MarkableScope
        chapterId={`${title} · Writing`}
        highlights={highlights}
        onChange={setHighlights}
      >
        <section className="mx-card" data-testid="mx-result">
          <h2>Writing: compare and review</h2>
          <p className="mx-note">
            {used > 0 ? `Time used ${clock(used)}. ` : ""}Task 1: {w1} words (150+ required). Task
            2: {w2} words (250+ required).
          </p>
          {([1, 2] as const).map((n) => {
            const task = n === 1 ? test.task1 : test.task2;
            const text = n === 1 ? run.t1 : run.t2;
            return (
              <div key={n} className="mx-task-review">
                <h3>Task {n}</h3>
                <p className="mx-prompt">
                  <MarkableText scope={`w:t${n}:prompt`} text={task.prompt} preLine />
                </p>
                {n === 1 && <Task1VisualBlock visual={test.task1.visual} />}
                <div className="mx-two">
                  <div>
                    <h4>Your answer ({n === 1 ? w1 : w2} words)</h4>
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
          <button type="button" className="mx-btn" onClick={() => setRun(() => EMPTY)}>
            Write it again
          </button>
        </section>
      </MarkableScope>
    );
  }

  const remaining = run.endsAt - now;
  const task = tab === 1 ? test.task1 : test.task2;
  const text = tab === 1 ? run.t1 : run.t2;
  const min = tab === 1 ? 150 : 250;
  const words = tab === 1 ? w1 : w2;

  return (
    <MarkableScope
      chapterId={`${title} · Writing`}
      highlights={highlights}
      onChange={setHighlights}
    >
      <div className="mx-run mx-writing">
        <div className="mx-bar">
          <div className="mx-tabs" role="tablist" aria-label="Tasks">
            {([1, 2] as const).map((n) => (
              <button
                key={n}
                role="tab"
                type="button"
                aria-selected={tab === n}
                onClick={() => setTab(n)}
              >
                Task {n}
              </button>
            ))}
          </div>
          <Countdown timed={run.timed} remaining={remaining} />
          <ExamTools size={false} leaveHref="/ielts/official" onLeave={() => setRun(() => EMPTY)} />
          <button
            type="button"
            className="mx-btn primary"
            data-testid="mx-submit"
            onClick={() => {
              if (window.confirm("Finish the Writing test?"))
                setRun((r) => ({ ...r, phase: "done", finishedAt: Date.now() }));
            }}
          >
            Finish
          </button>
        </div>
        <div className="mx-split">
          <article className="mx-passage">
            <h2>Writing Task {tab}</h2>
            <p className="mx-hint">
              Select words in the prompt to bold-highlight in colour, add a flashcard, or attach a
              note.
            </p>
            <p className="mx-prompt">
              <MarkableText scope={`w:t${tab}:prompt`} text={task.prompt} preLine />
            </p>
            {tab === 1 ? (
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
              aria-label={`Task ${tab} answer`}
              value={text}
              spellCheck={false}
              placeholder={`Write your Task ${tab} answer here (at least ${min} words).`}
              onChange={(e) =>
                setRun((r) =>
                  tab === 1 ? { ...r, t1: e.target.value } : { ...r, t2: e.target.value },
                )
              }
            />
            <p className={`mx-words${words >= min ? "is-ok" : ""}`}>
              {words} words {words >= min ? "✓" : `· ${min - words} to go`}
            </p>
          </section>
        </div>
      </div>
    </MarkableScope>
  );
}
