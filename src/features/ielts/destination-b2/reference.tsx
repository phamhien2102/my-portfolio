"use client";

import { useMemo, useState, type ReactNode } from "react";
import data from "./reference-data.json";
import "../destination-c1-c2/course.css";

type RefEntry = {
  word: string;
  pos?: string;
  def: string;
  example?: string;
};

type RefSection = {
  unit?: number;
  topic: string;
  entries: RefEntry[];
};

type IrregularVerb = { bare: string; past: string; participle: string };
type InfinitiveRow = { verb: string; meaning: string; example: string };
type ReportingPattern = { pattern: string; verbs: string; examples: string[] };
type UsUkCategory = { category: string; pairs: [string, string][] };

const glossarySections = data.glossary as RefSection[];
const phrasalSections = data.phrasal as RefSection[];
const phraseSections = data.phrases as RefSection[];
const patternSections = data.patterns as RefSection[];
const formationSections = data.formation as RefSection[];
const irregularVerbs = data.irregular as IrregularVerb[];
const infinitiveIng = data.infinitiveIng as InfinitiveRow[];
const reporting = data.reporting as ReportingPattern[];
const usUk = data.usUk as UsUkCategory[];

function sectionAnchor(topic: string) {
  return `b2-ref-${topic.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

function matchesQuery(entry: RefEntry, query: string) {
  if (!query) return true;
  const haystack =
    `${entry.word} ${entry.pos ?? ""} ${entry.def} ${entry.example ?? ""}`.toLowerCase();
  return haystack.includes(query);
}

function EntryList({
  entries,
  kind,
}: {
  entries: RefEntry[];
  kind: "definition" | "forms" | "phrases";
}) {
  if (entries.length === 0) {
    return <p className="c1-reference-empty">No matches.</p>;
  }

  return (
    <ul className="c1-reference-entries">
      {entries.map((entry, index) => (
        <li key={`${entry.word}-${entry.pos ?? ""}-${index}`} className="c1-reference-entry">
          <div className="c1-reference-head">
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
      ))}
    </ul>
  );
}

function SearchableBank({
  id,
  title,
  note,
  sections,
  kind,
  showTopicNav,
}: {
  id: string;
  title: string;
  note: string;
  sections: RefSection[];
  kind: "definition" | "forms" | "phrases";
  showTopicNav?: boolean;
}) {
  const [query, setQuery] = useState("");
  const normalised = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return sections
      .map((section) => ({
        ...section,
        entries: section.entries.filter((entry) => matchesQuery(entry, normalised)),
      }))
      .filter((section) => section.entries.length > 0);
  }, [sections, normalised]);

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
        <p className="c1-reference-count" aria-live="polite">
          {normalised ? `${shown} shown · ${total} total` : `${total} entries`}
        </p>
      </div>

      {showTopicNav && !normalised ? (
        <details className="c1-reference-toc-wrap">
          <summary>Jump to unit</summary>
          <nav className="c1-reference-toc" aria-label="Units in this glossary">
            {sections.map((section) => (
              <a key={section.topic} href={`#${sectionAnchor(section.topic)}`}>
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
              {section.topic}
              <span className="c1-reference-section-count">{section.entries.length}</span>
            </h3>
            <EntryList entries={section.entries} kind={kind} />
          </section>
        ))}
        {filtered.length === 0 ? (
          <p className="c1-reference-empty">No matches for “{query.trim()}”.</p>
        ) : null}
      </div>
    </article>
  );
}

function Rule({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="c1-rule">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

export function ReferenceIrregular() {
  const [query, setQuery] = useState("");
  const normalised = query.trim().toLowerCase();
  const rows = useMemo(() => {
    if (!normalised) return irregularVerbs;
    return irregularVerbs.filter((row) =>
      `${row.bare} ${row.past} ${row.participle}`.toLowerCase().includes(normalised),
    );
  }, [normalised]);

  return (
    <article id="b2-ref-irregular" className="c1-overview c1-reference">
      <h2>Reference · Irregular verbs</h2>
      <p className="c1-reference-note">
        Bare infinitive, past simple and past participle forms. Slash alternatives are both
        acceptable.
      </p>
      <div className="c1-reference-toolbar">
        <label className="c1-reference-search">
          <span className="sr-only">Search irregular verbs</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a verb…"
            autoComplete="off"
            spellCheck={false}
          />
        </label>
        <p className="c1-reference-count" aria-live="polite">
          {normalised
            ? `${rows.length} shown · ${irregularVerbs.length} total`
            : `${irregularVerbs.length} verbs`}
        </p>
      </div>
      <div className="c1-table-scroll">
        <table className="d1-grammar-table">
          <thead>
            <tr>
              <th scope="col">Bare infinitive</th>
              <th scope="col">Past simple</th>
              <th scope="col">Past participle</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.bare}>
                <th scope="row">{row.bare}</th>
                <td>{row.past}</td>
                <td>{row.participle}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length === 0 ? (
        <p className="c1-reference-empty">No matches for “{query.trim()}”.</p>
      ) : null}
    </article>
  );
}

export function ReferenceInfinitiveIng() {
  return (
    <article id="b2-ref-infinitive-ing" className="c1-overview c1-reference">
      <h2>Reference · Verbs + full infinitive or -ing</h2>
      <p className="c1-reference-note">
        Some verbs can be followed by the full infinitive or the -ing form. The choice depends on
        the meaning. [Unit 17]
      </p>
      <div className="c1-table-scroll">
        <table className="d1-grammar-table">
          <thead>
            <tr>
              <th scope="col">Verb</th>
              <th scope="col">Meaning</th>
              <th scope="col">Example</th>
            </tr>
          </thead>
          <tbody>
            {infinitiveIng.map((row) => (
              <tr key={row.verb}>
                <th scope="row">{row.verb}</th>
                <td>{row.meaning}</td>
                <td>
                  <em>{row.example}</em>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}

export function ReferenceReporting() {
  return (
    <article id="b2-ref-reporting" className="c1-overview c1-reference">
      <h2>Reference · Reporting verb patterns</h2>
      <p className="c1-reference-note">
        Different reporting verbs take different grammatical patterns. Some verbs can take more than
        one pattern. [Unit 21]
      </p>
      {reporting.map((block) => (
        <Rule key={block.pattern} title={block.pattern}>
          <p>
            <strong>Verbs:</strong> {block.verbs}
          </p>
          <ul>
            {block.examples.map((example) => (
              <li key={example}>
                <em>{example}</em>
              </li>
            ))}
          </ul>
        </Rule>
      ))}
    </article>
  );
}

export function ReferenceGlossary() {
  return (
    <SearchableBank
      id="b2-ref-glossary"
      title="Reference · Glossary"
      note="Topic vocabulary organised by unit. Search to filter across all units."
      sections={glossarySections}
      kind="definition"
      showTopicNav
    />
  );
}

export function ReferencePhrasal() {
  return (
    <SearchableBank
      id="b2-ref-phrasal"
      title="Reference · Phrasal verbs database"
      note="Search a particle or meaning to filter the list."
      sections={phrasalSections}
      kind="definition"
    />
  );
}

export function ReferencePhrases() {
  return (
    <SearchableBank
      id="b2-ref-phrases"
      title="Reference · Phrases and collocations database"
      note="Headwords with common phrases and collocations."
      sections={phraseSections}
      kind="phrases"
    />
  );
}

export function ReferencePatterns() {
  return (
    <SearchableBank
      id="b2-ref-patterns"
      title="Reference · Word patterns database"
      note="Prepositions, infinitives and -ing patterns that follow each headword."
      sections={patternSections}
      kind="phrases"
    />
  );
}

export function ReferenceFormation() {
  return (
    <SearchableBank
      id="b2-ref-formation"
      title="Reference · Word formation database"
      note="Word families — prefixes and suffixes in parentheses mark optional forms."
      sections={formationSections}
      kind="forms"
    />
  );
}

export function ReferenceUsUk() {
  const [query, setQuery] = useState("");
  const normalised = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!normalised) return usUk;
    return usUk
      .map((section) => ({
        ...section,
        pairs: section.pairs.filter(([us, uk]) =>
          `${section.category} ${us} ${uk}`.toLowerCase().includes(normalised),
        ),
      }))
      .filter((section) => section.pairs.length > 0);
  }, [normalised]);

  const total = usUk.reduce((sum, section) => sum + section.pairs.length, 0);
  const shown = filtered.reduce((sum, section) => sum + section.pairs.length, 0);

  return (
    <article id="b2-ref-us-uk" className="c1-overview c1-reference">
      <h2>Reference · US English vs UK English</h2>
      <p className="c1-reference-note">Vocabulary and spelling differences by topic.</p>
      <div className="c1-reference-toolbar">
        <label className="c1-reference-search">
          <span className="sr-only">Search US / UK English</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a word or topic…"
            autoComplete="off"
            spellCheck={false}
          />
        </label>
        <p className="c1-reference-count" aria-live="polite">
          {normalised ? `${shown} shown · ${total} total` : `${total} pairs`}
        </p>
      </div>

      {filtered.map((section) => (
        <section key={section.category} className="c1-us-uk">
          <h3>{section.category}</h3>
          <div className="c1-table-scroll">
            <table className="d1-grammar-table">
              <thead>
                <tr>
                  <th scope="col">US English</th>
                  <th scope="col">UK English</th>
                </tr>
              </thead>
              <tbody>
                {section.pairs.map(([us, uk]) => (
                  <tr key={`${us}-${uk}`}>
                    <td>{us}</td>
                    <td>{uk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
      {filtered.length === 0 ? (
        <p className="c1-reference-empty">No matches for “{query.trim()}”.</p>
      ) : null}
    </article>
  );
}
