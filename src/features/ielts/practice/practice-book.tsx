import { JetBrains_Mono, Shantell_Sans } from "next/font/google";

import "../ielts.css";
import "../mock/mock.css";
import "../official/official.css";
import "./practice.css";
import { PracticeStudioApp } from "./practice-app";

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

export function PracticeStudio() {
  return <PracticeStudioApp fontClassName={fontVars} />;
}
