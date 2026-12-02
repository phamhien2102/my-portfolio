# IELTS Study Tools & Official Practice Architecture

Architecture and behaviour notes for **Bold-Highlighting**, **Notes**, **Flashcards**, **Attempt History**, and paper authoring across `/ielts-hub`, `/ielts-hub/study`, `/ielts-hub/mock/[band]`, and `/ielts-hub/official`.

---

## 1. Route Overview

| Route                          | Root Component                                                     | Visibility                                                            | Purpose                                                                                                                                                                |
| ------------------------------ | ------------------------------------------------------------------ | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/ielts-hub`                   | `IeltsHub` / `IeltsHubGate` (`src/features/ielts/hub/`)            | Unlisted (`noindex`), password gate, mobile + desktop                 | Hub with entry cards into Practice, Official, Study, Destination B1, and Destination C1 & C2. Locked until `IELTS_HUB_PASSWORD`; deep links bounce here with `?next=`. |
| `/ielts-hub/destination-b1`    | `DestinationBook` (`src/features/ielts/destination/`)              | Unlisted (`noindex`), behind hub cookie                               | Destination B1 course reader with interactive workbook practice for Units 1–10 and Reviews 1–3.                                                                        |
| `/ielts-hub/destination-c1-c2` | `DestinationC1C2Course` (`src/features/ielts/destination-c1-c2/`)  | Unlisted (`noindex`), behind hub cookie                               | Destination C1 & C2 course reader with interactive Overview and Practice pages.                                                                                        |
| `/ielts-hub/study`             | `IeltsApp` (`src/features/ielts/components/ielts-app.tsx`)         | Unlisted (`noindex`), behind hub cookie                               | Course Reader with hash-routed chapters (`#chapter-id`).                                                                                                               |
| `/ielts-hub/practice`          | `PracticeStudio` (`src/features/ielts/practice/practice-book.tsx`) | Unlisted (`noindex`), behind hub cookie                               | Shadowing & Dictation Lab on official Listening transcripts.                                                                                                           |
| `/ielts-hub/mock/[band]`       | `MockExamApp` (`src/features/ielts/mock/mock-exam.tsx`)            | Unlisted (`noindex`), behind hub cookie                               | Original mock exams by target band (`56`, `67`, `78`).                                                                                                                 |
| `/ielts-hub/official`          | `OfficialHubApp` (`src/features/ielts/official/official-app.tsx`)  | Unlisted (`noindex`), behind hub cookie, laptop/desktop (`>= 1024px`) | Practice hub grouped by book (`Academic Practice 1`, `Academic Practice 2`, …) plus browser-saved attempt history.                                                     |
| `/ielts-hub/official/[slug]`   | `OfficialExamApp` (`src/features/ielts/official/official-app.tsx`) | Unlisted (`noindex`), behind hub cookie, laptop/desktop (`>= 1024px`) | 4-skill computer-delivered exam room (`Listening`, `Reading`, `Writing`, `Speaking`).                                                                                  |

> **Naming rule**:
> Keep publisher names and book-code shorthands out of filenames, URL slugs, TypeScript identifiers, UI copy, metadata, and `/hide-pages`. Use neutral labels and slugs: `Academic Practice 1 · Test 1..4` (`test-1..4`), `Academic Practice 2 · Test 1..4` (`ap2-test-1..4`).

---

## 2. Bold-Highlight, Flashcards & Inline Notes (`MarkableScope`)

Core implementation: `src/features/ielts/mock/highlights.tsx`

### 2.1. Floating selection toolbar (`.sel-tip`) & portal host

- Exam passages, prompts, options, and transcripts are wrapped in `<MarkableScope chapterId="..." highlights={...} onChange={...}>` and rendered through `<MarkableText scope="..." text="..." />` (or `<MarkablePassage />`).
- Selecting text (or clicking an existing `.user-hl` span) opens the `.sel-tip` toolbar (Red / Yellow / Green bold-highlight swatches, Eraser, Flashcard, and Note), plus `<FlashcardDialog />` and `<ExamNoteDialog />` via `createPortal(..., portalHost)`.
- **`portalHost` & `<LaptopOnlyNotice />` gotcha**:
  - On `/ielts-hub/official` and `/ielts-hub/official/[slug]`, `<LaptopOnlyNotice />` also carries `.ielts-app.mx-app.of-laptop-only`, which has `display: none` at desktop widths (`>= 1024px`).
  - Therefore:
    1. `MarkableScope` resolves `portalHost` via `rootRef.current?.closest(".ielts-app")` (with `.ielts-app:not(.of-laptop-only)` as fallback) — **never** a bare `document.querySelector(".ielts-app")`, which would mount `.sel-tip` inside a hidden container if `<LaptopOnlyNotice />` appeared first.
    2. `<LaptopOnlyNotice />` is rendered **after** `<div className="ielts-app mx-app of-desktop-shell">` in `official-app.tsx`.

### 2.2. Highlight persistence across active runs and submitted history

- **Active exam run (`run.phase === "running"`)**:
  - `Listening`: `ielts.official.listening.${slug}` (`run.highlights`)
  - `Reading`: `ielts.official.reading.${slug}` (`run.highlights`)
  - `Writing`: `ielts.official.writing.${slug}` (`run.highlights`)
  - `Speaking`: `ielts.official.speaking.${slug}.hl`
- **Submitted attempts (`OfficialHistoryItem`)**:
  - When a section or full test is submitted (or times out) in `official-listening.tsx`, `official-reading.tsx`, or `official-writing.tsx`, `run.highlights` is saved onto `OfficialHistoryItem.highlights` (`localStorage["ielts.official.history"]`).
  - Reviewing a past attempt renders those saved highlights and persists any new highlight/note edits back to that attempt via `updateAttemptHighlights(attemptId, nextHighlights)`.

---

## 3. Notes Synchronization & `Open` Action Rules

Key files:

- `src/features/ielts/lib/study-store.ts` (`useNotes` → `localStorage["ielts-notes"]`, `useFlashcards` → `localStorage["ielts-flashcards"]`)
- `src/features/ielts/components/notes-panel.tsx` (`<NotesPanel />`)
- `src/features/ielts/official/official-notes.ts` (`useSyncOfficialNotes`, `canOpenNote`, `OFFICIAL_NOTE_LABELS`, `OFFICIAL_NOTE_ORDER`)
- `src/features/ielts/mock/exam-parts.tsx` (`ExamTools`)

### 3.1. Where `Notes` and `Flashcards` buttons appear

1. **Outside an active timed/untimed run** (`/ielts-hub/study`, `/ielts-hub/official`, Intro / Result / Speaking views on `/ielts-hub/official/[slug]`, and `/ielts-hub/mock/[band]`):
   - **`Notes`** and **`Flashcards`** buttons (with live item counts) sit in the top `.topbar`.
2. **Inside an active exam run (`.mx-run`)**:
   - `.mx-app:has(.mx-run) > .topbar { display: none; }` hides the outer `.topbar` to mimic the real computer-delivered test interface.
   - `ExamTools` inside `.mx-bar` renders **`Notes`** and **`Cards`** buttons (portaling modals into `.ielts-app:not(.of-laptop-only)`) so learners can view, edit, or delete notes and flashcards mid-practice without resetting their timer or answers.

### 3.2. Two-way sync between inline `.user-note` spans and `<NotesPanel />`

- Creating, editing, or deleting a note inline in `MarkableScope` updates both:
  1. The screen's `highlights` array (for the dotted `.user-note` underline and click-to-edit dialog).
  2. The shared `useNotes()` store (`localStorage["ielts-notes"]`) shown in `<NotesPanel />`.
- Editing or deleting a note inside `<NotesPanel />` propagates back to:
  - Any mounted `MarkableScope` instance (`highlights.tsx`).
  - Saved `OfficialHistoryItem.highlights` entries (`useSyncOfficialNotes` in `official-notes.ts`).

### 3.3. Per-note action buttons (`canOpenNote`)

Inside `<NotesPanel />`:

- **Course Reader notes (`/ielts-hub/study`)**: Render **`Open` · `Edit` · `Delete`**. Course chapters are static hash-routed sections (`#chapter-id`), so `Open` jumps straight to `/ielts-hub/study#chapter-id` and flashes the underlined quote.
- **Official Practice (`/ielts-hub/official/*`) and Mock Exam (`/ielts-hub/mock/*`) notes**: Render **`Edit` · `Delete` only** — the **`Open`** button is intentionally hidden via `canOpen={canOpenNote}` (`official-notes.ts`), since exam passages only mount inside an active run or a specific history attempt rather than a static chapter URL.

---

## 4. Checklist for Adding a New Paper to `/ielts-hub/official`

1. **Media assets (`public/ielts-hub/official/`)**:
   - Concatenate the 4 Listening recordings into a single `.mp3` (e.g. `ap2-test-3.mp3`) and record the exact `audioStartSec` for Parts 1–4.
   - Export any Writing Task 1 chart, map, table, or diagram to `public/ielts-hub/official/<slug>-writing-task1.png`.
2. **Data modules (`src/features/ielts/official/data/`)**:
   - `<prefix>-listening.ts` — Parts 1–4, Q1–40, and full `transcript` arrays.
   - `<prefix>-reading.ts` — Passages 1–3 and Q1–40.
   - `<prefix>-writing-speaking.ts` — Task 1 & Task 2 prompts, model/candidate essays, examiner commentary, and Speaking Parts 1–3.
3. **Registration**:
   - Append the `OfficialPaper` entry to `OFFICIAL_PAPERS` in `src/features/ielts/official/data/index.ts` (`book`, `testNumber`, `slug`, `title`).
   - Add `/ielts-hub/official/<slug>` to `src/features/hide-pages/data.ts` (keep it unlisted / `noindex`; do **not** add it to `src/app/sitemap.ts` or `SITE.nav`).
4. **Verification**:
   - `npx prettier --write <touched-files>`
   - `npx tsc --noEmit && npm run lint && npm run build`
