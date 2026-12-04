"use client";

import {
  WorkbookExercise,
  AnswerField,
  AnswerFeedback,
  answerResult,
} from "../destination/workbook-exercise";
import "./course.css";

const circle: [string, string[], string, string][] = [
  [
    "We wouldn't have had a problem if you",
    ["haven't", "hadn't"],
    "hadn't",
    "mentioned it to Tony.",
  ],
  [
    "If you",
    ["would", "should"],
    "should",
    "happen to bump into James, ask him to call me, would you?",
  ],
  [
    "We should take our tent with us",
    ["in case", "unless"],
    "in case",
    "we can't find rooms to stay in.",
  ],
  ["If you had been more careful, you wouldn't", ["have", "have had"], "have had", "an accident."],
  [
    "If he",
    ["was", "had been"],
    "had been",
    "born two hundred years later, would Mozart have become a pop star?",
  ],
  [
    "",
    ["Unless", "Otherwise"],
    "Unless",
    "we pay the electricity bill soon, they might cut us off.",
  ],
  [
    "It would have been a boring film",
    ["but for", "if not"],
    "but for",
    "the action scenes, which were excellent.",
  ],
  [
    "We'll hire a car when we get there,",
    ["supposing", "providing"],
    "providing",
    "it's not too expensive.",
  ],
];

const transformations: [string, string][] = [
  [
    "The only reason I haven't moved to London yet is the cost.\n**for**\nHad ___ , I would already have moved to London.",
    "it not been for the cost",
  ],
  [
    "What do you think was the reason for the failure?\n**down**\nWhat do you ___ to?",
    "put the failure down|put the reason for the failure down",
  ],
  [
    "Ian was ill yesterday so he didn't go into work.\n**weather**\nIan was ___ yesterday so he didn't go into work.",
    "under the weather",
  ],
  [
    "If the council stopped wasting money, more people might approve of them.\n**to**\nWere ___ money, more people might approve of them.",
    "the council to stop wasting",
  ],
  [
    "The doctor's advice was to just wait and see what happened and the baby would be fine.\n**nature**\nThe doctor said that we should ___ and the baby would be fine.",
    "let nature take its course",
  ],
  [
    "If the English team can work together, they should win.\n**so**\nThe English team should win, ___ work together.",
    "so long as they can",
  ],
  [
    "I made a slight mistake at the beginning, so my whole answer to the maths problem was wrong.\n**slipped**\nMy answer to the maths problem would have been right ___ at the beginning.",
    "if I hadn't slipped up|had I not slipped up",
  ],
  [
    "There's a good chance that Ed will be picked for the team.\n**being**\nEd's ___ for the team are good.",
    "chances of being picked",
  ],
];

const gapWords: [string, string[]][] = [
  ["During your stay, all the hotel's facilities are ___ your disposal.", ["at"]],
  ["Pete gave up smoking ___ dint of a lot of determination and willpower.", ["by"]],
  ["___ the risk of appearing rude, Minister, would you please answer the question?", ["At", "at"]],
  ["I don't have a watch, but ___ a guess I would say it was about eleven o'clock.", ["at"]],
  ["John's a very keen fisherman and goes out ___ all weathers.", ["in"]],
  [
    "I realised I didn't have any money on me, but ___ luck would have it I wasn't far from the bank.",
    ["as"],
  ],
  [
    "I did a lot of research before the job interview because I didn't want to leave anything ___ chance.",
    ["to"],
  ],
  ["Dad's not much of a gambler, but he does occasionally bet ___ a football match.", ["on"]],
];

const multipleChoice: [string, string[], string][] = [
  [
    "The new regulations have ___ up a number of problems for the company.",
    ["A come", "B thrown", "C got", "D moved"],
    "B",
  ],
  [
    "We ___ on the beach now if we hadn't missed the plane.",
    ["A might have lain", "B would lie", "C could be lying", "D would have lain"],
    "C",
  ],
  [
    "I admit breaking the window, but it wasn't ___.",
    ["A instrumental", "B purposeful", "C deliberate", "D desirable"],
    "C",
  ],
  [
    "Ian Mills won the election ___ all the odds.",
    ["A despite", "B without", "C against", "D below"],
    "C",
  ],
  [
    "We're saving for our holiday, so we're ___ back on luxuries this month.",
    ["A dropping", "B moving", "C giving", "D cutting"],
    "D",
  ],
  [
    "It would have been a great journey, ___ we not got lost along the way.",
    ["A had", "B would", "C should", "D might"],
    "A",
  ],
  [
    "Nobody wanted to tell Richard he wasn't invited, but I drew the short ___ so I had to do it.",
    ["A straw", "B stick", "C pole", "D rod"],
    "A",
  ],
  [
    "Scientists are predicting that the volcano might erupt so people have been ___ from the area.",
    ["A escaped", "B emigrated", "C exported", "D evacuated"],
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

export function Review6() {
  return (
    <article className="c1-overview c1-u2-practice c1-review" id="c1-r6">
      <WorkbookExercise
        edition="c1-c2"
        unit="r6"
        letter="A"
        instruction="Use the word given in capitals to form a word that fits in the space. (1 mark per answer)"
      >
        {(state) => (
          <div className="c1-review-passage">
            <strong>Life in extreme conditions</strong>
            <br />
            <br />
            Until relatively recently, it was thought that extreme heat and cold presented (1){" "}
            <AnswerField state={state} item={1} id="1" answers={["insurmountable"]} />{" "}
            <strong>(MOUNT)</strong> problems to living organisms and that all life existed in a
            narrow range of (2){" "}
            <AnswerField state={state} item={2} id="2" answers={["favourable", "favorable"]} />{" "}
            <strong>(FAVOUR)</strong> temperatures. However, the discovery of extremophiles has
            forced a (3) <AnswerField state={state} item={3} id="3" answers={["reassessment"]} />{" "}
            <strong>(ASSESS)</strong> of that view.
            <br />
            <br />
            Extremophiles are bacteria that survive, and even thrive, in (4){" "}
            <AnswerField state={state} item={4} id="4" answers={["seemingly"]} />{" "}
            <strong>(SEEM)</strong> impossible conditions. (5){" "}
            <AnswerField state={state} item={5} id="5" answers={["Improbable", "improbable"]} />{" "}
            <strong>(PROBABLE)</strong> as it may seem, some exist at temperatures exceeding 80°C in
            geysers and hot springs, while others live in the freezing conditions of the Antarctic
            (6) <AnswerField state={state} item={6} id="6" answers={["wilderness"]} />{" "}
            <strong>(WILD)</strong>. While most species of larger animals are (7){" "}
            <AnswerField state={state} item={7} id="7" answers={["threatened"]} />{" "}
            <strong>(THREAT)</strong> by global warming, even to the point of (8){" "}
            <AnswerField state={state} item={8} id="8" answers={["extinction"]} />{" "}
            <strong>(EXTINCT)</strong>, that kind of (9){" "}
            <AnswerField state={state} item={9} id="9" answers={["ecological"]} />{" "}
            <strong>(ECOLOGY)</strong> change may actually benefit the extremophiles. These (10){" "}
            <AnswerField state={state} item={10} id="10" answers={["mysterious"]} />{" "}
            <strong>(MYSTERY)</strong> organisms may survive long after the human race.
          </div>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r6"
        letter="B"
        instruction="Circle the correct word or phrase. (1 mark per answer)"
      >
        {(state) => (
          <ol start={11} className="d1-workbook-list">
            {circle.map(([before, options, answer, after], i) => {
              const value = state.answers[String(i + 1)] ?? "";
              return (
                <li key={before + after}>
                  {before ? <span>{before} </span> : null}
                  {options.map((option, j) => (
                    <label className="d1-word-choice" key={option}>
                      {j > 0 && <span aria-hidden="true"> / </span>}
                      <input
                        type="radio"
                        name={`r6b${i}`}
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
        unit="r6"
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
        unit="r6"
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
        unit="r6"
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
                            name={`r6e${i}`}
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
