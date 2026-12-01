import { JetBrains_Mono, Shantell_Sans } from "next/font/google";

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

const sketch = Shantell_Sans({
  subsets: ["latin", "vietnamese"],
  variable: "--font-sketch",
  display: "swap",
});

const fontVars = `${mono.variable} ${sketch.variable}`;

export { findOfficialPaper, OFFICIAL_PAPERS };

export function OfficialHub() {
  return <OfficialHubApp fontClassName={fontVars} />;
}

export function OfficialExam({ paper }: { paper: OfficialPaper }) {
  return <OfficialExamApp paper={paper} fontClassName={fontVars} />;
}
