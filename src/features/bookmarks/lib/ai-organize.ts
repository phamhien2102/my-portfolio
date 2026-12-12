import type { Bookmark, Collection } from "../types";

const DOMAIN_HINTS: { match: RegExp; tags: string[]; collection?: string }[] = [
  {
    match: /github\.com|gitlab\.com|stackoverflow\.com|mdn|dev\.to/i,
    tags: ["dev", "code"],
    collection: "Development",
  },
  {
    match: /figma\.com|dribbble\.com|behance\.net|awwwards/i,
    tags: ["design", "ui"],
    collection: "Design",
  },
  { match: /youtube\.com|youtu\.be|vimeo\.com/i, tags: ["video", "watch"], collection: "Reading" },
  {
    match: /medium\.com|substack\.com|newsletter|blog/i,
    tags: ["article", "reading"],
    collection: "Reading",
  },
  {
    match: /notion\.so|raindrop\.io|linear\.app|trello|asana/i,
    tags: ["productivity", "tools"],
    collection: "Tools",
  },
  { match: /twitter\.com|x\.com|linkedin\.com/i, tags: ["social"], collection: "Reading" },
  { match: /docs\.|documentation|readme/i, tags: ["docs"], collection: "Development" },
];

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** Heuristic “AI” organize — no API key, runs fully on-device. */
export function suggestOrganization(
  bookmark: Pick<Bookmark, "url" | "title" | "description" | "notes" | "tags">,
  collections: readonly Collection[],
): { tags: string[]; collectionId: string | null; summary: string } {
  const blob =
    `${bookmark.url} ${bookmark.title} ${bookmark.description} ${bookmark.notes}`.toLowerCase();
  const tags = new Set(bookmark.tags.map((t) => t.toLowerCase()));
  let collectionName: string | undefined;

  for (const hint of DOMAIN_HINTS) {
    if (hint.match.test(blob)) {
      hint.tags.forEach((t) => tags.add(t));
      collectionName ??= hint.collection;
    }
  }

  const words = bookmark.title
    .toLowerCase()
    .split(/[^a-z0-9+#]+/)
    .filter((w) => w.length > 3 && !["with", "from", "this", "that", "https"].includes(w));
  words.slice(0, 2).forEach((w) => tags.add(w));

  const summary =
    bookmark.description.trim() ||
    `${bookmark.title.trim() || hostOf(bookmark.url)} — saved from ${hostOf(bookmark.url)}.`;

  return {
    tags: [...tags].slice(0, 8),
    collectionId:
      collections.find((c) => c.name.toLowerCase() === collectionName?.toLowerCase())?.id ?? null,
    summary: summary.slice(0, 280),
  };
}

export function organizeMany(
  bookmarks: readonly Bookmark[],
  collections: readonly Collection[],
): Bookmark[] {
  const now = Date.now();
  return bookmarks.map((b) => {
    const suggestion = suggestOrganization(b, collections);
    return {
      ...b,
      tags: suggestion.tags,
      collectionId: b.collectionId ?? suggestion.collectionId,
      description: b.description.trim() ? b.description : suggestion.summary,
      updatedAt: now,
    };
  });
}
