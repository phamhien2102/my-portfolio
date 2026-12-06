"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from "react";

import { paintHighlights, selectionOffsets } from "../lib/highlight-dom";
import {
  HIGHLIGHT_COLORS,
  newId,
  useFlashcards,
  useHighlights,
  useNotes,
  MAX_MEANING,
  MAX_NOTE,
  MAX_WORD,
  noteDates,
  withText,
  type HighlightColor,
  type Note,
} from "../lib/study-store";
import { ModalBackdrop } from "./modal-backdrop";
import { NoteCount } from "./note-count";

interface Props {
  stageRef: RefObject<HTMLDivElement | null>;
  chapterId?: string;
  chapterIds?: readonly string[];
}

interface Pending {
  chapterId: string;
  text: string;
  start: number;
  end: number;
  /** Viewport position of the tooltip's anchor (top centre of the selection). */
  x: number;
  y: number;
  below: boolean;
}

/** Which note the dialog is about: a new one on the selected passage, or one that already exists. */
type NoteTarget =
  | { kind: "new"; chapterId: string; quote: string; start: number; end: number }
  | { kind: "edit"; id: string };

/**
 * Select text in a chapter and a small tooltip offers tools: colour-highlight or underline it,
 * save it as a flashcard (a dialog then asks for the meaning), or attach a note to it. Highlights
 * and notes are stored as character offsets per chapter and repainted onto the server-rendered HTML;
 * nothing here touches React's own markup. A passage that has a note is dotted-underlined, and a
 * click on it reopens the note.
 */
export function StudyTools({ stageRef, chapterId, chapterIds }: Props) {
  const highlights = useHighlights();
  const flashcards = useFlashcards();
  const notes = useNotes();
  const scopeIds = useMemo(
    () => chapterIds ?? (chapterId ? [chapterId] : []),
    [chapterId, chapterIds],
  );
  const scopeKey = scopeIds.join("|");
  const [pending, setPending] = useState<Pending | null>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const [dialog, setDialog] = useState<{ word: string; chapterId: string } | null>(null);
  const [noteDialog, setNoteDialog] = useState<NoteTarget | null>(null);

  const scopedHighlights = highlights.items.filter((item) => scopeIds.includes(item.chapterId));
  const scopedNotes = notes.items.filter((item) => scopeIds.includes(item.chapterId));
  const paintKey = `${scopedHighlights
    .map((h) => `${h.id}:${h.start}:${h.end}:${h.kind ?? "mark"}:${h.color ?? ""}`)
    .join("|")}#${scopedNotes.map((n) => `${n.id}:${n.start}:${n.end}`).join("|")}`;

  useLayoutEffect(() => {
    for (const id of scopeIds) {
      const section = stageRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
      if (!section) continue;
      paintHighlights(
        section,
        scopedHighlights.filter((item) => item.chapterId === id),
        scopedNotes.filter((item) => item.chapterId === id),
      );
    }
    // Scoped highlights and notes are derived from paintKey.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scopeKey, paintKey, stageRef]);

  const readSelection = useCallback((): Pending | null => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || selection.isCollapsed) return null;

    const range = selection.getRangeAt(0);
    const section = scopeIds
      .map((id) => stageRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id)}`))
      .find(
        (candidate) =>
          candidate &&
          candidate.contains(range.startContainer) &&
          candidate.contains(range.endContainer),
      );
    if (!section) return null;
    const offsets = selectionOffsets(section, range);
    if (!offsets) return null;

    const text = selection.toString().replace(/\s+/g, " ").trim();
    if (!text || text.length > MAX_WORD) return null;

    const rect = range.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return null;
    const below = rect.top < 64;
    return {
      chapterId: section.id,
      text,
      ...offsets,
      // Only the centre of the selection; the toolbar is kept on screen once it is measured.
      x: rect.left + rect.width / 2,
      y: below ? rect.bottom : rect.top,
      below,
    };
  }, [scopeIds, stageRef]);

  // The toolbar is centred on the selection, but a word at the edge of the screen would push half
  // of it off. Its width is only known once it is on the page, so pull it back in before paint.
  useLayoutEffect(() => {
    const tip = tipRef.current;
    if (!pending || !tip) return;
    const margin = 8;
    const half = tip.offsetWidth / 2;
    const limit = document.documentElement.clientWidth - half - margin;
    tip.style.left = `${Math.max(half + margin, Math.min(pending.x, limit))}px`;
  }, [pending]);

  // A click on an underlined passage reopens its note (but not at the end of a text selection).
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("a, button, audio")) return;
      const id = target.closest<HTMLElement>(".user-note")?.dataset.noteId;
      if (!id || !window.getSelection()?.isCollapsed) return;
      setPending(null);
      setNoteDialog({ kind: "edit", id });
    };
    stage.addEventListener("click", onClick);
    return () => stage.removeEventListener("click", onClick);
  }, [stageRef]);

  // Follow the selection. Debounced a little so it settles after the drag handles stop moving.
  useEffect(() => {
    if (dialog || noteDialog) return;
    let timer: number | undefined;
    const sync = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setPending(readSelection()), 120);
    };
    document.addEventListener("selectionchange", sync);
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("selectionchange", sync);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [dialog, noteDialog, readSelection]);

  const dismiss = () => {
    window.getSelection()?.removeAllRanges();
    setPending(null);
  };

  const selectedHighlights = pending
    ? highlights.items.filter((item) => item.chapterId === pending.chapterId)
    : [];
  const selectedOverlaps = pending
    ? selectedHighlights.filter((item) => item.start < pending.end && item.end > pending.start)
    : [];
  // The same colour on an already marked/underlined span removes it; another colour replaces it.
  // Underlines are a separate kind so a colour wash and an underline can share a range.
  const applyHighlight = (color: HighlightColor) => {
    if (!pending) return;
    const { start, end } = pending;
    const overlapping = selectedHighlights.filter(
      (h) => h.start < end && h.end > start && (h.kind ?? "mark") === "mark",
    );
    const remove =
      overlapping.length > 0 && overlapping.every((h) => (h.color ?? "yellow") === color);
    highlights.update((items) => {
      const kept = items.filter((h) => !overlapping.some((o) => o.id === h.id));
      return remove
        ? kept
        : [
            ...kept,
            { id: newId(), chapterId: pending.chapterId, start, end, color, kind: "mark" },
          ];
    });
    dismiss();
  };

  const applyUnderline = (color: HighlightColor) => {
    if (!pending) return;
    const { start, end } = pending;
    const overlapping = selectedHighlights.filter(
      (h) => h.start < end && h.end > start && h.kind === "underline",
    );
    const remove =
      overlapping.length > 0 && overlapping.every((h) => (h.color ?? "yellow") === color);
    highlights.update((items) => {
      const kept = items.filter((h) => !overlapping.some((o) => o.id === h.id));
      return remove
        ? kept
        : [
            ...kept,
            {
              id: newId(),
              chapterId: pending.chapterId,
              start,
              end,
              color,
              kind: "underline",
            },
          ];
    });
    dismiss();
  };

  const removeHighlight = () => {
    if (!pending) return;
    const { start, end } = pending;
    highlights.update((items) =>
      items.filter((h) => h.chapterId !== pending.chapterId || h.start >= end || h.end <= start),
    );
    dismiss();
  };

  const openFlashcard = () => {
    if (!pending) return;
    setDialog({ word: pending.text, chapterId: pending.chapterId });
    setPending(null);
  };

  const openNote = () => {
    if (!pending) return;
    const { chapterId: selectedChapterId, text: quote, start, end } = pending;
    setNoteDialog({ kind: "new", chapterId: selectedChapterId, quote, start, end });
    setPending(null);
  };

  const saveNote = (text: string) => {
    if (!noteDialog) return;
    if (noteDialog.kind === "new") {
      const { chapterId: selectedChapterId, quote, start, end } = noteDialog;
      notes.update((items) => [
        ...items,
        {
          id: newId(),
          chapterId: selectedChapterId,
          start,
          end,
          quote,
          text,
          createdAt: Date.now(),
        },
      ]);
    } else {
      notes.update((items) => items.map((n) => (n.id === noteDialog.id ? withText(n, text) : n)));
    }
    window.getSelection()?.removeAllRanges();
    setNoteDialog(null);
  };

  const deleteNote = () => {
    if (noteDialog?.kind !== "edit") return;
    const { id } = noteDialog;
    notes.update((items) => items.filter((n) => n.id !== id));
    setNoteDialog(null);
  };

  const editing = noteDialog?.kind === "edit" ? noteDialog : null;
  const editedNote = editing ? notes.items.find((n) => n.id === editing.id) : undefined;

  const saveCard = (word: string, meaning: string, selectedChapterId: string) => {
    const key = word.toLowerCase();
    flashcards.update((items) => {
      const existing = items.find((c) => c.word.toLowerCase() === key);
      return existing
        ? items.map((c) => (c.id === existing.id ? { ...c, meaning } : c))
        : [
            ...items,
            { id: newId(), word, meaning, chapterId: selectedChapterId, createdAt: Date.now() },
          ];
    });
    window.getSelection()?.removeAllRanges();
    setDialog(null);
  };

  return (
    <>
      {pending && (
        <div
          ref={tipRef}
          className="sel-tip"
          data-below={pending.below}
          style={{ left: pending.x, top: pending.y }}
          // Keep the text selected while a tool is pressed.
          onMouseDown={(event) => event.preventDefault()}
          role="toolbar"
          aria-label="Selection tools"
        >
          {HIGHLIGHT_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              className="sel-swatch"
              data-color={color}
              title={`Highlight ${color}`}
              aria-label={`Highlight ${color}`}
              onClick={() => applyHighlight(color)}
            />
          ))}
          <span className="sel-sep" aria-hidden="true" />
          {HIGHLIGHT_COLORS.map((color) => {
            const active = selectedOverlaps.some(
              (item) => item.kind === "underline" && (item.color ?? "yellow") === color,
            );
            return (
              <button
                key={`ul-${color}`}
                type="button"
                className="sel-underline"
                data-color={color}
                title={`Underline ${color}`}
                aria-label={`Underline ${color}`}
                aria-pressed={active}
                onClick={() => applyUnderline(color)}
              >
                <UnderlineIcon />
              </button>
            );
          })}
          {selectedOverlaps.length > 0 && (
            <button
              type="button"
              title="Remove mark"
              aria-label="Remove mark"
              onClick={removeHighlight}
            >
              <EraserIcon />
            </button>
          )}
          <span className="sel-sep" aria-hidden="true" />
          <button
            type="button"
            title="Add to flashcards"
            aria-label="Add to flashcards"
            onClick={openFlashcard}
          >
            <CardIcon />
          </button>
          <button type="button" title="Add a note" aria-label="Add a note" onClick={openNote}>
            <NoteIcon />
          </button>
        </div>
      )}

      {dialog && (
        <FlashcardDialog
          word={dialog.word}
          existing={flashcards.items.find(
            (c) => c.word.toLowerCase() === dialog.word.toLowerCase(),
          )}
          onSave={(word, meaning) => saveCard(word, meaning, dialog.chapterId)}
          onClose={() => setDialog(null)}
        />
      )}

      {noteDialog && (noteDialog.kind === "new" || editedNote) && (
        <NoteDialog
          quote={noteDialog.kind === "new" ? noteDialog.quote : (editedNote?.quote ?? "")}
          existing={editedNote}
          onSave={saveNote}
          onDelete={deleteNote}
          onClose={() => setNoteDialog(null)}
        />
      )}
    </>
  );
}

function FlashcardDialog({
  word,
  existing,
  onSave,
  onClose,
}: {
  word: string;
  existing: { meaning: string } | undefined;
  onSave: (word: string, meaning: string) => void;
  onClose: () => void;
}) {
  const [term, setTerm] = useState(word);
  const [meaning, setMeaning] = useState(existing?.meaning ?? "");
  const canSave = term.trim() !== "" && meaning.trim() !== "";

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <ModalBackdrop>
      <form
        className="fc-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="fc-title"
        onSubmit={(event) => {
          event.preventDefault();
          if (canSave) onSave(term.trim(), meaning.trim());
        }}
      >
        <h2 id="fc-title">{existing ? "Update flashcard" : "Add flashcard"}</h2>

        <label>
          <span>Word</span>
          <input value={term} onChange={(e) => setTerm(e.target.value)} maxLength={MAX_WORD} />
        </label>
        <label>
          <span>Meaning</span>
          <textarea
            autoFocus
            rows={3}
            value={meaning}
            maxLength={MAX_MEANING}
            placeholder="Nhập nghĩa của từ…"
            onChange={(e) => setMeaning(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                e.currentTarget.form?.requestSubmit();
              }
            }}
          />
        </label>

        <div className="fc-actions">
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn primary" disabled={!canSave}>
            Save
          </button>
        </div>
      </form>
    </ModalBackdrop>
  );
}

function NoteDialog({
  quote,
  existing,
  onSave,
  onDelete,
  onClose,
}: {
  quote: string;
  existing: Note | undefined;
  onSave: (text: string) => void;
  onDelete: () => void;
  onClose: () => void;
}) {
  const [text, setText] = useState(existing?.text ?? "");
  const canSave = text.trim() !== "";

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <ModalBackdrop>
      <form
        className="fc-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="nt-title"
        onSubmit={(event) => {
          event.preventDefault();
          if (canSave) onSave(text.trim());
        }}
      >
        <h2 id="nt-title">{existing ? "Edit note" : "Add note"}</h2>

        <blockquote className="nt-quote">{quote}</blockquote>
        {existing && <small className="nt-meta">{noteDates(existing)}</small>}

        <label>
          <span>Note</span>
          <textarea
            autoFocus
            rows={5}
            value={text}
            maxLength={MAX_NOTE}
            placeholder="Viết ghi chú của bạn…"
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              // Enter starts a new line here; Ctrl or Cmd + Enter saves.
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                e.currentTarget.form?.requestSubmit();
              }
            }}
          />
          <NoteCount length={text.length} />
        </label>

        <div className="fc-actions">
          {existing && (
            <button type="button" className="btn nt-delete" onClick={onDelete}>
              Delete
            </button>
          )}
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn primary" disabled={!canSave}>
            Save
          </button>
        </div>
      </form>
    </ModalBackdrop>
  );
}

function NoteIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 20h4L19 9l-4-4L4 16v4ZM13.5 6.5l4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CardIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="3"
        y="5.5"
        width="18"
        height="13"
        rx="2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M12 9v6M9 12h6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function UnderlineIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7 5.5v6.2a5 5 0 0 0 10 0V5.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path d="M5.5 19.5h13" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

function EraserIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="m8 19-4.2-4.2a1.5 1.5 0 0 1 0-2.1L13 3.5a1.5 1.5 0 0 1 2.1 0l5.4 5.4a1.5 1.5 0 0 1 0 2.1L12 19.5M8 19h12M7.5 10.5l6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
