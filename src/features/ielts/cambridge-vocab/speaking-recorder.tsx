"use client";

import { useEffect, useId, useRef, useState } from "react";

import {
  deleteCvRecording,
  getCvRecording,
  putCvRecording,
  subscribeCvRecordings,
} from "./recordings-store";

type MicState = "idle" | "recording" | "ready" | "blocked" | "empty";

function formatClock(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function pickMimeType() {
  const candidates = [
    "audio/mp4",
    "audio/aac",
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/ogg;codecs=opus",
  ];
  for (const type of candidates) {
    if (typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(type)) {
      return type;
    }
  }
  return "";
}

function MicIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3.5a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0v-5a3 3 0 0 0-3-3Z" />
      <path d="M6.5 11.5a5.5 5.5 0 0 0 11 0M12 17v3.5M8.5 20.5h7" />
    </svg>
  );
}

function StopIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5.5v13l11-6.5z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="7" y="5" width="3.5" height="14" rx="1" />
      <rect x="13.5" y="5" width="3.5" height="14" rx="1" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 7h14M9 7V5h6v2M8 7l1 12h6l1-12" />
    </svg>
  );
}

/**
 * Mic control for speaking practice: record → stop → play back / re-record.
 * With `persistKey`, clips are kept in IndexedDB across reloads.
 */
export function SpeakingRecorder({
  label,
  hint = "Tap the mic to record, then play back",
  persistKey,
}: {
  label: string;
  hint?: string;
  /** Stable id under cambridge-vocab-recordings (e.g. unit-12-telecom:1.1:1). */
  persistKey?: string;
}) {
  const reactId = useId();
  const [state, setState] = useState<MicState>("idle");
  const [url, setUrl] = useState("");
  const [elapsedSec, setElapsedSec] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hydrated, setHydrated] = useState(!persistKey);
  const recRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const mimeRef = useRef("audio/webm");
  const timerRef = useRef<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const urlRef = useRef("");
  const elapsedRef = useRef(0);

  const replaceUrl = (next: string) => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = next;
    setUrl(next);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      recRef.current?.stream.getTracks().forEach((track) => track.stop());
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  useEffect(() => {
    if (!persistKey) return;
    let cancelled = false;

    const hydrate = async () => {
      const saved = await getCvRecording(persistKey);
      if (cancelled) return;
      if (saved) {
        replaceUrl(URL.createObjectURL(saved.blob));
        elapsedRef.current = saved.durationSec;
        setElapsedSec(saved.durationSec);
        setState("ready");
      } else {
        // Store emptied (Reset all / delete) — drop the in-memory clip too.
        audioRef.current?.pause();
        setPlaying(false);
        replaceUrl("");
        elapsedRef.current = 0;
        setElapsedSec(0);
        setState("idle");
      }
      setHydrated(true);
    };

    void hydrate();
    const unsub = subscribeCvRecordings(() => {
      void hydrate();
    });
    return () => {
      cancelled = true;
      unsub();
    };
  }, [persistKey]);

  const startRecording = async () => {
    try {
      audioRef.current?.pause();
      setPlaying(false);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mime = pickMimeType();
      mimeRef.current = mime || "audio/webm";
      const rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      rec.onerror = () => {
        stream.getTracks().forEach((track) => track.stop());
        setState("blocked");
      };
      rec.onstop = () => {
        if (timerRef.current !== null) window.clearInterval(timerRef.current);
        timerRef.current = null;
        stream.getTracks().forEach((track) => track.stop());
        const type = rec.mimeType || mimeRef.current || "audio/webm";
        const blob = new Blob(chunksRef.current, { type });
        if (blob.size < 64) {
          void (async () => {
            if (persistKey) {
              const saved = await getCvRecording(persistKey);
              if (saved) {
                replaceUrl(URL.createObjectURL(saved.blob));
                elapsedRef.current = saved.durationSec;
                setElapsedSec(saved.durationSec);
                setState("ready");
                return;
              }
            }
            replaceUrl("");
            setState("empty");
          })();
          return;
        }
        const durationSec = elapsedRef.current;
        replaceUrl(URL.createObjectURL(blob));
        setState("ready");
        if (persistKey) void putCvRecording(persistKey, blob, durationSec);
      };
      recRef.current = rec;
      elapsedRef.current = 0;
      setElapsedSec(0);
      const started = Date.now();
      timerRef.current = window.setInterval(() => {
        const next = Math.floor((Date.now() - started) / 1000);
        elapsedRef.current = next;
        setElapsedSec(next);
      }, 250);
      // Timeslice keeps Safari/Chrome flushing audio chunks so stop() isn't empty.
      rec.start(250);
      setState("recording");
    } catch {
      setState("blocked");
    }
  };

  const stopRecording = () => {
    const rec = recRef.current;
    if (!rec || rec.state === "inactive") return;
    try {
      if (rec.state === "recording") rec.requestData();
    } catch {
      // Older engines may not implement requestData.
    }
    rec.stop();
  };

  const togglePlayback = async () => {
    const el = audioRef.current;
    if (!el || !url) return;
    if (!el.paused) {
      el.pause();
      setPlaying(false);
      return;
    }
    try {
      el.currentTime = 0;
      await el.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  const deleteRecording = () => {
    audioRef.current?.pause();
    setPlaying(false);
    replaceUrl("");
    elapsedRef.current = 0;
    setElapsedSec(0);
    setState("idle");
    if (persistKey) void deleteCvRecording(persistKey);
  };

  if (!hydrated) {
    return (
      <div className="cv-mic" data-state="idle" role="group" aria-labelledby={`${reactId}-label`}>
        <p id={`${reactId}-label`} className="cv-mic-label">
          {label}
        </p>
        <div className="cv-mic-row">
          <span className="cv-mic-hint">Loading saved recording…</span>
        </div>
      </div>
    );
  }

  return (
    <div className="cv-mic" data-state={state} role="group" aria-labelledby={`${reactId}-label`}>
      <p id={`${reactId}-label`} className="cv-mic-label">
        {label}
      </p>

      {url ? (
        <audio
          ref={audioRef}
          className="cv-mic-audio-hidden"
          src={url}
          preload="auto"
          onEnded={() => setPlaying(false)}
          onPause={() => setPlaying(false)}
          onPlay={() => setPlaying(true)}
        />
      ) : null}

      {state === "idle" || state === "blocked" || state === "empty" ? (
        <div className="cv-mic-row">
          <button
            type="button"
            className="cv-mic-btn"
            aria-label={`Record: ${label}`}
            onClick={() => void startRecording()}
          >
            <span className="cv-mic-disc" aria-hidden="true">
              <MicIcon />
            </span>
            <span>Record</span>
          </button>
          <span className="cv-mic-hint">
            {state === "blocked"
              ? "Microphone blocked — allow access in the browser"
              : state === "empty"
                ? "Nothing captured — try recording a bit longer"
                : hint}
          </span>
        </div>
      ) : null}

      {state === "recording" ? (
        <div className="cv-mic-row">
          <button
            type="button"
            className="cv-mic-btn is-stop"
            aria-label={`Stop recording: ${label}`}
            onClick={stopRecording}
          >
            <span className="cv-mic-disc" aria-hidden="true">
              <StopIcon />
            </span>
            <span>Stop · {formatClock(elapsedSec)}</span>
          </button>
          <span className="cv-mic-pulse" aria-hidden="true" />
        </div>
      ) : null}

      {state === "ready" && url ? (
        <div className="cv-mic-row cv-mic-ready">
          <button
            type="button"
            className="cv-mic-btn is-play"
            aria-label={playing ? `Pause: ${label}` : `Play recording: ${label}`}
            onClick={() => void togglePlayback()}
          >
            <span className="cv-mic-disc" aria-hidden="true">
              {playing ? <PauseIcon /> : <PlayIcon />}
            </span>
            <span>
              {playing ? "Pause" : "Play"} · {formatClock(elapsedSec)}
            </span>
          </button>
          <button
            type="button"
            className="cv-mic-icon"
            aria-label={`Re-record: ${label}`}
            title="Re-record"
            onClick={() => void startRecording()}
          >
            <MicIcon />
          </button>
          <button
            type="button"
            className="cv-mic-icon is-danger"
            aria-label={`Delete recording: ${label}`}
            title="Delete"
            onClick={deleteRecording}
          >
            <TrashIcon />
          </button>
        </div>
      ) : null}
    </div>
  );
}

/** One mic under each speaking prompt in a list. */
export function SpeakingPromptList({
  prompts,
  letter,
  persistScope,
}: {
  prompts: readonly string[];
  letter?: string;
  /** Prefix for IndexedDB keys, e.g. `unit-12-telecom:1.1`. */
  persistScope: string;
}) {
  return (
    <ol className="cv-list cv-speaking-prompts">
      {prompts.map((prompt, index) => (
        <li key={prompt}>
          <p className="cv-body">{prompt}</p>
          <SpeakingRecorder
            label={letter ? `${letter} · Question ${index + 1}` : `Question ${index + 1}`}
            persistKey={`${persistScope}:${index + 1}`}
          />
        </li>
      ))}
    </ol>
  );
}
