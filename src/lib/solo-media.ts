/**
 * One audible media at a time. DOM `<audio>` / `<video>` are paused via a
 * document capture listener; off-DOM `new Audio()` players (e.g. Cambridge
 * Vocab store) register here so they join the same exclusivity pool.
 */

const offDomPlayers = new Set<HTMLMediaElement>();

export function registerSoloMedia(el: HTMLMediaElement): () => void {
  offDomPlayers.add(el);
  return () => {
    offDomPlayers.delete(el);
  };
}

/** Pause every other media element so `el` is the only one playing. */
export function claimSoloMedia(el: HTMLMediaElement): void {
  if (typeof document !== "undefined") {
    document.querySelectorAll("audio, video").forEach((node) => {
      if (node instanceof HTMLMediaElement && node !== el && !node.paused) {
        node.pause();
      }
    });
  }
  for (const other of offDomPlayers) {
    if (other !== el && !other.paused) other.pause();
  }
}

/** Install once on the client — returns disposer. */
export function installSoloMedia(): () => void {
  if (typeof document === "undefined") return () => {};

  const onPlay = (event: Event) => {
    const target = event.target;
    if (!(target instanceof HTMLMediaElement)) return;
    claimSoloMedia(target);
  };

  document.addEventListener("play", onPlay, true);
  return () => document.removeEventListener("play", onPlay, true);
}
