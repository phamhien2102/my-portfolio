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
    "Don't you think we should decorate the living room soon?\n**up**\nIsn't it about time ___ the living room?",
    "we did up",
  ],
  [
    "Why should I offer you advice if you won't listen?\n**use**\nWhat's ___ you advice if you won't listen?",
    "the use of me offering|the use of my offering",
  ],
  [
    "Being in prison seems to have changed Kevin's behaviour for the better.\n**leaf**\nKevin has ___ he got out of prison.",
    "turned over a new leaf since",
  ],
  [
    "Don't complain about it to me because it won't make any difference.\n**good**\nIt's ___ it because it won't make any difference.",
    "no good complaining to me about",
  ],
  [
    "You only have a short time to do this work, so don't waste time.\n**clock**\nYou are ___, so don't waste time.",
    "working against the clock",
  ],
  [
    "When her dream of meeting Kylie came true after so long, Carol couldn't believe it.\n**reality**\nCarol couldn't believe it when her dream of meeting Kylie ___ after so long.",
    "became a reality",
  ],
  [
    "I often think that Sean is actually his twin brother, Michael.\n**mix**\nI often ___ his twin brother, Michael.",
    "mix Sean up with|mix up Sean with",
  ],
  [
    "Would you like to do what the Prime Minister does?\n**places**\nWould you like to ___ the Prime Minister?",
    "change places with|swap places with|trade places with",
  ],
];
const gapWords: [string, string[]][] = [
  ["Johnson was ___ the lead until the final bend, where he fell off his bike.", ["in"]],
  [
    "I'm afraid our Conference Room is ___ use at the moment, but I'll call you when it's free.",
    ["in"],
  ],
  ["The Internet provides access ___ an incredible amount of information.", ["to"]],
  [
    "Dr Fisher told us that Grandad's health had changed ___ the better, so we could see him.",
    ["for"],
  ],
  [
    "The manager announced that the meeting had been postponed and would be held ___ a later date.",
    ["at"],
  ],
  ["Don't believe everything you read ___ the Web.", ["on"]],
  ["I don't think Nikki would've hurt your feelings ___ purpose.", ["on"]],
  ["The champion has been ___ very good form recently, so he should win this match.", ["in", "on"]],
];
const circle: [string, string[], string, string][] = [
  ["When I", ["saw", "was seeing"], "saw", "Marty, he was chatting to someone outside the bank."],
  [
    "Jason wasn't interested in the film because he",
    ["already saw", "had already seen"],
    "had already seen",
    "it.",
  ],
  [
    "I was shocked because it was the first time I",
    ["heard", "had heard"],
    "had heard",
    "Alec use such bad language.",
  ],
  [
    "In his younger days, my grandfather",
    ["would", "used to"],
    "used to",
    "be a pretty good tennis player.",
  ],
  ["I", ["was", "have been"], "was", "really pleased when my little brother was born."],
  [
    "Tim",
    ["was always getting", "had always got"],
    "was always getting",
    "into fights at school when he was a kid.",
  ],
  [
    "The dog",
    ["played", "had been playing"],
    "had been playing",
    "in the mud, so he was absolutely filthy.",
  ],
  [
    "A week into our camping holiday, we",
    ["were used to cooking", "used to cook"],
    "were used to cooking",
    "in the open air.",
  ],
];
const multipleChoice: [string, string[], string][] = [
  [
    "When Josh phoned, he sounded like he ___ quite a shock.",
    ["A had", "B had had", "C had been having", "D would have"],
    "B",
  ],
  [
    "Just as you arrived, I ___ ready to go out.",
    ["A have got", "B would get", "C have been getting", "D was getting"],
    "D",
  ],
  [
    "The computer has had an enormous ___ on the way we work.",
    ["A impression", "B influence", "C change", "D alteration"],
    "B",
  ],
  [
    "It might sound strange, but dinner yesterday was the first time I ___ octopus.",
    ["A was eating", "B have eaten", "C have been eating", "D had eaten"],
    "D",
  ],
  [
    "Make sure you ___ up the data on your computer, because you might get a virus.",
    ["A back", "B copy", "C store", "D save"],
    "A",
  ],
  [
    "The Minister was accused of ___ the truth.",
    ["A distorting", "B revising", "C reforming", "D shifting"],
    "A",
  ],
  [
    "That new painting looks a bit out of ___ in our living room, don't you think?",
    ["A room", "B space", "C place", "D spot"],
    "C",
  ],
  [
    "I woke up late for my interview because I ___ about it all night and didn't get much sleep.",
    ["A worried", "B have been worrying", "C had been worrying", "D had worried"],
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

export function Review2() {
  return (
    <article className="c1-overview c1-u2-practice c1-review" id="c1-r2">
      <h2>Review 2 · Units 3 and 4</h2>
      <WorkbookExercise
        edition="c1-c2"
        unit="r2"
        letter="A"
        instruction="Use the word given in capitals to form a word that fits in the space. (1 mark per answer)"
      >
        {(state) => (
          <div className="c1-review-passage">
            <strong>Sir Clive Sinclair</strong>
            <br />
            <br />
            Born in 1940, UK businessman Sir Clive Sinclair has an (1){" "}
            <AnswerField state={state} item={1} id="1" answers={["enduring"]} />{" "}
            <strong>(ENDURE)</strong> place in the minds of British people for two reasons. First,
            he was the man who (2){" "}
            <AnswerField state={state} item={2} id="2" answers={["revolutionised"]} />{" "}
            <strong>(REVOLT)</strong> home computing with the ZX series of computers, and secondly,
            he was the man whose (3){" "}
            <AnswerField state={state} item={3} id="3" answers={["alternative"]} />{" "}
            <strong>(ALTER)</strong> to the car, the C5, failed spectacularly to capture the public
            imagination.
            <br />
            <br />
            Sinclair&apos;s products, the ZX81 and its successful (4){" "}
            <AnswerField state={state} item={4} id="4" answers={["replacement"]} />{" "}
            <strong>(PLACE)</strong>, the ZX Spectrum, were small, affordable computers that sold in
            huge numbers in the early 1980s. Despite limited (5){" "}
            <AnswerField state={state} item={5} id="5" answers={["capability", "capabilities"]} />{" "}
            <strong>(CAPABLE)</strong>, they allowed people to play computer games in their own home
            for the first time, and even introduced people to the word (6){" "}
            <AnswerField state={state} item={6} id="6" answers={["processor"]} />{" "}
            <strong>(PROCESS)</strong>.
            <br />
            <br />
            The C5, a one-person vehicle that ran on (7){" "}
            <AnswerField state={state} item={7} id="7" answers={["electricity"]} />{" "}
            <strong>(ELECTRIC)</strong>, was produced in 1984 and was Sinclair&apos;s attempt to (8){" "}
            <AnswerField state={state} item={8} id="8" answers={["modernise"]} />{" "}
            <strong>(MODERN)</strong> transport. However, it was (9){" "}
            <AnswerField state={state} item={9} id="9" answers={["persistently"]} />{" "}
            <strong>(PERSIST)</strong> criticised in the press for being unsafe and impractical in
            the British climate and production of the C5 was (10){" "}
            <AnswerField state={state} item={10} id="10" answers={["discontinued"]} />{" "}
            <strong>(CONTINUE)</strong> in August, 1985.
          </div>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r2"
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
                        name={`r2b${i}`}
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
        unit="r2"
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
        unit="r2"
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
        unit="r2"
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
                            name={`r2e${i}`}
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
