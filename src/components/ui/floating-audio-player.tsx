"use client";

import { useEffect, useId, useState } from "react";

import { cn } from "@/lib/cn";
import type { AudioPlayerStore } from "@/lib/audio-player";
import { useAudioStore } from "@/lib/audio-player";

import "./floating-audio-player.css";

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

export type FloatingAudioPlayerProps = {
  store: AudioPlayerStore;
  /** Extra classes on the fixed shell (set `--fap-*` theme vars here). */
  className?: string;
  /** Title shown beside the rate chip. Defaults to the store label. */
  formatTitle?: (label: string) => string;
  regionLabel?: string;
};

/**
 * Bottom floating transport bound to a `createAudioStore()` instance.
 * Renders nothing until the first `toggle`/`play` makes the store active.
 */
export function FloatingAudioPlayer({
  store,
  className,
  formatTitle = (label) => label,
  regionLabel = "Audio player",
}: FloatingAudioPlayerProps) {
  const state = useAudioStore(store);
  const labelId = useId();
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!state.active) {
      setCurrentTime(0);
      setDuration(0);
      return;
    }

    const el = store.ensureElement();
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
  }, [state.active, state.src, store]);

  if (!state.active || !state.label) return null;

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const title = formatTitle(state.label);

  return (
    <div
      className={cn("floating-audio-player", className)}
      role="region"
      aria-label={regionLabel}
      aria-labelledby={labelId}
      style={{ ["--fap-progress" as string]: `${progress}%` }}
    >
      <div className="floating-audio-player__inner">
        <button
          type="button"
          className="floating-audio-player__toggle"
          aria-label={state.playing ? `Pause ${title}` : `Play ${title}`}
          onClick={() => {
            if (state.playing) store.pause();
            else store.play();
          }}
        >
          {state.playing ? <PauseIcon /> : <PlayIcon />}
        </button>

        <div className="floating-audio-player__meta">
          <div className="floating-audio-player__headline">
            <p id={labelId} className="floating-audio-player__title">
              {title}
            </p>
            <button
              type="button"
              className="floating-audio-player__rate"
              aria-label={`Playback speed ${formatRate(state.rate)}. Click to change.`}
              title="Playback speed"
              onClick={() => store.cycleRate()}
            >
              {formatRate(state.rate)}
            </button>
          </div>
          <div className="floating-audio-player__times">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
          <label className="floating-audio-player__scrub">
            <span className="floating-audio-player__sr-only">Seek</span>
            <input
              type="range"
              className="floating-audio-player__scrub-input"
              min={0}
              max={duration || 0}
              step={0.1}
              value={Math.min(currentTime, duration || 0)}
              disabled={!duration}
              aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
              onChange={(event) => {
                const next = Number(event.target.value);
                setCurrentTime(next);
                store.seek(next);
              }}
            />
          </label>
        </div>

        <button
          type="button"
          className="floating-audio-player__close"
          aria-label="Close audio player"
          onClick={() => store.close()}
        >
          <CloseIcon />
        </button>
      </div>
    </div>
  );
}
