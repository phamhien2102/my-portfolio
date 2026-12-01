"use client";

import { useCallback, useEffect, useRef, useState } from "react";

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
  const cancelledRef = useRef(false);
  const rateRef = useRef(rate);
  rateRef.current = rate;

  const clearTimers = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = null;
  };

  const stopSpeech = useCallback(() => {
    cancelledRef.current = true;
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
      cancelledRef.current = true;
      clearTimers();
      window.speechSynthesis.cancel();
      cancelledRef.current = false;

      const utter = new SpeechSynthesisUtterance(text);
      const voice = pickEnglishVoice();
      if (voice) utter.voice = voice;
      utter.lang = voice?.lang ?? "en-GB";
      utter.rate = opts?.rate ?? rateRef.current;
      const isDrill = Boolean(opts?.shadowPause);

      setSpeakingTurn(turnIndex);
      setShadowDrill(isDrill);
      setSpeakWindowMs(0);
      setPhase("listening");

      utter.onend = () => {
        if (cancelledRef.current) return;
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
          if (cancelledRef.current) return;
          setSpeakingTurn(null);
          setPhase("idle");
          setShadowDrill(false);
          setSpeakWindowMs(0);
          opts?.onFinishedCycle?.();
        }, windowMs);
      };

      utter.onerror = () => {
        if (cancelledRef.current) return;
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

  return (
    <div className="pr-mic-box">
      {state !== "recording" ? (
        <button type="button" className="pr-mic-btn" onClick={startRecording}>
          <span className="pr-mic-dot" aria-hidden="true" />
          <span>{state === "ready" ? "Re-record My Voice" : "🎙 Record My Shadowing"}</span>
        </button>
      ) : (
        <button type="button" className="pr-mic-btn is-recording" onClick={stopRecording}>
          <span className="pr-wave-bars" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span>Stop Recording ({fmtClock(elapsedSec)})</span>
        </button>
      )}

      {state === "blocked" && (
        <span className="pr-mic-note">
          Microphone access is blocked in this browser — enable mic permission to self-record.
        </span>
      )}

      {state === "ready" && url && (
        <div className="pr-mic-playback">
          <span className="pr-mic-tag">Your take:</span>
          <audio controls src={url} className="pr-mini-audio" />
          <a href={url} download={`${label}.webm`} className="pr-download-link">
            Save .webm
          </a>
        </div>
      )}
    </div>
  );
}
