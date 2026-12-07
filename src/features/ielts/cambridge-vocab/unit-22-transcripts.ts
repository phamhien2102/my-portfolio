import type { CvTranscript } from "./unit-1-transcripts";

/** Unit 22 listening scripts (book Recording 22a–22b, p. 166). */
export const UNIT_22_TRANSCRIPTS: Readonly<Record<string, CvTranscript>> = {
  "22a": {
    track: "22a",
    title: "Recording 22a",
    lines: [
      { text: "1. analysis, analyse, analytical" },
      { text: "2. benefit, benefit, beneficial" },
      { text: "3. consistency, consist, consistent" },
      { text: "4. creation, creator, creativity, create, creative" },
      { text: "5. definition, define, definable, definitive, definite" },
      { text: "6. environment, environmentalist, environmental" },
      { text: "7. occurrence, occur" },
      { text: "8. period, periodical, periodic" },
      { text: "9. significance, signify, significant" },
      { text: "10. theory, theorise, theoretical" },
    ],
  },
  "22b": {
    track: "22b",
    title: "Recording 22b",
    lines: [
      {
        speaker: "A",
        text: "Leading environmentalists are concerned about the effects our modern lifestyle is having on global warming.",
      },
      {
        speaker: "B",
        text: "Scientists have shown that including fish in our diet may be beneficial in reducing heart disease.",
      },
      {
        speaker: "C",
        text: "Satellites have recently sent back important new data from Mars, although it is not yet clear what significance the findings have for future space exploration.",
      },
      {
        speaker: "D",
        text: "Young children are often very creative, although many give up art when they begin high school.",
      },
      {
        speaker: "E",
        text: "Your essay is good, but you need to define the causes of pollution more clearly.",
      },
      {
        speaker: "F",
        text: "I prefer teachers who don't put too much emphasis on learning and studying the theory of chemistry. I'm much more interested in the practical side of things.",
      },
      {
        speaker: "G",
        text: "The student council consists of ten undergraduates and four postgraduate students.",
      },
      {
        speaker: "H",
        text: "After you've planted your seeds you can't simply leave them to grow, they do need to be checked periodically for weeds and pests.",
      },
      {
        speaker: "I",
        text: "We analysed the test results to see whether there really is a link between video games and increased violence.",
      },
      {
        speaker: "J",
        text: "The torrential storm last night seems to be part of a pattern — a similar storm occurred two years ago following a severe drought.",
      },
    ],
  },
};
