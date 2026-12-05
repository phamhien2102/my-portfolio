"use client";

/** Check / Show answer toggles — same pattern as Destination workbook. */

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 2.5 2.5L16 9" />
    </svg>
  );
}

function EyeIcon({ crossed }: { crossed?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
      <circle cx="12" cy="12" r="2.5" />
      {crossed ? <path d="m3 3 18 18" /> : null}
    </svg>
  );
}

export function ExerciseActions({
  letter,
  checked,
  show,
  onToggleCheck,
  onToggleShow,
  hideCheck,
}: {
  letter: string;
  checked: boolean;
  show: boolean;
  onToggleCheck: () => void;
  onToggleShow: () => void;
  /** For free-response tasks where only the key is useful. */
  hideCheck?: boolean;
}) {
  const feedbackAction = checked ? "Hide feedback" : "Check answers";
  const answerAction = show ? "Hide answers" : "Show answers";

  return (
    <div className="cv-actions">
      {hideCheck ? null : (
        <button
          type="button"
          className="cv-action"
          aria-label={`${feedbackAction} for exercise ${letter}`}
          aria-pressed={checked}
          data-active={checked}
          onClick={onToggleCheck}
        >
          <CheckIcon />
          <span>{feedbackAction}</span>
        </button>
      )}
      <button
        type="button"
        className="cv-action"
        aria-label={`${answerAction} for exercise ${letter}`}
        aria-pressed={show}
        data-active={show}
        onClick={onToggleShow}
      >
        <EyeIcon crossed={show} />
        <span>{answerAction}</span>
      </button>
    </div>
  );
}
