"use client";

import { JetBrains_Mono, Shantell_Sans } from "next/font/google";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { cn } from "@/lib/cn";

import { SketchSparkleIcon, StudyBotMascot } from "../official/official-icons";
import "../official/official.css";
import { HUB_ENTRIES } from "./data";
import { HubRoomLogo } from "./hub-logos";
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
 * /ielts-hub: sketchnote hall into Practice, Official, Study, Destination B1, and Destination C1/C2.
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
    <div data-page-theme="light" className={cn("ih-app", "mx-app", mono.variable, sketch.variable)}>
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
            <p className="ih-eyebrow">Practice · Official · Study · Destination</p>
            <p className="ih-brand-hero">ielts-hub</p>
            <h1 className="ih-headline">Six rooms. One study loop.</h1>
            <p className="ih-support">
              Drill listening, sit Academic papers, study with the four-week course, or practise
              grammar and vocabulary with Destination B1, B2, or C1 &amp; C2.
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
                <span className="ih-card-logo">
                  <HubRoomLogo id={entry.logo} size={88} />
                </span>
                <h2 className="ih-card-title">{entry.title}</h2>
                <span className="ih-card-cta">{entry.cta}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
