"use client";

import { useId, useSyncExternalStore } from "react";

import { cambridgeVocabAudio } from "./audio-map";

type Listener = () => void;
type Snapshot = { readonly src: string | null; readonly playing: boolean };

/** Stable empty snapshot — must be referentially equal for SSR/client hydration. */
const IDLE: Snapshot = { src: null, playing: false };

/** One shared HTMLAudioElement so starting a track stops any other. */
const store = (() => {
  let audio: HTMLAudioElement | null = null;
  let currentSrc: string | null = null;
  let playing = false;
  let snapshot: Snapshot = IDLE;
  const listeners = new Set<Listener>();

  const emit = () => {
    const next: Snapshot = currentSrc === null && !playing ? IDLE : { src: currentSrc, playing };
    if (next.src === snapshot.src && next.playing === snapshot.playing) return;
    snapshot = next;
    for (const listener of listeners) listener();
  };

  const ensure = () => {
    if (audio) return audio;
    audio = new Audio();
    audio.preload = "metadata";
    audio.addEventListener("play", () => {
      playing = true;
      emit();
    });
    audio.addEventListener("pause", () => {
      playing = false;
      emit();
    });
    audio.addEventListener("ended", () => {
      playing = false;
      emit();
    });
    return audio;
  };

  return {
    subscribe(listener: Listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getSnapshot(): Snapshot {
      return snapshot;
    },
    getServerSnapshot(): Snapshot {
      return IDLE;
    },
    toggle(src: string) {
      const el = ensure();
      if (currentSrc === src && playing) {
        el.pause();
        return;
      }
      if (currentSrc !== src) {
        currentSrc = src;
        el.src = src;
      }
      void el.play().catch(() => {
        playing = false;
        emit();
      });
    },
  };
})();

function HeadphoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.5 13v-1a7.5 7.5 0 0 1 15 0v1" />
      <rect x="3" y="12" width="4.5" height="7" rx="2" />
      <rect x="16.5" y="12" width="4.5" height="7" rx="2" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="7" y="6" width="3.5" height="12" rx="1" />
      <rect x="13.5" y="6" width="3.5" height="12" rx="1" />
    </svg>
  );
}

/**
 * Book listening marker: teal headphone disc + track id, placed right after the
 * exercise number (`1.2` → 🎧 → `1a` → instruction).
 */
export function TrackAudio({
  track,
  /** Standalone test-practice pill on its own line (book page 11). */
  block,
}: {
  track: string;
  block?: boolean;
}) {
  const src = cambridgeVocabAudio(track);
  const reactId = useId();
  const state = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
  const isPlaying = Boolean(src && state.src === src && state.playing);
  const available = Boolean(src);
  const title = available
    ? isPlaying
      ? `Pause track ${track}`
      : `Play track ${track}`
    : `Track ${track} is not in this audio pack`;

  return (
    <button
      type="button"
      className={block ? "cv-track cv-track-block" : "cv-track"}
      data-playing={isPlaying ? "true" : undefined}
      data-missing={available ? undefined : "true"}
      aria-label={title}
      aria-pressed={isPlaying}
      aria-describedby={available ? undefined : `${reactId}-hint`}
      disabled={!available}
      title={title}
      onClick={() => {
        if (!src) return;
        store.toggle(src);
      }}
    >
      <span className="cv-track-disc" aria-hidden="true">
        {isPlaying ? <PauseIcon /> : <HeadphoneIcon />}
      </span>
      <span className="cv-track-id">{track}</span>
      {available ? null : (
        <span id={`${reactId}-hint`} className="sr-only">
          unavailable
        </span>
      )}
    </button>
  );
}
