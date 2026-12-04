"use client";

import {
  WorkbookExercise,
  AnswerField,
  AnswerFeedback,
  answerResult,
} from "../destination/workbook-exercise";
import "./course.css";

const transformations: [string, string][] = [
  [
    "There's not that much difference between irony and sarcasm.\n**line**\nThere's ___ between irony and sarcasm.",
    "a fine line",
  ],
  [
    "I sincerely promise you that I'm telling you the truth.\n**bottom**\nI promise you ___ that I'm telling you the truth.",
    "from the bottom of my heart",
  ],
  [
    "As far as I know, no one's talking about you behind your back.\n**best**\nTo ___, no one's talking about you behind your back.",
    "the best of my knowledge",
  ],
  [
    "Maybe I didn't explain exactly what I mean – our relationship is over!\n**clear**\nMaybe I didn't ___ – our relationship is over!",
    "make myself clear|make it clear|make clear exactly what I mean|make exactly what I mean clear",
  ],
  [
    "I'm finding it difficult to cope with all the work I have to do.\n**top**\nAll the work I have to do ___ me.",
    "is getting on top of",
  ],
  [
    "I don't feel guilty at all, Mary.\n**clear**\nI ___, Mary.",
    "have a clear conscience|have got a clear conscience|have a completely clear conscience|have got a completely clear conscience",
  ],
  [
    "Our detectives are determined to find out exactly what happened in this case.\n**bottom**\nOur detectives are determined to ___ this case.",
    "get to the bottom of",
  ],
  [
    "I'm afraid your grandmother got worse during the night.\n**turn**\nI'm afraid your grandmother ___ during the night.",
    "took a turn for the worse",
  ],
];

const boxGaps: [string, string[]][] = [
  ["Sales should ___ up in the third quarter of the year.", ["pick"]],
  ["The car was so badly damaged they had to ___ it off.", ["write"]],
  [
    "If the government ___ this area down any more, it'll become a wasteland.",
    ["runs", "run"],
  ],
  [
    "There's a slight mark in the corner of this photo, but we can ___ that up electronically.",
    ["touch"],
  ],
  [
    "Most students end up ___ up their appearance when they enter the world of work.",
    ["smartening"],
  ],
  [
    "The meal was a bit dull at first but everyone ___ up when Tricia got there.",
    ["livened", "brightened"],
  ],
  ["I'm either going to fail the exam or just ___ through.", ["scrape"]],
  [
    "There'll be a lot of cloud cover in the morning, but it should ___ up a little in the afternoon.",
    ["brighten"],
  ],
];

const wordFormation: {
  before: string;
  after: string;
  cue: string;
  answers: string[];
}[] = [
  {
    before: "Are those flowers real or are they ",
    after: "?",
    cue: "ART",
    answers: ["artificial"],
  },
  {
    before: "I'm looking for a flatmate so I'm going to put an ad in the ",
    after: ".",
    cue: "CLASS",
    answers: ["classifieds"],
  },
  {
    before: "I suppose my biggest fault is that I'm a ",
    after: ".",
    cue: "PERFECT",
    answers: ["perfectionist"],
  },
  {
    before: "The hurricane has caused widespread ",
    after: " along the whole coastal region.",
    cue: "DESTROY",
    answers: ["destruction"],
  },
  {
    before:
      "My teacher saying that I'd never amount to anything really ",
    after: " my resolve to prove him wrong. And I did!",
    cue: "STRONG",
    answers: ["strengthened"],
  },
  {
    before: "It's not a real Rolex, unfortunately – just a cheap ",
    after: ".",
    cue: "IMITATE",
    answers: ["imitation"],
  },
  {
    before: "Please contact reception regarding the storing of ",
    after: " in the hotel safe.",
    cue: "VALUE",
    answers: ["valuables"],
  },
  {
    before:
      "The positive relationship between a business and a customer, often referred to as '",
    after: "', is difficult to quantify financially.",
    cue: "GOOD",
    answers: ["goodwill"],
  },
];

const multipleChoice: [string, string[], string][] = [
  [
    "I always clean the flat before my mum comes round, but she always finds at least one ___ of dust and says it's filthy!",
    ["A scrap", "B gust", "C speck", "D blade"],
    "C",
  ],
  [
    "There seem to be a/an ___ of people in the street. What's happening?",
    ["A amount", "B deal", "C number", "D plenty"],
    "C",
  ],
  [
    "___ of birds over a city usually predict cold weather.",
    ["A Herds", "B Flocks", "C Packs", "D Groups"],
    "B",
  ],
  [
    "Only ___ people have joined the website so far, but we're hoping membership will increase over the next couple of months.",
    ["A few", "B a few", "C little", "D a little"],
    "B",
  ],
  [
    "It's one of the worst books I've ever read. Its only redeeming ___ is that it's quite short!",
    ["A aspect", "B feature", "C element", "D factor"],
    "B",
  ],
  [
    "With over 500 hits from the 60s, 70s and 80s, this is the ___ hits collection.",
    ["A exquisite", "B satisfactory", "C optimum", "D ultimate"],
    "D",
  ],
  [
    "The concrete is ___ by putting metal bars in it; this makes it stronger and more durable.",
    ["A reinforced", "B refurbished", "C renovated", "D streamlined"],
    "A",
  ],
  [
    "This plate's a collector's ___ and is actually worth quite a lot of money.",
    ["A bit", "B article", "C object", "D item"],
    "D",
  ],
];

function formatReviewText(text: string) {
  return text
    .split(/(\*\*.*?\*\*)/g)
    .map((part, index) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={index}>{part.slice(2, -2)}</strong>
      ) : (
        part
      ),
    );
}

export function Review11() {
  return (
    <article className="c1-overview c1-u2-practice c1-review" id="c1-r11">
      <WorkbookExercise
        edition="c1-c2"
        unit="r11"
        letter="A"
        instruction="Write one word in each gap. (1 mark per answer)"
      >
        {(state) => (
          <div className="c1-review-passage">
            <strong>The Librarians – On the bookshelf ***</strong>
            <br />
            <br />
            They stole the (1){" "}
            <AnswerField state={state} item={1} id="1" answers={["show"]} /> at last year&apos;s Brit
            Awards. Their last album was described by New Music Today as &apos;(2){" "}
            <AnswerField state={state} item={2} id="2" answers={["out"]} /> of this world&apos;. Then,
            after acrimonious and bitter infighting, they announced they&apos;d split up. But fans of
            The Librarians will be cheered to know the band have now patched things (3){" "}
            <AnswerField state={state} item={3} id="3" answers={["up"]} /> and have recorded a brand
            (4) <AnswerField state={state} item={4} id="4" answers={["new"]} /> album. The two
            ballads on the album, Carefree and Tomorrow I&apos;m leaving don&apos;t particularly (5){" "}
            <AnswerField state={state} item={5} id="5" answers={["stand"]} /> out as anything special,
            but (6) <AnswerField state={state} item={6} id="6" answers={["at"]} /> its best, On the
            bookshelf contains some of the finest songs The Librarians have ever written.
            There&apos;s no doubt they&apos;ve got alternative electro-rock (7){" "}
            <AnswerField state={state} item={7} id="7" answers={["down"]} /> to a fine art, and when
            they get it right, they get it right (8){" "}
            <AnswerField state={state} item={8} id="8" answers={["in", "with"]} /> style.
            <br />
            <br />
            * don&apos;t bother
            <br />
            ** only for die-hard fans
            <br />
            *** check it (9) <AnswerField state={state} item={9} id="9" answers={["out"]} />.
            <br />
            **** takes (10) <AnswerField state={state} item={10} id="10" answers={["pride"]} /> of
            place in anyone&apos;s CD collection
          </div>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r11"
        letter="B"
        instruction="Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between three and eight words, including the word given. (2 marks per answer)"
      >
        {(state) => (
          <ol start={11} className="d1-workbook-list">
            {transformations.map(([prompt, answers], i) => (
              <li key={i}>
                <div className="c1-review-prompt">
                  {prompt.split("___").map((part, j) => (
                    <span key={j}>
                      {formatReviewText(part)}
                      {j < prompt.split("___").length - 1 && (
                        <AnswerField
                          state={state}
                          item={i + 11}
                          id={String(i + 1)}
                          answers={answers.split("|")}
                        />
                      )}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r11"
        letter="C"
        instruction="Complete using the words in the box in the correct form. You will not need one of the words. (1 mark per answer)"
      >
        {(state) => (
          <>
            <p className="d1-word-bank">
              brighten · liven · pick · run · scrape · smarten · touch · waste · write
            </p>
            <ol start={19} className="d1-workbook-list">
              {boxGaps.map(([prompt, answers], i) => (
                <li key={prompt}>
                  {prompt.split("___").map((part, j) => (
                    <span key={j}>
                      {part}
                      {j < prompt.split("___").length - 1 && (
                        <AnswerField
                          state={state}
                          item={i + 19}
                          id={String(i + 1)}
                          answers={answers}
                        />
                      )}
                    </span>
                  ))}
                </li>
              ))}
            </ol>
          </>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r11"
        letter="D"
        instruction="Complete the sentences by changing the form of the word in capitals. (1 mark per answer)"
      >
        {(state) => (
          <ol start={27} className="d1-workbook-list">
            {wordFormation.map((item, i) => (
              <li key={item.cue + item.before}>
                {item.before}
                <AnswerField
                  state={state}
                  item={i + 27}
                  id={String(i + 1)}
                  answers={item.answers}
                />
                {item.after} <strong>({item.cue})</strong>
              </li>
            ))}
          </ol>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r11"
        letter="E"
        instruction="Choose the correct answer. (1 mark per answer)"
      >
        {(state) => (
          <ol start={35} className="d1-workbook-list">
            {multipleChoice.map(([prompt, options, answer], i) => {
              const value = state.answers[String(i + 1)] ?? "";
              return (
                <li key={prompt}>
                  <p>{prompt}</p>
                  <div className="c1-review-options">
                    {options.map((option) => {
                      const [letter, ...rest] = option.split(" ");
                      const selected = value === letter;
                      return (
                        <label key={letter}>
                          <input
                            type="radio"
                            name={`r11e${i}`}
                            checked={selected}
                            onChange={() => state.update(String(i + 1), letter)}
                          />
                          <span
                            data-result={
                              state.feedbackVisible && selected
                                ? letter === answer
                                  ? "correct"
                                  : "incorrect"
                                : undefined
                            }
                          >
                            {letter}. {rest.join(" ")}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  <AnswerFeedback
                    result={
                      state.feedbackVisible
                        ? answerResult(true, value, value === answer)
                        : undefined
                    }
                    solution={state.showAnswers ? `Answer: ${answer}` : undefined}
                  />
                </li>
              );
            })}
          </ol>
        )}
      </WorkbookExercise>
      <p className="c1-review-total">Total mark: 50</p>
    </article>
  );
}
