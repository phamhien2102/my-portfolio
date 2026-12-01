"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

import { ModalBackdrop } from "../components/modal-backdrop";
import { NoteCount } from "../components/note-count";
import {
  HIGHLIGHT_COLORS,
  MAX_MEANING,
  MAX_NOTE,
  MAX_WORD,
  newId,
  noteDates,
  useFlashcards,
  useNotes,
  withText,
  type HighlightColor,
} from "../lib/study-store";
import type { Highlight } from "./run";
import type { Paragraph } from "./types";

interface Segment {
  scope: string;
  start: number;
  end: number;
}

interface Pending {
  text: string;
  segments: Segment[];
  x: number;
  y: number;
  below: boolean;
  /** True when opened by clicking an existing highlight rather than dragging a text selection. */
  fromClick?: boolean;
}

type NoteTarget =
  { kind: "new"; quote: string; segments: Segment[] } | { kind: "edit"; id: string };

const scopeOf = (h: Highlight): string => h.scope ?? `p:${h.passage}:${h.para}`;
const colorOf = (h: Highlight): HighlightColor | "none" => h.color ?? "yellow";

/** Characters from the start of `container` to `(node, offset)` inside it. */
function offsetIn(container: Node, node: Node, offset: number): number {
  const r = document.createRange();
  r.selectNodeContents(container);
  r.setEnd(node, offset);
  return r.toString().length;
}

function intersectSegments(root: HTMLElement, range: Range): Segment[] {
  if (!root.contains(range.commonAncestorContainer)) return [];
  const spans = root.querySelectorAll<HTMLElement>(".mx-ptext[data-scope]");
  const out: Segment[] = [];
  for (const el of spans) {
    if (!range.intersectsNode(el)) continue;
    const raw = el.textContent ?? "";
    if (!raw.length) continue;
    const start = el.contains(range.startContainer)
      ? offsetIn(el, range.startContainer, range.startOffset)
      : 0;
    const end = el.contains(range.endContainer)
      ? offsetIn(el, range.endContainer, range.endOffset)
      : raw.length;
    if (end > start && raw.slice(start, end).trim()) {
      out.push({ scope: el.dataset.scope!, start, end });
    }
  }
  return out;
}

/** Strips or splits colour highlights on `seg.scope` that overlap `[seg.start, seg.end]`, preserving any notes. */
function carveColorRange(items: Highlight[], seg: Segment): Highlight[] {
  const next: Highlight[] = [];
  for (const h of items) {
    const col = colorOf(h);
    if (col === "none" || scopeOf(h) !== seg.scope || h.end <= seg.start || h.start >= seg.end) {
      next.push(h);
      continue;
    }
    if (h.note) {
      next.push({ ...h, id: newId(), color: "none" });
    }
    if (h.start < seg.start) {
      next.push({ ...h, end: seg.start, note: "" });
    }
    if (h.end > seg.end) {
      next.push({
        ...h,
        id: h.start < seg.start ? newId() : h.id,
        start: seg.end,
        note: "",
      });
    }
  }
  return next;
}

const MarkableCtx = createContext<Map<string, Highlight[]> | null>(null);
const backfilledInlineNoteIds = new Set<string>();

/**
 * Renders a markable text string inside a `MarkableScope`. Highlights use the same `.user-hl`
 * (`font-weight: 800` + colour stripe) and `.user-note` styles as `/ielts`.
 */
export function MarkableText({
  scope,
  text,
  preLine,
}: {
  scope: string;
  text: string;
  preLine?: boolean;
}) {
  const map = useContext(MarkableCtx);
  const style: CSSProperties | undefined = preLine ? { whiteSpace: "pre-line" } : undefined;
  if (!map || !text) {
    return (
      <span className="mx-ptext" data-scope={scope} style={style}>
        {text}
      </span>
    );
  }

  const marks = map.get(scope);
  if (!marks || marks.length === 0) {
    return (
      <span className="mx-ptext" data-scope={scope} style={style}>
        {text}
      </span>
    );
  }

  const len = text.length;
  const pts = Array.from(
    new Set([
      0,
      len,
      ...marks.flatMap((m) => [
        Math.max(0, Math.min(len, m.start)),
        Math.max(0, Math.min(len, m.end)),
      ]),
    ]),
  ).sort((a, b) => a - b);

  const parts: ReactNode[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    if (b <= a) continue;
    const chunk = text.slice(a, b);
    const hl = marks.find((m) => m.start <= a && m.end >= b && colorOf(m) !== "none");
    const nt = marks.find((m) => m.start <= a && m.end >= b && Boolean(m.note));
    if (!hl && !nt) {
      parts.push(chunk);
    } else {
      const cls = [hl ? `user-hl hl-${colorOf(hl)}` : "", nt ? "user-note" : ""]
        .filter(Boolean)
        .join(" ");
      parts.push(
        <span
          key={`${a}-${b}`}
          className={cls}
          data-hl-id={hl?.id}
          data-note-id={nt?.id}
          title={nt?.note || undefined}
        >
          {chunk}
        </span>,
      );
    }
  }

  return (
    <span className="mx-ptext" data-scope={scope} style={style}>
      {parts}
    </span>
  );
}

/**
 * Wraps an exam screen (Reading, Listening, Writing or Speaking) with `/ielts` study tools:
 * select any words to bold-highlight in Red / Yellow / Green, erase highlights, save to Flashcards,
 * or attach an underlined Note.
 */
export function MarkableScope({
  chapterId,
  highlights,
  onChange,
  children,
}: {
  chapterId: string;
  highlights: Highlight[];
  onChange: (next: Highlight[]) => void;
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const flashcards = useFlashcards();
  const notes = useNotes();
  const [pending, setPending] = useState<Pending | null>(null);
  const [cardDialog, setCardDialog] = useState<{ word: string } | null>(null);
  const [noteDialog, setNoteDialog] = useState<NoteTarget | null>(null);

  const highlightsRef = useRef(highlights);
  const onChangeRef = useRef(onChange);
  useLayoutEffect(() => {
    highlightsRef.current = highlights;
    onChangeRef.current = onChange;
  });

  // Keep inline `.user-note` highlights and the global `useNotes()` drawer in sync:
  // 1) Backfill any pre-existing inline notes on mount so older notes appear in the Notes panel.
  // 2) Propagate edits or deletions made inside `<NotesPanel />` back to inline highlights.
  const prevNotesMapRef = useRef<Map<string, string> | null>(null);
  useEffect(() => {
    const curMap = new Map(notes.items.map((n) => [n.id, n.text]));
    const prevMap = prevNotesMapRef.current;

    if (prevMap === null) {
      prevNotesMapRef.current = curMap;
      const missing = highlightsRef.current.filter(
        (h) => Boolean(h.note?.trim()) && !curMap.has(h.id) && !backfilledInlineNoteIds.has(h.id),
      );
      if (missing.length > 0) {
        for (const h of missing) backfilledInlineNoteIds.add(h.id);
        notes.update((all) => {
          const existingIds = new Set(all.map((n) => n.id));
          const toAdd = missing
            .filter((h) => !existingIds.has(h.id))
            .map((h) => ({
              id: h.id,
              chapterId,
              start: h.start,
              end: h.end,
              quote: h.quote ?? "Selected text",
              text: h.note!,
              createdAt: h.createdAt ?? Date.now(),
              ...(h.updatedAt !== undefined ? { updatedAt: h.updatedAt } : {}),
            }));
          return toAdd.length > 0 ? [...all, ...toAdd] : all;
        });
      }
      return;
    }

    prevNotesMapRef.current = curMap;
    const deletedIds = new Set<string>();
    const editedMap = new Map<string, string>();
    for (const [id, oldText] of prevMap) {
      const nextText = curMap.get(id);
      if (nextText === undefined) deletedIds.add(id);
      else if (nextText !== oldText) editedMap.set(id, nextText);
    }
    if (deletedIds.size === 0 && editedMap.size === 0) return;

    const current = highlightsRef.current;
    const touchesCurrent = current.some((h) => deletedIds.has(h.id) || editedMap.has(h.id));
    if (!touchesCurrent) return;

    onChangeRef.current(
      current.flatMap((h) => {
        if (deletedIds.has(h.id)) {
          return colorOf(h) === "none" ? [] : [{ ...h, note: "" }];
        }
        const nextText = editedMap.get(h.id);
        if (nextText !== undefined && h.note !== nextText) {
          return [{ ...h, note: nextText, updatedAt: Date.now() }];
        }
        return [h];
      }),
    );
  }, [chapterId, notes]);

  const byScope = useMemo(() => {
    const m = new Map<string, Highlight[]>();
    for (const h of highlights) {
      const key = scopeOf(h);
      const list = m.get(key);
      if (list) list.push(h);
      else m.set(key, [h]);
    }
    return m;
  }, [highlights]);

  const readSelection = useCallback((): Pending | null => {
    const root = rootRef.current;
    const sel = window.getSelection();
    if (!root || !sel || sel.rangeCount === 0 || sel.isCollapsed) return null;

    const anchorEl =
      sel.anchorNode instanceof HTMLElement ? sel.anchorNode : sel.anchorNode?.parentElement;
    if (anchorEl?.closest("input, textarea, select")) return null;

    const range = sel.getRangeAt(0);
    const segments = intersectSegments(root, range);
    if (segments.length === 0) return null;

    const text = sel.toString().replace(/\s+/g, " ").trim();
    if (!text) return null;

    const rect = range.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return null;
    const below = rect.top < 64;
    return {
      text: text.slice(0, MAX_WORD),
      segments,
      x: rect.left + rect.width / 2,
      y: below ? rect.bottom : rect.top,
      below,
    };
  }, []);

  // Keep the floating toolbar horizontally inside the viewport once its width is measured.
  useLayoutEffect(() => {
    const tip = tipRef.current;
    if (!pending || !tip) return;
    const margin = 8;
    const half = tip.offsetWidth / 2;
    const limit = document.documentElement.clientWidth - half - margin;
    tip.style.left = `${Math.max(half + margin, Math.min(pending.x, limit))}px`;
  }, [pending]);

  // Track text selections (debounced like /ielts StudyTools).
  useEffect(() => {
    if (cardDialog || noteDialog) return;
    let timer: number | undefined;
    const sync = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const next = readSelection();
        setPending((prev) => (next ? next : prev?.fromClick ? prev : null));
      }, 100);
    };
    const clearOnScroll = () => {
      const next = readSelection();
      setPending(next);
    };
    document.addEventListener("selectionchange", sync);
    window.addEventListener("scroll", clearOnScroll, true);
    window.addEventListener("resize", clearOnScroll);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("selectionchange", sync);
      window.removeEventListener("scroll", clearOnScroll, true);
      window.removeEventListener("resize", clearOnScroll);
    };
  }, [cardDialog, noteDialog, readSelection]);

  // Dismiss click-opened tooltip when clicking outside or pressing Escape.
  useEffect(() => {
    if (!pending) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (tipRef.current?.contains(target)) return;
      if (pending.fromClick && !target.closest(".user-hl")) {
        setPending(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        window.getSelection()?.removeAllRanges();
        setPending(null);
      }
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [pending]);

  // Clicking an underlined note reopens NoteDialog; clicking an existing highlight opens the colour/eraser bar.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const onClick = (e: MouseEvent) => {
      if (!window.getSelection()?.isCollapsed) return;
      const target = e.target as HTMLElement;
      if (target.closest("a, input, textarea, select, audio")) return;

      const noteEl = target.closest<HTMLElement>(".user-note[data-note-id]");
      if (noteEl?.dataset.noteId) {
        e.stopPropagation();
        setPending(null);
        setNoteDialog({ kind: "edit", id: noteEl.dataset.noteId });
        return;
      }

      const hlEl = target.closest<HTMLElement>(".user-hl[data-hl-id]");
      if (hlEl?.dataset.hlId) {
        const hit = highlights.find((h) => h.id === hlEl.dataset.hlId);
        if (!hit) return;
        e.stopPropagation();
        const rect = hlEl.getBoundingClientRect();
        const below = rect.top < 64;
        setPending({
          text: (hlEl.textContent ?? "").trim().slice(0, MAX_WORD),
          segments: [{ scope: scopeOf(hit), start: hit.start, end: hit.end }],
          x: rect.left + rect.width / 2,
          y: below ? rect.bottom : rect.top,
          below,
          fromClick: true,
        });
      }
    };
    root.addEventListener("click", onClick);
    return () => root.removeEventListener("click", onClick);
  }, [highlights]);

  const dismiss = () => {
    window.getSelection()?.removeAllRanges();
    setPending(null);
  };

  const overlappingColorHighlights = useMemo(() => {
    if (!pending) return [];
    return highlights.filter(
      (h) =>
        colorOf(h) !== "none" &&
        pending.segments.some((s) => scopeOf(h) === s.scope && h.start < s.end && h.end > s.start),
    );
  }, [highlights, pending]);

  // Same rule as /ielts: clicking the same colour on an already-highlighted span removes it; another colour replaces it.
  const applyHighlight = (color: HighlightColor) => {
    if (!pending) return;
    const remove =
      overlappingColorHighlights.length > 0 &&
      overlappingColorHighlights.every((h) => colorOf(h) === color);

    let next = highlights;
    for (const seg of pending.segments) {
      next = carveColorRange(next, seg);
    }
    if (!remove) {
      const added: Highlight[] = pending.segments.map((seg) => ({
        id: newId(),
        passage: 0,
        para: 0,
        scope: seg.scope,
        start: seg.start,
        end: seg.end,
        color,
        note: "",
      }));
      next = [...next, ...added];
    }
    onChange(next);
    dismiss();
  };

  const removeHighlight = () => {
    if (!pending) return;
    let next = highlights;
    for (const seg of pending.segments) {
      next = carveColorRange(next, seg);
    }
    onChange(next);
    dismiss();
  };

  const openFlashcard = () => {
    if (!pending || !pending.text) return;
    setCardDialog({ word: pending.text });
    setPending(null);
  };

  const openNote = () => {
    if (!pending) return;
    setNoteDialog({
      kind: "new",
      quote: pending.text,
      segments: pending.segments,
    });
    setPending(null);
  };

  const saveCard = (word: string, meaning: string) => {
    const key = word.toLowerCase();
    flashcards.update((items) => {
      const existing = items.find((c) => c.word.toLowerCase() === key);
      return existing
        ? items.map((c) => (c.id === existing.id ? { ...c, meaning } : c))
        : [...items, { id: newId(), word, meaning, chapterId, createdAt: Date.now() }];
    });
    window.getSelection()?.removeAllRanges();
    setCardDialog(null);
  };

  const saveNote = (text: string) => {
    if (!noteDialog) return;
    if (noteDialog.kind === "new") {
      const seg = noteDialog.segments[0];
      if (seg) {
        const id = newId();
        const now = Date.now();
        prevNotesMapRef.current?.set(id, text);
        onChange([
          ...highlights,
          {
            id,
            passage: 0,
            para: 0,
            scope: seg.scope,
            start: seg.start,
            end: seg.end,
            color: "none",
            quote: noteDialog.quote,
            note: text,
            createdAt: now,
          },
        ]);
        notes.update((all) => [
          ...all,
          {
            id,
            chapterId,
            start: seg.start,
            end: seg.end,
            quote: noteDialog.quote,
            text,
            createdAt: now,
          },
        ]);
      }
    } else {
      const target = highlights.find((h) => h.id === noteDialog.id);
      prevNotesMapRef.current?.set(noteDialog.id, text);
      onChange(
        highlights.map((h) =>
          h.id === noteDialog.id
            ? h.note === text
              ? h
              : { ...h, note: text, updatedAt: Date.now() }
            : h,
        ),
      );
      notes.update((all) => {
        const exists = all.some((n) => n.id === noteDialog.id);
        if (exists) {
          return all.map((n) => (n.id === noteDialog.id ? withText(n, text) : n));
        }
        return [
          ...all,
          {
            id: noteDialog.id,
            chapterId,
            start: target?.start ?? 0,
            end: target?.end ?? 0,
            quote: target?.quote ?? "Selected text",
            text,
            createdAt: target?.createdAt ?? Date.now(),
            updatedAt: Date.now(),
          },
        ];
      });
    }
    window.getSelection()?.removeAllRanges();
    setNoteDialog(null);
  };

  const deleteNote = () => {
    if (noteDialog?.kind !== "edit") return;
    const id = noteDialog.id;
    prevNotesMapRef.current?.delete(id);
    onChange(
      highlights.flatMap((h) => {
        if (h.id !== id) return [h];
        return colorOf(h) === "none" ? [] : [{ ...h, note: "" }];
      }),
    );
    notes.update((all) => all.filter((n) => n.id !== id));
    setNoteDialog(null);
  };

  const editedNote =
    noteDialog?.kind === "edit" ? highlights.find((h) => h.id === noteDialog.id) : undefined;

  const [portalHost, setPortalHost] = useState<HTMLElement | null>(null);
  useEffect(() => {
    setPortalHost(
      rootRef.current?.closest<HTMLElement>(".ielts-app") ??
        document.querySelector<HTMLElement>(".ielts-app:not(.of-laptop-only)") ??
        document.body,
    );
  }, []);

  return (
    <MarkableCtx.Provider value={byScope}>
      <div ref={rootRef} className="mx-mark-scope">
        {children}
      </div>

      {portalHost &&
        pending &&
        createPortal(
          <div
            ref={tipRef}
            className="sel-tip"
            data-below={pending.below}
            style={{ left: pending.x, top: pending.y }}
            onMouseDown={(e) => e.preventDefault()}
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
            {overlappingColorHighlights.length > 0 && (
              <button
                type="button"
                title="Remove highlight"
                aria-label="Remove highlight"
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
          </div>,
          portalHost,
        )}

      {portalHost &&
        cardDialog &&
        createPortal(
          <FlashcardDialog
            word={cardDialog.word}
            existing={flashcards.items.find(
              (c) => c.word.toLowerCase() === cardDialog.word.toLowerCase(),
            )}
            onSave={saveCard}
            onClose={() => setCardDialog(null)}
          />,
          portalHost,
        )}

      {portalHost &&
        noteDialog &&
        (noteDialog.kind === "new" || editedNote) &&
        createPortal(
          <ExamNoteDialog
            quote={
              noteDialog.kind === "new" ? noteDialog.quote : (editedNote?.quote ?? "Selected text")
            }
            existing={editedNote}
            onSave={saveNote}
            onDelete={deleteNote}
            onClose={() => setNoteDialog(null)}
          />,
          portalHost,
        )}
    </MarkableCtx.Provider>
  );
}

/**
 * Reading passage paragraphs. Uses an enclosing `MarkableScope` when present, or wraps itself in
 * one when rendered standalone (e.g. `/ielts-hub/mock/[band]`).
 */
export function MarkablePassage({
  paragraphs,
  passage,
  highlights,
  onChange,
}: {
  paragraphs: Paragraph[];
  passage: number;
  highlights: Highlight[];
  onChange: (next: Highlight[]) => void;
}) {
  const parentCtx = useContext(MarkableCtx);
  const body = (
    <div>
      {paragraphs.map((p, i) => (
        <p key={i}>
          {p.label && <b className="mx-label">{p.label}</b>}
          <MarkableText scope={`p:${passage}:${i}`} text={p.text} />
        </p>
      ))}
    </div>
  );

  if (parentCtx) return body;
  return (
    <MarkableScope
      chapterId={`Reading · Passage ${passage + 1}`}
      highlights={highlights}
      onChange={onChange}
    >
      {body}
    </MarkableScope>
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
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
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
        onSubmit={(e) => {
          e.preventDefault();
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

function ExamNoteDialog({
  quote,
  existing,
  onSave,
  onDelete,
  onClose,
}: {
  quote: string;
  existing: Highlight | undefined;
  onSave: (text: string) => void;
  onDelete: () => void;
  onClose: () => void;
}) {
  const [text, setText] = useState(existing?.note ?? "");
  const canSave = text.trim() !== "";

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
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
        onSubmit={(e) => {
          e.preventDefault();
          if (canSave) onSave(text.trim());
        }}
      >
        <h2 id="nt-title">{existing ? "Edit note" : "Add note"}</h2>

        {quote && <blockquote className="nt-quote">{quote}</blockquote>}
        {existing?.createdAt && (
          <small className="nt-meta">
            {noteDates({ createdAt: existing.createdAt, updatedAt: existing.updatedAt })}
          </small>
        )}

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
