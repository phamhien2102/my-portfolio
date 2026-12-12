import type { Bookmark, BookmarksState, Collection } from "./types";

export const COLLECTION_COLORS = [
  "#2563eb",
  "#0d9488",
  "#ca8a04",
  "#db2777",
  "#7c3aed",
  "#ea580c",
] as const;

const now = 1_700_000_000_000;

export const DEFAULT_COLLECTIONS: Collection[] = [
  { id: "col-reading", name: "Reading", color: "#2563eb", createdAt: now },
  { id: "col-tools", name: "Tools", color: "#0d9488", createdAt: now + 1 },
  { id: "col-design", name: "Design", color: "#db2777", createdAt: now + 2 },
  { id: "col-dev", name: "Development", color: "#7c3aed", createdAt: now + 3 },
];

export const SAMPLE_BOOKMARKS: Bookmark[] = [
  {
    id: "bm-notion",
    url: "https://www.notion.so",
    title: "Notion",
    description: "All-in-one workspace for notes, docs, and projects.",
    favicon: "https://www.google.com/s2/favicons?domain=notion.so&sz=64",
    thumbnail: "https://www.notion.com/front-static/meta/homepage-dollywood.jpg",
    collectionId: "col-tools",
    tags: ["productivity", "notes"],
    favorite: true,
    readLater: false,
    notes: "Reference for the dashboard layout language.",
    createdAt: now + 10,
    updatedAt: now + 10,
  },
  {
    id: "bm-raindrop",
    url: "https://raindrop.io",
    title: "Raindrop.io",
    description: "All-in-one bookmark manager.",
    favicon: "https://www.google.com/s2/favicons?domain=raindrop.io&sz=64",
    thumbnail: "https://raindrop.io/_next/static/media/screenshot.e362c4f5.jpg",
    collectionId: "col-tools",
    tags: ["bookmarks", "productivity"],
    favorite: true,
    readLater: false,
    notes: "Inspiration for collections + tags.",
    createdAt: now + 11,
    updatedAt: now + 11,
  },
  {
    id: "bm-mdn",
    url: "https://developer.mozilla.org/",
    title: "MDN Web Docs",
    description: "Resources for developers, by developers.",
    favicon: "https://www.google.com/s2/favicons?domain=developer.mozilla.org&sz=64",
    thumbnail:
      "https://s0.wp.com/mshots/v1/https%3A%2F%2Fdeveloper.mozilla.org%2F?w=960",
    collectionId: "col-dev",
    tags: ["docs", "web"],
    favorite: false,
    readLater: true,
    notes: "",
    createdAt: now + 12,
    updatedAt: now + 12,
  },
];

export const EMPTY_STATE: BookmarksState = {
  bookmarks: [],
  collections: DEFAULT_COLLECTIONS.map((c) => ({ ...c })),
  view: "grid",
};

export const SEED_STATE: BookmarksState = {
  bookmarks: SAMPLE_BOOKMARKS.map((b) => ({ ...b, tags: [...b.tags] })),
  collections: DEFAULT_COLLECTIONS.map((c) => ({ ...c })),
  view: "grid",
};
