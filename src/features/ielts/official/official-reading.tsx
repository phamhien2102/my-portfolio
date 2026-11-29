"use client";

import { useEffect, useMemo, useState, type PointerEvent as ReactPointerEvent } from "react";

import { Countdown, ExamTools, Intro, ReviewDialog, SIZES, Stat, useUi } from "../mock/exam-parts";
import { MarkablePassage, MarkableScope, MarkableText } from "../mock/highlights";
import { EMPTY_RUN, startRun, type Highlight } from "../mock/run";
import { clock, useNow, usePersisted } from "../mock/store";
import { markSections } from "./marking";
import { OfficialQuestionGroup } from "./question-groups";
import { numbersOfGroup, type OfficialReading as ReadingData } from "./types";

const MINUTES = 60;

const RULES = [
  "3 passages, 40 questions, 60 minutes. Spend about 20 minutes on each passage.",
  "There is no extra time to copy answers: write them directly into the spaces as you read.",
  "Spelling counts; capital letters do not. Keep strictly to the word limit in every instruction.",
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
  const [run, setRun] = usePersisted(`ielts.official.reading.${slug}`, EMPTY_RUN);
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

  const total = passageOf.size;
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
    () => (run.phase === "done" ? markSections(test.passages, run.answers, "reading") : null),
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
        title={`${title} · Academic Reading`}
        minutes={MINUTES}
        rules={RULES}
        onStart={(timed) => setRun(() => startRun(timed, MINUTES))}
      />
    );
  }

  if (run.phase === "done" && marked) {
    const used = run.finishedAt && run.startedAt ? run.finishedAt - run.startedAt : 0;
    return (
      <MarkableScope
        chapterId={`${title} · Reading`}
        highlights={highlights}
        onChange={setHighlights}
      >
        <section className="mx-card" data-testid="mx-result">
          <h2>Reading result</h2>
          <div className="mx-stats">
            <Stat label="Raw score" value={`${marked.raw} / ${marked.total}`} />
            <Stat label="Band" value={marked.band.toFixed(1)} />
            {used > 0 && <Stat label="Time used" value={clock(used)} />}
            {test.passages.map((p, i) => {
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
          <button type="button" className="mx-btn" onClick={() => setRun(() => EMPTY_RUN)}>
            Take it again
          </button>
        </section>
      </MarkableScope>
    );
  }

  const passage = test.passages[tab];
  const answered = Object.values(run.answers).filter((v) => v.trim()).length;
  const remaining = run.endsAt - now;

  const go = (n: number) => {
    const next = Math.min(total, Math.max(1, n));
    setReviewing(false);
    setCurrent(next);
    setTab(passageOf.get(next) ?? 0);
    requestAnimationFrame(() =>
      document.getElementById(`q-${next}`)?.scrollIntoView({ block: "center" }),
    );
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
            {test.passages.map((p, i) => (
              <button
                key={p.title}
                role="tab"
                type="button"
                aria-selected={i === tab}
                onClick={() => setTab(i)}
              >
                Passage {i + 1}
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

        <div className="mx-split" style={{ ["--mx-left" as string]: `${ui.pct}%` }}>
          <article className="mx-passage" aria-label={`Passage ${tab + 1}`}>
            <h2>
              <MarkableText scope={`p:${tab}:title`} text={passage.title} />
            </h2>
            {passage.subtitle && (
              <p className="mx-sub">
                <MarkableText scope={`p:${tab}:sub`} text={passage.subtitle} />
              </p>
            )}
            <p className="mx-hint">
              Select words to bold-highlight in colour, add a flashcard, or attach a note.
            </p>
            <MarkablePassage
              key={tab}
              paragraphs={passage.paragraphs}
              passage={tab}
              highlights={highlights}
              onChange={setHighlights}
            />
            {passage.footnotes && passage.footnotes.length > 0 && (
              <footer className="of-footnotes" aria-label="Glossary">
                {passage.footnotes.map((fn, fi) => (
                  <p key={fn}>
                    <MarkableText scope={`p:${tab}:fn:${fi}`} text={fn} />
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
                scopePrefix={`r:${tab}:${gi}`}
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
          {test.passages.map((p, i) => {
            const nums = [...passageOf.entries()]
              .filter(([, pi]) => pi === i)
              .map(([n]) => n)
              .sort((a, b) => a - b);
            const done = nums.filter((n) => (run.answers[n] ?? "").trim()).length;
            return (
              <div key={p.title} className="mx-part">
                <span className="mx-part-name">
                  Part {i + 1}{" "}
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
