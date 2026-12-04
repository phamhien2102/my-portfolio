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
    "Alex was",
    ["far and away", "considerably"],
    "considerably",
    "more successful at school than his twin brother.",
  ],
  ["It's", ["nothing", "nowhere"], "nothing", "like as hot today as it was yesterday."],
  ["The last show was nowhere", ["near", "close"], "near", "as good as this one."],
  ["You'll have to work", ["hard", "hardly"], "hard", "if you're to pass the exam next month."],
  ["I thought the concert was", ["quite", "a good deal"], "quite", "extraordinary."],
  ["The quicker you work,", ["so", "the"], "the", "sooner you'll finish."],
  [
    "We found a sick bird and nursed it back to health before setting it",
    ["free", "freely"],
    "free",
    "in the park.",
  ],
  [
    "The ice-skaters' performance was",
    ["absolutely", "very"],
    "absolutely",
    "perfect and the judges gave them full marks.",
  ],
];

const transformations: [string, string][] = [
  [
    "There is no truth behind these accusations in the press and I shall be consulting my lawyers.\n**foundation**\nThese accusations in the press ___ and I shall be consulting my lawyers.",
    "have no foundation|are without foundation",
  ],
  [
    "You need to watch Lauren closely to make sure she does her work properly.\n**sharp**\nYou need to ___ Lauren to make sure she does her work properly.",
    "keep a sharp eye on",
  ],
  [
    "It only took us a few days to get to Milan.\n**matter**\nWe got to Milan ___ days.",
    "in a matter of",
  ],
  [
    "Daniel didn't get the job because he was considerably less experienced than Hannah.\n**deal**\nHannah got the job because she had ___ Daniel.",
    "a great deal more experience than|a good deal more experience than",
  ],
  [
    "The accusation was that the Prime Minister made his statement less forceful because of public opinion.\n**watering**\nThe Prime Minister was accused ___ because of public opinion.",
    "of watering his statement down|of watering down his statement",
  ],
  [
    "The council's decision will mean that the bypass can now be built.\n**smooth**\nThe council's decision will ___ the bypass to be built.",
    "smooth the way for",
  ],
  [
    "Wilson has so much talent that a number of different clubs are interested in him.\n**so**\nWilson ___ player that a number of different clubs are interested in him.",
    "is so talented a",
  ],
  [
    "The new theatre is extremely ugly and spoils the view of the village.\n**blot**\nThe new theatre is ___ and spoils the view of the village.",
    "a blot on the landscape",
  ],
];

const gapWords: [string, string[]][] = [
  ["Please make ___ at home while I get us some drinks.", ["yourself", "yourselves"]],
  ["If you want tickets to the game, you'll have to be quick ___ the mark.", ["off"]],
  ["Don't worry. I'll support you, no ___ what.", ["matter"]],
  ["The Home Secretary promised to be tough ___ crime.", ["on"]],
  ["The waiter told us that dessert was ___ the house, which was nice.", ["on"]],
  [
    "The hotel looked good from the outside, but we soon realised it was just ___ dressing.",
    ["window"],
  ],
  ["The music coming from next door is driving me ___ the bend!", ["round"]],
  [
    "Whether Carol is a good cook or not is a matter of ___. Personally, I wasn't impressed.",
    ["opinion"],
  ],
];

const multipleChoice: [string, string[], string][] = [
  [
    "It was ___ from the most comfortable flight I've ever been on.",
    ["A far", "B further", "C away", "D way"],
    "A",
  ],
  [
    "This fabric has the ___ of silk but it's very cheap.",
    ["A stroke", "B substance", "C friction", "D texture"],
    "D",
  ],
  [
    "This winter wasn't ___ as difficult as last winter.",
    ["A almost", "B closely", "C nearly", "D just"],
    "C",
  ],
  [
    "The gym instructor told us to spread ___ so that we'd have enough room to do the exercises.",
    ["A over", "B round", "C out", "D off"],
    "C",
  ],
  [
    "Reports are coming in that a flood has hit a heavily ___ area in the south of India.",
    ["A crowded", "B personalised", "C peopled", "D populated"],
    "D",
  ],
  [
    "The couple were finally ___ by the landlord after not paying rent for six months.",
    ["A demolished", "B evicted", "C rejected", "D evacuated"],
    "B",
  ],
  [
    "It was getting ___ dark so we decided to head for home.",
    ["A utterly", "B absolutely", "C totally", "D fairly"],
    "D",
  ],
  [
    "You'll have to ___ your jacket quite hard to get the grass stain off it.",
    ["A polish", "B scrub", "C pat", "D crush"],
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

export function Review8() {
  return (
    <article className="c1-overview c1-u2-practice c1-review" id="c1-r8">
      <WorkbookExercise
        edition="c1-c2"
        unit="r8"
        letter="A"
        instruction="Use the word given in capitals to form a word that fits in the space. (1 mark per answer)"
      >
        {(state) => (
          <div className="c1-review-passage">
            <strong>Taking your house with you</strong>
            <br />
            <br />
            For most of us, our (1){" "}
            <AnswerField state={state} item={1} id="1" answers={["residence"]} />{" "}
            <strong>(RESIDE)</strong> is a permanent structure. Whether a flat or a mansion, our (2){" "}
            <AnswerField state={state} item={2} id="2" answers={["surroundings"]} />{" "}
            <strong>(ROUND)</strong> are not built to move. For those who prefer a mobile lifestyle,
            but want more (3) <AnswerField state={state} item={3} id="3" answers={["solidity"]} />{" "}
            <strong>(SOLID)</strong> than a tent can offer, there is an intriguing (4){" "}
            <AnswerField state={state} item={4} id="4" answers={["architectural"]} />{" "}
            <strong>(ARCHITECT)</strong> solution: the shipping container.
            <br />
            <br />
            Shipping containers are large metal boxes that (5){" "}
            <AnswerField state={state} item={5} id="5" answers={["manufacturers"]} />{" "}
            <strong>(MANUFACTURE)</strong> use for transporting goods by ship. One of these
            containers can form the basis of a surprisingly (6){" "}
            <AnswerField state={state} item={6} id="6" answers={["spacious"]} />{" "}
            <strong>(SPACE)</strong> dwelling, and one which can be easily shipped to different
            parts of the world. It&apos;s easy to design the inside: wooden panels can be used to
            create separate areas and to make (7){" "}
            <AnswerField state={state} item={7} id="7" answers={["shelves", "shelving"]} />{" "}
            <strong>(SHELF)</strong>. More difficult is creating the (8){" "}
            <AnswerField state={state} item={8} id="8" answers={["infrastructure"]} />{" "}
            <strong>(STRUCTURE)</strong> that all homes need to make them (9){" "}
            <AnswerField state={state} item={9} id="9" answers={["habitable", "inhabitable"]} />{" "}
            <strong>(INHABIT)</strong>: connections to electricity and water. As long as your
            container isn&apos;t too far away from a (10){" "}
            <AnswerField state={state} item={10} id="10" answers={["residential"]} />{" "}
            <strong>(RESIDE)</strong> area, and as long as you are prepared to adapt to local
            conditions, it may well be possible to connect to local supplies. When you decide to
            move, simply pack up and arrange for your house to be delivered to your destination!
          </div>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r8"
        letter="B"
        instruction="Circle the correct word or phrase. (1 mark per answer)"
      >
        {(state) => (
          <ol start={11} className="d1-workbook-list">
            {circle.map(([before, options, answer, after], i) => {
              const value = state.answers[String(i + 1)] ?? "";
              return (
                <li key={before + after}>
                  <span>{before} </span>
                  {options.map((option, j) => (
                    <label className="d1-word-choice" key={option}>
                      {j > 0 && <span aria-hidden="true"> / </span>}
                      <input
                        type="radio"
                        name={`r8b${i}`}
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
        unit="r8"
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
        unit="r8"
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
        unit="r8"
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
                            name={`r8e${i}`}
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
