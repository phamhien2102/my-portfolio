"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { cn } from "@/lib/cn";

import { MarkableScope, MarkableText } from "../mock/highlights";
import type { Highlight } from "../mock/run";
import { ShadowMicRecorder, useSpeechCoach } from "./practice-audio";
import { PracticeSpeedControl } from "./practice-ui";
import {
  buildShadowTokens,
  type PracticeTurn,
  type PracticeUnit,
  type ShadowVisibility,
} from "./practice-utils";

const VISIBILITY_STEPS: readonly { id: ShadowVisibility; label: string }[] = [
  { id: "full", label: "Full" },
  { id: "keywords", label: "Keys" },
  { id: "initials", label: "Letters" },
  { id: "blind", label: "Blind" },
];

export function ShadowingWorkspace({
  unit,
  activeTurn,
  onSelectTurn,
  visibility,
  onChangeVisibility,
  showProsody,
  shadowedTurns,
  onToggleShadowed,
  ttsRate,
  onChangeTtsRate,
  highlights,
  onChangeHighlights,
}: {
  unit: PracticeUnit;
  activeTurn: number;
  onSelectTurn: (idx: number) => void;
  visibility: ShadowVisibility;
  onChangeVisibility: (v: ShadowVisibility) => void;
  showProsody: boolean;
  onToggleProsody: () => void;
  shadowedTurns: number[];
  onToggleShadowed: (idx: number, forceDone?: boolean) => void;
  ttsRate: number;
  onChangeTtsRate: (rate: number) => void;
  highlights: Highlight[];
  onChangeHighlights: (next: Highlight[]) => void;
}) {
  const coach = useSpeechCoach(ttsRate);
  const [autoAdvance, setAutoAdvance] = useState(false);
  const [peekingTurn, setPeekingTurn] = useState<number | null>(null);
  const autoAdvanceRef = useRef(autoAdvance);
  const playTurnRef = useRef<(idx: number) => void>(() => {});

  useEffect(() => {
    autoAdvanceRef.current = autoAdvance;
  }, [autoAdvance]);

  const turn: PracticeTurn = unit.turns[activeTurn] ?? unit.turns[0];
  const isTurnShadowed = shadowedTurns.includes(turn.index);

  const nextOpenTurn = useCallback(
    (fromIdx: number) => {
      for (let i = fromIdx + 1; i < unit.turns.length; i++) {
        if (!shadowedTurns.includes(i)) return i;
      }
      return null;
    },
    [shadowedTurns, unit.turns.length],
  );

  const playTurn = useCallback(
    (idx: number) => {
      const target = unit.turns[idx];
      if (!target) return;
      onSelectTurn(idx);
      coach.speakTurn(idx, target.text, {
        shadowPause: true,
        onFinishedCycle: () => {
          onToggleShadowed(idx, true);
          if (autoAdvanceRef.current && idx + 1 < unit.turns.length) {
            playTurnRef.current(idx + 1);
            return;
          }
          setAutoAdvance(false);
        },
      });
    },
    [coach, onSelectTurn, onToggleShadowed, unit.turns],
  );

  useEffect(() => {
    playTurnRef.current = playTurn;
  }, [playTurn]);

  const stopPlay = () => {
    setAutoAdvance(false);
    coach.stopSpeech();
  };

  const markDone = () => {
    // Stop any in-flight listen/shadow cycle so its finish callback cannot re-mark this turn.
    coach.stopSpeech();
    if (isTurnShadowed) {
      setAutoAdvance(false);
      onToggleShadowed(turn.index, false);
      return;
    }
    onToggleShadowed(turn.index, true);
    const next = nextOpenTurn(turn.index);
    if (next !== null) onSelectTurn(next);
  };

  const focusTokens = useMemo(() => {
    // Blind keeps real text under a CSS veil — don't rebuild tokens on peek (that caused hover jitter).
    const peekVis =
      visibility === "blind" ? "blind" : peekingTurn === turn.index ? "full" : visibility;
    return buildShadowTokens(unit, turn, peekVis, showProsody);
  }, [peekingTurn, showProsody, turn, unit, visibility]);

  const playing = coach.phase !== "idle";
  const showCadence = coach.speakingTurn === turn.index && coach.phase !== "idle";

  return (
    <div className="pr-workspace pr-shadow-workspace">
      <div className="pr-simple-bar">
        <div className="pr-vis-steps" role="tablist" aria-label="Script visibility">
          {VISIBILITY_STEPS.map((step) => (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={visibility === step.id}
              className={cn("pr-vis-step", visibility === step.id && "is-active")}
              onClick={() => onChangeVisibility(step.id)}
            >
              {step.label}
            </button>
          ))}
        </div>
        <div className="pr-simple-bar-end">
          <PracticeSpeedControl value={ttsRate} onChange={onChangeTtsRate} />
          <button
            type="button"
            role="switch"
            aria-checked={autoAdvance}
            className={cn("pr-switch", autoAdvance && "is-on")}
            onClick={() => {
              if (playing && autoAdvance) {
                stopPlay();
                return;
              }
              setAutoAdvance((v) => !v);
            }}
            title="After each shadow pause, continue to the next turn"
          >
            <span className="pr-switch-label">Auto next</span>
            <span className="pr-switch-track" aria-hidden="true">
              <span className="pr-switch-thumb" />
            </span>
          </button>
          <span className="pr-simple-progress">
            {shadowedTurns.length}/{unit.turns.length}
          </span>
        </div>
      </div>

      <section
        className={cn("pr-focus-stage", isTurnShadowed && "is-mastered")}
        aria-label="Active shadowing line"
      >
        <div className="pr-stage-head">
          <div className="pr-stage-badges">
            <span className="pr-turn-pill">
              {turn.index + 1} / {unit.turns.length}
            </span>
            {turn.speaker && <span className="pr-speaker-badge">{turn.speaker}</span>}
          </div>
          <button
            type="button"
            className={cn("pr-done-check", isTurnShadowed && "is-done")}
            onClick={markDone}
            aria-pressed={isTurnShadowed}
            aria-label={isTurnShadowed ? "Marked done — click to undo" : "Mark as done"}
            title={isTurnShadowed ? "Undo" : "Mark done"}
          >
            {isTurnShadowed ? (
              <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
                <path
                  d="M5.5 12.5 10 17l8.5-9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : null}
          </button>
        </div>

        <div className="pr-cadence-slot" aria-hidden={!showCadence}>
          <div
            className={cn(
              "pr-cadence-banner",
              showCadence ? `is-${coach.phase}` : "is-idle",
              coach.phase === "speaking" && coach.speakWindowMs > 0 && "has-timer",
            )}
          >
            {coach.phase === "speaking" ? (
              <>
                <span>Your turn — shadow now</span>
                <div className="pr-cadence-bar" aria-hidden="true">
                  <div
                    key={coach.speakWindowMs}
                    className="pr-cadence-fill"
                    style={{ animationDuration: `${coach.speakWindowMs}ms` }}
                  />
                </div>
              </>
            ) : (
              <>
                <span>Listen…</span>
                <div className="pr-cadence-wave" aria-hidden="true">
                  {Array.from({ length: 18 }, (_, i) => (
                    <i key={i} style={{ animationDelay: `${(i % 6) * 0.09}s` }} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <div
          className={cn("pr-stage-sentence", visibility === "blind" && "is-blind-mode is-blind")}
          onMouseEnter={() => {
            if (visibility === "full" || visibility === "blind") return;
            setPeekingTurn(turn.index);
          }}
          onMouseLeave={() => {
            if (visibility === "blind") return;
            setPeekingTurn(null);
          }}
          onClick={() => {
            if (visibility === "full" || visibility === "blind") return;
            setPeekingTurn((prev) => (prev === turn.index ? null : turn.index));
          }}
        >
          {focusTokens.map((tok, i) => (
            <span key={i} className="pr-tok-wrap">
              <span
                className={cn(
                  "pr-tok",
                  showProsody && tok.isContent && "is-stressed",
                  tok.isExamKey && "is-exam-word",
                  visibility !== "blind" && tok.masked && peekingTurn !== turn.index && "is-masked",
                )}
              >
                {tok.display}
              </span>
              {tok.pauseAfter === "short" && (
                <span className="pr-pause-mark" aria-hidden="true">
                  /
                </span>
              )}
              {tok.pauseAfter === "long" && (
                <span className="pr-pause-mark is-long" aria-hidden="true">
                  {"//"}
                </span>
              )}{" "}
            </span>
          ))}
          {visibility === "blind" ? (
            <button
              type="button"
              className="pr-blind-peek"
              aria-label="Hover to reveal line"
              title="Hover to reveal"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path
                  d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="2.6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                />
              </svg>
            </button>
          ) : null}
        </div>

        <div className="pr-stage-primary">
          <button
            type="button"
            className={cn("pr-action-btn is-primary", playing ? "is-stop" : "is-sky")}
            onClick={() => {
              if (playing) stopPlay();
              else playTurn(turn.index);
            }}
            title={
              autoAdvance
                ? "Play with shadow pause, then continue through remaining turns"
                : "Play this line with a shadow pause"
            }
          >
            {playing ? "Stop" : "Play"}
          </button>
        </div>

        <div className="pr-mic-quiet">
          <ShadowMicRecorder
            key={`${unit.id}:turn:${turn.index}`}
            label={`${unit.paperSlug}-p${unit.partNumber}-turn-${turn.index + 1}`}
          />
        </div>
      </section>

      <div className="pr-turn-strip" role="navigation" aria-label="Turns">
        {unit.turns.map((line) => {
          const done = shadowedTurns.includes(line.index);
          const cur = line.index === turn.index;
          return (
            <button
              key={line.index}
              type="button"
              className={cn("pr-turn-dot", cur && "is-current", done && "is-done")}
              onClick={() => onSelectTurn(line.index)}
              title={
                line.speaker ? `${line.index + 1} · ${line.speaker}` : `Turn ${line.index + 1}`
              }
            >
              {done ? "✓" : line.index + 1}
            </button>
          );
        })}
      </div>

      <details className="pr-helper pr-helper-solo">
        <summary>Script &amp; more</summary>
        <MarkableScope
          chapterId={`Practice · ${unit.paperTitle} · Part ${unit.partNumber}`}
          highlights={highlights}
          onChange={onChangeHighlights}
        >
          <ol className="pr-turn-list is-nav pr-turn-list-compact">
            {unit.turns.map((line) => {
              const done = shadowedTurns.includes(line.index);
              const active = line.index === turn.index;
              const speakingThis = coach.speakingTurn === line.index && coach.phase !== "idle";
              return (
                <li
                  key={line.index}
                  className={cn(
                    "pr-turn-row",
                    active && "is-active",
                    done && "is-done",
                    speakingThis && "is-speaking",
                  )}
                  onClick={() => onSelectTurn(line.index)}
                >
                  <span className={cn("pr-check-circle is-status", done && "is-done")}>
                    {done ? "✓" : line.index + 1}
                  </span>
                  <div className="pr-turn-body">
                    {line.speaker && (
                      <div className="pr-turn-meta">
                        <span className="pr-speaker-tag">{line.speaker}</span>
                      </div>
                    )}
                    <p className="pr-turn-text">
                      <MarkableText scope={`pr:${unit.id}:${line.index}`} text={line.text} />
                    </p>
                  </div>
                  <div className="pr-turn-row-actions" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      className={cn("pr-line-play", speakingThis && "is-on")}
                      title="Play this line"
                      aria-label={`Play line ${line.index + 1}`}
                      onClick={() => {
                        if (speakingThis) stopPlay();
                        else playTurn(line.index);
                      }}
                    >
                      <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                        <path d="M4.2 2.8v10.4L13 8Z" fill="currentColor" />
                      </svg>
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>
        </MarkableScope>
      </details>
    </div>
  );
}
