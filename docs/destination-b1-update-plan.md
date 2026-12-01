# Destination B1 implementation rules

## Scope

`/ielts-hub/destination-1` publishes Units 1–12 and Reviews 1–3. The sidebar lists published lessons in book order and counts progress from those lessons. Show one **Coming soon** notice for Units 13–42 and Reviews 4–14.

## Limit AI context

- For routine one-unit work, use an efficient coding model; use a stronger model only for broad architecture changes or unresolved debugging.
- Read this plan, the requested section, its local data, and only the shared component it uses. Search with `rg` and read matching ranges; don't dump whole files or unrelated units.
- Use `/Users/hienpt-dev/Downloads/Destination-B1.pdf` as the authoring reference. Open only the relevant PDF pages and answer-key entries. Verify OCR, emphasis, and exercise letters against the visible page.
- Use PDF page numbers below. Look for the answer key on pages 232–238.
  - U1 5–7 · U2 8–10 · U3 11–14 · R1 15–16
  - U4 17–19 · U5 20–22 · U6 23–26 · R2 27–28
  - U7 29–31 · U8 32–34 · U9 35–38 · R3 39–40 · U10 41–43
  - U11 44–46 · U12 47–50
  - U11–12 answer keys: 237–238
- Reuse existing UI and storage behavior. Make the smallest scoped change; avoid unrelated refactors and repeated content.
- Format and lint changed files, then run TypeScript. Skip full builds and tests unless requested or needed to diagnose a specific failure. Report results briefly.

## Content and navigation

- Work in `src/features/ielts/destination/`. Start with `destination-book.tsx` for wiring, `data.ts` and `content/index.ts` for navigation, and `content/workbook-*.json` for exercises. Unit 1 has dedicated practice files.
- Use native HTML for explanations, tables, and interactive exercises, with individual image assets. The deployed lesson works independently of the PDF.
- Read each exercise prompt and instruction carefully before implementing it. Choose the matching UI: text input for written answers, one input per blank, selectable options for choice tasks, and visible answer areas for correction tasks. Never store an answer without rendering a place for the learner to enter it.
- Compare the rendered exercise with its source page. Preserve section names and order, letters, numbering, instructions, examples, illustrations, answer options, bold/italics, and punctuation. Place every exercise under its source section. Keep saved answers and existing chapter links when reorganizing.
- Reuse `HelpfulHints` and `WatchOut`. Preserve bold, italics, and example order. Use bordered hint boxes and shaded warnings with a round badge. Preserve ✓ and struck-through examples with screen-reader cues. Omit printed-page callouts such as “See page 182.”
- Keep full sidebar labels visible and the Course header pinned. Allow tables and options to wrap, keep each image with its prompt, and make inputs keyboard-accessible. Keep worked examples visible and inline word choices circled when selected.

## Exercise behavior

- Reuse `WorkbookPractice` and `WorkbookExercise`. Save by edition, unit or review, exercise, and item. Keep IDs stable and restore responses after navigation or reload.
- Show **Reset answers** only on Unit chapters with interactive exercises. Hide it on overview pages, theory-only pages, and Reviews. After confirmation, clear answers and feedback for the entire Unit. Preserve reading progress and answers elsewhere.
- Use two independent toggles with visible labels and accessible names on all screen sizes.
  - Checkmark **Check answers / Hide feedback**. Green for correct, red for incorrect or blank, including empty exercises. Status text is screen-reader-only. Show missing passage selections as a count.
  - Eye **Show answers / Hide answers**. Reveal the key or model answers. Keep responses and check feedback when switching.
- Check against the printed key and accepted variants. Use model answers for open-ended responses. Editing clears only that response’s feedback. Hide feedback, then check again to grade revisions.
- Reviews keep continuous numbering and printed weights. Award multi-blank marks only when all blanks are correct. Show exercise marks while feedback is visible and the total /50 after all exercises are checked.

## Verify

Check source fidelity, navigation, mobile and keyboard use, saved answers, and both toggles for the changed section. When changing reset behavior, verify visibility on exercise and theory pages. Run TypeScript and lint the changed code.
