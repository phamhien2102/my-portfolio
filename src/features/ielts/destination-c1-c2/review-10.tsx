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
    before: "The local people then leave the clay to ",
    after: " in the sun, creating simple bricks.",
    cue: "HARD",
    answers: ["harden"],
  },
  {
    before: "The attack in the city centre last night ",
    after: " the kind of behaviour amongst young people that many object to.",
    cue: "EXAMPLE",
    answers: ["exemplifies", "exemplified"],
  },
  {
    before: "I was a bit ",
    after:
      " by my performance in the first exam, but I decided to make an extra effort in the ones left.",
    cue: "MORAL",
    answers: ["demoralised", "demoralized"],
  },
  {
    before: "When confronted with a mass of red tape, many people feel a sense of ",
    after: ".",
    cue: "POWER",
    answers: ["powerlessness"],
  },
  {
    before: "I really believe that it would be a major mistake to ",
    after: " any drugs that are currently illegal.",
    cue: "CRIME",
    answers: ["decriminalise", "decriminalize"],
  },
  {
    before: "Local elections can often seem ",
    after: ", but in fact they send an important signal to the government.",
    cue: "SIGNIFY",
    answers: ["insignificant"],
  },
  {
    before: "Suddenly, without ",
    after: ", the dog sank its teeth into my leg.",
    cue: "PROVOKE",
    answers: ["provocation"],
  },
  {
    before:
      "There's so much fighting between rival groups that the country has become practically ",
    after: ".",
    cue: "GOVERN",
    answers: ["ungovernable"],
  },
];

const gapWords: [string, string[]][] = [
  ["I'm in bed by eleven when I've got lectures the next day ___ a rule.", ["as"]],
  ["Am I right ___ saying that you used to live in Saudi Arabia?", ["in"]],
  ["Of course, this decision is subject ___ confirmation by the whole company board.", ["to"]],
  ["I've ___ my sentence, but it's not easy fitting back into society.", ["served"]],
  ["The hotel manager promised to keep my valuables ___ lock and key.", ["under"]],
  ["Politicians should remember that no one is ___ the law.", ["above"]],
  [
    "The rebel group in the north of the country have laid ___ their arms and agreed to discuss the situation.",
    ["down"],
  ],
  [
    "The headteacher decided to ___ an example of Richard and exclude him from the school.",
    ["make"],
  ],
];

const transformations: [string, string][] = [
  [
    "I'd like to remind you that there are no circumstances in which employees are allowed to leave early.\n**under**\nI'd like to remind you that ___ employees allowed to leave early.",
    "under no circumstances are",
  ],
  [
    "I wouldn't confront the manager if I were you.\n**horns**\nI wouldn't ___ the manager if I were you.",
    "lock horns with",
  ],
  [
    "Passengers can only board the plane when all bags have been checked.\n**after**\nOnly ___ board the plane.",
    "after all bags have been checked can passengers",
  ],
  [
    "The website wouldn't allow me to access certain pages.\n**denied**\nThe website ___ certain pages.",
    "denied me access to",
  ],
  [
    "The kids dived straight into the pool when we arrived.\n**had**\nNo ___ the kids dived into the pool.",
    "sooner had we arrived than",
  ],
  [
    "A reliable source told me that the local newspaper is going to shut down.\n**authority**\nI ___ that the local newspaper is going to shut down.",
    "have it on good authority|got it on good authority",
  ],
  [
    "There was so much concern about the situation that the police were called.\n**so**\nThe police were called, ___ there.",
    "so much concern about the situation was",
  ],
  [
    "Why do you think you are allowed to criticise me like that?\n**gives**\nWhat do you think ___ to criticise me like that?",
    "gives you the right|gives the right",
  ],
];

const multipleChoice: [string, string[], string][] = [
  [
    "There has been a lot of ___ surrounding the government's proposed scheme.",
    ["A controversy", "B consent", "C conformity", "D consequence"],
    "A",
  ],
  [
    "Our town has a real problem with youth crime, ___ do many other British towns.",
    ["A so", "B nor", "C as", "D like"],
    "C",
  ],
  [
    "Warning: anyone caught stealing from these premises will be ___.",
    ["A advocated", "B undermined", "C prosecuted", "D enforced"],
    "C",
  ],
  [
    "The local authorities need to ___ down on illegal parking, in my opinion.",
    ["A hit", "B force", "C move", "D crack"],
    "D",
  ],
  [
    "If the service isn't up to standard, I think you have ___ right to complain.",
    ["A all", "B each", "C much", "D every"],
    "D",
  ],
  [
    "Jim's a tough character and certainly won't let anyone push him ___.",
    ["A up", "B off", "C around", "D through"],
    "C",
  ],
  [
    "The ___ I don't understand is why Emily lets her boyfriend get away with it.",
    ["A reason", "B object", "C item", "D thing"],
    "D",
  ],
  [
    "My uncle pulled a few ___ and got me a job in the company where he works.",
    ["A ropes", "B strings", "C threads", "D chords"],
    "B",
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

export function Review10() {
  return (
    <article className="c1-overview c1-u2-practice c1-review" id="c1-r10">
      <WorkbookExercise
        edition="c1-c2"
        unit="r10"
        letter="A"
        instruction="Write one word in each gap. (1 mark per answer)"
      >
        {(state) => (
          <div className="c1-review-passage">
            <strong>Book review</strong>
            <br />
            <br />
            Rarely (1){" "}
            <AnswerField state={state} item={1} id="1" answers={["does", "can", "will"]} /> one find
            as clear an account of social change as Olivia Harris&apos;s Changing Britain. Those who
            prefer to bury their heads in the (2){" "}
            <AnswerField state={state} item={2} id="2" answers={["sand"]} /> and imagine that
            Britain is the same as it was even 20 years ago are in for a shock. Harris convincingly
            argues that (3) <AnswerField state={state} item={3} id="3" answers={["not"]} /> only
            have those (4) <AnswerField state={state} item={4} id="4" answers={["in"]} /> authority
            increased their power, but ordinary people are also less likely to stand (5){" "}
            <AnswerField state={state} item={5} id="5" answers={["up"]} /> to those in office. At
            (6) <AnswerField state={state} item={6} id="6" answers={["no"]} /> point in the book (7){" "}
            <AnswerField state={state} item={7} id="7" answers={["are"]} /> any of Harris&apos;s
            claims presented without evidence, and neither does she talk (8){" "}
            <AnswerField state={state} item={8} id="8" answers={["down"]} /> to the non-expert. Her
            main conclusion, that (9){" "}
            <AnswerField state={state} item={9} id="9" answers={["not"]} /> until we all realise
            that there is a problem and decide to confront the powers that (10){" "}
            <AnswerField state={state} item={10} id="10" answers={["be"]} /> will the situation
            improve, is powerful and irresistible.
          </div>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r10"
        letter="B"
        instruction="Complete the sentences by changing the form of the word in capitals. (1 mark per answer)"
      >
        {(state) => (
          <ol start={11} className="d1-workbook-list">
            {wordFormation.map((item, i) => (
              <li key={item.cue + item.before}>
                {item.before}
                <AnswerField
                  state={state}
                  item={i + 11}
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
        unit="r10"
        letter="C"
        instruction="Write one word in each gap. (1 mark per answer)"
      >
        {(state) => (
          <ol start={19} className="d1-workbook-list">
            {gapWords.map(([prompt, answers], i) => (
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
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r10"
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
        unit="r10"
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
                            name={`r10e${i}`}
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
