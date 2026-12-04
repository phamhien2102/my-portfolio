"use client";

import {
  WorkbookExercise,
  AnswerField,
  AnswerFeedback,
  answerResult,
} from "../destination/workbook-exercise";
import "./course.css";

const bank = [
  "compensation",
  "debit",
  "deposit",
  "dividend",
  "mortgage",
  "overdraft",
  "payment",
  "pension",
  "sum",
];

const gapWords: [string, string[]][] = [
  ["It'll take me 25 years to pay off the ___. Then the house will be mine!", ["mortgage"]],
  [
    "We pay all our bills by direct ___, so we don't have to spend hours in long queues.",
    ["debit"],
  ],
  [
    "We're paying for the car in instalments. In fact, we made the first down ___ yesterday.",
    ["payment"],
  ],
  [
    "When the insurance policy matures, you can either have a one-off lump ___ payment, or receive a certain amount per month for ten years.",
    ["sum"],
  ],
  [
    "My grandfather used to be in the army, so he gets a small serviceman's ___ every month.",
    ["pension"],
  ],
  [
    "I never seem to have any money left in the last week of the month. Maybe I should arrange a/an ___ with the bank.",
    ["overdraft"],
  ],
  ["We ask that you pay a 10% ___ now, and the balance on receipt of the goods.", ["deposit"]],
  ["The judge awarded Mrs Thompson £300,000 ___ for unfair dismissal.", ["compensation"]],
];

const transformations: [string, string][] = [
  [
    "You're asking for trouble by arguing with the boss so aggressively like that.\n**ice**\nYou're ___ by arguing with the boss so aggressively like that.",
    "skating on thin ice",
  ],
  [
    "Are you saying Dan gets angry easily, Fiona?\n**short**\nAre you saying Dan ___ , Fiona?",
    "has a short temper|has got a short temper|has a short fuse|has got a short fuse",
  ],
  [
    "There's no doubt shopping around is a good idea.\n**pays**\nThere's no doubt ___ around.",
    "it pays to shop",
  ],
  [
    "I'd prefer to get value for money by staying at the theme park all day.\n**worth**\nI'd rather I ___ by staying at the theme park all day.",
    "got my money's worth",
  ],
  [
    "I think Dad's worried about a lot of things at the moment.\n**mind**\nI think Dad ___ at the moment.",
    "has a lot on his mind|has got a lot on his mind|has a lot of things on his mind|has got a lot of things on his mind",
  ],
  [
    "Why didn't you search everywhere for your wallet? Then you might have found it.\n**low**\nIf ___ for your wallet, you might have found it.",
    "you had searched high and low",
  ],
  [
    "I can't cope at all with my new job, and that bothers me.\n**depth**\nI wish ___ my new job.",
    "I wasn't out of my depth in|I wasn't out of my depth with|I weren't out of my depth in|I weren't out of my depth with",
  ],
  [
    "Jane was the unlucky one so she had to tell Ed he was losing his company car.\n**straw**\nIf Jane ___ , she wouldn't have had to tell Ed he was losing his company car.",
    "hadn't drawn the short straw",
  ],
];

const circle: [string, string[], string, string][] = [
  [
    "If we all",
    ["collect", "club", "group"],
    "club",
    "together, we should be able to afford something special.",
  ],
  [
    "You'll need to",
    ["drum", "beat", "bang"],
    "drum",
    "up a lot more support before the council listens to you.",
  ],
  [
    "Reggie's",
    ["watched", "timed", "clocked"],
    "clocked",
    "up over 3,000 hours' flying time already.",
  ],
  [
    "My debts are",
    ["mounting", "climbing", "getting"],
    "mounting",
    "up and I'm not bringing enough money in. It's worrying!",
  ],
  [
    "Let's",
    ["shape", "size", "lengthen"],
    "size",
    "the situation up very carefully before making any important decisions.",
  ],
  [
    "I know it sounds a lot, but if you",
    ["break", "knock", "hit"],
    "break",
    "it down into an amount per month, it's actually not that much.",
  ],
  [
    "I will lend you the money, but you have to",
    ["give", "pay", "hand"],
    "pay",
    "me back by the end of the week.",
  ],
  [
    "Hundreds of British people have been",
    ["buying", "spending", "purchasing"],
    "buying",
    "up land all over western Crete.",
  ],
];

const multipleChoice: [string, string[], string][] = [
  [
    "It's high time ___ up to your responsibilities as a parent.",
    ["A to face", "B you face", "C you faced", "D you have faced"],
    "C",
  ],
  [
    "I'd rather you ___ anything for tonight, but I suppose it's too late to change things now.",
    ["A not arrange", "B don't arrange", "C didn't arrange", "D hadn't arranged"],
    "D",
  ],
  [
    "Do you wish ___ a formal complaint?",
    ["A to make", "B making", "C you made", "D you to make"],
    "A",
  ],
  [
    "If only people in our grandparents' generation ___ the opportunities that we take for granted nowadays.",
    ["A could have", "B could have had", "C would have had", "D have had"],
    "B",
  ],
  [
    "Joan definitely wishes she ___ to do all the housework.",
    ["A doesn't have", "B didn't have", "C wouldn't have", "D hadn't"],
    "B",
  ],
  [
    "___ any heavier, we'd never have made it on time.",
    ["A Were the traffic", "B Had the traffic been", "C Should the traffic be", "D Be the traffic"],
    "B",
  ],
  [
    "I'd never kill an animal unless it ___ me first.",
    ["A has attacked", "B will attack", "C attacks", "D attacked"],
    "D",
  ],
  [
    "Imagine the Internet ___ created. Our lives would be so different, don't you think?",
    ["A wasn't", "B hadn't been", "C to not be", "D to not have been"],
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

export function Review7() {
  return (
    <article className="c1-overview c1-u2-practice c1-review" id="c1-r7">
      <WorkbookExercise
        edition="c1-c2"
        unit="r7"
        letter="A"
        instruction="Use the word given in capitals to form a word that fits in the space. (1 mark per answer)"
      >
        {(state) => (
          <div className="c1-review-passage">
            A recent government report (1){" "}
            <AnswerField state={state} item={1} id="1" answers={["highlights", "highlighted"]} />{" "}
            <strong>(HIGH)</strong> the (2){" "}
            <AnswerField state={state} item={2} id="2" answers={["extent"]} />{" "}
            <strong>(EXTEND)</strong> to which credit card debt is spiralling. Blame is (3){" "}
            <AnswerField state={state} item={3} id="3" answers={["apportioned"]} />{" "}
            <strong>(PORTION)</strong> solely to the credit card companies, who, the report claims,
            will go to any (4) <AnswerField state={state} item={4} id="4" answers={["lengths"]} />{" "}
            <strong>(LONG)</strong> to attract new customers. (5){" "}
            <AnswerField state={state} item={5} id="5" answers={["Additionally"]} />{" "}
            <strong>(ADD)</strong>, according to the report, they are responsible for encouraging
            existing customers to borrow more by raising their monthly limit. Certainly a recent
            advertising campaign by a major credit card company – which has since been (6){" "}
            <AnswerField state={state} item={6} id="6" answers={["withdrawn"]} />{" "}
            <strong>(DRAW)</strong> – seems to bear these findings out.
            <br />
            <br />
            However, while the responsibility of the credit card companies is not (7){" "}
            <AnswerField state={state} item={7} id="7" answers={["inconsiderable"]} />{" "}
            <strong>(CONSIDER)</strong>, it is, in my opinion, unfair to lay all the blame on their
            shoulders. The (8) <AnswerField state={state} item={8} id="8" answers={["majority"]} />{" "}
            <strong>(MAJOR)</strong> of credit card users are able to make their (9){" "}
            <AnswerField state={state} item={9} id="9" answers={["payments", "repayments"]} />{" "}
            <strong>(PAY)</strong> on time without difficulty. There will always be a (10){" "}
            <AnswerField state={state} item={10} id="10" answers={["minority"]} />{" "}
            <strong>(MINOR)</strong> of people in our society who are financially irresponsible. If
            they run up huge debts, is it really the credit card company&apos;s fault?
          </div>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r7"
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
        unit="r7"
        letter="C"
        instruction="Write a word from the box in each gap. There is one word you will not use. (1 mark per answer)"
      >
        {(state) => (
          <>
            <ul className="c1-u2-bank">
              {bank.map((word) => (
                <li key={word}>{word}</li>
              ))}
            </ul>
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
          </>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r7"
        letter="D"
        instruction="Circle the correct word. (1 mark per answer)"
      >
        {(state) => (
          <ol start={27} className="d1-workbook-list">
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
                        name={`r7d${i}`}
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
        unit="r7"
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
                            name={`r7e${i}`}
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
