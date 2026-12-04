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
    before: "After a successful career, he retired in 2004, but now he's making a ",
    after: " and he's released a new CD.",
    cue: "COME",
    answers: ["comeback"],
  },
  {
    before: "Mum's fine after her operation, although she's still a little ",
    after: " on her feet.",
    cue: "STEADY",
    answers: ["unsteady"],
  },
  {
    before: "I found her last book of poetry very ",
    after: ".",
    cue: "MOVE",
    answers: ["moving"],
  },
  {
    before: "At the back of the cave, there was a narrow ",
    after: " that seemed to lead further into the mountain.",
    cue: "PASS",
    answers: ["passage"],
  },
  {
    before: "The party has a number of ",
    after: " ideas which should appeal to many undecided voters.",
    cue: "PROGRESS",
    answers: ["progressive"],
  },
  {
    before: "The long-running civil war has ",
    after: " the whole country.",
    cue: "STABLE",
    answers: ["destabilised", "destabilized"],
  },
  {
    before: "Wilkinson went on to become a great athlete, his disability ",
    after: ".",
    cue: "STAND",
    answers: ["notwithstanding"],
  },
  {
    before: "I can't believe you got another ",
    after: " ticket!",
    cue: "SPEED",
    answers: ["speeding"],
  },
];

const circle: [string, string[], string, string][] = [
  [
    "Would you mind just",
    ["taking", "running", "doing"],
    "running",
    "me a bath while I get changed?",
  ],
  [
    "I didn't tell you about the possibility of the trip because I didn't want to",
    ["lift", "raise", "boost"],
    "raise",
    "your hopes.",
  ],
  [
    "The colour of the computer is beside the",
    ["point", "subject", "theme"],
    "point",
    "– I want to know that it's reliable.",
  ],
  [
    "When I got the opportunity to go to China, I",
    ["moved", "jumped", "ran"],
    "jumped",
    "at the chance.",
  ],
  [
    "The lecture was interesting, but I found the argument quite difficult to",
    ["track", "watch", "follow"],
    "follow",
    ".",
  ],
  [
    "I didn't think my plan was going to work, but everything",
    ["fell", "went", "moved"],
    "fell",
    "into place at the right time.",
  ],
  [
    "We were enjoying the barbecue, but the weather started to",
    ["go", "turn", "do"],
    "turn",
    "a little cold so we went inside.",
  ],
  [
    "Millions of children around the world will",
    ["go", "get", "suffer"],
    "go",
    "hungry tonight, and I don't think that's fair.",
  ],
];

const transformations: [string, string][] = [
  [
    "Smith gave the ball to Jones just before the referee blew his whistle.\n**by**\nJones ___ Smith just before the referee blew his whistle.",
    "was given the ball by",
  ],
  [
    "Reports say that police have arrested a number of people since the robbery.\n**reported**\nThere ___ a number of arrests since the robbery.",
    "are reported to have been",
  ],
  [
    "Try to stay level with the other runners at the start of the race.\n**fall**\nTry ___ the other runners at the start of the race.",
    "not to fall behind",
  ],
  [
    "The police have put a barrier around the building to keep people out.\n**cordoned**\nThe building ___ police.",
    "has been cordoned off by",
  ],
  ["A friend of ours fixed our car for us.\n**had**\nWe ___ our car.", "had a friend of ours fix"],
  [
    "The managing director always likes to welcome new employees on their first day.\n**point**\nThe managing director always ___ new employees on their first day.",
    "makes a point of welcoming",
  ],
  [
    "After a slow start, the audience were soon laughing at the comedian's jokes.\n**had**\nAfter a slow start, the comedian ___ at his jokes.",
    "soon had the audience laughing",
  ],
  [
    "I just need to finish this work and then I'll call you.\n**way**\nI just need to ___ and then I'll call you.",
    "get this work out of the way",
  ],
];

const multipleChoice: [string, string[], string][] = [
  [
    "Why don't you have a doctor ___ at your arm if it's hurting you?",
    ["A to look", "B looking", "C look", "D for looking"],
    "C",
  ],
  [
    "I wonder if you could let me know what the ___ fare to Berlin is?",
    ["A round", "B double", "C two-way", "D return"],
    "D",
  ],
  [
    "Mr Parris said he'd like ___ by Monday, if that's possible.",
    [
      "A finished the report",
      "B the report will be finished",
      "C the report finished",
      "D have the report finished",
    ],
    "C",
  ],
  [
    "Ben crept ___ on Lisa and put his hands over her eyes.",
    ["A out", "B round", "C off", "D up"],
    "D",
  ],
  [
    "The company is expected ___ a healthy profit this year.",
    ["A make", "B to make", "C making", "D for making"],
    "B",
  ],
  [
    "Maria was just walking along the road when someone on a motorbike ___ her handbag.",
    ["A clutched", "B clenched", "C grabbed", "D fumbled"],
    "C",
  ],
  [
    "Fred Astaire is one of my favourite dancers and I love the way he seems to ___ across the floor.",
    ["A glide", "B march", "C skid", "D dash"],
    "A",
  ],
  [
    "The new Arts Centre seems to have been ___ construction for quite some time.",
    ["A in", "B under", "C on", "D below"],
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

export function Review4() {
  return (
    <article className="c1-overview c1-u2-practice c1-review" id="c1-r4">
      <WorkbookExercise
        edition="c1-c2"
        unit="r4"
        letter="A"
        instruction="Write one word in each gap. (1 mark per answer)"
      >
        {(state) => (
          <div className="c1-review-passage">
            <strong>The Segway</strong>
            <br />
            <br />
            The Segway HT (Human Transporter) (1){" "}
            <AnswerField state={state} item={1} id="1" answers={["was"]} /> first presented to the
            public in 2001. It is a revolutionary form of transport, which runs (2){" "}
            <AnswerField state={state} item={2} id="2" answers={["on"]} /> electricity and allows
            the rider to balance on a small platform between two wheels. Balance (3){" "}
            <AnswerField state={state} item={3} id="3" answers={["is"]} /> maintained by two
            computers, which monitor the Segway&apos;s (4){" "}
            <AnswerField state={state} item={4} id="4" answers={["every"]} /> move. As the vehicle
            moves off balance, the computers turn the wheels to compensate, (5){" "}
            <AnswerField state={state} item={5} id="5" answers={["in"]} /> this way restoring
            balance. If the rider leans forwards or backwards, the Segway moves in that direction in
            an attempt to steady (6){" "}
            <AnswerField state={state} item={6} id="6" answers={["itself"]} />. If the rider
            continues to lean, the vehicle continues to move at up to 10 mph. Once you are (7){" "}
            <AnswerField state={state} item={7} id="7" answers={["on"]} /> the move, the Segway (8){" "}
            <AnswerField state={state} item={8} id="8" answers={["can"]} /> be steered in the
            direction you want to go using the handlebars. (9){" "}
            <AnswerField state={state} item={9} id="9" answers={["There"]} /> are thought to be a
            number of advantages to the Segway for short, inner-city journeys. It&apos;s a very
            safe, environmentally-friendly means of transport, and a number of organisations, such
            as police forces and postal services, consider (10){" "}
            <AnswerField state={state} item={10} id="10" answers={["it"]} /> to be a possible
            alternative to cars and bicycles.
          </div>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r4"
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
        unit="r4"
        letter="C"
        instruction="Circle the correct word. (1 mark per answer)"
      >
        {(state) => (
          <ol start={19} className="d1-workbook-list">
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
                        name={`r4c${i}`}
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
        unit="r4"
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
        unit="r4"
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
                            name={`r4e${i}`}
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
