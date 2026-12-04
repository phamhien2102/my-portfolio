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
    "I'm never going to forget to consider Darren's views when I make a decision again.\n**account**\nThat's the last time I ___ when I make a decision.",
    "forget to take Darren's views into account|forget to take into account Darren's views|forget to take account of Darren's views",
  ],
  [
    "I don't know how on earth she thinks of such brilliant plots for her novels.\n**come**\nHow on earth ___ such brilliant plots for her novels?",
    "does she come up with",
  ],
  [
    "I'm sure Nancy is still presuming that the party starts at nine.\n**impression**\nI'm sure Nancy ___ that the party starts at nine.",
    "is still under the impression",
  ],
  [
    "Sean, do you know yet what you're doing this evening?\n**mind**\nSean, ___ yet what you're doing this evening?",
    "have you made up your mind|have you made your mind up",
  ],
  [
    "I told Jeanne, thinking that she'd be supportive – how wrong I was!\n**belief**\nI told Jeanne ___ that she'd be supportive – how wrong I was!",
    "in the belief|in the mistaken belief",
  ],
  [
    "There's no way that you're staying out all night with your friends, I'm afraid.\n**question**\nYour staying out all night with your friends ___, I'm afraid.",
    "is out of the question",
  ],
  [
    "I'm glad you now see sense and agree that your parents are right.\n**senses**\nI'm glad ___ and agree that your parents are right.",
    "you've now come to your senses|you have now come to your senses",
  ],
  [
    "I think you think – wrongly – that this is all a conspiracy against you.\n**misapprehension**\nI think ___ that this is all a conspiracy against you.",
    "you are under the misapprehension|you're under the misapprehension",
  ],
];
const words = ["wits", "wood", "bell", "head", "dark", "bend", "leg", "uptake"];
const circle: [string, string[], string, string][] = [
  ["We're still trying to", ["part", "piece", "set"], "piece", "together exactly what went wrong."],
  ["It's too much information for me to", ["take", "read", "get"], "take", "in in one go."],
  [
    "You'd better",
    ["create", "think", "work"],
    "think",
    "up a very good excuse why you didn't come to the meeting.",
  ],
  [
    "Let me mull this",
    ["about", "in", "over"],
    "over",
    "for a while and then I'll get back to you.",
  ],
  [
    "Toni was totally opposed at first but I think she's",
    ["come", "made", "taken"],
    "come",
    "around to the idea now.",
  ],
  [
    "I think you should face up",
    ["on", "with", "to"],
    "to",
    "the fact that our relationship's over.",
  ],
  ["We're still trying to", ["figure", "think", "guess"], "figure", "out how the burglars got in."],
  [
    "I'm going to have to",
    ["learn", "swot", "look"],
    "swot",
    "up on what all the road signs mean before my driving test.",
  ],
];
const multipleChoice: [string, string[], string][] = [
  [
    "I'm in a real ___ and I just don't know what to do.",
    ["A dilemma", "B paradox", "C query", "D hunch"],
    "A",
  ],
  [
    "They're staying in rented accommodation for the time ___.",
    ["A going", "B making", "C doing", "D being"],
    "D",
  ],
  [
    "Is it really the first time ___ first class?",
    ["A you ever fly", "B you're ever flying", "C you've ever flown", "D you've ever been flying"],
    "C",
  ],
  [
    "___ getting a pet tarantula?",
    [
      "A Does Claire really think of",
      "B Is Claire really thinking of",
      "C Has Claire really thought that",
      "D Has Claire really been thinking that",
    ],
    "B",
  ],
  [
    "___ Alan for hours but he just doesn't answer his mobile.",
    ["A I call", "B I'm calling", "C I've called", "D I've been calling"],
    "D",
  ],
  [
    "Looking at your CV, I ___ you used to live in Australia.",
    ["A gather", "B do gather", "C am gathering", "D have gathered"],
    "A",
  ],
  [
    "I ___ it's going to snow tonight, don't you?",
    ["A speculate", "B reflect", "C reckon", "D ponder"],
    "C",
  ],
  [
    "'Have you finished with the paper yet?' 'I've ___ started reading it!'",
    ["A even", "B just", "C still", "D already"],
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

export function Review1() {
  return (
    <article className="c1-overview c1-u2-practice c1-review" id="c1-r1">
      <h2>Review 1 · Units 1 and 2</h2>
      <WorkbookExercise
        edition="c1-c2"
        unit="r1"
        letter="A"
        instruction="Use the word given in capitals to form a word that fits in the space. (1 mark per answer)"
      >
        {(state) => (
          <div className="c1-review-passage">
            Students learning English as a second language are sometimes given a word by their
            teacher and asked to give an (1){" "}
            <AnswerField state={state} item={1} id="1" answers={["explanation"]} />{" "}
            <strong>(EXPLAIN)</strong> as to what that word means; in other words, to provide a (2){" "}
            <AnswerField state={state} item={2} id="2" answers={["definition"]} />{" "}
            <strong>(DEFINE)</strong>. The (3){" "}
            <AnswerField state={state} item={3} id="3" answers={["assumption"]} />{" "}
            <strong>(ASSUME)</strong> is that if you know a word, you can define it. (4){" "}
            <AnswerField state={state} item={4} id="4" answers={["logically"]} />{" "}
            <strong>(LOGIC)</strong>, that might make sense, but in reality it is not always (5){" "}
            <AnswerField state={state} item={5} id="5" answers={["reasonable"]} />{" "}
            <strong>(REASON)</strong> to assume that. There are words and phrases that even native
            speakers use in conversation without much (6){" "}
            <AnswerField state={state} item={6} id="6" answers={["thought"]} />{" "}
            <strong>(THINK)</strong> which can lead to (7){" "}
            <AnswerField state={state} item={7} id="7" answers={["confusion"]} />{" "}
            <strong>(CONFUSE)</strong> when you ask a native speaker to define them. Take the (8){" "}
            <AnswerField state={state} item={8} id="8" answers={["concept"]} />{" "}
            <strong>(CONCEIVE)</strong> of ‘zeitgeist’, for example, which has entered English from
            German. It’s (9) <AnswerField state={state} item={9} id="9" answers={["undoubtedly"]} />{" "}
            <strong>(DOUBT)</strong> much easier to use than it is to define. With a word like
            ‘zeitgeist’, it may be more (10){" "}
            <AnswerField state={state} item={10} id="10" answers={["sensible"]} />{" "}
            <strong>(SENSE)</strong> to test the student’s understanding in ways other than asking
            them to define it.
          </div>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r1"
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
        unit="r1"
        letter="C"
        instruction="Write one word in each gap. (1 mark per answer)"
      >
        {(state) => (
          <ol start={19} className="d1-workbook-list">
            {[
              "You really have to have your ___ about you when driving through Birmingham.",
              "It's a typical example of not being able to see the ___ for the trees.",
              "Bill Denver? That name rings a ___.",
              "Don't let success go to your ___ whatever you do!",
              "We were kept completely in the ___ about what was going on – they didn't tell us anything!",
              "Am I going round the ___ or did you just ask me to marry you?",
              "He'll never win the court case. My solicitor says he doesn't have a ___ to stand on.",
              "Dawn's a bit slow on the ___ sometimes, so maybe she didn't realise you were suggesting she gave you a job.",
            ].map((prompt, i) => (
              <li key={prompt}>
                {prompt.split("___").map((part, j) => (
                  <span key={j}>
                    {part}
                    {j < prompt.split("___").length - 1 && (
                      <AnswerField
                        state={state}
                        item={i + 19}
                        id={String(i + 1)}
                        answers={[words[i]]}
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
        unit="r1"
        letter="D"
        instruction="Circle the correct word. (1 mark per answer)"
      >
        {(state) => (
          <ol start={27} className="d1-workbook-list">
            {circle.map(([before, options, answer, after], i) => {
              const value = state.answers[String(i + 1)] ?? "";
              return (
                <li key={before}>
                  <span>{before} </span>
                  {options.map((option, j) => (
                    <label className="d1-word-choice" key={option}>
                      {j > 0 && <span aria-hidden="true"> / </span>}
                      <input
                        type="radio"
                        name={`r1d${i}`}
                        value={option}
                        checked={value === option}
                        onChange={() => state.update(String(i + 1), option)}
                      />
                      <span
                        data-result={
                          state.feedbackVisible && value === option
                            ? value === answer
                              ? "correct"
                              : "incorrect"
                            : undefined
                        }
                      >
                        <strong>{option}</strong>
                      </span>
                    </label>
                  ))}
                  <span> {after}</span>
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
      <WorkbookExercise
        edition="c1-c2"
        unit="r1"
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
                            name={`r1e${i}`}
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
