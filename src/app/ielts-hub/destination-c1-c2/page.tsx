import type { Metadata } from "next";

import { DestinationC1C2Course } from "@/features/ielts";

export const metadata: Metadata = {
  title: "Destination C1 & C2 · ielts-hub",
  description: "Advanced English grammar and vocabulary from Destination C1 & C2.",
  robots: { index: false, follow: false },
};

export default function DestinationC1C2Page() {
  return <DestinationC1C2Course />;
}
