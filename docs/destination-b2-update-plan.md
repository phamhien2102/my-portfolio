# Destination B2 implementation plan

Build an interactive course at `/ielts-hub/destination-b2`. Mirror the C1 & C2 reading and exercise experience. Source PDF: `/Users/hienpt-dev/Downloads/Destination B2 Grammar and Vocabulary with Answer key.pdf` (258 pages, **fully scanned** — no text layer; inspect via page screenshots).

Follow the [shared Destination rules](destination-shared-rules.md). For “next section”, implement the first unpublished Unit, Review or Test in course order. Count Overview and Practice together as one Unit. Add the section to the published manifest once content and answers are complete.

## Page offset

**Printed page N → PDF page N + 2** (Unit 1 printed 6 is PDF 8). Answer keys and photocopiable tests use the same offset.

## Source index

| Grammar Unit                                | Printed | Vocabulary Unit                   | Printed     | Review | Printed |
| ------------------------------------------- | ------- | --------------------------------- | ----------- | ------ | ------- |
| 1 Present time                              | 6–11    | 2 Travel and transport            | 12–15       | 1      | 16–17   |
| 3 Past time                                 | 18–23   | 4 Hobbies, sport and games        | 24–27       | 2      | 28–29   |
| 5 Future time / time clauses / prepositions | 30–35   | 6 Science and technology          | 36–39       | 3      | 40–41   |
| 7 Articles / countable / quantifiers        | 42–47   | 8 The media                       | 48–51       | 4      | 52–53   |
| 9 Conditionals                              | 54–59   | 10 People and society             | 60–63       | 5      | 64–65   |
| 11 Comparatives / so, such, enough, too     | 66–71   | 12 The law and crime              | 72–75       | 6      | 76–77   |
| 13 Modals                                   | 78–83   | 14 Health and fitness             | 84–87       | 7      | 88–89   |
| —                                           | —       | **Progress Test 1 · Units 1–14**  | **90–93**   | —      | —       |
| 15 Passive / causative / objects            | 94–99   | 16 Food and drink                 | 100–103     | 8      | 104–105 |
| 17 -ing / infinitive / prefer / purpose     | 106–111 | 18 Education and learning         | 112–115     | 9      | 116–117 |
| 19 Questions / tags / indirect questions    | 118–123 | 20 Weather and the environment    | 124–127     | 10     | 128–129 |
| 21 Reported speech / reporting verbs        | 130–135 | 22 Money and shopping             | 136–139     | 11     | 140–141 |
| 23 Relative clauses / participles           | 142–147 | 24 Entertainment                  | 148–151     | 12     | 152–153 |
| 25 Unreal past, wishes / contrast           | 154–159 | 26 Fashion and design             | 160–163     | 13     | 164–165 |
| 27 Inversions / possessives                 | 166–171 | 28 Work and business              | 172–175     | 14     | 176–177 |
| —                                           | —       | **Progress Test 2 · Units 15–28** | **178–181** | —      | —       |

### Reference (separate menu group)

| Section                                             | Printed |
| --------------------------------------------------- | ------- |
| Irregular verbs                                     | 182–183 |
| Verbs + full infinitive or -ing (change in meaning) | 184     |
| Reporting verb patterns                             | 185     |
| Glossary                                            | 186–197 |
| Phrasal verbs database                              | 198–202 |
| Phrases and collocations database                   | 203–207 |
| Word patterns database                              | 208–209 |
| Word formation database                             | 210–211 |
| US English vs UK English                            | 212     |

### Revision Tests (separate menu group)

Seven photocopiable tests, printed **213–226** (Revision Test 1 Units 1–4 … Revision Test 7 Units 25–28). Keys for these tests occupy printed **227–228**.

### Unit / Review / Progress Test keys

Printed **229–255** (Unit 1 starts at 229). Search headings within that range.

## Delivery sequence

1. **Course shell and Unit 1.** ✅ Feature folder `src/features/ielts/destination-b2/`, route `/ielts-hub/destination-b2`, hub + hide-pages entries. Hashes `#b2-u*`, `#b2-r*`, `#b2-pt*`, `#b2-ref-*`, `#b2-rt*`. Storage keys `destination-b2:…`. Publish Coming soon until the main course + reference + revision are complete.
2. **Pilot.** ✅ Unit 1 Overview (printed 6–7) + Practice (8–11) with key 229.
3. **Batch Units 2–4 + Reviews 1–2** ✅. **Batch Units 5–8 + Review 3** ✅. **Batch Review 4 + Units 9–12 + Review 5** ✅. **Batch Review 6 + Units 13–14 + Review 7 + Progress Test 1 + Unit 15** ✅. **Batch Units 16–19 + Reviews 8–9** ✅. **Batch Units 20–22 + Reviews 10–11** ✅. **Batch Units 23–26 + Review 12** ✅. **Batch Review 13 + Units 27–28 + Review 14 + Progress Test 2** ✅. Main course complete.
4. **Reference + Revision Tests**, then remove Coming soon. ✅

## Conventions

- Grammar units: form tables + use/example tables + Watch out! / US vs UK boxes.
- Vocabulary units: topic vocabulary in contrast, phrasal verbs, phrases and collocations, word patterns, word formation.
- Reuse B1 workbook field styles and C1 interaction patterns (`WorkbookPractice` / `WorkbookExercise`, circle choices, transformations).
- PDF is scanned: always verify against page screenshots, not OCR alone.
