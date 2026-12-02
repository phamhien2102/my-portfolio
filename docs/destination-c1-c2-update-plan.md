# Destination C1 & C2 implementation plan

Build an interactive course at the proposed route `/ielts-hub/destination-c1-c2`. Use the B1 reading and exercise experience. The local authoring source is `/Users/hienpt-dev/Downloads/Destination-C1.pdf`.

Follow the [shared Destination rules](destination-shared-rules.md) and read only the entries below for the requested section.

For “next section”, implement the first unpublished Unit, Review or Test in course order. Count Overview and Practice together as one Unit. Add the section to the published manifest once content and answers are complete. Report the completed section and the next one in one line.

## Source index

All ranges are **one-based PDF viewer pages**. Printed page 6 is PDF page 7. Each row runs left to right, then continues on the next row.

| Grammar Unit | PDF | Vocabulary Unit | PDF | Review | PDF |
|---|---|---|---|---|---|
| 1 Present time | 7–12 | 2 Thinking and learning | 13–20 | 1 | 21–22 |
| 3 Past time | 23–28 | 4 Change and technology | 29–36 | 2 | 37–38 |
| 5 Future time | 39–44 | 6 Time and work | 45–52 | 3 | 53–54 |
| 7 Passives and causatives | 55–60 | 8 Movement and transport | 61–68 | 4 | 69–70 |
| 9 Modals and semi-modals | 71–76 | 10 Communication and the media | 77–84 | 5 | 85–86 |
| 11 Conditionals | 87–92 | 12 Chance and nature | 93–100 | 6 | 101–102 |
| 13 Unreal time | 107–112 | 14 Quantity and money | 113–120 | 7 | 121–122 |
| 15 Adjectives and adverbs | 123–128 | 16 Materials and the built environment | 129–136 | 8 | 137–138 |
| 17 Clauses | 139–144 | 18 Reactions and health | 145–152 | 9 | 153–154 |
| 19 Complex sentences | 155–160 | 20 Power and social issues | 161–168 | 10 | 169–170 |
| 21 Noun phrases | 171–176 | 22 Quality and the arts | 177–184 | 11 | 185–186 |
| 23 Verbal complements | 187–192 | 24 Relationships and people | 193–200 | 12 | 201–202 |
| 25 Reporting | 203–208 | 26 Preference and leisure activities | 209–216 | 13 | 217–218 |

- Insert Progress Test 1 (Units 1–12, PDF 103–106) after Review 6 and Progress Test 2 (Units 13–26, PDF 219–224) after Review 13.
- Reference databases in printed order: topic vocabulary 225–245, phrasal verbs 246–251, phrases/patterns/collocations 252–257, idioms 258–261 and word formation 262–265. Give them a separate read-only Reference group.
- The six revision tests occupy PDF 266–277, two pages each, covering successive groups of four units through Unit 24. Put these in a separate Revision Tests group. Their key is PDF 278–281.
- Unit, Review and Progress Test keys occupy PDF 282–313. Search within that range for the target heading, then inspect its columns through the next heading. For the pilot, start at 282 (Unit 1), 283 (Unit 2) and 284 (Review 1).

## Delivery sequence

1. **Course shell and Unit 1.** Start from the B1 route and the hub registry in `src/features/ielts/hub/data.ts`. Keep the C1 & C2 manifest and lesson data in their own feature folder. Inspect `destination-app.tsx`, `workbook-data.ts` and the exercise renderer for B1-specific IDs, labels, counts and storage keys before reuse. Pass edition metadata where needed. Keep data helpers callable from server components and browser interactions in client components. Give every section and saved response a stable edition-specific ID. Publish the hub link with the first complete Unit.
2. **Pilot the three page types.** Unit 1 Overview uses the presentation tables on PDF 7–8, Practice uses 9–12. Exercise A on page 9 needs a field at each verb gap, including multiple fields in one sentence. Unit 2 Overview uses PDF 13–14. Preserve both topic vocabulary groups, phrasal verbs, phrases/patterns/collocations, idioms and word formation. Practice starts on 15 with inline word choices. Review 1 starts on 21 with a word formation passage. Preserve the continuous passage and place each numbered field beside its cue. Check all three sections before scaling.
3. **Complete the main course.** Follow the index in order and insert both progress tests at their listed positions. Register only published sections, count progress from them and use one Coming soon notice while lessons remain.
4. **Complete supplementary material.** Implement the reference entries and six revision tests from their own page ranges. Link relevant vocabulary headings to published reference entries. Verify navigation order, final counts and marks before removing Coming soon.
