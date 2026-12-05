"use client";

import { useId, useSyncExternalStore } from "react";

import { cambridgeVocabAudio } from "./audio-map";
import { audioStore } from "./audio-store";
import { TrackTranscript } from "./track-transcript";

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
  const state = useSyncExternalStore(
    audioStore.subscribe,
    audioStore.getSnapshot,
    audioStore.getServerSnapshot,
  );
  const isPlaying = Boolean(src && state.src === src && state.playing);
  const available = Boolean(src);
  const title = available
    ? isPlaying
      ? `Pause track ${track}`
      : `Play track ${track}`
    : `Track ${track} is not in this audio pack`;

  return (
    <span className={block ? "cv-listen cv-listen-block" : "cv-listen"}>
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
          audioStore.toggle(src, track);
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
      <TrackTranscript track={track} />
    </span>
  );
}
