"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/cn";

export function fmtClock(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const s = Math.floor(sec);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/* ---- Single-Line Voice Synthesis + Auto-Shadow Cadence ---------------------------- */

export type ShadowLoopPhase = "idle" | "listening" | "speaking";

/** Line-level TTS coach. `rate` is controlled by the practice Speed control (persisted prefs). */
export function useSpeechCoach(rate = 0.92) {
  const [speakingTurn, setSpeakingTurn] = useState<number | null>(null);
  const [phase, setPhase] = useState<ShadowLoopPhase>("idle");
  /** True only during Listen+Shadow / Auto-Shadow drills (not plain Speak Line). */
  const [shadowDrill, setShadowDrill] = useState(false);
  /** Shadow-window length in ms; drives a one-shot CSS bar animation (no per-frame React updates). */
  const [speakWindowMs, setSpeakWindowMs] = useState(0);
  const timerRef = useRef<number | null>(null);
  /** Bumps on every stop/restart so stale utterance + timer callbacks cannot mark progress. */
  const cycleGenRef = useRef(0);
  const rateRef = useRef(rate);
  rateRef.current = rate;

  const clearTimers = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = null;
  };

  const stopSpeech = useCallback(() => {
    cycleGenRef.current += 1;
    clearTimers();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingTurn(null);
    setPhase("idle");
    setShadowDrill(false);
    setSpeakWindowMs(0);
  }, []);

  useEffect(() => () => stopSpeech(), [stopSpeech]);

  const pickEnglishVoice = (): SpeechSynthesisVoice | null => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    return (
      voices.find(
        (v) => /en-GB/i.test(v.lang) && /Daniel|Serena|Martha|Google UK|Natural/i.test(v.name),
      ) ??
      voices.find((v) => /en-GB/i.test(v.lang)) ??
      voices.find((v) => /en-(AU|IE|US)/i.test(v.lang)) ??
      voices.find((v) => /^en/i.test(v.lang)) ??
      null
    );
  };

  const speakTurn = useCallback(
    (
      turnIndex: number,
      text: string,
      opts?: { shadowPause?: boolean; onFinishedCycle?: () => void; rate?: number },
    ) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

      // Soft-restart: cancel audio/timers without flashing phase back to idle first (avoids layout jank).
      const cycleGen = ++cycleGenRef.current;
      clearTimers();
      window.speechSynthesis.cancel();

      const utter = new SpeechSynthesisUtterance(text);
      const voice = pickEnglishVoice();
      if (voice) utter.voice = voice;
      utter.lang = voice?.lang ?? "en-GB";
      utter.rate = opts?.rate ?? rateRef.current;
      const isDrill = Boolean(opts?.shadowPause);
      const isCurrent = () => cycleGen === cycleGenRef.current;

      setSpeakingTurn(turnIndex);
      setShadowDrill(isDrill);
      setSpeakWindowMs(0);
      setPhase("listening");

      utter.onend = () => {
        if (!isCurrent()) return;
        if (!isDrill) {
          setSpeakingTurn(null);
          setPhase("idle");
          setShadowDrill(false);
          opts?.onFinishedCycle?.();
          return;
        }

        const words = text.trim().split(/\s+/).length;
        const windowMs = Math.max(3200, Math.min(18000, Math.round((words / 2.1) * 1000)));
        setPhase("speaking");
        setSpeakWindowMs(windowMs);

        timerRef.current = window.setTimeout(() => {
          timerRef.current = null;
          if (!isCurrent()) return;
          setSpeakingTurn(null);
          setPhase("idle");
          setShadowDrill(false);
          setSpeakWindowMs(0);
          opts?.onFinishedCycle?.();
        }, windowMs);
      };

      utter.onerror = () => {
        if (!isCurrent()) return;
        setSpeakingTurn(null);
        setPhase("idle");
        setShadowDrill(false);
        setSpeakWindowMs(0);
      };

      window.speechSynthesis.speak(utter);
    },
    [],
  );

  return {
    speakingTurn,
    phase,
    shadowDrill,
    speakWindowMs,
    rate,
    speakTurn,
    stopSpeech,
  };
}

/* ---- Per-Turn Shadowing Microphone Recorder --------------------------------------- */

export function ShadowMicRecorder({ label }: { label: string }) {
  const [state, setState] = useState<"idle" | "recording" | "ready" | "blocked">("idle");
  const [url, setUrl] = useState("");
  const [elapsedSec, setElapsedSec] = useState(0);
  const recRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);

  // Clean up mic stream and blob URL when switching turns or unmounting
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      recRef.current?.stream.getTracks().forEach((t) => t.stop());
    };
  }, []);

  useEffect(() => {
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [url]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      rec.onstop = () => {
        if (timerRef.current !== null) window.clearInterval(timerRef.current);
        timerRef.current = null;
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: rec.mimeType || "audio/webm" });
        setUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return URL.createObjectURL(blob);
        });
        setState("ready");
      };
      recRef.current = rec;
      setElapsedSec(0);
      const started = Date.now();
      timerRef.current = window.setInterval(() => {
        setElapsedSec(Math.floor((Date.now() - started) / 1000));
      }, 250);
      rec.start();
      setState("recording");
    } catch {
      setState("blocked");
    }
  };

  const stopRecording = () => {
    if (recRef.current && recRef.current.state !== "inactive") {
      recRef.current.stop();
    }
  };

  const deleteRecording = () => {
    setUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return "";
    });
    setElapsedSec(0);
    setState("idle");
  };

  return (
    <div className={cn("pr-mic-bar", state === "recording" && "is-recording")}>
      {state === "idle" || state === "blocked" ? (
        <>
          <button type="button" className="pr-mic-main is-idle-cue" onClick={startRecording}>
            <span className="pr-mic-dot" aria-hidden="true" />
            Record
          </button>
          {state === "idle" ? (
            <span className="pr-mic-cue" aria-hidden="true">
              <span className="pr-mic-cue-arrow">←</span>
              Tap to record your shadow
            </span>
          ) : null}
        </>
      ) : null}

      {state === "recording" ? (
        <button type="button" className="pr-mic-main is-stop" onClick={stopRecording}>
          <span className="pr-wave-bars" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          Stop · {fmtClock(elapsedSec)}
        </button>
      ) : null}

      {state === "ready" && url ? (
        <>
          <audio controls src={url} className="pr-mini-audio" />
          <div className="pr-mic-actions">
            <button
              type="button"
              className="pr-mic-icon-btn"
              aria-label="Re-record"
              title="Re-record"
              onClick={startRecording}
            >
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="3.2" fill="currentColor" />
                <circle cx="8" cy="8" r="5.4" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
            <a
              href={url}
              download={`${label}.webm`}
              className="pr-mic-icon-btn"
              aria-label="Download recording"
              title="Download"
            >
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                <path
                  d="M8 2.5v7.2M5.2 7.2 8 10l2.8-2.8M3.2 13h9.6"
                  stroke="currentColor"
                  strokeWidth="1.45"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <button
              type="button"
              className="pr-mic-icon-btn is-danger"
              aria-label="Delete recording"
              title="Delete"
              onClick={deleteRecording}
            >
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                <path
                  d="M3.2 4.2h9.6M6.1 4.2V3.1c0-.4.3-.7.7-.7h2.4c.4 0 .7.3.7.7v1.1M5.1 6.1l.4 6.2c0 .4.4.7.8.7h3.4c.4 0 .7-.3.8-.7l.4-6.2M6.8 7.4v4.1M9.2 7.4v4.1"
                  stroke="currentColor"
                  strokeWidth="1.45"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </>
      ) : null}

      {state === "blocked" ? (
        <span className="pr-mic-note">Mic blocked — allow microphone access to record.</span>
      ) : null}
    </div>
  );
}
