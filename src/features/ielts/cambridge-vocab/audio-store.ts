type Listener = () => void;

export type AudioSnapshot = {
  readonly src: string | null;
  readonly track: string | null;
  readonly playing: boolean;
  /** True once a track has been started; floating bar stays until closed. */
  readonly active: boolean;
  readonly rate: number;
};

/** Stable empty snapshot — must be referentially equal for SSR/client hydration. */
export const AUDIO_IDLE: AudioSnapshot = {
  src: null,
  track: null,
  playing: false,
  active: false,
  rate: 1,
};

export const AUDIO_RATES = [0.75, 1, 1.25, 1.5] as const;

/**
 * One shared HTMLAudioElement for Cambridge Vocab listening tracks.
 * Starting a track stops any other; chips + floating player share this store.
 */
export const audioStore = (() => {
  let audio: HTMLAudioElement | null = null;
  let currentSrc: string | null = null;
  let currentTrack: string | null = null;
  let playing = false;
  let active = false;
  let rate = 1;
  let snapshot: AudioSnapshot = AUDIO_IDLE;
  const listeners = new Set<Listener>();

  const emit = () => {
    const next: AudioSnapshot =
      !active && currentSrc === null && !playing && rate === 1
        ? AUDIO_IDLE
        : { src: currentSrc, track: currentTrack, playing, active, rate };
    if (
      next.src === snapshot.src &&
      next.track === snapshot.track &&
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
    audio.addEventListener("play", () => {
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
    subscribe(listener: Listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getSnapshot(): AudioSnapshot {
      return snapshot;
    },
    getServerSnapshot(): AudioSnapshot {
      return AUDIO_IDLE;
    },
    /** Shared element for progress scrubbing in the floating player. */
    getElement(): HTMLAudioElement | null {
      return audio;
    },
    ensureElement(): HTMLAudioElement {
      return ensure();
    },
    toggle(src: string, track: string) {
      const el = ensure();
      if (currentSrc === src && playing) {
        el.pause();
        return;
      }
      if (currentSrc !== src) {
        currentSrc = src;
        currentTrack = track;
        el.src = src;
        applyRate(el);
        emit();
      } else {
        currentTrack = track;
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
    seek(time: number) {
      const el = audio;
      if (!el || !Number.isFinite(time)) return;
      el.currentTime = Math.max(0, Math.min(time, el.duration || time));
    },
    setRate(next: number) {
      if (!Number.isFinite(next) || next <= 0) return;
      rate = next;
      if (audio) applyRate(audio);
      emit();
    },
    cycleRate() {
      const index = AUDIO_RATES.findIndex((value) => value === rate);
      const next = AUDIO_RATES[(index + 1) % AUDIO_RATES.length] ?? 1;
      rate = next;
      if (audio) applyRate(audio);
      emit();
    },
    /** Hide floating bar and stop playback. */
    close() {
      if (audio) {
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
      }
      currentSrc = null;
      currentTrack = null;
      playing = false;
      active = false;
      emit();
    },
  };
})();
