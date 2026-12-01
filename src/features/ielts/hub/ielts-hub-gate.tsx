"use client";

import { JetBrains_Mono, Shantell_Sans } from "next/font/google";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { cn } from "@/lib/cn";

import { SketchSparkleIcon, StudyBotMascot } from "../official/official-icons";
import "../official/official.css";
import { verifyIeltsHubPassword } from "./actions";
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

interface Props {
  nextPath: string;
}

/**
 * Password door for `/ielts-hub/*`. Success sets a persistent httpOnly cookie via the server action,
 * then routes to the sanitized `next` path (hub or a deep link that bounced here).
 */
export function IeltsHubGate({ nextPath }: Props) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError(null);
    try {
      const ok = await verifyIeltsHubPassword(password);
      if (!ok) {
        setError("That password does not open this hall.");
        setPending(false);
        return;
      }
      // nextPath was sanitized on the server before reaching this form.
      router.replace(nextPath);
      router.refresh();
    } catch {
      setError("Could not check the password. Try again.");
      setPending(false);
    }
  };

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
          <span className="ih-top-hint">Private study hall</span>
        </header>

        <section className="ih-hero ih-gate" aria-label="Unlock ielts-hub">
          <div className="ih-hero-copy">
            <p className="ih-eyebrow">Password required</p>
            <p className="ih-brand-hero">ielts-hub</p>
            <h1 className="ih-headline">Enter to open the study rooms.</h1>
            <p className="ih-support">
              This hall stays off the public site. Unlock once and this browser remembers until you
              clear site data.
            </p>

            <form className="ih-gate-form" onSubmit={onSubmit}>
              <label className="ih-gate-label" htmlFor="ielts-hub-password">
                Password
              </label>
              <div className="ih-gate-row">
                <input
                  id="ielts-hub-password"
                  className="ih-gate-input"
                  type="password"
                  name="password"
                  autoComplete="current-password"
                  autoFocus
                  required
                  maxLength={128}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? "ielts-hub-password-error" : undefined}
                  disabled={pending}
                />
                <button className="ih-gate-submit" type="submit" disabled={pending || !password}>
                  {pending ? "Checking…" : "Unlock"}
                </button>
              </div>
              {error ? (
                <p id="ielts-hub-password-error" className="ih-gate-error" role="alert">
                  {error}
                </p>
              ) : null}
            </form>
          </div>
          <div className="ih-mascot">
            <StudyBotMascot variant="hero" />
          </div>
        </section>
      </div>
    </div>
  );
}
