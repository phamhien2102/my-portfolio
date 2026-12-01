import type { Metadata } from "next";

import { IeltsHub } from "@/features/ielts";

export const metadata: Metadata = {
  title: "ielts-hub · Practice, Official & Study",
  description:
    "Choose a room: Practice Lab for shadowing and dictation, Official Academic papers, or the four-week Study course.",
  // Unlisted: not in SITE.nav / products / sitemap, and out of search indexes.
  robots: { index: false, follow: false },
};

export default function IeltsHubPage() {
  return <IeltsHub />;
}
