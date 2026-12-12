import type { Metadata } from "next";

import { Bookmarks } from "@/features/bookmarks";

export const metadata: Metadata = {
  title: "Link Manager",
  description:
    "A personal bookmark dashboard: quick-save URLs, collections, tags, favorites, read later, and import/export — stored in your browser.",
  robots: { index: false, follow: false },
};

export default function BookmarksPage() {
  return <Bookmarks />;
}
