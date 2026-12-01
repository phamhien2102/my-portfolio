import type { Metadata } from "next";

import { DestinationBook } from "@/features/ielts";

export const metadata: Metadata = {
  title: "Destination B1 · ielts-hub",
  description:
    "Destination B1 grammar and vocabulary course with interactive workbook practice for Units 1–10 and Reviews 1–3.",
  robots: { index: false, follow: false },
};

export default function DestinationOnePage() {
  return <DestinationBook />;
}
