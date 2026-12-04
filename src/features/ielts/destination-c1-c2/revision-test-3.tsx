"use client";

import {
  WorkbookExercise,
  AnswerField,
  AnswerFeedback,
  answerResult,
} from "../destination/workbook-exercise";
import "./course.css";

const wordFormation: {
  before: string;
  after: string;
  cue: string;
  answers: string[];
}[] = [
  {
    before: "Your article's a little ",
    after: ". Maybe you could make this paragraph a bit shorter.",
    cue: "WORD",
    answers: ["wordy"],
  },
  {
    before: "It's going to be a difficult challenge but the problems aren't ",
    after: ".",
    cue: "MOUNT",
    answers: ["insurmountable"],
  },
  {
    before: "The film is ",
    after: " boring!",
    cue: "SPEAK",
    answers: ["unspeakably"],
  },
  {
    before: "We've got a serious problem with soil ",
    after: " in one of the fields.",
    cue: "ERODE",
    answers: ["erosion"],
  },
  {
    before: "The newspaper article gave us tremendous free ",
    after: ".",
    cue: "PUBLIC",
    answers: ["publicity"],
  },
  {
    before: "Do you think you've got that ",
    after: " quality that makes someone a star?",
    cue: "ELUDE",
    answers: ["elusive"],
  },
  {
    before: "I ",
    after: " dialled Bob's number instead of Ken's, so was surprised when Bob answered.",
    cue: "INTEND",
    answers: ["unintentionally"],
  },
  {
    before: "When was the latest ",
    after: " of the dictionary published?",
    cue: "EDIT",
    answers: ["edition"],
  },
];

const transformations: [string, string][] = [
  [
    "I think you misunderstood, Kevin.\n**stick**\nI think you must ___ , Kevin.",
    "have got the wrong end of the stick",
  ],
  [
    "Please don't tell anyone but I'm handing in my resignation this afternoon.\n**hat**\nYou'd ___ , but I'm handing in my resignation this afternoon.",
    "better keep it under your hat|better keep this under your hat",
  ],
  [
    "There are going to be a few changes round here; do you see what I mean, Tim?\n**drift**\nThere are going to be a few changes round here, if ___ , Tim.",
    "you catch my drift|you get my drift",
  ],
  [
    "I didn't get home late so Dad wasn't upset with me.\n**books**\nI ___ if I'd got home late.",
    "would have been in Dad's bad books",
  ],
  [
    "It was a bad idea to turn up unexpectedly without calling first.\n**blue**\nYou should ___ without calling first.",
    "not have turned up out of the blue",
  ],
  [
    "Actually I wanted to be a politician when I was younger, but then I changed my mind.\n**happens**\nI wanted to be a politician when I was younger ___ , but then I changed my mind.",
    "as it happens",
  ],
  [
    "Do you happen to know what's on at the cinema tonight?\n**chance**\nDo you ___ know what's on at the cinema tonight?",
    "by any chance",
  ],
  [
    "It's highly likely I'll be late if the situation doesn't change.\n**every**\nThere's ___ the situation changes.",
    "every chance I'll be late unless|every likelihood I'll be late unless|every possibility I'll be late unless",
  ],
];

const triples: [string, string[]][] = [
  [
    "Somebody had better ___ some sense into Adam.\nLet's ___ this over in the meeting on Thursday.\nMum won't let me go to the rock festival but I'm trying to ___ her round.",
    ["talk"],
  ],
  [
    "Feel free to ___ your mind, won't you?\nIt's time to ___ out against this attack on all our civil liberties.\nThe boss has given Rupert a yellow card, so to ___ .",
    ["speak"],
  ],
  [
    "Just do it by the ___ and you won't go wrong.\nThey should lock him up and throw away the key in my ___ .\nI always know what Freda's thinking – I can read her like a ___ .",
    ["book"],
  ],
  [
    "Why don't you ever take any ___ of what we think?\nThey only gave us two hours' ___ before they started digging up the lawn.\nNo one's allowed to enter the building until further ___ .",
    ["notice"],
  ],
  [
    "Johnson was in the lead from the ___ go.\nCould I have a quick ___ with you?\nThe website caught on mainly through ___ of mouth.",
    ["word"],
  ],
  [
    "Everyone deserves a second ___ .\nI bumped into Julie quite by ___ in the chemist's.\nNot enough people get the ___ to live in a foreign country.",
    ["chance"],
  ],
  [
    "Who we play in the first round depends on the ___ of the draw.\nFinding such a cheap flat was a stroke of ___ , wasn't it?\nYou're in ___ – we've got one left.",
    ["luck"],
  ],
  [
    "You want to borrow the car tonight and some money? You're pushing your ___ !\nRight, I'm off to my exam. Wish me ___ !\nAs ___ would have it, Lee's going to be in town at the same time.",
    ["luck"],
  ],
  [
    "I'm not an aggressive person by ___ .\nUsing a computer is second ___ to me now.\nYou never know where you'll be tomorrow, but that's just the ___ of the job.",
    ["nature"],
  ],
  [
    "At the ___ of sounding stupid, what do chartered accountants actually do?\nYou know you're putting your health at ___ , don't you?\nI'm going to take a ___ and say the answer's 'C'.",
    ["risk"],
  ],
];

const gapWords: [string, string[]][] = [
  ["Don't let ___ to anyone yet, but I've just won the lottery!", ["on"]],
  [
    "As soon as Dad came home, Billy blurted ___ that I'd had a fight at school.",
    ["out"],
  ],
  ["It took me a while to catch ___ to the fact that Ed was kidding.", ["on"]],
  [
    "The opposition are trying to get the point ___ that the government have failed to reduce crime.",
    ["across"],
  ],
  ["What do you put your success ___ to?", ["down"]],
  [
    "We're really going to have to cut ___ on expenses from now on.",
    ["back", "down"],
  ],
  ["Where did you chance ___ such a rare stamp?", ["upon"]],
  [
    "I've really slipped ___ . I sent that private memo to the managing director of Laster's by mistake.",
    ["up"],
  ],
];

const multipleChoice: [string, string[], string][] = [
  [
    "Do please ___ me posted on this, won't you?",
    ["A get", "B have", "C make", "D keep"],
    "D",
  ],
  [
    "As it's not out on DVD yet, we might ___ get it on video, I suppose.",
    ["A also", "B as well", "C too", "D and"],
    "B",
  ],
  [
    "___ for you, I'd never have had the courage to enter the talent show.",
    ["A Except", "B Had it not", "C But", "D Apart"],
    "C",
  ],
  [
    "Had the electrician not come in time, we would ___ last night's party by candlelight.",
    [
      "A have to have",
      "B have to be having",
      "C have had to have had",
      "D have had to have been having",
    ],
    "C",
  ],
  [
    "There's so much technical ___ in this manual that I can't really understand it.",
    ["A jargon", "B slang", "C tongue", "D speech"],
    "A",
  ],
  [
    "That ___ the day we went to Margate because it was raining that day, not sunny.",
    [
      "A mustn't have been",
      "B couldn't have been",
      "C shouldn't have been",
      "D needn't have been",
    ],
    "B",
  ],
  [
    "Water is a very ___ resource in the desert.",
    ["A odd", "B stray", "C random", "D scarce"],
    "D",
  ],
  [
    "Why do I always ___ the short straw?",
    ["A draw", "B pull", "C drag", "D pluck"],
    "A",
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

export function RevisionTest3() {
  return (
    <article className="c1-overview c1-u2-practice c1-review" id="c1-rt3">
      <WorkbookExercise
        edition="c1-c2"
        unit="rt3"
        letter="A"
        instruction="Complete the sentences by changing the form of the word in capitals. (1 mark per answer)"
      >
        {(state) => (
          <ol className="d1-workbook-list">
            {wordFormation.map((item, i) => (
              <li key={item.cue + item.before}>
                {item.before}
                <AnswerField
                  state={state}
                  item={i + 1}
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
        unit="rt3"
        letter="B"
        instruction="Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between three and eight words, including the word given. (2 marks per answer)"
      >
        {(state) => (
          <ol start={9} className="d1-workbook-list">
            {transformations.map(([prompt, answers], i) => (
              <li key={i}>
                <div className="c1-review-prompt">
                  {prompt.split("___").map((part, j) => (
                    <span key={j}>
                      {formatReviewText(part)}
                      {j < prompt.split("___").length - 1 && (
                        <AnswerField
                          state={state}
                          item={i + 9}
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
        unit="rt3"
        letter="C"
        instruction="For each question, write one word which can be used in all three sentences. (1 mark per answer)"
      >
        {(state) => (
          <ol start={17} className="d1-workbook-list">
            {triples.map(([prompt, answers], i) => (
              <li key={prompt}>
                <div className="c1-review-prompt">
                  {prompt.split("___").map((part, j, parts) => (
                    <span key={j}>
                      {part}
                      {j < parts.length - 1 && (
                        <AnswerField
                          state={state}
                          item={i + 17}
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
        unit="rt3"
        letter="D"
        instruction="Write one word in each gap. (1 mark per answer)"
      >
        {(state) => (
          <ol start={27} className="d1-workbook-list">
            {gapWords.map(([prompt, answers], i) => (
              <li key={prompt}>
                {prompt.split("___").map((part, j) => (
                  <span key={j}>
                    {part}
                    {j < prompt.split("___").length - 1 && (
                      <AnswerField
                        state={state}
                        item={i + 27}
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
        unit="rt3"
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
                            name={`rt3e${i}`}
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
