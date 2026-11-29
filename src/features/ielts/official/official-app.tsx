"use client";

import Link from "next/link";
import { useState } from "react";

import { FlashcardsPanel } from "../components/flashcards-panel";
import { useFlashcards } from "../lib/study-store";
import { EMPTY_RUN } from "../mock/run";
import { usePersisted, wordCount } from "../mock/store";
import { OFFICIAL_PAPERS, UPCOMING_PAPERS } from "./data";
import { markSections } from "./marking";
import { OfficialListeningTest } from "./official-listening";
import { OfficialReadingTest } from "./official-reading";
import { OfficialSpeakingTest } from "./official-speaking";
import { OfficialWritingTest } from "./official-writing";
import type { OfficialPaper, OfficialSkill } from "./types";

const START: { skill: OfficialSkill } = { skill: "listening" };

const SKILLS: { id: OfficialSkill; label: string; time: string }[] = [
  { id: "listening", label: "Listening", time: "40 min · audio" },
  { id: "reading", label: "Reading", time: "60 min · 3 passages" },
  { id: "writing", label: "Writing", time: "60 min · 2 tasks" },
  { id: "speaking", label: "Speaking", time: "11–14 min · 3 parts" },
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

function TopbarActions({ onOpenCards }: { onOpenCards: () => void }) {
  const flashcards = useFlashcards();
  const cardCount = flashcards.items.length;
  return (
    <div className="topbar-right">
      <button type="button" className="cards-btn" onClick={onOpenCards}>
        Flashcards{cardCount > 0 && <span>{cardCount}</span>}
      </button>
      <Link className="cards-btn" href="/ielts">
        Course reader
      </Link>
    </div>
  );
}

function PaperStatusCard({ paper }: { paper: OfficialPaper }) {
  const [lRun] = usePersisted(`ielts.official.listening.${paper.slug}`, EMPTY_RUN);
  const [rRun] = usePersisted(`ielts.official.reading.${paper.slug}`, EMPTY_RUN);
  const [wRun] = usePersisted(`ielts.official.writing.${paper.slug}`, EMPTY_WRITING);
  const [, setSkill] = usePersisted("ielts.official.skill", START);

  const lScore =
    lRun.phase === "done"
      ? `Band ${markSections(paper.listening.parts, lRun.answers, "listening").band.toFixed(1)}`
      : lRun.phase === "running"
        ? "In progress"
        : null;

  const rScore =
    rRun.phase === "done"
      ? `Band ${markSections(paper.reading.passages, rRun.answers, "reading").band.toFixed(1)}`
      : rRun.phase === "running"
        ? "In progress"
        : null;

  const wScore =
    wRun.phase === "done"
      ? `${wordCount(wRun.t1) + wordCount(wRun.t2)}w done`
      : wRun.phase === "running"
        ? "In progress"
        : null;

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
          className={`of-skill-pill${lRun.phase === "done" ? "is-done" : ""}`}
          onClick={() => setSkill(() => ({ skill: "listening" }))}
        >
          Listening{lScore ? ` · ${lScore}` : ""}
        </Link>
        <Link
          href={`/ielts/official/${paper.slug}`}
          className={`of-skill-pill${rRun.phase === "done" ? "is-done" : ""}`}
          onClick={() => setSkill(() => ({ skill: "reading" }))}
        >
          Reading{rScore ? ` · ${rScore}` : ""}
        </Link>
        <Link
          href={`/ielts/official/${paper.slug}`}
          className={`of-skill-pill${wRun.phase === "done" ? "is-done" : ""}`}
          onClick={() => setSkill(() => ({ skill: "writing" }))}
        >
          Writing{wScore ? ` · ${wScore}` : ""}
        </Link>
        <Link
          href={`/ielts/official/${paper.slug}`}
          className="of-skill-pill"
          onClick={() => setSkill(() => ({ skill: "speaking" }))}
        >
          Speaking
        </Link>
      </div>

      <div>
        <Link href={`/ielts/official/${paper.slug}`} className="mx-btn primary">
          Open {paper.title} →
        </Link>
      </div>
    </article>
  );
}

/** Unlisted index of authentic Cambridge IELTS papers (/ielts/official). */
export function OfficialHubApp({ fontClassName }: { fontClassName: string }) {
  const [cardsOpen, setCardsOpen] = useState(false);

  return (
    <div data-page-theme="light" className={`ielts-app mx-app ${fontClassName}`}>
      <header className="topbar">
        <div className="topbar-left">
          <Link className="brand" href="/ielts">
            <span className="brand-name">
              <span>IELTS Practice</span>
            </span>
          </Link>
        </div>
        <TopbarActions onOpenCards={() => setCardsOpen(true)} />
      </header>

      <main className="mx-main">
        <p className="mx-eyebrow">Private practice room · Cambridge IELTS 21 Academic</p>
        <h1>Official Practice Tests</h1>
        <p className="mx-note">
          Full computer-delivered papers with integrated Listening audio and transcripts,
          split-screen Reading, colour bold-highlighting, Flashcards &amp; Notes across all 4
          skills, Writing samples with examiner commentary, and Speaking voice recording.
        </p>

        <div className="of-hub-grid">
          {OFFICIAL_PAPERS.map((paper) => (
            <PaperStatusCard key={paper.slug} paper={paper} />
          ))}
          {UPCOMING_PAPERS.map((u) => (
            <article key={u.testNumber} className="of-paper-card is-upcoming">
              <div>
                <div className="of-paper-top">
                  <span className="mx-eyebrow">Cambridge IELTS 21 · Academic</span>
                  <span className="of-badge muted">Queued</span>
                </div>
                <h2>{u.title}</h2>
                <p className="of-paper-sub">{u.subtitle}</p>
              </div>
              <p className="mx-note">Ready to add next from the Cam 21 source PDF &amp; audio.</p>
            </article>
          ))}
        </div>
      </main>

      {cardsOpen && <FlashcardsPanel onClose={() => setCardsOpen(false)} />}
    </div>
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
  const setSkill = (s: OfficialSkill) => setPick(() => ({ skill: s }));
  const [cardsOpen, setCardsOpen] = useState(false);

  return (
    <div data-page-theme="light" className={`ielts-app mx-app ${fontClassName}`}>
      <header className="topbar">
        <div className="topbar-left">
          <Link className="brand" href="/ielts/official">
            <span className="brand-name">
              <span>← Official Tests</span>
            </span>
          </Link>
        </div>
        <TopbarActions onOpenCards={() => setCardsOpen(true)} />
      </header>

      <main className="mx-main">
        <p className="mx-eyebrow">{paper.book} · Unlisted</p>
        <h1>{paper.title}</h1>

        {OFFICIAL_PAPERS.length > 1 && (
          <div className="mx-bands" role="tablist" aria-label="Official test">
            {OFFICIAL_PAPERS.map((p) => (
              <Link
                key={p.slug}
                href={`/ielts/official/${p.slug}`}
                role="tab"
                aria-selected={p.slug === paper.slug}
              >
                Test {p.testNumber}
              </Link>
            ))}
          </div>
        )}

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
    </div>
  );
}
