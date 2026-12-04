"use client";

import {
  WorkbookExercise,
  AnswerField,
  AnswerFeedback,
  answerResult,
  matchesAnswer,
} from "../destination/workbook-exercise";
import "./course.css";

const transformations: [string, string][] = [
  [
    "That medicine was very effective and I started to feel better immediately.\n**magic**\nThat medicine ___ and I started to feel better immediately.",
    "worked like magic",
  ],
  [
    "The day started really well when we heard that Bob had been given his own TV series.\n**flying**\nThe day ___ when we heard that Bob had been given his own TV series.",
    "got off to a flying start",
  ],
  [
    "I do like this job, but I sometimes wonder if I've chosen the right career path.\n**again**\nI do like this job, but ___ I wonder if I've chosen the right career path.",
    "every now and again|now and again",
  ],
  [
    "The headmaster was determined to stop all bullying at the school.\n**end**\nThe headmaster was determined to ___ to all bullying at the school.",
    "put an end|bring an end",
  ],
  [
    "No one nowadays believes in witches, do they?\n**age**\nNo one ___ believes in witches, do they?",
    "in this day and age",
  ],
  [
    "We were just about to leave for the airport when we heard all planes had been grounded.\n**point**\nWe were ___ for the airport when we heard all planes had been grounded.",
    "just on the point of leaving|on the point of leaving",
  ],
  [
    "I'll just finish this e-mail and then I'll be with you.\n**second**\nIt ___ finish this e-mail and then I'll be with you.",
    "will take me a second to|will only take me a second to|will just take me a second to",
  ],
  [
    "Ralph would hand in his resignation immediately if he could find a better job.\n**hat**\nRalph would hand in his resignation ___ if he could find a better job.",
    "at the drop of a hat",
  ],
];

const gapWords: [string, string[]][] = [
  ["Are you really snowed ___ with work at the moment?", ["under"]],
  ["Could you lend me five euros to tide me ___ until I get my pocket money?", ["over"]],
  ["Something's cropped ___ so I'm afraid we'll have to postpone the meeting.", ["up"]],
  ["We'd better not take ___ any more staff until sales increase.", ["on"]],
  ["I can easily while the whole afternoon ___ reading a good book.", ["away"]],
  ["What time does Jenny usually knock ___ from work?", ["off"]],
  [
    "The Prime Minister is determined to press ___ with the changes despite concerns from his own MPs.",
    ["ahead", "on"],
  ],
  ["Over 3,000 workers were laid ___ when the company moved its factory abroad.", ["off"]],
];

const corrections: {
  before: string;
  bold: string;
  after: string;
  answers: string[];
}[] = [
  {
    before: "This time next week ",
    bold: "I'll laze",
    after: " around at home.",
    answers: ["I'll be lazing"],
  },
  {
    before: "Do you think ",
    bold: "you'll have got",
    after: " the computer set up by the time I arrive?",
    answers: ["✓", "✔", "tick"],
  },
  {
    before: "",
    bold: "Will I get",
    after: " something for dinner when I go to the shop, Angie?",
    answers: ["Shall I get", "Should I get", "Shall I", "Should I"],
  },
  {
    before: "Sandy won't know which university she's going to until ",
    bold: "she'll get",
    after: " her exam results.",
    answers: ["she gets", "she's got", "she has got"],
  },
  {
    before: "Watch out! That ",
    bold: "car's reversing",
    after: "!",
    answers: ["✓", "✔", "tick"],
  },
  {
    before: "When I grow up, ",
    bold: "I'm being",
    after: " a pop star!",
    answers: ["I'm going to be", "I am going to be"],
  },
  {
    before: "Once we get your blood test results, ",
    bold: "we decide",
    after: " on the best course of action.",
    answers: ["we'll decide", "we will decide"],
  },
  {
    before: "",
    bold: "We do change",
    after: " trains at Birmingham tomorrow, actually.",
    answers: ["✓", "✔", "tick"],
  },
];

const multipleChoice: [string, string[], string][] = [
  [
    "At the end of the month, Sarah ___ in government for exactly 40 years.",
    ["A is working", "B will work", "C will be working", "D will have been working"],
    "D",
  ],
  [
    "The film is ___ released at the end of next year.",
    ["A on the verge of being", "B on the point of being", "C due to be", "D about to be"],
    "C",
  ],
  [
    "We'd just been informed that Nick ___ the new Managing Director.",
    ["A was to be", "B was being", "C is going to be", "D will be"],
    "A",
  ],
  [
    "'Would you pick the kids up from school this afternoon?' 'No, I'm afraid I ___.'",
    ["A wouldn't", "B can't", "C shan't", "D don't"],
    "B",
  ],
  [
    "Toby's extremely ___; he turns up every day at nine o'clock on the dot.",
    ["A temporary", "B long-standing", "C punctual", "D subsequent"],
    "C",
  ],
  [
    "Have you considered applying for a job with the ___ service?",
    ["A civil", "B civic", "C national", "D governmental"],
    "A",
  ],
  [
    "Too many people work in the public ___ in this country, in my opinion.",
    ["A division", "B zone", "C area", "D sector"],
    "D",
  ],
  [
    "Most teenagers go through a rebellious ___ for a few years but they soon grow out of it.",
    ["A stint", "B span", "C duration", "D phase"],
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

function isTickAnswer(value: string) {
  const normalized = value.trim().toLowerCase();
  return normalized === "✓" || normalized === "✔" || normalized === "tick";
}

export function Review3() {
  return (
    <article className="c1-overview c1-u2-practice c1-u3-practice c1-review" id="c1-r3">
      <WorkbookExercise
        edition="c1-c2"
        unit="r3"
        letter="A"
        instruction="Use the word given in capitals to form a word that fits in the space. (1 mark per answer)"
      >
        {(state) => (
          <div className="c1-review-passage">
            (1) <AnswerField state={state} item={1} id="1" answers={["Workers"]} />{" "}
            <strong>(WORK)</strong> at Shepparton Carpets Ltd voted today to continue with their
            industrial action. Union leader Elaine Watkins issued a statement saying: &apos;Although
            we do not envisage an all-out strike at this stage, everyone at the plant will continue
            to refuse to work (2){" "}
            <AnswerField state={state} item={2} id="2" answers={["overtime"]} />{" "}
            <strong>(TIME)</strong> until this dispute is settled. We urge (3){" "}
            <AnswerField state={state} item={3} id="3" answers={["management", "managers"]} />{" "}
            <strong>(MANAGE)</strong> to reconsider their proposals.&apos; The industrial action,
            which began three weeks ago, has affected (4){" "}
            <AnswerField state={state} item={4} id="4" answers={["productivity", "production"]} />{" "}
            <strong>(PRODUCE)</strong> at the factory. Joe Turner, Managing Director of Shepparton
            Carpets, has, however, refused to bow to union demands. &apos;If Shepparton Carpets
            wants to survive, it has to become more (5){" "}
            <AnswerField state={state} item={5} id="5" answers={["competitive"]} />{" "}
            <strong>(COMPETE)</strong>,&apos; he said. &apos;It is my responsibility as an (6){" "}
            <AnswerField state={state} item={6} id="6" answers={["employer"]} />{" "}
            <strong>(EMPLOY)</strong> of over 500 (7){" "}
            <AnswerField state={state} item={7} id="7" answers={["employees"]} />{" "}
            <strong>(EMPLOY)</strong> to ensure this company continues to make a profit. (8){" "}
            <AnswerField state={state} item={8} id="8" answers={["Periodically"]} />{" "}
            <strong>(PERIOD)</strong>, we have to make changes to improve efficiency. If we
            don&apos;t, we&apos;ll all be out of a job. It may not be pleasant, but it is essential.
            Some of the working practices at the factory are, frankly, (9){" "}
            <AnswerField state={state} item={9} id="9" answers={["antiquated"]} />{" "}
            <strong>(ANTIQUE)</strong> and totally (10){" "}
            <AnswerField state={state} item={10} id="10" answers={["inapplicable"]} />{" "}
            <strong>(APPLY)</strong> to the modern world. I just wish the unions would work with me
            on this, rather than fighting me every step of the way.&apos;
          </div>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r3"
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
        unit="r3"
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
        unit="r3"
        letter="D"
        instruction="If the word or phrase in bold is correct, put a tick. If it is incorrect, rewrite it correctly on the line. (1 mark per answer)"
      >
        {(state) => (
          <ol start={27} className="d1-workbook-list">
            {corrections.map((item, i) => {
              const id = String(i + 1);
              const value = state.answers[id] ?? "";
              const tick = isTickAnswer(value);
              const correct = matchesAnswer(value, item.answers);
              const solutionLabel = item.answers.includes("✓")
                ? "✓"
                : item.answers.filter((answer) => !["✔", "tick"].includes(answer)).join(" / ");
              return (
                <li key={item.bold + item.after}>
                  <span>
                    {item.before}
                    <strong>{item.bold}</strong>
                    {item.after}{" "}
                  </span>
                  <span className="c1-u3-input">
                    <input
                      className="d1-workbook-field"
                      aria-label={`Exercise D, question ${i + 27}`}
                      value={value}
                      autoComplete="off"
                      spellCheck={false}
                      data-result={
                        state.feedbackVisible ? answerResult(true, value, correct) : undefined
                      }
                      onChange={(event) => state.update(id, event.target.value)}
                    />
                    <button
                      type="button"
                      className="c1-u3-tick-button"
                      aria-label={`Enter a tick for exercise D, item ${i + 27}`}
                      aria-pressed={tick}
                      onClick={() => state.update(id, tick ? "" : "✓")}
                    >
                      ✓
                    </button>
                  </span>
                  <AnswerFeedback
                    result={state.feedbackVisible ? answerResult(true, value, correct) : undefined}
                    solution={state.showAnswers ? `Answer: ${solutionLabel}` : undefined}
                  />
                </li>
              );
            })}
          </ol>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r3"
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
                            name={`r3e${i}`}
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
