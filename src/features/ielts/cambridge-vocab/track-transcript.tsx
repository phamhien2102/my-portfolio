"use client";

import { cambridgeVocabTranscript } from "./unit-1-transcripts";

function ScriptIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 3.5h7.5L19 8v12.5H7z" />
      <path d="M14.5 3.5V8H19" />
      <path d="M10 12h6M10 15.5h6M10 19h3.5" />
    </svg>
  );
}

/**
 * Collapsed-by-default recording script next to a listening track.
 * Uses <details> so first paint stays closed (no hydration flash).
 */
export function TrackTranscript({ track }: { track: string }) {
  const script = cambridgeVocabTranscript(track);
  if (!script) return null;

  return (
    <details className="cv-transcript">
      <summary className="cv-transcript-summary">
        <span className="cv-transcript-icon" aria-hidden="true">
          <ScriptIcon />
        </span>
        <span className="cv-transcript-label">Transcript</span>
        <span className="cv-transcript-hint">show script</span>
      </summary>
      <div className="cv-transcript-body">
        <p className="cv-transcript-title">{script.title}</p>
        {script.lines.map((line, index) => (
          <p key={`${script.track}-${index}`} className="cv-transcript-line">
            {line.speaker ? <strong className="cv-transcript-speaker">{line.speaker}: </strong> : null}
            {line.text}
          </p>
        ))}
      </div>
    </details>
  );
}
