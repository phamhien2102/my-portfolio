# Destination B1 interactive learning page

Build a unit-based learning page at `/ielts-hub/destination-1`. A learner opens a unit from the course outline, reads the explanation, studies its examples, and answers the exercises in place. Follow the book’s content, sequence, and visual cues while letting each lesson adapt to the screen.

Use `/Users/hienpt-dev/Downloads/Destination-B1.pdf` as an editorial reference during development. Author the lessons as structured text, tables, individual illustrations, and interactive questions in the application. The deployed page should work with the source PDF absent.

## 1. Build Unit 1 as a complete lesson

Use PDF pages 5–7 to verify the lesson on the present simple, present continuous, and stative verbs.

- Recreate the grammar explanations, form tables, and examples using headings and HTML tables. Preserve the book’s section order, exercise letters, item numbers, instructions, and worked examples. Check the wording against the visible original because its extracted text contains errors.
- Give each **Helpful hints** section its own bordered box. Match the book’s wording, group order, examples, bold emphasis, and italics. Let phrase and example columns stack on narrow screens.
- Recreate **Watch out!** as a shaded callout with a round heading badge. Preserve the source wording, example order, bold and italic emphasis, check marks, and strike-throughs. Give screen readers a text cue for correct and incorrect examples.
- For the Helen exercise, pair each illustration with its prompt. Keep the worked example visible and place a sentence field beneath each unanswered prompt. On narrow screens, move the whole picture-and-question group together.
- For the word-choice exercise, let learners select a word or phrase directly in the sentence. Show a ring around the selected option and support changing it with a keyboard or pointer.
- Inventory the remaining exercises on these pages and implement each item before treating Unit 1 as complete. Give each input an accessible label that identifies its exercise and question.

## 2. Save and check answers

Save responses under stable identifiers for the edition, unit, exercise, and item. Restore them when learners reload the lesson or return from another unit.

- **Check answers** marks correct responses green and incorrect or unanswered items red, including when the whole exercise is empty. Use color for visible per-item feedback and provide **Correct**, **Incorrect**, or **Unanswered** to screen readers. In passage exercises, show missing selections as a count. Check fixed answers against the book’s answer key, including listed alternatives.
- Check guided sentence-writing exercises such as Helen’s prompts against the model sentences and accepted word-order variants.
- Keep answers editable after checking. Editing a response clears its own feedback and preserves feedback on the other responses. To grade a revision, select **Hide feedback**, then **Check answers**.
- Use a single **Check answers / Hide feedback** toggle. Checking grades the current responses. Hiding clears the visual and screen-reader feedback while preserving entered responses and the current answer-key visibility.
- **Show answers / Hide answers** toggles the answer key independently of the check results. Use this control to reveal model responses for open-ended sentences so learners can compare their wording. Keep the learner’s responses visible when the key is shown or hidden.
- Pair each icon with a visible text label on desktop and mobile. Use a checkmark with **Check answers** or **Hide feedback** and an eye with **Show answers** or **Hide answers**. Keep the active state visible and include the current label in the button’s accessible name.

## 3. Extend the learning page to the full course

1. Map the book’s units, reviews, tests, and reference sections to entries in the existing sidebar. Record source page numbers in the authoring inventory so reviewers can locate each section.
2. Integrate the lesson content through `src/features/ielts/destination/destination-book.tsx`. Reuse the existing drill components where they match the printed task. Keep existing lesson links and completion records wherever the corresponding lesson can be identified.
3. Author and verify one unit at a time. Check each explanation, picture, prompt, answer option, and keyed answer against the book. Add a new exercise control when a task requires a different learner action.
4. Use the book’s section names and order in each unit’s sidebar. Place each workbook exercise under its corresponding section and verify its letter against the visible page. Preserve old links and saved answers when correcting navigation or exercise labels.

## 4. Apply the same workbook rules to reviews

- Author each review in the application. Preserve its exercise order, continuous question numbering, instructions, answer choices, and any passages or illustrations. Review 1 covers Units 1–3, Review 2 covers Units 4–6, and Review 3 covers Units 7–9.
- Use the same answer controls, green and red check feedback, and icon-and-label toggles as the units. Save progress under a distinct review identifier and keep feedback and answer-key visibility independent.
- Apply the printed marks per question and show each exercise’s mark while feedback is visible. Award a multi-blank question its marks when every blank is correct. Sum the marks and show the total out of 50 once all exercises are checked.

## Acceptance checks

- On desktop and mobile, a learner can finish Unit 1 from the course sidebar, including reading the grammar tables, writing sentences under Helen’s pictures, selecting words in context, and checking answers.
- Moving to Unit 2 and back, or reloading the browser, restores each answer to the correct item.
- Checking an exercise shows green feedback for correct answers and red feedback for incorrect answers and blank fields. Result text is available to screen readers only. Showing and hiding solutions preserves the feedback and entered responses.
- Editing one graded response clears its feedback until the next check. Toggling feedback off preserves the exercise responses and any visible solutions. Toggling it back on grades the revised responses.
- The lesson remains usable with the keyboard and at increased text size. Each illustration stays associated with its question.
- With the source PDF unavailable, the deployed lesson still displays its full content and supports every exercise.
- Review 1, Review 2, and Review 3 match the printed question numbering and each has a maximum of 50 marks. A review’s answers survive reloads independently of unit answers.
