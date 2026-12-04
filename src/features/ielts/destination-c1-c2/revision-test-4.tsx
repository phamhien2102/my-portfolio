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
    "Don't spill your drink on my new tablecloth because it'll never come ___ .",
    ["out"],
  ],
  [
    "The accusation that we have wasted public money on this project is entirely ___ foundation.",
    ["without"],
  ],
  ["Mrs Gallagher looked ___ if she'd had some really bad news.", ["as"]],
  [
    "After being unemployed for over a year, Jordan found a job at ___ last.",
    ["long"],
  ],
  ["Our new car is ___ near as economical as our last one.", ["nowhere"]],
  ["I think we should set the tent ___ over there, in the shade.", ["up"]],
  ["Don't worry – we'll be there on the fifth, no ___ what.", ["matter"]],
  [
    "I didn't make any money on my investment, but at least I just about ___ even.",
    ["broke"],
  ],
  [
    "It was very satisfying to watch our house being built and see it ___ shape.",
    ["take"],
  ],
  ["This area is rich ___ minerals and oil.", ["in"]],
];

const triples: [string, string[]][] = [
  [
    "If you're going to roll pastry, you need a flat ___ to do it on.\nThe formula for finding the ___ area of a cube is 6a², where a is the length of one side.\nKelly seems calm on the ___ , but I think she's actually quite upset.",
    ["surface"],
  ],
  [
    "I don't like parties because I've never been very good at ___ talk.\nI wish you wouldn't try to make me look ___ in front of other people.\nWe sat up chatting into the ___ hours.",
    ["small"],
  ],
  [
    "The sofa we ordered is too ___ to get into the living room.\nThe escaped prisoner is still at ___ and the public are advised not to approach him.\nThe company's success is due, in ___ part, to providing a high-quality service.",
    ["large"],
  ],
  [
    "Something has left a ___ on the car.\nYou'll have to be quick off the ___ in the sales if you want the real bargains.\nAt the halfway ___ , Richardson was in the lead.",
    ["mark"],
  ],
  [
    "I've got quite a ___ on at work at the moment.\nGetting married obviously just wasn't my ___ in life.\nI paid £10 for the ___ at that boot sale last Sunday.",
    ["lot"],
  ],
  [
    "I'm planning to go to the funeral, just to ___ my last respects.\nI was surprised when Caleb said I looked nice because he doesn't usually ___ me compliments.\nI might not have a lot of money, but I always make sure I ___ my way.",
    ["pay"],
  ],
];

const wordFormation: {
  before: string;
  after: string;
  cue: string;
  answers: string[];
}[] = [
  {
    before: "The form should be completed by the head of the ",
    after: ".",
    cue: "HOUSE",
    answers: ["household"],
  },
  {
    before: "This incident could have done ",
    after: " damage to relations between the two countries.",
    cue: "REPAIR",
    answers: ["irreparable"],
  },
  {
    before: "Get the juice I like that doesn't have any artificial ",
    after: ".",
    cue: "ADD",
    answers: ["additives"],
  },
  {
    before: "I always seem to be ",
    after: " at the bank at the end of the month.",
    cue: "DRAW",
    answers: ["overdrawn"],
  },
  {
    before: "It's important that journalists try to remain ",
    after: " when reporting a story.",
    cue: "OBJECT",
    answers: ["objective"],
  },
  {
    before: "The ",
    after: " of Professor Ogden's knowledge impresses everyone who meets him.",
    cue: "BROAD",
    answers: ["breadth"],
  },
  {
    before: "I don't know if people today are more ",
    after: " than people were in the past.",
    cue: "MATERIAL",
    answers: ["materialistic"],
  },
  {
    before:
      "The interviewer asked the 107-year-old man what the secret of his ",
    after: " was.",
    cue: "LONG",
    answers: ["longevity"],
  },
  {
    before: "The next step is to soak the leather in water to ",
    after: " it.",
    cue: "SOFT",
    answers: ["soften"],
  },
  {
    before: "It's a shame when a ",
    after: " of football hooligans spoil the game for the rest of us.",
    cue: "MINOR",
    answers: ["minority"],
  },
];

const transformations: [string, string][] = [
  [
    "You should have told me you were having problems with the homework.\n**rather**\nI ___ you were having problems with the homework.",
    "would rather you had told me",
  ],
  [
    "Dickens is a much better writer than Trollope.\n**like**\nTrollope is ___ Dickens.",
    "nothing like as good a writer as",
  ],
  [
    "I have tried very hard to learn how to play chess but I can't.\n**matter**\nIt seems that ___ I still can't learn how to play chess.",
    "no matter how hard I try",
  ],
  [
    "Please don't tell anyone about this for the time being.\n**sooner**\nI ___ let anyone know about this for the time being.",
    "would sooner you didn't",
  ],
  [
    "The amount we've saved is very small compared to how much we owe.\n**ocean**\nThe amount we've saved is ___ compared to how much we owe.",
    "a drop in the ocean",
  ],
  [
    "It's a shame we can't get more people to support our campaign.\n**drum**\nI wish ___ support for our campaign.",
    "we were able to drum up more|we could drum up more",
  ],
  [
    "The number of violent crimes around here has risen dramatically recently.\n**sharp**\nThere ___ the number of violent crimes around here recently.",
    "has been a sharp rise in|has been a sharp increase in",
  ],
  [
    "My new job is much more satisfying than any job I've ever had.\n**away**\nMy new job is ___ one I've ever had.",
    "by far and away the most satisfying|far and away the most satisfying",
  ],
];

const multipleChoice: [string, string[], string][] = [
  [
    "Let's go to the beach – it's ___ a day to sit indoors.",
    ["A nice enough", "B too nice", "C so nice", "D such nice"],
    "B",
  ],
  [
    "Old Mrs Duckworth was coming down the road, weighed ___ with bags of shopping.",
    ["A down", "B out", "C on", "D off"],
    "A",
  ],
  [
    "Everyone in our street seems to think that it's very important to ___ up with the Joneses.",
    ["A get", "B set", "C keep", "D stay"],
    "C",
  ],
  [
    "When we were in Athens, I bought a ___ statuette.",
    [
      "A white, beautiful, marble, little",
      "B marble, beautiful, little, white",
      "C beautiful, little, marble, white",
      "D beautiful, little, white, marble",
    ],
    "D",
  ],
  [
    "Can you get those aspirin that ___ in water, because I can't take the others?",
    ["A dilute", "B dissolve", "C diminish", "D dispense"],
    "B",
  ],
  [
    "The house I was born in was ___ some time ago.",
    ["A evicted", "B smashed", "C ground", "D demolished"],
    "D",
  ],
  [
    "I wish I ___ there to see Gabriel's face when you told him!",
    ["A can be", "B would have been", "C would be", "D could have been"],
    "D",
  ],
  [
    "I'll just ___ some ice to go in our drinks.",
    ["A crush", "B squeeze", "C squash", "D compact"],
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

export function RevisionTest4() {
  return (
    <article className="c1-overview c1-u2-practice c1-review" id="c1-rt4">
      <WorkbookExercise
        edition="c1-c2"
        unit="rt4"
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
        unit="rt4"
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
        unit="rt4"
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
        unit="rt4"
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
        unit="rt4"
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
                            name={`rt4e${i}`}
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
