import { DM_Sans, JetBrains_Mono } from "next/font/google";

import { BookmarksApp } from "./components/bookmarks-app";

const sans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-dm",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jbm",
  display: "swap",
});

/** /bookmarks: personal link manager — localStorage only, no server DB. */
export function Bookmarks() {
  return <BookmarksApp fontClassName={`${sans.variable} ${mono.variable}`} />;
}
