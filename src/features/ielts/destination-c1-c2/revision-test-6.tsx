"use client";

import {
  WorkbookExercise,
  AnswerField,
  AnswerFeedback,
  answerResult,
} from "../destination/workbook-exercise";
import "./course.css";

const gapA: [string, string[]][] = [
  [
    "Did you know that I went to the same school as David Beckham, ___ footballer?",
    ["the"],
  ],
  [
    "The team I support has just gone from bad to ___ this season.",
    ["worse"],
  ],
  ["Bradley seemed to take ___ skiing the very first time he tried it.", ["to"]],
  [
    "There's a ___ line between helping someone with a problem and interfering.",
    ["fine"],
  ],
  [
    "You have to ___ people with respect if you want them to respect you.",
    ["treat"],
  ],
  [
    "Things were really getting on ___ of me at work so I took a holiday.",
    ["top"],
  ],
  [
    "The meal we had at the restaurant you recommended was ___ of this world!",
    ["out"],
  ],
  [
    "To the ___ of my knowledge, no one has touched anything on your desk.",
    ["best"],
  ],
  [
    "You should smarten yourself ___ if you want to make a good impression.",
    ["up"],
  ],
  [
    "I'm sure you'll do well at university if you're ___ in your mind about what you want to achieve.",
    ["clear"],
  ],
];

const triples: [string, string[]][] = [
  [
    "Try to keep your room ___ and tidy for when your friends come round.\nAfter examining me, the doctor gave me a ___ bill of health.\nYou should make a ___ break and tell Joel you don't want to see him again.",
    ["clean"],
  ],
  [
    "We hope it won't be too long before we start a ___ .\nMy dad thought that the whole thing reflected badly on the ___ name.\nOur dog's got a great personality and we all treat her like one of the ___ .",
    ["family"],
  ],
  [
    "I moved to Birmingham, determined to make a ___ start.\nI'm afraid we're ___ out of bananas.\nThe new manager is ___ from university and doesn't have much experience, in my opinion.",
    ["fresh"],
  ],
  [
    "There's a crack in the ___ of my glass.\nI had all my money invested in gold when the ___ dropped out of the market.\nThe police officer was determined to get to the ___ of things and asked a lot of questions.",
    ["bottom"],
  ],
  [
    "You rarely see such ___ at such a low price.\nWhat's the most important ___ you look for in someone applying for a job here?\nAsk yourself whether you spend enough ___ time with your children.",
    ["quality"],
  ],
  [
    "The youth club should be opening in the ___ future.\nPeople came from ___ and far to attend the festival.\nThe car didn't hit me, but it was a very ___ thing.",
    ["near"],
  ],
];

const wordFormation: {
  before: string;
  after: string;
  cue: string;
  answers: string[];
}[] = [
  {
    before: "Astronomers at the ",
    after: " have announced that they have discovered a new comet.",
    cue: "OBSERVE",
    answers: ["observatory"],
  },
  {
    before: "The man was later charged with ",
    after: " a police officer.",
    cue: "PERSON",
    answers: ["impersonating"],
  },
  {
    before: "I think that having a baby is an ",
    after: " responsibility.",
    cue: "AWE",
    answers: ["awesome"],
  },
  {
    before: "We were all absolutely ",
    after: " when we heard the gunshot.",
    cue: "TERROR",
    answers: ["terrified"],
  },
  {
    before: "The model was wearing a blue dress with ",
    after: " shoes.",
    cue: "MATCH",
    answers: ["matching"],
  },
  {
    before: "Passengers are requested to ",
    after: " themselves with the safety features of the aircraft.",
    cue: "FAMILIAR",
    answers: ["familiarise", "familiarize"],
  },
  {
    before: "I don't wish to appear ",
    after:
      ", but you are at least partly to blame for the situation, you know.",
    cue: "SYMPATHY",
    answers: ["unsympathetic"],
  },
  {
    before: "Your concern for animals is very ",
    after:
      ", but are you sure you aren't accidentally making the problem worse?",
    cue: "ADMIRE",
    answers: ["admirable"],
  },
  {
    before: "Brendan's ",
    after: " rudeness is really just insecurity.",
    cue: "APPEAR",
    answers: ["apparent"],
  },
  {
    before: "Many people are rather ",
    after:
      " when they first get involved in politics, but they often change.",
    cue: "IDEAL",
    answers: ["idealistic"],
  },
];

const transformations: [string, string][] = [
  [
    "I don't have enough money to spend on luxury items.\n**afford**\nI ___ on luxury items.",
    "can't afford to spend money|cannot afford to spend money",
  ],
  [
    "You can see that they made a big effort with the school play.\n**deal**\nYou can see that ___ went into the school play.",
    "a great deal of effort",
  ],
  [
    "I wonder why Grant quit his job.\n**prompted**\nI wonder ___ his job.",
    "what prompted Grant to quit",
  ],
  [
    "I passed the exam, but only just!\n**scrape**\nI managed ___ the exam.",
    "to scrape through",
  ],
  [
    "There was a burning smell coming from the kitchen so I went to check on dinner.\n**smelt**\nI ___ in the kitchen so I went to check on dinner.",
    "smelt something burning|smelled something burning",
  ],
  [
    "We need business to improve soon or we won't survive the year.\n**pick**\nIf ___ , we won't survive the year.",
    "business doesn't pick up soon|business does not pick up soon",
  ],
  [
    "My parents made me redo my homework.\n**made**\nI ___ my homework by my parents.",
    "was made to redo",
  ],
  [
    "Bob and Sheila came home in my car in the end.\n**ended**\nI ___ home.",
    "ended up driving Bob and Sheila",
  ],
];

const multipleChoice: [string, string[], string][] = [
  [
    "The sky suddenly went dark as a huge ___ of birds passed overhead.",
    ["A herd", "B flock", "C pack", "D tribe"],
    "B",
  ],
  [
    "The salesman neglected ___ that the price didn't include delivery.",
    ["A in mentioning", "B mentioning", "C mention", "D to mention"],
    "D",
  ],
  [
    "___ of the students did well in the test.",
    ["A Only a few", "B Much", "C Little", "D Only a little"],
    "A",
  ],
  [
    "What kind of world do you want to leave behind for your ___ ?",
    ["A ancestors", "B predecessors", "C descendants", "D siblings"],
    "C",
  ],
  [
    "My relationship with Isaac is one of ___ respect.",
    ["A mutual", "B compatible", "C relative", "D integral"],
    "A",
  ],
  [
    "A sudden ___ of wind blew the letter out of my hand.",
    ["A speck", "B grain", "C flake", "D gust"],
    "D",
  ],
  [
    "My younger sister's in ___ .",
    [
      "A the year 7 at school",
      "B a year 7 at the school",
      "C year 7 at school",
      "D the year 7 at the school",
    ],
    "C",
  ],
  [
    "My old home was a sight for ___ eyes after I'd been away for so long.",
    ["A injured", "B hurting", "C painful", "D sore"],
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

export function RevisionTest6() {
  return (
    <article className="c1-overview c1-u2-practice c1-review" id="c1-rt6">
      <WorkbookExercise
        edition="c1-c2"
        unit="rt6"
        letter="A"
        instruction="Write one word in each gap. (1 mark per answer)"
      >
        {(state) => (
          <ol className="d1-workbook-list">
            {gapA.map(([prompt, answers], i) => (
              <li key={prompt}>
                {prompt.split("___").map((part, j) => (
                  <span key={j}>
                    {part}
                    {j < prompt.split("___").length - 1 && (
                      <AnswerField
                        state={state}
                        item={i + 1}
                        id={String(i + 1)}
                        answers={answers}
                      />
                    )}
                  </span>
                ))}
              </li>
            ))}
          </ol>
        )}
      </WorkbookExercise>

      <WorkbookExercise
        edition="c1-c2"
        unit="rt6"
        letter="B"
        instruction="For each question, write one word which can be used in all three sentences. (1 mark per answer)"
      >
        {(state) => (
          <ol start={11} className="d1-workbook-list">
            {triples.map(([prompt, answers], i) => (
              <li key={prompt}>
                <div className="c1-review-prompt">
                  {prompt.split("___").map((part, j, parts) => (
                    <span key={j}>
                      {part}
                      {j < parts.length - 1 && (
                        <AnswerField
                          state={state}
                          item={i + 11}
                          id={String(i + 1)}
                          answers={answers}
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
        unit="rt6"
        letter="C"
        instruction="Complete the sentences by changing the form of the word in capitals. (1 mark per answer)"
      >
        {(state) => (
          <ol start={17} className="d1-workbook-list">
            {wordFormation.map((item, i) => (
              <li key={item.cue + item.before}>
                {item.before}
                <AnswerField
                  state={state}
                  item={i + 17}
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
        unit="rt6"
        letter="D"
        instruction="Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between three and eight words, including the word given. (2 marks per answer)"
      >
        {(state) => (
          <ol start={27} className="d1-workbook-list">
            {transformations.map(([prompt, answers], i) => (
              <li key={i}>
                <div className="c1-review-prompt">
                  {prompt.split("___").map((part, j) => (
                    <span key={j}>
                      {formatReviewText(part)}
                      {j < prompt.split("___").length - 1 && (
                        <AnswerField
                          state={state}
                          item={i + 27}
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
        unit="rt6"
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
                            name={`rt6e${i}`}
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
