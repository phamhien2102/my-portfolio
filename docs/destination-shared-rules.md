# Destination course implementation rules

**Context budget.** Use GPT-6-Luna with medium reasoning for routine work. Reserve a stronger model for architecture changes or persistent debugging. Read this file once, the target row of the edition plan, its PDF pages and key entries, its local data and the closest renderer. Use targeted searches. Before writing Next.js code, read the relevant local guide required by AGENTS.md.

## Match the printed page

- Inspect each target page visually. Inventory headings, paragraphs, table rows, lists, examples, captions, illustrations and callouts in reading order. Record every **Watch out!** box and its location, including continuations. For each exercise, record the letter, item count, response type and printed marks.
- Preserve instructions, answer options, punctuation and exact spans of bold, italics, underline and strikethrough. Keep dashes, ✓/✗, numbered items, bullet order and nesting. Use semantic lists and accessible cues for correct and incorrect examples.
- Reuse HelpfulHints and WatchOut where the book includes them. Preserve every rule, exception and example in order. Use bordered hints and shaded warnings with a round badge. Omit print-only page pointers. Keep each picture with its prompt.
- Before publishing, compare the rendered section side by side with each source page. Account for every inventory entry, check callouts line by line and verify emphasis boundaries and OCR against the visible page.

## Build the lesson

- Render native HTML with individual image assets. Each Unit has a continuous **Overview** containing all theory, headings and worked examples, and **Practice** containing every question and answer field. Split mixed chapters accordingly. Reviews and Tests open as exercises.
- Keep every Unit as a direct sibling under **Course**, regardless of whether it is Grammar or Vocabulary. Nest that Unit’s Overview and Practice beneath it. Put Reviews, Progress Tests and Revision Tests in separate top-level groups; never nest a Unit under another Unit or Review. Preserve book order in navigation.
- Scope section visibility and progress to the active edition and Unit. Preserve IDs or add aliases when reorganizing. Keep the Course header pinned, full menu labels readable, tables and options responsive, and mobile inputs at least 16px. Support keyboard use. The selection toolbar offers highlights, flashcards and notes.
- Read each instruction and item before choosing a control. Supply one field per blank, visible fields for corrections and selectable options for choices. Circle selected inline words. For transformations preserve cues, fixed surrounding text and word limits. Keep worked examples visible.
- Match each exercise's printed layout: keep numbered sentences separate, put choices at their original position in the sentence, preserve word banks above their questions, keep dialogue speaker labels and passage flow, and show paired A/B sentences together. Preserve bold on cue words and on the incorrect text in correction exercises.
- For “circle the correct word or phrase”, use accessible inline choices with a visible circle around selections. Allow multiple selections only when the instruction and printed key permit them, including a “circle both” item. Do not duplicate the whole sentence or move its choices below it.
- For Vocabulary Practice, preserve every exercise letter and its printed interaction type. Keep circle-the-word choices inline and visibly circled when selected. Render matching tasks as matching choices, not free-text fields. Keep word banks above their related items, passage gaps in the passage, paired sentences together, and transformations beside their cues. Never append a generic answer field to an item whose printed options or answer position are already visible.
- Before publishing a Vocabulary unit, compare the exercise inventory against the source page range and answer key. Confirm that every printed exercise is present in book order, every item has the right response control, and the answer key count and accepted variants match the inputs. A partial exercise set is not a completed Practice section.
- Use the B1 workbook field and feedback styles for response inputs. Leave enough space between text, adjacent fields, and answer feedback; retain the B1 focus outline and border radius. Keep each instruction complete and verify that every printed gap has exactly one input and one matching key entry.

## Grade and save

- Reuse WorkbookPractice and WorkbookExercise. Persist responses by edition, Unit/Review/Test, exercise and item across navigation and reload. Grade against printed variants and weights. Use model answers for open responses and the printed total for each assessment.
- Use independent icon toggles with visible labels and accessible names on all screens. **Check answers / Hide feedback** shows green for correct and red for wrong or blank, even on empty exercises. Keep status text screen-reader-only and count missing passage selections. Editing clears feedback only for the edited response. Allow rechecking.
- **Show answers / Hide answers** toggles the key or model answers while preserving input and feedback. Show **Reset answers** only on Unit Practice pages with exercises. After confirmation clear that Unit’s answers and feedback. Preserve progress, notes, flashcards and other sections’ answers.
- Verify direct links, section isolation, mobile and keyboard use, persistence, toggle independence and reset visibility on affected pages. Format and lint changed code and run TypeScript. Reserve full builds and tests for explicit requests or a specific failure.
