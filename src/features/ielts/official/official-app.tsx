"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { FlashcardsPanel } from "../components/flashcards-panel";
import { useFlashcards } from "../lib/study-store";
import { EMPTY_RUN } from "../mock/run";
import { usePersisted, wordCount } from "../mock/store";
import { OFFICIAL_PAPERS, UPCOMING_PAPERS } from "./data";
import {
  displayPaperTitle,
  displayScopeLabel,
  formatAttemptDate,
  formatAttemptDuration,
  formatAttemptScore,
  matchesHistorySearch,
  resolvePaperSlug,
  useHistoryReviewTarget,
  useOfficialHistory,
  type OfficialHistoryItem,
} from "./history";
import { HistorySearchBox, OfficialHistoryModal } from "./history-ui";
import { markSections } from "./marking";
import { OfficialListeningTest } from "./official-listening";
import { OfficialReadingTest } from "./official-reading";
import { OfficialSpeakingTest } from "./official-speaking";
import { OfficialWritingTest } from "./official-writing";
import type { OfficialPaper, OfficialSkill } from "./types";

const START: { skill: OfficialSkill } = { skill: "listening" };

const SKILLS: { id: OfficialSkill; label: string; time: string }[] = [
  { id: "listening", label: "Listening", time: "40 min · Full / Part 1–4" },
  { id: "reading", label: "Reading", time: "60 min · Full / Passage 1–3" },
  { id: "writing", label: "Writing", time: "60 min · Full / Task 1–2" },
  { id: "speaking", label: "Speaking", time: "11–14 min · Part 1–3" },
];

const EMPTY_WRITING = {
  phase: "intro" as "intro" | "running" | "done",
  timed: true,
  startedAt: 0,
  endsAt: 0,
  finishedAt: 0,
  t1: "",
  t2: "",
};

function TopbarActions({
  onOpenCards,
  onOpenHistory,
}: {
  onOpenCards: () => void;
  onOpenHistory: (host: Element) => void;
}) {
  const flashcards = useFlashcards();
  const { items } = useOfficialHistory();
  const cardCount = flashcards.items.length;
  const historyCount = items.length;
  return (
    <div className="topbar-right">
      <button
        type="button"
        className="cards-btn"
        data-testid="of-topbar-history"
        onClick={(e) => onOpenHistory(e.currentTarget.closest(".mx-app") ?? document.body)}
      >
        History{historyCount > 0 && <span>{historyCount}</span>}
      </button>
      <button type="button" className="cards-btn" onClick={onOpenCards}>
        Flashcards{cardCount > 0 && <span>{cardCount}</span>}
      </button>
      <Link className="cards-btn" href="/ielts">
        Course reader
      </Link>
    </div>
  );
}

function PaperStatusCard({
  paper,
  paperHistory,
}: {
  paper: OfficialPaper;
  paperHistory: OfficialHistoryItem[];
}) {
  const [lRun] = usePersisted(`ielts.official.listening.${paper.slug}`, EMPTY_RUN);
  const [rRun] = usePersisted(`ielts.official.reading.${paper.slug}`, EMPTY_RUN);
  const [wRun] = usePersisted(`ielts.official.writing.${paper.slug}`, EMPTY_WRITING);
  const [, setSkill] = usePersisted("ielts.official.skill", START);
  const [, setReviewTarget] = useHistoryReviewTarget();

  const lastL = paperHistory.find((x) => x.skill === "listening");
  const lastR = paperHistory.find((x) => x.skill === "reading");
  const lastW = paperHistory.find((x) => x.skill === "writing");

  const lScore =
    lRun.phase === "running"
      ? "In progress"
      : lastL
        ? formatAttemptScore(lastL)
        : lRun.phase === "done"
          ? `Band ${markSections(paper.listening.parts, lRun.answers, "listening").band.toFixed(1)}`
          : null;

  const rScore =
    rRun.phase === "running"
      ? "In progress"
      : lastR
        ? formatAttemptScore(lastR)
        : rRun.phase === "done"
          ? `Band ${markSections(paper.reading.passages, rRun.answers, "reading").band.toFixed(1)}`
          : null;

  const wScore =
    wRun.phase === "running"
      ? "In progress"
      : lastW
        ? formatAttemptScore(lastW)
        : wRun.phase === "done"
          ? `${wordCount(wRun.t1) + wordCount(wRun.t2)}w done`
          : null;

  const lDone = lRun.phase !== "running" && (Boolean(lastL) || lRun.phase === "done");
  const rDone = rRun.phase !== "running" && (Boolean(lastR) || rRun.phase === "done");
  const wDone = wRun.phase !== "running" && (Boolean(lastW) || wRun.phase === "done");

  const openSkill = (s: OfficialSkill) => {
    setSkill(() => ({ skill: s }));
    setReviewTarget(() => ({ attemptId: null }));
  };

  return (
    <article className="of-paper-card">
      <div>
        <div className="of-paper-top">
          <span className="mx-eyebrow">{paper.book}</span>
          <span className="of-badge">Ready</span>
        </div>
        <h2>{paper.title}</h2>
        <p className="of-paper-sub">{paper.subtitle}</p>
      </div>

      <div className="of-skill-pills">
        <Link
          href={`/ielts/official/${paper.slug}`}
          className={`of-skill-pill${lDone ? "is-done" : ""}`}
          onClick={() => openSkill("listening")}
        >
          Listening{lScore ? ` · ${lScore}` : ""}
        </Link>
        <Link
          href={`/ielts/official/${paper.slug}`}
          className={`of-skill-pill${rDone ? "is-done" : ""}`}
          onClick={() => openSkill("reading")}
        >
          Reading{rScore ? ` · ${rScore}` : ""}
        </Link>
        <Link
          href={`/ielts/official/${paper.slug}`}
          className={`of-skill-pill${wDone ? "is-done" : ""}`}
          onClick={() => openSkill("writing")}
        >
          Writing{wScore ? ` · ${wScore}` : ""}
        </Link>
        <Link
          href={`/ielts/official/${paper.slug}`}
          className="of-skill-pill"
          onClick={() => openSkill("speaking")}
        >
          Speaking
        </Link>
      </div>

      <div>
        <Link
          href={`/ielts/official/${paper.slug}`}
          className="mx-btn primary"
          onClick={() => setReviewTarget(() => ({ attemptId: null }))}
        >
          Open {paper.title} →
        </Link>
      </div>
    </article>
  );
}

/** Shown below 1024px — full computer-delivered IELTS papers require a laptop/desktop viewport. */
function LaptopOnlyNotice({ fontClassName }: { fontClassName: string }) {
  return (
    <main
      data-page-theme="light"
      data-testid="mobile-notice"
      className={`ielts-app mx-app of-laptop-only ${fontClassName}`}
    >
      <div className="of-notice-card">
        <div className="of-notice-icon" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="4" width="18" height="12" rx="2" />
            <path d="M2 20h20" />
          </svg>
        </div>
        <h1 className="brand-name of-notice-brand">
          Academic <span>Practice</span>
        </h1>
        <p className="of-notice-lead">Laptop / Desktop only</p>
        <p className="of-notice-copy">
          Full computer-delivered IELTS Academic tests — split-screen Reading passages, Listening
          audio &amp; 40-question palettes, and side-by-side Writing review — require a laptop or
          desktop screen (at least 1024 px wide).
        </p>
        <p className="of-notice-copy">
          Open this link on your laptop to take full tests or practice individual parts.
        </p>
        <Link href="/ielts" className="mx-btn primary of-notice-btn">
          Open Course Reader →
        </Link>
      </div>
    </main>
  );
}

/** Unlisted index of full IELTS Academic practice papers (/ielts/official). */
export function OfficialHubApp({ fontClassName }: { fontClassName: string }) {
  const [cardsOpen, setCardsOpen] = useState(false);
  const [historyHost, setHistoryHost] = useState<Element | null>(null);
  const [historyQuery, setHistoryQuery] = useState("");
  const { items, deleteAttempt } = useOfficialHistory();
  const [, setSkill] = usePersisted("ielts.official.skill", START);
  const [, setReviewTarget] = useHistoryReviewTarget();

  const filteredHistory = useMemo(
    () => items.filter((x) => matchesHistorySearch(x, historyQuery)),
    [items, historyQuery],
  );

  const historyByPaper = useMemo(() => {
    const map = new Map<string, OfficialHistoryItem[]>();
    for (const item of items) {
      const key = resolvePaperSlug(item.paperSlug);
      const list = map.get(key) ?? [];
      list.push(item);
      map.set(key, list);
    }
    return map;
  }, [items]);

  return (
    <>
      <LaptopOnlyNotice fontClassName={fontClassName} />
      <div data-page-theme="light" className={`ielts-app mx-app of-desktop-shell ${fontClassName}`}>
        <header className="topbar">
          <div className="topbar-left">
            <Link className="brand" href="/ielts">
              <span className="brand-name">
                <span>IELTS Practice</span>
              </span>
            </Link>
          </div>
          <TopbarActions
            onOpenCards={() => setCardsOpen(true)}
            onOpenHistory={(host) => setHistoryHost(host)}
          />
        </header>

        <main className="mx-main">
          <p className="mx-eyebrow">Private practice room · IELTS Academic</p>
          <h1>Academic Practice Tests</h1>
          <p className="mx-note">
            Take full computer-delivered papers or practice individual parts, with integrated
            Listening audio and transcripts, split-screen Reading, colour bold-highlighting,
            Flashcards &amp; Notes, Writing examiner commentary, Speaking recording, and saved
            result history.
          </p>

          <div className="of-hub-grid">
            {OFFICIAL_PAPERS.map((paper) => (
              <PaperStatusCard
                key={paper.slug}
                paper={paper}
                paperHistory={historyByPaper.get(paper.slug) ?? []}
              />
            ))}
            {UPCOMING_PAPERS.map((u) => (
              <article key={u.testNumber} className="of-paper-card is-upcoming">
                <div>
                  <div className="of-paper-top">
                    <span className="mx-eyebrow">Academic Practice</span>
                    <span className="of-badge muted">Queued</span>
                  </div>
                  <h2>{u.title}</h2>
                  <p className="of-paper-sub">{u.subtitle}</p>
                </div>
                <p className="mx-note">Ready to add next practice paper.</p>
              </article>
            ))}
          </div>

          <section className="mx-card of-history-card" data-testid="of-hub-history">
            <div className="of-history-head">
              <div>
                <span className="mx-eyebrow">Saved in this browser</span>
                <h2>
                  Practice &amp; exam history{" "}
                  {items.length > 0 && <span className="of-count-pill">{items.length}</span>}
                </h2>
              </div>

              <HistorySearchBox
                value={historyQuery}
                onChange={setHistoryQuery}
                placeholder="Search test, skill, part, score…"
                ariaLabel="Search practice and exam history"
              />
            </div>

            {items.length === 0 ? (
              <p className="mx-note">
                No completed parts or full tests yet. Finish any part inside Test 1–4 and your
                results will appear here so you can review or delete them anytime.
              </p>
            ) : filteredHistory.length === 0 ? (
              <p className="mx-note">No saved results match &ldquo;{historyQuery.trim()}&rdquo;.</p>
            ) : (
              <ul className="of-history-list">
                {filteredHistory.map((item) => {
                  const paperLabel = displayPaperTitle(item);
                  const targetSlug = resolvePaperSlug(item.paperSlug);
                  return (
                    <li key={item.id} className="of-history-row" data-testid="of-hub-history-row">
                      <div className="of-history-info">
                        <div className="of-history-title">
                          <span className="of-scope-tag">{paperLabel}</span>
                          <span className="of-scope-tag muted">
                            {item.skill[0].toUpperCase() + item.skill.slice(1)}
                          </span>
                          <b>{displayScopeLabel(item)}</b>
                        </div>
                        <div className="of-history-meta">
                          <span className="of-score-pill">{formatAttemptScore(item)}</span>
                          <span>{formatAttemptDuration(item)}</span>
                          {item.finishedAt > 0 && <span>{formatAttemptDate(item.finishedAt)}</span>}
                        </div>
                      </div>
                      <div className="of-history-actions">
                        <Link
                          href={`/ielts/official/${targetSlug}`}
                          className="mx-btn"
                          data-testid="of-hub-history-view"
                          onClick={() => {
                            setSkill(() => ({ skill: item.skill }));
                            setReviewTarget(() => ({ attemptId: item.id }));
                          }}
                        >
                          View result
                        </Link>
                        <button
                          type="button"
                          className="mx-tool of-del-btn"
                          aria-label={`Delete ${paperLabel} ${displayScopeLabel(item)} result`}
                          data-testid="of-hub-history-delete"
                          onClick={() => deleteAttempt(item.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </main>

        {cardsOpen && <FlashcardsPanel onClose={() => setCardsOpen(false)} />}
        {historyHost && (
          <OfficialHistoryModal host={historyHost} onClose={() => setHistoryHost(null)} />
        )}
      </div>
    </>
  );
}

/** Full 4-skill exam screen for one official paper (/ielts/official/[slug]). */
export function OfficialExamApp({
  paper,
  fontClassName,
}: {
  paper: OfficialPaper;
  fontClassName: string;
}) {
  const [{ skill }, setPick] = usePersisted("ielts.official.skill", START);
  const [, setReviewTarget] = useHistoryReviewTarget();
  const setSkill = (s: OfficialSkill) => {
    setPick(() => ({ skill: s }));
    setReviewTarget(() => ({ attemptId: null }));
  };
  const [cardsOpen, setCardsOpen] = useState(false);
  const [historyHost, setHistoryHost] = useState<Element | null>(null);

  return (
    <>
      <LaptopOnlyNotice fontClassName={fontClassName} />
      <div data-page-theme="light" className={`ielts-app mx-app of-desktop-shell ${fontClassName}`}>
        <header className="topbar">
          <div className="topbar-left">
            <Link className="brand" href="/ielts/official">
              <span className="brand-name">
                <span>← Official Tests</span>
              </span>
            </Link>
          </div>
          <TopbarActions
            onOpenCards={() => setCardsOpen(true)}
            onOpenHistory={(host) => setHistoryHost(host)}
          />
        </header>

        <main className="mx-main">
          <p className="mx-eyebrow">{paper.book} · Unlisted</p>
          <h1>{paper.title}</h1>

          <div className="mx-skills" role="tablist" aria-label="Skill">
            {SKILLS.map((s) => (
              <button
                key={s.id}
                role="tab"
                type="button"
                aria-selected={skill === s.id}
                onClick={() => setSkill(s.id)}
                data-testid={`of-skill-${s.id}`}
              >
                {s.label}
                <small>{s.time}</small>
              </button>
            ))}
          </div>

          {skill === "listening" && (
            <OfficialListeningTest
              key={paper.slug}
              slug={paper.slug}
              title={paper.title}
              test={paper.listening}
            />
          )}
          {skill === "reading" && (
            <OfficialReadingTest
              key={paper.slug}
              slug={paper.slug}
              title={paper.title}
              test={paper.reading}
            />
          )}
          {skill === "writing" && (
            <OfficialWritingTest
              key={paper.slug}
              slug={paper.slug}
              title={paper.title}
              test={paper.writing}
            />
          )}
          {skill === "speaking" && (
            <OfficialSpeakingTest key={paper.slug} slug={paper.slug} test={paper.speaking} />
          )}
        </main>

        {cardsOpen && <FlashcardsPanel onClose={() => setCardsOpen(false)} />}
        {historyHost && (
          <OfficialHistoryModal host={historyHost} onClose={() => setHistoryHost(null)} />
        )}
      </div>
    </>
  );
}
