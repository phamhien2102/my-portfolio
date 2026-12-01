import type { Metadata } from "next";

import { IeltsHub } from "@/features/ielts";

export const metadata: Metadata = {
  title: "ielts-hub · Practice, Official & Study",
  description:
    "Choose a room: Practice Lab for shadowing and dictation, Official Academic papers, or the four-week Study course.",
};

export default function IeltsHubPage() {
  return <IeltsHub />;
}
