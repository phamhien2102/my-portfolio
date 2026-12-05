"use client";

import { useSyncExternalStore } from "react";

import type { AudioPlayerSnapshot, AudioPlayerStore } from "./create-audio-store";

/** Subscribe a component to an audio store created with `createAudioStore`. */
export function useAudioStore(store: AudioPlayerStore): AudioPlayerSnapshot {
  return useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
}
