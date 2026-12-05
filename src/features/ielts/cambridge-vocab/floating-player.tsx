"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";

import { audioStore } from "./audio-store";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function formatRate(rate: number) {
  return `${Number.isInteger(rate) ? rate.toFixed(0) : rate}×`;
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
      <rect x="6.5" y="5" width="3.5" height="14" rx="1" />
      <rect x="14" y="5" width="3.5" height="14" rx="1" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

/**
 * Bottom floating transport — appears after the first play of any CV track.
 */
export function FloatingPlayer() {
  const state = useSyncExternalStore(
    audioStore.subscribe,
    audioStore.getSnapshot,
    audioStore.getServerSnapshot,
  );
  const labelId = useId();
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!state.active) {
      setCurrentTime(0);
      setDuration(0);
      return;
    }

    const el = audioStore.ensureElement();
    const sync = () => {
      setCurrentTime(el.currentTime || 0);
      setDuration(Number.isFinite(el.duration) ? el.duration : 0);
    };
    sync();
    el.addEventListener("timeupdate", sync);
    el.addEventListener("loadedmetadata", sync);
    el.addEventListener("durationchange", sync);
    el.addEventListener("seeked", sync);
    return () => {
      el.removeEventListener("timeupdate", sync);
      el.removeEventListener("loadedmetadata", sync);
      el.removeEventListener("durationchange", sync);
      el.removeEventListener("seeked", sync);
    };
  }, [state.active, state.src]);

  if (!state.active || !state.track) return null;

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="cv-player" role="region" aria-labelledby={labelId}>
      <div className="cv-player-inner">
        <button
          type="button"
          className="cv-player-toggle"
          aria-label={state.playing ? `Pause track ${state.track}` : `Play track ${state.track}`}
          onClick={() => {
            if (state.playing) audioStore.pause();
            else audioStore.play();
          }}
        >
          {state.playing ? <PauseIcon /> : <PlayIcon />}
        </button>

        <div className="cv-player-meta">
          <div className="cv-player-headline">
            <p id={labelId} className="cv-player-track">
              Track {state.track}
            </p>
            <button
              type="button"
              className="cv-player-rate"
              aria-label={`Playback speed ${formatRate(state.rate)}. Click to change.`}
              title="Playback speed"
              onClick={() => audioStore.cycleRate()}
            >
              {formatRate(state.rate)}
            </button>
          </div>
          <div className="cv-player-times">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
          <label className="cv-player-scrub">
            <span className="sr-only">Seek</span>
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={0.1}
              value={Math.min(currentTime, duration || 0)}
              disabled={!duration}
              aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
              style={{ ["--cv-player-progress" as string]: `${progress}%` }}
              onChange={(event) => {
                const next = Number(event.target.value);
                setCurrentTime(next);
                audioStore.seek(next);
              }}
            />
          </label>
        </div>

        <button
          type="button"
          className="cv-player-close"
          aria-label="Close audio player"
          onClick={() => audioStore.close()}
        >
          <CloseIcon />
        </button>
      </div>
    </div>
  );
}
