"use client";

import Link from "next/link";
import {
  useId,
  useMemo,
  useRef,
  useState,
  useTransition,
  type ChangeEvent,
  type FormEvent,
} from "react";

import type { Bookmark, BookmarkFilter, Collection } from "../types";
import { organizeMany, suggestOrganization } from "../lib/ai-organize";
import {
  downloadBlob,
  exportJson,
  exportNetscapeHtml,
  nextCollectionColor,
  parseImportedJson,
  parseNetscapeHtml,
} from "../lib/import-export";
import {
  canonicalizeUrl,
  faviconFor,
  fetchLinkMetadata,
  pagePreviewFor,
} from "../lib/metadata";
import {
  addBookmark,
  addCollection,
  mergeBookmarks,
  removeBookmark,
  removeCollection,
  replaceBookmarks,
  replaceState,
  setView,
  updateBookmark,
  useBookmarksState,
} from "../lib/store";
import "../bookmarks.css";

function newId(prefix: string) {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function matchesQuery(b: Bookmark, q: string) {
  if (!q) return true;
  const hay = `${b.title} ${b.url} ${b.description} ${b.notes} ${b.tags.join(" ")}`.toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => hay.includes(token));
}

function filterBookmarks(bookmarks: Bookmark[], filter: BookmarkFilter, query: string) {
  return bookmarks.filter((b) => {
    if (!matchesQuery(b, query)) return false;
    switch (filter.kind) {
      case "favorites":
        return b.favorite;
      case "read-later":
        return b.readLater;
      case "collection":
        return b.collectionId === filter.id;
      case "tag":
        return b.tags.some((t) => t.toLowerCase() === filter.tag.toLowerCase());
      default:
        return true;
    }
  });
}

function filterTitle(filter: BookmarkFilter, collections: Collection[]) {
  switch (filter.kind) {
    case "favorites":
      return "Favorites";
    case "read-later":
      return "Read later";
    case "collection":
      return collections.find((c) => c.id === filter.id)?.name ?? "Collection";
    case "tag":
      return `#${filter.tag}`;
    default:
      return "All links";
  }
}

export function BookmarksApp({ fontClassName }: { fontClassName: string }) {
  const state = useBookmarksState();
  const [filter, setFilter] = useState<BookmarkFilter>({ kind: "all" });
  const [query, setQuery] = useState("");
  const [urlDraft, setUrlDraft] = useState("");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ tone: "ok" | "error" | "info"; text: string } | null>(
    null,
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const importRef = useRef<HTMLInputElement>(null);
  const formId = useId();

  const tags = useMemo(() => {
    const map = new Map<string, number>();
    for (const b of state.bookmarks) {
      for (const t of b.tags) {
        const key = t.toLowerCase();
        map.set(key, (map.get(key) ?? 0) + 1);
      }
    }
    return [...map.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag, count]) => ({ tag, count }));
  }, [state.bookmarks]);

  const visible = useMemo(
    () => filterBookmarks(state.bookmarks, filter, query),
    [state.bookmarks, filter, query],
  );

  const selected =
    selectedId === null ? null : (state.bookmarks.find((b) => b.id === selectedId) ?? null);

  const counts = useMemo(
    () => ({
      all: state.bookmarks.length,
      favorites: state.bookmarks.filter((b) => b.favorite).length,
      readLater: state.bookmarks.filter((b) => b.readLater).length,
      byCollection: Object.fromEntries(
        state.collections.map((c) => [
          c.id,
          state.bookmarks.filter((b) => b.collectionId === c.id).length,
        ]),
      ) as Record<string, number>,
    }),
    [state.bookmarks, state.collections],
  );

  async function onQuickSave(e: FormEvent) {
    e.preventDefault();
    const url = canonicalizeUrl(urlDraft);
    if (!url) {
      setStatus({ tone: "error", text: "Enter a valid URL." });
      return;
    }
    setSaving(true);
    setStatus({ tone: "info", text: "Fetching title, description, and thumbnail…" });
    try {
      const meta = await fetchLinkMetadata(url);
      const draft: Bookmark = {
        id: newId("bm"),
        url,
        title: meta.title,
        description: meta.description,
        favicon: meta.favicon || faviconFor(url),
        thumbnail: meta.thumbnail,
        collectionId: null,
        tags: [],
        favorite: false,
        readLater: false,
        notes: "",
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      const suggestion = suggestOrganization(draft, state.collections);
      draft.tags = suggestion.tags;
      draft.collectionId = suggestion.collectionId;
      if (!draft.description) draft.description = suggestion.summary;
      addBookmark(draft);
      setUrlDraft("");
      setSelectedId(draft.id);
      setStatus({ tone: "ok", text: `Saved “${draft.title}”.` });
    } catch {
      setStatus({ tone: "error", text: "Could not save that link." });
    } finally {
      setSaving(false);
    }
  }

  function onAddCollection() {
    const name = window.prompt("Collection name");
    if (!name?.trim()) return;
    const collection: Collection = {
      id: newId("col"),
      name: name.trim(),
      color: nextCollectionColor(state.collections),
      createdAt: Date.now(),
    };
    addCollection(collection);
    setFilter({ kind: "collection", id: collection.id });
  }

  function onExportJson() {
    downloadBlob(
      `bookmarks-${new Date().toISOString().slice(0, 10)}.json`,
      exportJson(state),
      "application/json",
    );
  }

  function onExportHtml() {
    downloadBlob(
      `bookmarks-${new Date().toISOString().slice(0, 10)}.html`,
      exportNetscapeHtml(state.bookmarks),
      "text/html",
    );
  }

  function onImportClick() {
    importRef.current?.click();
  }

  async function onImportFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const text = await file.text();
    if (file.name.endsWith(".json") || text.trim().startsWith("{")) {
      const parsed = parseImportedJson(text);
      if (!parsed) {
        setStatus({ tone: "error", text: "Could not parse that JSON export." });
        return;
      }
      const mode = window.confirm(
        "Replace all bookmarks with this file?\n\nOK = replace · Cancel = merge by URL",
      );
      if (mode) replaceState(parsed);
      else {
        mergeBookmarks(parsed.bookmarks);
        // Keep existing collections; add missing ones by name.
        for (const c of parsed.collections) {
          if (!state.collections.some((x) => x.id === c.id || x.name === c.name)) {
            addCollection(c);
          }
        }
      }
      setStatus({ tone: "ok", text: `Imported ${parsed.bookmarks.length} links from JSON.` });
      return;
    }
    const htmlBookmarks = parseNetscapeHtml(text);
    if (!htmlBookmarks.length) {
      setStatus({ tone: "error", text: "No links found in that HTML file." });
      return;
    }
    mergeBookmarks(htmlBookmarks);
    setStatus({ tone: "ok", text: `Imported ${htmlBookmarks.length} links from browser export.` });
  }

  function onAiOrganize() {
    startTransition(() => {
      const next = organizeMany(state.bookmarks, state.collections);
      replaceBookmarks(next);
      setStatus({
        tone: "ok",
        text: `Organized ${next.length} links (tags, collections, summaries).`,
      });
    });
  }

  function onAiOne(bookmark: Bookmark) {
    const suggestion = suggestOrganization(bookmark, state.collections);
    updateBookmark(bookmark.id, {
      tags: suggestion.tags,
      collectionId: bookmark.collectionId ?? suggestion.collectionId,
      description: bookmark.description.trim() ? bookmark.description : suggestion.summary,
    });
    setStatus({ tone: "ok", text: "Applied AI suggestions to this link." });
  }

  const showDetail = Boolean(selected);

  return (
    <div data-page-theme="light" className={`bm-app ${fontClassName}`}>
      <div className="bm-shell">
        <aside className="bm-sidebar" aria-label="Collections and filters">
          <div className="bm-brand">
            <strong>Link Manager</strong>
            <span>Personal bookmarks</span>
          </div>

          <nav className="bm-nav" aria-label="Smart lists">
            <button
              type="button"
              className="bm-nav-btn"
              data-active={filter.kind === "all"}
              onClick={() => setFilter({ kind: "all" })}
            >
              All links
              <span className="bm-count">{counts.all}</span>
            </button>
            <button
              type="button"
              className="bm-nav-btn"
              data-active={filter.kind === "favorites"}
              onClick={() => setFilter({ kind: "favorites" })}
            >
              Favorites
              <span className="bm-count">{counts.favorites}</span>
            </button>
            <button
              type="button"
              className="bm-nav-btn"
              data-active={filter.kind === "read-later"}
              onClick={() => setFilter({ kind: "read-later" })}
            >
              Read later
              <span className="bm-count">{counts.readLater}</span>
            </button>
          </nav>

          <div>
            <div className="bm-section-label">
              <span>Collections</span>
              <button
                type="button"
                className="bm-icon-btn"
                aria-label="Add collection"
                onClick={onAddCollection}
              >
                +
              </button>
            </div>
            <nav className="bm-nav" aria-label="Collections">
              {state.collections.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="bm-nav-btn"
                  data-active={filter.kind === "collection" && filter.id === c.id}
                  onClick={() => setFilter({ kind: "collection", id: c.id })}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    if (window.confirm(`Delete collection “${c.name}”? Links stay, unfiled.`)) {
                      removeCollection(c.id);
                      if (filter.kind === "collection" && filter.id === c.id) {
                        setFilter({ kind: "all" });
                      }
                    }
                  }}
                >
                  <span className="bm-dot" style={{ background: c.color }} aria-hidden />
                  {c.name}
                  <span className="bm-count">{counts.byCollection[c.id] ?? 0}</span>
                </button>
              ))}
            </nav>
          </div>

          {tags.length > 0 && (
            <div>
              <div className="bm-section-label">
                <span>Tags</span>
              </div>
              <div className="bm-tags">
                {tags.slice(0, 24).map(({ tag, count }) => (
                  <button
                    key={tag}
                    type="button"
                    className="bm-tag-chip"
                    data-active={filter.kind === "tag" && filter.tag === tag}
                    onClick={() => setFilter({ kind: "tag", tag })}
                  >
                    {tag}
                    <span aria-hidden> · {count}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="bm-sidebar-foot">
            <button type="button" className="bm-ghost-btn" onClick={onImportClick}>
              Import JSON / HTML
            </button>
            <button type="button" className="bm-ghost-btn" onClick={onExportJson}>
              Export JSON
            </button>
            <button type="button" className="bm-ghost-btn" onClick={onExportHtml}>
              Export HTML
            </button>
            <button
              type="button"
              className="bm-ghost-btn"
              onClick={onAiOrganize}
              disabled={pending || state.bookmarks.length === 0}
            >
              AI organize all
            </button>
            <Link href="/" className="bm-ghost-btn bm-home">
              ← Portfolio
            </Link>
            <input
              ref={importRef}
              className="bm-hidden-file"
              type="file"
              accept=".json,.html,.htm,application/json,text/html"
              onChange={onImportFile}
            />
          </div>
        </aside>

        <main className="bm-main">
          <div className="bm-top">
            <div className="bm-heading">
              <h1>{filterTitle(filter, state.collections)}</h1>
              <p>
                {visible.length} link{visible.length === 1 ? "" : "s"}
                {query ? ` matching “${query}”` : ""} · stored in this browser
              </p>
            </div>
            <div className="bm-toolbar">
              <div className="bm-search">
                <span className="bm-search-icon" aria-hidden>
                  ⌕
                </span>
                <input
                  type="search"
                  placeholder="Search title, URL, notes, tags…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Smart search"
                />
              </div>
              <div className="bm-seg" role="group" aria-label="View mode">
                <button
                  type="button"
                  data-active={state.view === "grid"}
                  onClick={() => setView("grid")}
                >
                  Grid
                </button>
                <button
                  type="button"
                  data-active={state.view === "list"}
                  onClick={() => setView("list")}
                >
                  List
                </button>
              </div>
            </div>
          </div>

          <form className="bm-quick" onSubmit={onQuickSave} id={formId}>
            <input
              type="url"
              inputMode="url"
              autoComplete="url"
              placeholder="Paste a URL to quick-save…"
              value={urlDraft}
              onChange={(e) => setUrlDraft(e.target.value)}
              aria-label="URL to save"
            />
            <button
              type="submit"
              className="bm-btn bm-btn-primary"
              disabled={saving || !urlDraft.trim()}
            >
              {saving ? "Saving…" : "Quick save"}
            </button>
          </form>

          {status && (
            <p className="bm-status" data-tone={status.tone} role="status">
              {status.text}
            </p>
          )}

          <div className={showDetail ? "bm-layout-with-detail" : undefined}>
            <div>
              {visible.length === 0 ? (
                <div className="bm-empty">
                  <h2>No links here yet</h2>
                  <p>Paste a URL above, or import a browser bookmark file.</p>
                </div>
              ) : state.view === "grid" ? (
                <div className="bm-grid">
                  {visible.map((b) => (
                    <article
                      key={b.id}
                      className="bm-card"
                      data-selected={selectedId === b.id}
                      onClick={() => setSelectedId(b.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(b.id);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={b.title}
                    >
                      <div
                        className="bm-thumb"
                        style={{
                          backgroundImage: `url(${b.thumbnail || pagePreviewFor(b.url)})`,
                        }}
                      />
                      <div className="bm-card-actions">
                        <button
                          type="button"
                          className="bm-mini"
                          data-on={b.favorite}
                          aria-label={b.favorite ? "Unfavorite" : "Favorite"}
                          onClick={(e) => {
                            e.stopPropagation();
                            updateBookmark(b.id, { favorite: !b.favorite });
                          }}
                        >
                          ★
                        </button>
                        <button
                          type="button"
                          className="bm-mini"
                          data-tone="later"
                          data-on={b.readLater}
                          aria-label={b.readLater ? "Remove from read later" : "Read later"}
                          onClick={(e) => {
                            e.stopPropagation();
                            updateBookmark(b.id, { readLater: !b.readLater });
                          }}
                        >
                          ◷
                        </button>
                        <a
                          className="bm-mini"
                          href={b.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Open link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          ↗
                        </a>
                      </div>
                      <div className="bm-card-body">
                        <div className="bm-card-top">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            className="bm-favicon"
                            src={b.favicon}
                            alt=""
                            width={18}
                            height={18}
                          />
                          <h3 className="bm-card-title">{b.title}</h3>
                        </div>
                        {b.description ? <p className="bm-card-desc">{b.description}</p> : null}
                        <div className="bm-card-meta">
                          <span className="bm-host">{hostOf(b.url)}</span>
                          {b.tags.slice(0, 3).map((t) => (
                            <span key={t} className="bm-pill">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="bm-list">
                  {visible.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      className="bm-row"
                      data-selected={selectedId === b.id}
                      onClick={() => setSelectedId(b.id)}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="bm-favicon" src={b.favicon} alt="" width={18} height={18} />
                      <div className="bm-row-text">
                        <h3>{b.title}</h3>
                        <p>
                          {hostOf(b.url)}
                          {b.description ? ` · ${b.description}` : ""}
                        </p>
                      </div>
                      <div className="bm-row-actions">
                        <span
                          className="bm-mini"
                          data-on={b.favorite}
                          aria-hidden
                          onClick={(e) => {
                            e.stopPropagation();
                            updateBookmark(b.id, { favorite: !b.favorite });
                          }}
                        >
                          ★
                        </span>
                        <span
                          className="bm-mini"
                          data-tone="later"
                          data-on={b.readLater}
                          aria-hidden
                          onClick={(e) => {
                            e.stopPropagation();
                            updateBookmark(b.id, { readLater: !b.readLater });
                          }}
                        >
                          ◷
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {selected && (
              <DetailPanel
                key={selected.id}
                bookmark={selected}
                collections={state.collections}
                onClose={() => setSelectedId(null)}
                onAi={() => onAiOne(selected)}
                onDelete={() => {
                  if (window.confirm(`Delete “${selected.title}”?`)) {
                    removeBookmark(selected.id);
                    setSelectedId(null);
                  }
                }}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

function DetailPanel({
  bookmark,
  collections,
  onClose,
  onAi,
  onDelete,
}: {
  bookmark: Bookmark;
  collections: Collection[];
  onClose: () => void;
  onAi: () => void;
  onDelete: () => void;
}) {
  // Remounted via key={bookmark.id} when selection changes.
  const [title, setTitle] = useState(bookmark.title);
  const [description, setDescription] = useState(bookmark.description);
  const [notes, setNotes] = useState(bookmark.notes);
  const [tagsText, setTagsText] = useState(bookmark.tags.join(", "));
  const [collectionId, setCollectionId] = useState(bookmark.collectionId ?? "");
  const [refreshing, setRefreshing] = useState(false);

  function commit(partial: Partial<Bookmark>) {
    updateBookmark(bookmark.id, partial);
  }

  async function refreshMeta() {
    setRefreshing(true);
    try {
      const meta = await fetchLinkMetadata(bookmark.url);
      updateBookmark(bookmark.id, {
        title: meta.title || bookmark.title,
        description: meta.description || bookmark.description,
        favicon: meta.favicon || bookmark.favicon,
        thumbnail: meta.thumbnail,
      });
      setTitle(meta.title || bookmark.title);
      setDescription(meta.description || bookmark.description);
    } finally {
      setRefreshing(false);
    }
  }

  const preview = bookmark.thumbnail || pagePreviewFor(bookmark.url);

  return (
    <aside className="bm-detail" aria-label="Link details">
      <div className="bm-detail-head">
        <h2>{bookmark.title || "Untitled"}</h2>
        <button type="button" className="bm-icon-btn" aria-label="Close" onClick={onClose}>
          ✕
        </button>
      </div>

      {preview ? (
        <div className="bm-detail-thumb" style={{ backgroundImage: `url(${preview})` }} />
      ) : null}

      <a className="bm-link-out" href={bookmark.url} target="_blank" rel="noreferrer">
        {bookmark.url}
      </a>

      <div className="bm-field">
        <label htmlFor="bm-title">Title</label>
        <input
          id="bm-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={() => commit({ title: title.trim() || bookmark.url })}
        />
      </div>

      <div className="bm-field">
        <label htmlFor="bm-desc">Description</label>
        <textarea
          id="bm-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          onBlur={() => commit({ description: description.trim() })}
        />
      </div>

      <div className="bm-field">
        <label htmlFor="bm-notes">Personal notes</label>
        <textarea
          id="bm-notes"
          placeholder="Why you saved this, key takeaways…"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          onBlur={() => commit({ notes: notes.trim() })}
        />
      </div>

      <div className="bm-field">
        <label htmlFor="bm-tags">Tags</label>
        <input
          id="bm-tags"
          value={tagsText}
          placeholder="comma, separated"
          onChange={(e) => setTagsText(e.target.value)}
          onBlur={() =>
            commit({
              tags: tagsText
                .split(/[,;]/)
                .map((t) => t.trim())
                .filter(Boolean),
            })
          }
        />
      </div>

      <div className="bm-field">
        <label htmlFor="bm-col">Collection</label>
        <select
          id="bm-col"
          value={collectionId}
          onChange={(e) => {
            const value = e.target.value;
            setCollectionId(value);
            commit({ collectionId: value || null });
          }}
        >
          <option value="">Unfiled</option>
          {collections.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="bm-detail-actions">
        <button
          type="button"
          className="bm-btn"
          onClick={() => updateBookmark(bookmark.id, { favorite: !bookmark.favorite })}
        >
          {bookmark.favorite ? "Unfavorite" : "Favorite"}
        </button>
        <button
          type="button"
          className="bm-btn"
          onClick={() => updateBookmark(bookmark.id, { readLater: !bookmark.readLater })}
        >
          {bookmark.readLater ? "Mark read" : "Read later"}
        </button>
        <button type="button" className="bm-btn" onClick={onAi}>
          AI organize
        </button>
        <button type="button" className="bm-btn" onClick={refreshMeta} disabled={refreshing}>
          {refreshing ? "Refreshing…" : "Refresh preview"}
        </button>
        <button type="button" className="bm-btn" onClick={onDelete}>
          Delete
        </button>
      </div>
    </aside>
  );
}
