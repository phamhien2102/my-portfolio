"use client";

import { useMemo, useState } from "react";
import data from "./reference-data.json";
import { referenceEntryId, useReferenceLearned, type ReferenceBank } from "./reference-learned";
import {
  parseIdioms,
  parsePhrasalVerbs,
  parsePhrases,
  parseTopicVocabulary,
  parseWordFormation,
  type RefEntry,
  type RefSection,
} from "./reference-parse";
import "./course.css";

type PageChunk = { page: number; title?: string; body: string };
type LearnedFilter = "all" | "learned" | "todo";

const topicSections = parseTopicVocabulary(data.topicVocabulary as PageChunk[]);
const phrasalSections = parsePhrasalVerbs(data.phrasalVerbs as PageChunk[]);
const phraseSections = parsePhrases(data.phrases as PageChunk[]);
const idiomSections = parseIdioms(data.idioms as PageChunk[]);
const wordFormationSections = parseWordFormation(data.wordFormation as PageChunk[]);

function sectionAnchor(topic: string) {
  return `ref-${topic.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

function matchesQuery(entry: RefEntry, query: string) {
  if (!query) return true;
  const haystack =
    `${entry.word} ${entry.pos ?? ""} ${entry.def} ${entry.example ?? ""}`.toLowerCase();
  return haystack.includes(query);
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {filled ? (
        <path
          fill="currentColor"
          d="M12 2.8l2.6 6.3 6.8.6-5.2 4.5 1.6 6.6L12 17.5 6.2 20.8l1.6-6.6L2.6 9.7l6.8-.6L12 2.8z"
        />
      ) : (
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
          d="M12 3.2l2.4 5.8 6.3.55-4.8 4.15 1.45 6.1L12 16.7l-5.35 3.1 1.45-6.1-4.8-4.15 6.3-.55L12 3.2z"
        />
      )}
    </svg>
  );
}

function EntryList({
  entries,
  kind,
  bank,
}: {
  entries: RefEntry[];
  kind: "definition" | "forms" | "phrases";
  bank: ReferenceBank;
}) {
  const { isLearned, toggle } = useReferenceLearned();

  if (entries.length === 0) {
    return <p className="c1-reference-empty">No matches.</p>;
  }

  return (
    <ul className="c1-reference-entries">
      {entries.map((entry, index) => {
        const id = referenceEntryId(bank, entry);
        const learned = isLearned(id);
        return (
          <li
            key={`${entry.word}-${entry.pos ?? ""}-${index}`}
            className={learned ? "c1-reference-entry is-learned" : "c1-reference-entry"}
          >
            <div className="c1-reference-head">
              <button
                type="button"
                className="c1-reference-star"
                aria-pressed={learned}
                aria-label={
                  learned ? `Unmark ${entry.word} as learned` : `Mark ${entry.word} as learned`
                }
                onClick={() => toggle(id)}
              >
                <StarIcon filled={learned} />
              </button>
              <span className="c1-reference-word">{entry.word}</span>
              {entry.pos ? <span className="c1-reference-pos">({entry.pos})</span> : null}
            </div>
            {kind === "phrases" || kind === "forms" ? (
              <p className="c1-reference-def">{entry.def}</p>
            ) : (
              <>
                <p className="c1-reference-def">{entry.def}</p>
                {entry.example ? <p className="c1-reference-example">{entry.example}</p> : null}
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function ReferenceShell({
  id,
  title,
  note,
  sections,
  kind,
  bank,
  showTopicNav,
}: {
  id: string;
  title: string;
  note: string;
  sections: RefSection[];
  kind: "definition" | "forms" | "phrases";
  bank: ReferenceBank;
  showTopicNav?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<LearnedFilter>("all");
  const normalised = query.trim().toLowerCase();
  const { isLearned, countOf } = useReferenceLearned();

  const allIds = useMemo(
    () =>
      sections.flatMap((section) => section.entries.map((entry) => referenceEntryId(bank, entry))),
    [sections, bank],
  );
  const learnedHere = countOf(allIds);

  const filtered = useMemo(() => {
    return sections
      .map((section) => ({
        ...section,
        entries: section.entries.filter((entry) => {
          if (!matchesQuery(entry, normalised)) return false;
          if (filter === "all") return true;
          const learned = isLearned(referenceEntryId(bank, entry));
          return filter === "learned" ? learned : !learned;
        }),
      }))
      .filter((section) => section.entries.length > 0);
    // isLearned closes over the current learned snapshot from useSyncExternalStore.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- learnedHere tracks store changes
  }, [sections, normalised, filter, bank, learnedHere]);

  const total = sections.reduce((sum, section) => sum + section.entries.length, 0);
  const shown = filtered.reduce((sum, section) => sum + section.entries.length, 0);

  return (
    <article id={id} className="c1-overview c1-reference">
      <h2>{title}</h2>
      <p className="c1-reference-note">{note}</p>

      <div className="c1-reference-toolbar">
        <label className="c1-reference-search">
          <span className="sr-only">Search this reference</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search words, meanings, examples…"
            autoComplete="off"
            spellCheck={false}
          />
        </label>
        <div className="c1-reference-filter" role="group" aria-label="Filter by learned">
          {(
            [
              ["all", "All"],
              ["learned", "Learned"],
              ["todo", "To learn"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="c1-reference-count" aria-live="polite">
          {normalised || filter !== "all"
            ? `${shown} shown · ${learnedHere}/${total} learned`
            : `${learnedHere}/${total} learned`}
        </p>
      </div>

      {showTopicNav && !normalised && filter === "all" ? (
        <details className="c1-reference-toc-wrap">
          <summary>Jump to topic</summary>
          <nav className="c1-reference-toc" aria-label="Topics in this reference">
            {sections.map((section) => (
              <a key={section.topic} href={`#${sectionAnchor(section.topic)}`}>
                {section.unit ? `U${section.unit} · ` : null}
                {section.topic}
              </a>
            ))}
          </nav>
        </details>
      ) : null}

      <div className="c1-reference-pages">
        {filtered.map((section) => (
          <section
            key={section.topic}
            id={showTopicNav ? sectionAnchor(section.topic) : undefined}
            className="c1-reference-page"
          >
            <h3>
              {section.unit ? `Unit ${section.unit} · ` : null}
              {section.topic}
              <span className="c1-reference-section-count">{section.entries.length}</span>
            </h3>
            <EntryList entries={section.entries} kind={kind} bank={bank} />
          </section>
        ))}
        {filtered.length === 0 ? (
          <p className="c1-reference-empty">
            {filter === "learned"
              ? "No learned entries yet. Tap the star on a word to mark it."
              : normalised
                ? `No matches for “${query.trim()}”.`
                : "No entries in this filter."}
          </p>
        ) : null}
      </div>
    </article>
  );
}

export function ReferenceTopicVocabulary() {
  return (
    <ReferenceShell
      id="c1-ref-topic"
      title="Reference · Topic vocabulary"
      note="Tap the star to mark a word as learned. Use search or jump to a topic."
      sections={topicSections}
      kind="definition"
      bank="topic"
      showTopicNav
    />
  );
}

export function ReferencePhrasalVerbs() {
  return (
    <ReferenceShell
      id="c1-ref-phrasal"
      title="Reference · Phrasal verbs"
      note="Tap the star to mark a phrasal verb as learned. Search to filter the list."
      sections={phrasalSections}
      kind="definition"
      bank="phrasal"
    />
  );
}

export function ReferencePhrases() {
  return (
    <ReferenceShell
      id="c1-ref-phrases"
      title="Reference · Phrases, patterns and collocations"
      note="Tap the star to mark a headword as learned."
      sections={phraseSections}
      kind="phrases"
      bank="phrases"
    />
  );
}

export function ReferenceIdioms() {
  return (
    <ReferenceShell
      id="c1-ref-idioms"
      title="Reference · Idioms"
      note="Tap the star to mark an idiom as learned. Search to filter the list."
      sections={idiomSections}
      kind="definition"
      bank="idioms"
    />
  );
}

export function ReferenceWordFormation() {
  return (
    <ReferenceShell
      id="c1-ref-word-formation"
      title="Reference · Word formation"
      note="Tap the star to mark a word family as learned."
      sections={wordFormationSections}
      kind="forms"
      bank="word-formation"
    />
  );
}
