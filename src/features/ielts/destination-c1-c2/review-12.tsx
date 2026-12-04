"use client";

import {
  WorkbookExercise,
  AnswerField,
  AnswerFeedback,
  answerResult,
} from "../destination/workbook-exercise";
import "./course.css";

const circleItems: {
  before: string;
  choices: [string, string];
  after: string;
  answers: string[];
}[] = [
  {
    before: "We've arranged ",
    choices: ["to meet", "meeting"],
    after: " Michael at the restaurant at nine.",
    answers: ["to meet"],
  },
  {
    before: "Would you mind ",
    choices: ["to move", "moving"],
    after: " a little so I can see the TV?",
    answers: ["moving"],
  },
  {
    before: "I'm sorry, but nothing justifies ",
    choices: ["to behave", "behaving"],
    after: " like that.",
    answers: ["behaving"],
  },
  {
    before:
      "Mum didn't like the idea of our neighbour giving me such an expensive present and I was made ",
    choices: ["give", "to give"],
    after: " it back.",
    answers: ["to give"],
  },
  {
    before: "I'll always remember ",
    choices: ["to see", "seeing"],
    after: " Elvis Presley perform live.",
    answers: ["seeing"],
  },
  {
    before: "Please don't hesitate ",
    choices: ["to contact", "contacting"],
    after: " us if you require further information.",
    answers: ["to contact"],
  },
  {
    before: "I hope we don't end up ",
    choices: ["to miss", "missing"],
    after: " the boat because of the traffic.",
    answers: ["missing"],
  },
  {
    before: "I didn't dare ",
    choices: ["to ask", "asking"],
    after: " Angus about his argument with Kate.",
    answers: ["to ask"],
  },
];

const transformations: [string, string][] = [
  [
    "Austin and his father are very similar, aren't they?\n**after**\nAustin ___, doesn't he?",
    "takes after his father",
  ],
  [
    "I realised that I was standing outside the house I was looking for.\n**myself**\nI ___ outside the house I was looking for.",
    "found myself standing",
  ],
  [
    "I was surprised Sarah couldn't do the maths problem because it was very easy.\n**play**\nThe maths problem ___, and I was surprised Sarah couldn't do it.",
    "was child's play",
  ],
  [
    "Chris's interests are completely different from mine.\n**common**\nI don't ___ Chris.",
    "have anything in common with|have much in common with|have any interests in common with",
  ],
  [
    "I can spend more time with my grandchildren when I retire.\n**free**\nRetirement ___ more time with my grandchildren.",
    "will free me up to spend|will free me to spend",
  ],
  [
    "When I met my cousin from America for the first time, we really liked each other straight away.\n**house**\nMy cousin and I ___ when we first met.",
    "got on like a house on fire",
  ],
  [
    "Do you want to go to the cinema this evening?\n**like**\nDo you ___ to the cinema this evening?",
    "feel like going",
  ],
  [
    "I left my last job because I didn't really agree with my manager's approach.\n**eye**\nI left my last job because I ___ with my manager.",
    "didn't really see eye to eye",
  ],
];

const gapWords: [string, string[]][] = [
  ["Nathan was lucky enough to be born ___ a very wealthy family.", ["into"]],
  ["The cathedral features ___ a documentary about important buildings.", ["in", "In"]],
  ["I think the state pension should be equal ___ half the average salary.", ["to"]],
  [
    "The new law is unworkable ___ this respect: it doesn't define the offence well enough.",
    ["in"],
  ],
  [
    "The Prime Minister claimed that it wouldn't be ___ the national interest to join the new organisation.",
    ["in"],
  ],
  [
    "This rare species of bird is native ___ Tasmania and isn't found anywhere else.",
    ["to"],
  ],
  [
    "The Queen wasn't at the event ___ person, but she did send someone to represent her.",
    ["in"],
  ],
  [
    "Some say that hang-gliding is the nearest thing ___ being able to fly like a bird.",
    ["to"],
  ],
];

const multipleChoice: [string, string[], string][] = [
  [
    "What you're saying now ___ what you said earlier.",
    ["A disputes", "B contradicts", "C comprises", "D interferes"],
    "B",
  ],
  [
    "The speaker stopped ___ his notes before continuing.",
    ["A checking", "B check", "C to check", "D to checking"],
    "C",
  ],
  [
    "I read somewhere that the youngest ___ in a family is often the funniest.",
    ["A sibling", "B spouse", "C guardian", "D citizen"],
    "A",
  ],
  [
    "Many people consider Davies ___ the finest artist of his generation.",
    ["A be", "B being", "C to be", "D to being"],
    "C",
  ],
  [
    "After the investigation, the accident was put down to human ___.",
    ["A mistake", "B wrong", "C error", "D slip"],
    "C",
  ],
  [
    "Do you think the generation ___ between parents and teenagers is getting wider?",
    ["A split", "B divide", "C crack", "D gap"],
    "D",
  ],
  [
    "Everyone started to ___ around the old woman on the floor, but no one offered her any help.",
    ["A crowd", "B spread", "C put", "D hang"],
    "A",
  ],
  [
    "Rebecca didn't deserve ___ punished quite so severely, if you ask me.",
    ["A be", "B being", "C to be", "D to being"],
    "C",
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

export function Review12() {
  return (
    <article className="c1-overview c1-u2-practice c1-review" id="c1-r12">
      <WorkbookExercise
        edition="c1-c2"
        unit="r12"
        letter="A"
        instruction="Use the word given in capitals to form a word that fits in the space. (1 mark per answer)"
      >
        {(state) => (
          <div className="c1-review-passage">
            <strong>Culture clashes</strong>
            <br />
            <br />
            One (1){" "}
            <AnswerField state={state} item={1} id="1" answers={["characteristic"]} />{" "}
            <strong>(CHARACTER)</strong> of the modern world is that people increasingly find
            themselves living side by side with people from other cultures. While in the past people
            with different cultures were able to live quite (2){" "}
            <AnswerField state={state} item={2} id="2" answers={["separately"]} />{" "}
            <strong>(SEPARATE)</strong>, high mobility and freedom of movement mean that we are more
            likely today to be confronted with people whose way of life is (3){" "}
            <AnswerField state={state} item={3} id="3" answers={["unfamiliar"]} />{" "}
            <strong>(FAMILIAR)</strong> to us. In such circumstances, (4){" "}
            <AnswerField state={state} item={4} id="4" answers={["racism"]} />{" "}
            <strong>(RACE)</strong> is a real danger. People feel a tremendous (5){" "}
            <AnswerField state={state} item={5} id="5" answers={["loyalty"]} />{" "}
            <strong>(LOYAL)</strong> to their own culture, and are often unwilling to develop an (6){" "}
            <AnswerField state={state} item={6} id="6" answers={["appreciation"]} />{" "}
            <strong>(APPRECIATE)</strong> of the positive aspects of other cultures. They may feel
            that another culture presents a threat to their own (7){" "}
            <AnswerField state={state} item={7} id="7" answers={["heritage"]} />{" "}
            <strong>(INHERIT)</strong>, one that could even lead to the (8){" "}
            <AnswerField state={state} item={8} id="8" answers={["disappearance"]} />{" "}
            <strong>(APPEAR)</strong> of certain aspects of their way of life. Often, however, this
            threat is more a matter of (9){" "}
            <AnswerField state={state} item={9} id="9" answers={["perception"]} />{" "}
            <strong>(PERCEIVE)</strong> than reality and different groups live in (10){" "}
            <AnswerField state={state} item={10} id="10" answers={["relative"]} />{" "}
            <strong>(RELATE)</strong> harmony in many parts of the world.
          </div>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r12"
        letter="B"
        instruction="Circle the correct word or phrase. (1 mark per answer)"
      >
        {(state) => (
          <ol start={11} className="d1-workbook-list">
            {circleItems.map((item, i) => {
              const id = String(i + 1);
              const value = state.answers[id] ?? "";
              const correct = item.answers.some(
                (answer) => answer.toLowerCase() === value.toLowerCase(),
              );
              return (
                <li key={item.before + item.after}>
                  <p className="c1-inline-choice">
                    {item.before}
                    {item.choices.map((choice) => {
                      const selected = value === choice;
                      return (
                        <button
                          key={choice}
                          type="button"
                          className="d1-word-choice"
                          data-selected={selected || undefined}
                          data-result={
                            state.feedbackVisible && selected
                              ? correct
                                ? "correct"
                                : "incorrect"
                              : undefined
                          }
                          onClick={() => state.update(id, choice)}
                        >
                          {choice}
                        </button>
                      );
                    })}
                    {item.after}
                  </p>
                  <AnswerFeedback
                    result={
                      state.feedbackVisible
                        ? answerResult(true, value, correct)
                        : undefined
                    }
                    solution={
                      state.showAnswers ? `Answer: ${item.answers.join(" / ")}` : undefined
                    }
                  />
                </li>
              );
            })}
          </ol>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r12"
        letter="C"
        instruction="Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between three and eight words, including the word given. (2 marks per answer)"
      >
        {(state) => (
          <ol start={19} className="d1-workbook-list">
            {transformations.map(([prompt, answers], i) => (
              <li key={i}>
                <div className="c1-review-prompt">
                  {prompt.split("___").map((part, j) => (
                    <span key={j}>
                      {formatReviewText(part)}
                      {j < prompt.split("___").length - 1 && (
                        <AnswerField
                          state={state}
                          item={i + 19}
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
        unit="r12"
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
        unit="r12"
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
                            name={`r12e${i}`}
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
