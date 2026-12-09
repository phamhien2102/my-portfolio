import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Suspense } from "react";

import { IeltsHub, IeltsHubGate, IeltsHubLoading } from "@/features/ielts";
import {
  IELTS_HUB_COOKIE,
  isIeltsHubCookieValid,
  sanitizeIeltsHubNext,
} from "@/lib/ielts-hub-auth";

export const metadata: Metadata = {
  title: "ielts-hub · Practice, Official, Study & Destination",
  description:
    "Choose Practice Lab, Official Academic papers, the four-week Study course, Destination B1, or Destination C1 & C2.",
  // Unlisted: not in SITE.nav / products / sitemap, and out of search indexes.
  robots: { index: false, follow: false },
};

interface Props {
  searchParams: Promise<{ next?: string | string[] }>;
}

/** Cookie read is request-time; Suspense keeps the rest of the tree cacheable under Cache Components. */
export default function IeltsHubPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<IeltsHubLoading />}>
      <IeltsHubEntry searchParams={searchParams} />
    </Suspense>
  );
}

async function IeltsHubEntry({ searchParams }: Props) {
  const jar = await cookies();
  const unlocked = isIeltsHubCookieValid(jar.get(IELTS_HUB_COOKIE)?.value);

  if (unlocked) return <IeltsHub />;

  const params = await searchParams;
  const raw = Array.isArray(params.next) ? params.next[0] : params.next;
  return <IeltsHubGate nextPath={sanitizeIeltsHubNext(raw)} />;
}
