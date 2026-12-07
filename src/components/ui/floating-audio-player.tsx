"use client";

import { useEffect, useId, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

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

function DragIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="9" cy="7" r="1.35" />
      <circle cx="15" cy="7" r="1.35" />
      <circle cx="9" cy="12" r="1.35" />
      <circle cx="15" cy="12" r="1.35" />
      <circle cx="9" cy="17" r="1.35" />
      <circle cx="15" cy="17" r="1.35" />
    </svg>
  );
}

function ResetPositionIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.5 10.5 12 4.5l7.5 6" />
      <path d="M7 10.5V19h10v-8.5" />
      <path d="M10 19v-5h4v5" />
    </svg>
  );
}

export type FloatingAudioCaptionLine = {
  speaker?: string;
  text: string;
  /** Absolute cue start (seconds). Pair with `end` to skip word-weight estimation. */
  start?: number;
  /** Absolute cue end (seconds). */
  end?: number;
};

export type FloatingAudioCaptions = {
  title?: string;
  lines: readonly FloatingAudioCaptionLine[];
};

type CaptionCue = {
  speaker?: string;
  text: string;
  start: number;
  end: number;
};

type PlayerPosition = {
  left: number;
  top: number;
};

const VIEWPORT_MARGIN = 8;

function wordWeight(text: string) {
  return Math.max(text.trim().split(/\s+/).filter(Boolean).length, 1);
}

/** Split a turn into sentence-sized cues so long monologues stay roughly on time. */
function splitSentences(text: string): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  const parts = trimmed.match(/[^.!?…]+(?:[.!?…]+|$)/g);
  if (!parts || parts.length <= 1) return [trimmed];
  return parts.map((part) => part.trim()).filter(Boolean);
}

/**
 * Prefer author timestamps when every line has them; otherwise estimate cue
 * windows from audio duration × word weight (after sentence splitting).
 */
function buildCaptionCues(
  lines: readonly FloatingAudioCaptionLine[],
  duration: number,
): CaptionCue[] {
  if (!lines.length) return [];

  const fullyTimed = lines.every(
    (line) => typeof line.start === "number" && typeof line.end === "number",
  );
  if (fullyTimed) {
    return lines.map((line) => ({
      speaker: line.speaker,
      text: line.text,
      start: line.start!,
      end: line.end!,
    }));
  }

  const segments: { speaker?: string; text: string; weight: number }[] = [];
  for (const line of lines) {
    const sentences = splitSentences(line.text);
    sentences.forEach((sentence, index) => {
      segments.push({
        speaker: index === 0 ? line.speaker : undefined,
        text: sentence,
        weight: wordWeight(sentence),
      });
    });
  }

  if (!segments.length) return [];

  if (!(duration > 0)) {
    return segments.map((segment) => ({
      speaker: segment.speaker,
      text: segment.text,
      start: 0,
      end: 0,
    }));
  }

  // Book tracks often open with a short lead-in before speech.
  const headPad = Math.min(0.7, duration * 0.05);
  const tailPad = Math.min(0.45, duration * 0.03);
  const usable = Math.max(duration - headPad - tailPad, 0.1);
  const totalWeight = segments.reduce((sum, segment) => sum + segment.weight, 0);
  let cursor = headPad;

  return segments.map((segment, index) => {
    const span = usable * (segment.weight / totalWeight);
    const start = cursor;
    const end = index === segments.length - 1 ? Math.max(duration - tailPad, start) : cursor + span;
    cursor = end;
    return {
      speaker: segment.speaker,
      text: segment.text,
      start,
      end,
    };
  });
}

function findActiveCueIndex(cues: readonly CaptionCue[], time: number) {
  if (!cues.length) return -1;
  for (let index = cues.length - 1; index >= 0; index -= 1) {
    if (time >= cues[index]!.start) return index;
  }
  return -1;
}

function clampPosition(left: number, top: number, width: number, height: number): PlayerPosition {
  const maxLeft = Math.max(VIEWPORT_MARGIN, window.innerWidth - width - VIEWPORT_MARGIN);
  const maxTop = Math.max(VIEWPORT_MARGIN, window.innerHeight - height - VIEWPORT_MARGIN);
  return {
    left: Math.min(Math.max(left, VIEWPORT_MARGIN), maxLeft),
    top: Math.min(Math.max(top, VIEWPORT_MARGIN), maxTop),
  };
}

export type FloatingAudioPlayerProps = {
  store: AudioPlayerStore;
  /** Extra classes on the fixed shell (set `--fap-*` theme vars here). */
  className?: string;
  /** Title shown beside the rate chip. Defaults to the store label. */
  formatTitle?: (label: string) => string;
  regionLabel?: string;
  /**
   * Optional captions for the current track label (e.g. Cambridge Vocab
   * recording scripts). When provided, a CC toggle appears on the bar.
   */
  resolveCaptions?: (label: string) => FloatingAudioCaptions | null;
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
  resolveCaptions,
}: FloatingAudioPlayerProps) {
  const state = useAudioStore(store);
  const labelId = useId();
  const captionsId = useId();
  const shellRef = useRef<HTMLDivElement | null>(null);
  const activeLineRef = useRef<HTMLButtonElement | null>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originLeft: number;
    originTop: number;
  } | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [captionsOn, setCaptionsOn] = useState(false);
  const [position, setPosition] = useState<PlayerPosition | null>(null);
  const [dragging, setDragging] = useState(false);
  const positionRef = useRef<PlayerPosition | null>(null);
  positionRef.current = position;

  const captions = state.label && resolveCaptions ? resolveCaptions(state.label) : null;
  const captionLines = captions?.lines;
  const cues = useMemo(
    () => buildCaptionCues(captionLines ?? [], duration),
    [captionLines, duration],
  );
  const activeCueIndex = findActiveCueIndex(cues, currentTime);
  const docked = position === null;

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

  useEffect(() => {
    if (!captionsOn || !state.active || activeCueIndex < 0) return;
    activeLineRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [activeCueIndex, captionsOn, state.active, state.label]);

  useEffect(() => {
    if (docked) return;

    const keepInView = () => {
      const shell = shellRef.current;
      const current = positionRef.current;
      if (!shell || !current) return;
      const rect = shell.getBoundingClientRect();
      const next = clampPosition(current.left, current.top, rect.width, rect.height);
      if (next.left !== current.left || next.top !== current.top) setPosition(next);
    };

    window.addEventListener("resize", keepInView);
    return () => window.removeEventListener("resize", keepInView);
  }, [docked]);

  const onDragPointerDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0) return;
    const shell = shellRef.current;
    if (!shell) return;

    const rect = shell.getBoundingClientRect();
    const origin = position ?? { left: rect.left, top: rect.top };
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originLeft: origin.left,
      originTop: origin.top,
    };
    setPosition(origin);
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
  };

  const onDragPointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    const shell = shellRef.current;
    if (!drag || drag.pointerId !== event.pointerId || !shell) return;

    const rect = shell.getBoundingClientRect();
    const next = clampPosition(
      drag.originLeft + (event.clientX - drag.startX),
      drag.originTop + (event.clientY - drag.startY),
      rect.width,
      rect.height,
    );
    setPosition(next);
  };

  const endDrag = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  if (!state.active || !state.label) return null;

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const title = formatTitle(state.label);
  const showCaptions = Boolean(captions && captionsOn);

  return (
    <div
      ref={shellRef}
      className={cn("floating-audio-player", className)}
      data-captions={showCaptions ? "open" : undefined}
      data-docked={docked ? "true" : "false"}
      data-dragging={dragging ? "true" : undefined}
      role="region"
      aria-label={regionLabel}
      aria-labelledby={labelId}
      style={{
        ["--fap-progress" as string]: `${progress}%`,
        ...(position
          ? {
              left: `${position.left}px`,
              top: `${position.top}px`,
            }
          : null),
      }}
    >
      {showCaptions && captions ? (
        <div
          id={captionsId}
          className="floating-audio-player__captions"
          role="region"
          aria-label="Captions"
        >
          {captions.title ? (
            <p className="floating-audio-player__captions-title">{captions.title}</p>
          ) : null}
          <div className="floating-audio-player__captions-body">
            {cues.map((cue, index) => {
              const active = index === activeCueIndex;
              return (
                <button
                  key={`${state.label}-${index}`}
                  ref={active ? activeLineRef : null}
                  type="button"
                  className="floating-audio-player__captions-line"
                  data-active={active ? "true" : undefined}
                  aria-current={active ? "true" : undefined}
                  title={`Jump to ${formatTime(cue.start)}`}
                  onClick={() => {
                    store.seek(cue.start);
                    setCurrentTime(cue.start);
                    if (!state.playing) store.play();
                  }}
                >
                  <span className="floating-audio-player__captions-time">
                    {formatTime(cue.start)}
                  </span>
                  <span className="floating-audio-player__captions-text">
                    {cue.speaker ? (
                      <strong className="floating-audio-player__captions-speaker">
                        {cue.speaker}:{" "}
                      </strong>
                    ) : null}
                    {cue.text}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      <div className="floating-audio-player__inner">
        <button
          type="button"
          className="floating-audio-player__drag"
          aria-label="Drag audio player"
          title="Drag to move"
          onPointerDown={onDragPointerDown}
          onPointerMove={onDragPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <DragIcon />
        </button>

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
            <div className="floating-audio-player__controls">
              {resolveCaptions ? (
                <button
                  type="button"
                  className="floating-audio-player__cc"
                  aria-label={
                    captions
                      ? captionsOn
                        ? "Hide captions"
                        : "Show captions"
                      : "Captions unavailable for this track"
                  }
                  aria-pressed={captions ? captionsOn : undefined}
                  aria-controls={captions ? captionsId : undefined}
                  title={captions ? "Captions" : "No captions for this track"}
                  disabled={!captions}
                  onClick={() => setCaptionsOn((value) => !value)}
                >
                  CC
                </button>
              ) : null}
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

        <div className="floating-audio-player__trailing">
          {!docked ? (
            <button
              type="button"
              className="floating-audio-player__reset"
              aria-label="Reset player position"
              title="Back to default position"
              onClick={() => setPosition(null)}
            >
              <ResetPositionIcon />
            </button>
          ) : null}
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
    </div>
  );
}
