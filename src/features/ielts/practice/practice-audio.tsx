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
  const [countdownLeftMs, setCountdownLeftMs] = useState(0);
  const [countdownTotalMs, setCountdownTotalMs] = useState(0);
  const timerRef = useRef<number | null>(null);
  const tickRef = useRef<number | null>(null);
  const cancelledRef = useRef(false);
  const rateRef = useRef(rate);
  rateRef.current = rate;

  const stopSpeech = useCallback(() => {
    cancelledRef.current = true;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    if (tickRef.current !== null) window.clearInterval(tickRef.current);
    timerRef.current = null;
    tickRef.current = null;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingTurn(null);
    setPhase("idle");
    setCountdownLeftMs(0);
    setCountdownTotalMs(0);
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
      stopSpeech();
      cancelledRef.current = false;

      const utter = new SpeechSynthesisUtterance(text);
      const voice = pickEnglishVoice();
      if (voice) utter.voice = voice;
      utter.lang = voice?.lang ?? "en-GB";
      utter.rate = opts?.rate ?? rateRef.current;

      setSpeakingTurn(turnIndex);
      setPhase("listening");

      utter.onend = () => {
        if (cancelledRef.current) return;
        if (!opts?.shadowPause) {
          setSpeakingTurn(null);
          setPhase("idle");
          opts?.onFinishedCycle?.();
          return;
        }

        const words = text.trim().split(/\s+/).length;
        const speakWindowMs = Math.max(3200, Math.min(18000, Math.round((words / 2.1) * 1000)));
        const endsAt = Date.now() + speakWindowMs;
        setPhase("speaking");
        setCountdownTotalMs(speakWindowMs);
        setCountdownLeftMs(speakWindowMs);

        tickRef.current = window.setInterval(() => {
          const rem = Math.max(0, endsAt - Date.now());
          setCountdownLeftMs(rem);
        }, 80);

        timerRef.current = window.setTimeout(() => {
          if (tickRef.current !== null) window.clearInterval(tickRef.current);
          tickRef.current = null;
          timerRef.current = null;
          if (cancelledRef.current) return;
          setSpeakingTurn(null);
          setPhase("idle");
          setCountdownLeftMs(0);
          opts?.onFinishedCycle?.();
        }, speakWindowMs);
      };

      utter.onerror = () => {
        if (cancelledRef.current) return;
        setSpeakingTurn(null);
        setPhase("idle");
      };

      window.speechSynthesis.speak(utter);
    },
    [stopSpeech],
  );

  return {
    speakingTurn,
    phase,
    countdownLeftMs,
    countdownTotalMs,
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
