import { claimSoloMedia, registerSoloMedia } from "@/lib/solo-media";

type Listener = () => void;

export type AudioPlayerSnapshot = {
  readonly src: string | null;
  /** Short display id shown in the floating bar (track code, title, etc.). */
  readonly label: string | null;
  readonly playing: boolean;
  /** True once playback has started; floating bar stays until `close()`. */
  readonly active: boolean;
  readonly rate: number;
};

export type AudioPlayerStore = {
  subscribe(listener: Listener): () => void;
  getSnapshot(): AudioPlayerSnapshot;
  getServerSnapshot(): AudioPlayerSnapshot;
  getElement(): HTMLAudioElement | null;
  ensureElement(): HTMLAudioElement;
  toggle(src: string, label: string): void;
  play(): void;
  pause(): void;
  seek(time: number): void;
  setRate(rate: number): void;
  cycleRate(): void;
  close(): void;
  readonly rates: readonly number[];
};

export const AUDIO_PLAYER_IDLE: AudioPlayerSnapshot = {
  src: null,
  label: null,
  playing: false,
  active: false,
  rate: 1,
};

export const DEFAULT_AUDIO_RATES = [0.75, 1, 1.25, 1.5] as const;

export type CreateAudioStoreOptions = {
  /** Playback speeds cycled by the floating control. Defaults to 0.75–1.5×. */
  rates?: readonly number[];
};

/**
 * Isolated single-element audio controller. Call once per feature/page so chips and
 * the floating bar share state without colliding across routes.
 */
export function createAudioStore(options: CreateAudioStoreOptions = {}): AudioPlayerStore {
  const rates =
    options.rates && options.rates.length > 0 ? options.rates : DEFAULT_AUDIO_RATES;

  let audio: HTMLAudioElement | null = null;
  let currentSrc: string | null = null;
  let currentLabel: string | null = null;
  let playing = false;
  let active = false;
  let rate = 1;
  let snapshot: AudioPlayerSnapshot = AUDIO_PLAYER_IDLE;
  const listeners = new Set<Listener>();

  const emit = () => {
    const next: AudioPlayerSnapshot =
      !active && currentSrc === null && !playing && rate === 1
        ? AUDIO_PLAYER_IDLE
        : { src: currentSrc, label: currentLabel, playing, active, rate };
    if (
      next.src === snapshot.src &&
      next.label === snapshot.label &&
      next.playing === snapshot.playing &&
      next.active === snapshot.active &&
      next.rate === snapshot.rate
    ) {
      return;
    }
    snapshot = next;
    for (const listener of listeners) listener();
  };

  const applyRate = (el: HTMLAudioElement) => {
    el.playbackRate = rate;
  };

  const ensure = () => {
    if (audio) return audio;
    audio = new Audio();
    audio.preload = "metadata";
    applyRate(audio);
    registerSoloMedia(audio);
    audio.addEventListener("play", () => {
      claimSoloMedia(audio!);
      playing = true;
      active = true;
      applyRate(audio!);
      emit();
    });
    audio.addEventListener("ratechange", () => {
      if (!audio) return;
      if (audio.playbackRate !== rate) {
        rate = audio.playbackRate;
        emit();
      }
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
    rates,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getSnapshot() {
      return snapshot;
    },
    getServerSnapshot() {
      return AUDIO_PLAYER_IDLE;
    },
    getElement() {
      return audio;
    },
    ensureElement() {
      return ensure();
    },
    toggle(src, label) {
      const el = ensure();
      if (currentSrc === src && playing) {
        el.pause();
        return;
      }
      if (currentSrc !== src) {
        currentSrc = src;
        currentLabel = label;
        el.src = src;
        applyRate(el);
        emit();
      } else {
        currentLabel = label;
      }
      active = true;
      void el.play().catch(() => {
        playing = false;
        emit();
      });
    },
    play() {
      const el = ensure();
      if (!currentSrc) return;
      applyRate(el);
      void el.play().catch(() => {
        playing = false;
        emit();
      });
    },
    pause() {
      audio?.pause();
    },
    seek(time) {
      const el = audio;
      if (!el || !Number.isFinite(time)) return;
      el.currentTime = Math.max(0, Math.min(time, el.duration || time));
    },
    setRate(next) {
      if (!Number.isFinite(next) || next <= 0) return;
      rate = next;
      if (audio) applyRate(audio);
      emit();
    },
    cycleRate() {
      const index = rates.findIndex((value) => value === rate);
      const next = rates[(index + 1) % rates.length] ?? 1;
      rate = next;
      if (audio) applyRate(audio);
      emit();
    },
    close() {
      if (audio) {
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
      }
      currentSrc = null;
      currentLabel = null;
      playing = false;
      active = false;
      emit();
    },
  };
}
