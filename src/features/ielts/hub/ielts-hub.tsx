"use client";

import { JetBrains_Mono, Shantell_Sans } from "next/font/google";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { cn } from "@/lib/cn";

import { SketchSparkleIcon, StudyBotMascot } from "../official/official-icons";
import "../official/official.css";
import { HUB_ENTRIES } from "./data";
import "./hub.css";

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

/**
 * /ielts-hub: one sketchnote hall with three doors — Practice Lab, Official Tests, Study Course.
 * Legacy `/ielts` redirects here; `#chapter` hashes are forwarded to `/ielts-hub/study`.
 */
export function IeltsHub() {
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || hash === "#") return;
    router.replace(`/ielts-hub/study${hash}`);
  }, [router]);

  return (
    <div
      data-page-theme="light"
      className={cn("ih-app", "mx-app", mono.variable, sketch.variable)}
    >
      <div className="ih-shell">
        <header className="ih-topbar">
          <span className="ih-brand">
            <span className="ih-brand-mark" aria-hidden="true">
              <SketchSparkleIcon size={14} fill="#fef08a" />
            </span>
            ielts-hub
          </span>
          <span className="ih-top-hint">Pick a room to start</span>
        </header>

        <section className="ih-hero" aria-label="ielts-hub">
          <div className="ih-hero-copy">
            <p className="ih-eyebrow">Practice · Official · Study</p>
            <p className="ih-brand-hero">ielts-hub</p>
            <h1 className="ih-headline">Three rooms. One study loop.</h1>
            <p className="ih-support">
              Drill listening with shadowing and dictation, sit full Academic papers, or work
              through the four-week course — notes and flashcards travel with you.
            </p>
          </div>
          <div className="ih-mascot">
            <StudyBotMascot variant="hero" />
          </div>
        </section>

        <ul className="ih-entries">
          {HUB_ENTRIES.map((entry) => (
            <li key={entry.path}>
              <Link
                href={entry.path}
                className={cn("ih-card", `is-${entry.tone}`)}
                aria-label={`${entry.title}. ${entry.blurb}`}
              >
                <p className="ih-card-eyebrow">{entry.eyebrow}</p>
                <h2 className="ih-card-title">{entry.title}</h2>
                <p className="ih-card-blurb">{entry.blurb}</p>
                <span className="ih-card-cta">{entry.cta}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
