"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/cn";

import { usePersisted } from "../mock/store";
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
  type PracticeScope,
} from "./history";
import {
  ChecklistSheetIcon,
  ExamLaptopIcon,
  HistoryClockIcon,
  SkillSketchIcon,
  TimerSketchIcon,
} from "./official-icons";
import type { OfficialSkill } from "./types";

export interface ScopeOption {
  scope: PracticeScope;
  /** Short title, e.g. "Full test", "Part 1", "Passage 2", "Task 1". */
  label: string;
  /** Question count / range summary, e.g. "Parts 1–4 · 40 questions" or "Q11–20". */
  meta: string;
  /** Default timer length in minutes when Timed is chosen. */
  minutes: number;
}

const SKILL_START: { skill: OfficialSkill } = { skill: "listening" };

function SearchGlassIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

/** Icon button that smoothly expands into a search input when clicked. */
export function HistorySearchBox({
  value,
  onChange,
  placeholder,
  ariaLabel,
}: {
  value: string;
  onChange: (next: string) => void;
  placeholder: string;
  ariaLabel: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const isOpen = expanded || value.length > 0;

  const handleIconClick = () => {
    if (isOpen && !value.trim()) {
      setExpanded(false);
      return;
    }
    setExpanded(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const closeSearch = () => {
    onChange("");
    setExpanded(false);
  };

  return (
    <div
      ref={wrapRef}
      className={cn("of-search-toggle", isOpen && "is-open")}
      onBlur={(e) => {
        if (!value.trim() && !wrapRef.current?.contains(e.relatedTarget as Node | null)) {
          setExpanded(false);
        }
      }}
    >
      <button
        type="button"
        className="of-search-icon-btn"
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        title={ariaLabel}
        data-testid="of-history-search-btn"
        onClick={handleIconClick}
      >
        <SearchGlassIcon />
      </button>
      <input
        ref={inputRef}
        type="text"
        tabIndex={isOpen ? 0 : -1}
        aria-hidden={!isOpen}
        className="of-history-search-input"
        value={value}
        placeholder={placeholder}
        aria-label={ariaLabel}
        data-testid="of-history-search-input"
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            closeSearch();
          }
        }}
      />
      {isOpen && (
        <button
          type="button"
          className="of-search-clear"
          aria-label="Close search"
          title="Close search"
          onClick={closeSearch}
        >
          ✕
        </button>
      )}
    </div>
  );
}

/** Intro launcher separating Full Exam simulation from 1-click per-part practice. */
export function ScopeIntro({
  title,
  rules,
  options,
  historyItems,
  onStart,
}: {
  title: string;
  rules: string[];
  options: ScopeOption[];
  historyItems: OfficialHistoryItem[];
  onStart: (scope: PracticeScope, timed: boolean, minutes: number) => void;
}) {
  const [timed, setTimed] = useState(true);

  const fullOption = options.find((o) => o.scope === "full") ?? options[0];
  const partOptions = options.filter((o) => o.scope !== "full");

  const latestByScope = useMemo(() => {
    const map = new Map<PracticeScope, OfficialHistoryItem>();
    for (const item of historyItems) {
      if (!map.has(item.scope)) map.set(item.scope, item);
    }
    return map;
  }, [historyItems]);

  const fullLast = latestByScope.get("full");

  return (
    <section className="mx-card mx-intro of-scope-card">
      <div className="of-intro-top">
        <h2>{title}</h2>
        <div className="of-timing-bar">
          <TimerSketchIcon size={17} />
          <span className="of-timing-label">Timer:</span>
          <div className="mx-mode of-timing-toggle" role="group" aria-label="Timer mode">
            <button type="button" aria-pressed={timed} onClick={() => setTimed(true)}>
              Timed
            </button>
            <button type="button" aria-pressed={!timed} onClick={() => setTimed(false)}>
              Untimed
            </button>
          </div>
        </div>
      </div>

      <ul className="of-rules-list">
        {rules.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>

      <div className={cn("of-full-row", Boolean(fullLast) && "is-done")}>
        <div className="of-full-left">
          <ExamLaptopIcon size={44} className="of-full-icon" />
          <div className="of-full-info">
            <div className="of-part-head">
              <b>Full Test</b>
              <span className="of-exam-tag">Exam simulation</span>
              {fullLast && <span className="of-scope-last">✓ {formatAttemptScore(fullLast)}</span>}
            </div>
            <p className="of-part-meta">
              {fullOption.meta} · {timed ? `${fullOption.minutes} min` : "Untimed"}
            </p>
          </div>
        </div>
        <button
          type="button"
          className="mx-btn primary"
          data-testid="mx-start"
          onClick={() => onStart("full", timed, fullOption.minutes)}
        >
          Start Full Test →
        </button>
      </div>

      {partOptions.length > 0 && (
        <>
          <div className="of-or-divider" role="separator">
            <span>Or practice a single part</span>
          </div>

          <div className="of-parts-grid" data-count={partOptions.length}>
            {partOptions.map((opt) => {
              const last = latestByScope.get(opt.scope);
              return (
                <div
                  key={String(opt.scope)}
                  className={cn("of-part-card", Boolean(last) && "is-done")}
                >
                  <div className="of-part-left">
                    <ChecklistSheetIcon size={34} className="of-part-icon" />
                    <div className="of-part-body">
                      <div className="of-part-head">
                        <b>{opt.label}</b>
                        {last && (
                          <span className="of-scope-last">✓ {formatAttemptScore(last)}</span>
                        )}
                      </div>
                      <p className="of-part-meta">
                        {opt.meta} · {timed ? `${opt.minutes} min` : "Untimed"}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="mx-btn of-part-start"
                    data-testid={`of-scope-${opt.scope}`}
                    onClick={() => onStart(opt.scope, timed, opt.minutes)}
                  >
                    Practice {opt.label} →
                  </button>
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}

/** Per-skill attempt history card rendered right below the Intro launcher. */
export function SkillHistoryCard({
  skillLabel,
  options,
  items,
  onReview,
  onDelete,
}: {
  skillLabel: string;
  options: ScopeOption[];
  items: OfficialHistoryItem[];
  onReview: (item: OfficialHistoryItem) => void;
  onDelete: (id: string) => void;
}) {
  const [query, setQuery] = useState("");

  const visible = useMemo(
    () => items.filter((x) => matchesHistorySearch(x, query)),
    [items, query],
  );

  return (
    <section className="mx-card of-history-card" data-testid="of-skill-history">
      <div className="of-history-head">
        <div className="of-history-heading">
          <HistoryClockIcon size={24} className="of-history-heading-icon" />
          <div>
            <span className="mx-eyebrow">Saved in this browser</span>
            <h2>
              {skillLabel} history{" "}
              {items.length > 0 && <span className="of-count-pill">{items.length}</span>}
            </h2>
          </div>
        </div>

        <HistorySearchBox
          value={query}
          onChange={setQuery}
          placeholder="Search part, score, date…"
          ariaLabel={`Search ${skillLabel} history`}
        />
      </div>

      {items.length === 0 ? (
        <p className="mx-note">
          No completed attempts yet. Finish the full test or any single part to review your score
          and answers here anytime.
        </p>
      ) : visible.length === 0 ? (
        <p className="mx-note">No saved results match &ldquo;{query.trim()}&rdquo;.</p>
      ) : (
        <ul className="of-history-list">
          {visible.map((item) => {
            const label = displayScopeLabel(item);
            const meta = options.find((o) => o.scope === item.scope)?.meta;
            return (
              <li key={item.id} className="of-history-row" data-testid="of-history-row">
                <div className="of-history-info">
                  <div className="of-history-title">
                    <b>{label}</b>
                    {meta && <span className="of-scope-tag muted">{meta}</span>}
                  </div>
                  <div className="of-history-meta">
                    <span className="of-score-pill">{formatAttemptScore(item)}</span>
                    <span>{formatAttemptDuration(item)}</span>
                    {item.finishedAt > 0 && <span>{formatAttemptDate(item.finishedAt)}</span>}
                  </div>
                </div>
                <div className="of-history-actions">
                  <button
                    type="button"
                    className="mx-btn"
                    data-testid="of-history-view"
                    onClick={() => onReview(item)}
                  >
                    View result
                  </button>
                  <button
                    type="button"
                    className="mx-tool of-del-btn"
                    aria-label={`Delete ${label} result`}
                    data-testid="of-history-delete"
                    onClick={() => onDelete(item.id)}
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
  );
}

/** Global History modal opened from the Topbar on /ielts-hub/official and /ielts-hub/official/[slug]. */
export function OfficialHistoryModal({ host, onClose }: { host: Element; onClose: () => void }) {
  const { items, deleteAttempt } = useOfficialHistory();
  const [, setSkill] = usePersisted("ielts.official.skill", SKILL_START);
  const [, setReviewTarget] = useHistoryReviewTarget();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const filtered = useMemo(
    () => items.filter((x) => matchesHistorySearch(x, query)),
    [items, query],
  );

  return createPortal(
    <div className="mx-overlay" onClick={onClose}>
      <div
        className="mx-dialog of-history-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Practice and exam history"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="of-history-modal-top">
          <div className="of-history-modal-title of-history-heading">
            <HistoryClockIcon size={24} className="of-history-heading-icon" />
            <div>
              <span className="mx-eyebrow">Academic Practice · Saved attempts</span>
              <h2>
                Result history{" "}
                {items.length > 0 && <span className="of-count-pill">{items.length}</span>}
              </h2>
            </div>
          </div>
          <div className="of-history-modal-search">
            <HistorySearchBox
              value={query}
              onChange={setQuery}
              placeholder="Search test, skill, part, score…"
              ariaLabel="Search result history"
            />
          </div>
          <button
            type="button"
            className="mx-tool of-history-modal-close"
            data-testid="of-history-modal-close"
            onClick={onClose}
          >
            Close ✕
          </button>
        </div>

        {items.length === 0 ? (
          <p className="mx-note">No completed attempts saved yet.</p>
        ) : filtered.length === 0 ? (
          <p className="mx-note">No saved results match &ldquo;{query.trim()}&rdquo;.</p>
        ) : (
          <ul className="of-history-list">
            {filtered.map((item) => {
              const label = displayScopeLabel(item);
              const paperLabel = displayPaperTitle(item);
              const targetSlug = resolvePaperSlug(item.paperSlug);
              return (
                <li key={item.id} className="of-history-row" data-testid="of-modal-history-row">
                  <div className="of-history-info">
                    <div className="of-history-title">
                      <span className="of-scope-tag">{paperLabel}</span>
                      <span className="of-scope-tag muted">
                        <SkillSketchIcon skill={item.skill} size={13} />
                        <span>{item.skill[0].toUpperCase() + item.skill.slice(1)}</span>
                      </span>
                      <b>{label}</b>
                    </div>
                    <div className="of-history-meta">
                      <span className="of-score-pill">{formatAttemptScore(item)}</span>
                      <span>{formatAttemptDuration(item)}</span>
                      {item.finishedAt > 0 && <span>{formatAttemptDate(item.finishedAt)}</span>}
                    </div>
                  </div>
                  <div className="of-history-actions">
                    <Link
                      href={`/ielts-hub/official/${targetSlug}`}
                      className="mx-btn"
                      onClick={() => {
                        setSkill(() => ({ skill: item.skill }));
                        setReviewTarget(() => ({ attemptId: item.id }));
                        onClose();
                      }}
                    >
                      View result
                    </Link>
                    <button
                      type="button"
                      className="mx-tool of-del-btn"
                      aria-label={`Delete ${paperLabel} ${label} result`}
                      onClick={() => {
                        deleteAttempt(item.id);
                        setReviewTarget((cur) =>
                          cur.attemptId === item.id ? { attemptId: null } : cur,
                        );
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>,
    host,
  );
}
