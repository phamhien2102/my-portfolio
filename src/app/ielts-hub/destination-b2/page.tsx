import type { Metadata } from "next";

import { DestinationB2Course } from "@/features/ielts";

export const metadata: Metadata = {
  title: "Destination B2 · ielts-hub",
  description:
    "B2 grammar and vocabulary from Destination B2 — Units 1–4 and Reviews 1–2 published.",
  robots: { index: false, follow: false },
};

export default function DestinationB2Page() {
  return <DestinationB2Course />;
}
