import type { Bookmark, BookmarksState, Collection } from "../types";
import { COLLECTION_COLORS, DEFAULT_COLLECTIONS } from "../data";
import { canonicalizeUrl, faviconFor, pagePreviewFor } from "./metadata";

function newId(prefix: string) {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}

export function exportJson(state: BookmarksState): string {
  return JSON.stringify(
    {
      version: 1,
      exportedAt: new Date().toISOString(),
      ...state,
    },
    null,
    2,
  );
}

export function exportNetscapeHtml(bookmarks: readonly Bookmark[]): string {
  const rows = bookmarks
    .map((b) => {
      const add = Math.floor(b.createdAt / 1000);
      const tags = b.tags.join(",");
      const safeTitle = escapeHtml(b.title || b.url);
      return `    <DT><A HREF="${escapeAttr(b.url)}" ADD_DATE="${add}" TAGS="${escapeAttr(tags)}">${safeTitle}</A>`;
    })
    .join("\n");

  return `<!DOCTYPE NETSCAPE-Bookmark-file-1>
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
<title>Bookmarks</title>
<h1>Bookmarks</h1>
<dl><p>
${rows}
</dl><p>
`;
}

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeAttr(s: string) {
  return escapeHtml(s).replace(/"/g, "&quot;");
}

export function parseImportedJson(raw: string): BookmarksState | null {
  try {
    const data = JSON.parse(raw) as Partial<BookmarksState> & { bookmarks?: unknown };
    if (!data || !Array.isArray(data.bookmarks)) return null;
    const collections = Array.isArray(data.collections)
      ? (data.collections as Collection[])
      : DEFAULT_COLLECTIONS.map((c) => ({ ...c }));
    const bookmarks = (data.bookmarks as Bookmark[]).filter((b) => b && typeof b.url === "string");
    return {
      bookmarks,
      collections: collections.length ? collections : DEFAULT_COLLECTIONS.map((c) => ({ ...c })),
      view: data.view === "list" ? "list" : "grid",
    };
  } catch {
    return null;
  }
}

/** Parse a Netscape bookmark HTML dump (Chrome / Firefox export). */
export function parseNetscapeHtml(html: string): Bookmark[] {
  const now = Date.now();
  const re = /<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  const out: Bookmark[] = [];
  let match: RegExpExecArray | null;
  while ((match = re.exec(html))) {
    const href = match[1]!;
    const title = match[2]!.replace(/<[^>]+>/g, "").trim();
    const url = canonicalizeUrl(href);
    if (!url || url.startsWith("javascript:")) continue;
    const tagMatch = /tags=["']([^"']*)["']/i.exec(match[0]);
    const tags = tagMatch?.[1]
      ? tagMatch[1]
          .split(/[,;]/)
          .map((t) => t.trim())
          .filter(Boolean)
      : [];
    out.push({
      id: newId("bm"),
      url,
      title: title || url,
      description: "",
      favicon: faviconFor(url),
      thumbnail: pagePreviewFor(url) || null,
      collectionId: null,
      tags,
      favorite: false,
      readLater: false,
      notes: "",
      createdAt: now,
      updatedAt: now,
    });
  }
  return out;
}

export function downloadBlob(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function nextCollectionColor(existing: readonly Collection[]): string {
  return COLLECTION_COLORS[existing.length % COLLECTION_COLORS.length]!;
}
