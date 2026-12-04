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
    before: "Say anything with enough ",
    after: " and people will believe you.",
    cue: "CONVINCE",
    answers: ["conviction"],
  },
  {
    before: "Good eyesight has proved to be a major ",
    after: " advantage.",
    cue: "EVOLVE",
    answers: ["evolutionary"],
  },
  {
    before: "Dominic's decided to get a tattoo for some ",
    after: " reason.",
    cue: "EXPLAIN",
    answers: ["inexplicable"],
  },
  {
    before: "Many of the car parts are virtually ",
    after: " now as the factory has closed.",
    cue: "PLACE",
    answers: ["irreplaceable"],
  },
  {
    before: "I'm going to quit my job, move abroad and start completely ",
    after: ".",
    cue: "NEW",
    answers: ["anew"],
  },
  {
    before: "",
    after: " comes through experience.",
    cue: "WISE",
    answers: ["Wisdom", "wisdom"],
  },
  {
    before: "Lucy has to work every ",
    after: " Saturday.",
    cue: "ALTER",
    answers: ["alternate"],
  },
  {
    before: "The 'soul' is a fascinating ",
    after: ".",
    cue: "CONCEIVE",
    answers: ["concept"],
  },
];

const transformations: [string, string][] = [
  [
    "We would always take great care when flying at night.\n**wits**\nWe always used ___ when flying at night.",
    "to have our wits about us|to keep our wits about us",
  ],
  [
    "There's no way you're getting a new computer for your birthday, Michael.\n**question**\nYour getting a new computer for your birthday ___ , Michael.",
    "is out of the question",
  ],
  [
    "I couldn't stop thinking about the exam despite playing backgammon with Paul.\n**mind**\nPlaying backgammon with Paul ___ the exam.",
    "failed to take my mind off|didn't take my mind off|did not take my mind off",
  ],
  [
    "Elaine's very bright so she won't have been taken in, whatever they said.\n**uptake**\nElaine's very ___ so she won't have been taken in, whatever they said.",
    "quick on the uptake",
  ],
  [
    "Don't let her give in however hard they try to persuade her.\n**guns**\nMake sure she ___ however hard they try to persuade her.",
    "sticks to her guns",
  ],
  [
    "I used to believe in capital punishment but I don't anymore.\n**mind**\nI used to believe in capital punishment but I ___ now.",
    "have changed my mind",
  ],
  [
    "Bill changed his ways when he came out of prison.\n**leaf**\nBill ___ since he came out of prison.",
    "has turned over a new leaf",
  ],
  [
    "Hardip has been to Edinburgh lots of times so he'll tell you where you should go.\n**inside**\nHardip ___ so he'll tell you where you should go.",
    "knows Edinburgh inside out",
  ],
];

const triples: [string, string[]][] = [
  [
    "Katie was in good ___ last night at the dinner party, wasn't she?\nThe character reappears later in the play in the ___ of a ghost.\nCould you just fill out this ___ for me, please?",
    ["form"],
  ],
  [
    "Please don't get up on my ___ .\nI haven't heard a detailed ___ of the court proceedings yet.\nThe council will take the views of residents into ___ before making a final decision.",
    ["account"],
  ],
  [
    "The hostage-takers have only made one ___ so far.\nBicycles are always more in ___ in the summer months.\nWe only order specialist books like that on ___ .",
    ["demand"],
  ],
  [
    "It is, without a ___ , one of the best films I've ever seen.\nWhether the government will fulfil its manifesto commitments is open to ___ .\nThe jury felt there was reasonable ___ as to his guilt, and so he was acquitted.",
    ["doubt"],
  ],
  [
    "Ronald does a very good ___ of Charlie Chaplin.\nYou really made an ___ on Sheryl last night.\nI was under the ___ that coach tickets were more expensive than train tickets.",
    ["impression"],
  ],
  [
    "I feel a ___ deal better now I've eaten something!\nIt's no ___ complaining to me – I'm nothing to do with this.\nThere were a ___ many people we knew at the ceremony.",
    ["good"],
  ],
  [
    "There's no ___ for believing the Queen's going to abdicate.\nShe's only working here on a temporary ___ .\nWe chose Turkey on the ___ that it's much cheaper than Greece.",
    ["basis"],
  ],
  [
    "The attitude of some teenagers today is beyond ___ .\nI told him in the ___ that he would treat it confidentially.\nThat UFOs exist is a very widely held ___ .",
    ["belief"],
  ],
  [
    "A majority in the south-east commute by train to their ___ of work.\nI can't go with Ellie to the concert so do you want to take my ___ ?\nThat red sofa looks completely out of ___ amongst all that period furniture.",
    ["place"],
  ],
  [
    "What's the ___ of putting milk in tea and coffee?\nI hope you don't think I broke your glasses on ___ !\nNational service would give many youngsters a sense of ___ in life.",
    ["purpose"],
  ],
];

const gapWords: [string, string[]][] = [
  ["Let's mull this ___ tonight and make a final decision in the morning.", ["over"]],
  ["We're thinking of doing ___ the spare bedroom to make it a bit nicer.", ["up"]],
  ["Mark's hit ___ a brilliant idea for a website.", ["on", "upon"]],
  ["Don't use ___ all the bacon now – we'll need some in the morning too.", ["up"]],
  ["I can't come up ___ a single reason why I should believe you!", ["with"]],
  ["Have you changed the living room ___ ? It looks different.", ["around", "round"]],
  ["We've been trying to puzzle ___ which TV series she used to be in.", ["out"]],
  ["The soles of these shoes have worn ___ so I'm not sure I can wear them.", ["out"]],
];

const multipleChoice: [string, string[], string][] = [
  [
    "Aid agencies are still ___ the situation.",
    ["A estimating", "B deducing", "C assessing", "D assuming"],
    "C",
  ],
  [
    "We still ___ to the idea.",
    ["A don't use", "B didn't use", "C don't get used", "D haven't got used"],
    "D",
  ],
  [
    "Not voting in elections preserves the ___ quo.",
    ["A status", "B state", "C statue", "D statute"],
    "A",
  ],
  [
    "Jake's completely round the ___ , isn't he?",
    ["A edge", "B side", "C corner", "D bend"],
    "D",
  ],
  [
    "That's the last time ___ here.",
    ["A I've ever come", "B I'm ever coming", "C I ever came", "D I'd ever come"],
    "B",
  ],
  [
    "How many flats ___ at so far?",
    [
      "A do you look",
      "B are you looking",
      "C have you looked",
      "D have you been looking",
    ],
    "C",
  ],
  [
    "Relations between the two islands have ___ further recently.",
    ["A decayed", "B deteriorated", "C spoiled", "D distorted"],
    "B",
  ],
  [
    "When we landed, ___ on the plane for 18 hours!",
    ["A we are", "B we were", "C we've been", "D we'd been"],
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

export function RevisionTest1() {
  return (
    <article className="c1-overview c1-u2-practice c1-review" id="c1-rt1">
      <WorkbookExercise
        edition="c1-c2"
        unit="rt1"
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
        unit="rt1"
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
        unit="rt1"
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
        unit="rt1"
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
        unit="rt1"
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
                            name={`rt1e${i}`}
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
