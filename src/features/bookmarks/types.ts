export type BookmarkView = "grid" | "list";

export type BookmarkFilter =
  | { kind: "all" }
  | { kind: "favorites" }
  | { kind: "read-later" }
  | { kind: "collection"; id: string }
  | { kind: "tag"; tag: string };

export interface Bookmark {
  id: string;
  url: string;
  title: string;
  description: string;
  favicon: string;
  thumbnail: string | null;
  collectionId: string | null;
  tags: string[];
  favorite: boolean;
  readLater: boolean;
  notes: string;
  createdAt: number;
  updatedAt: number;
}

export interface Collection {
  id: string;
  name: string;
  color: string;
  createdAt: number;
}

export interface BookmarksState {
  bookmarks: Bookmark[];
  collections: Collection[];
  view: BookmarkView;
}
