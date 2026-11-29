import { JetBrains_Mono } from "next/font/google";

import "../ielts.css";
import "../mock/mock.css";
import "./official.css";
import { findOfficialPaper, OFFICIAL_PAPERS } from "./data";
import { OfficialExamApp, OfficialHubApp } from "./official-app";
import type { OfficialPaper } from "./types";

const mono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jbm",
  display: "swap",
});

export { findOfficialPaper, OFFICIAL_PAPERS };

export function OfficialHub() {
  return <OfficialHubApp fontClassName={mono.variable} />;
}

export function OfficialExam({ paper }: { paper: OfficialPaper }) {
  return <OfficialExamApp paper={paper} fontClassName={mono.variable} />;
}
