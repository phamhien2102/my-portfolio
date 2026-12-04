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
    "The new house is almost finished, so we should be able to move ___ before too long.",
    ["in"],
  ],
  [
    "It wasn't too difficult to find our way through the forest and we only ___ astray once or twice.",
    ["went"],
  ],
  ["My eyes were bothering me so I had ___ checked by an optician.", ["them"]],
  [
    "I'm working today, but I knock ___ at six, so why don't we meet for a coffee then?",
    ["off"],
  ],
  [
    "Being told I'd got into the university I wanted to go to really ___ my day.",
    ["made"],
  ],
  [
    "There was nobody to ask for directions because we were in the ___ of nowhere.",
    ["middle"],
  ],
  ["Sorry I'm late – I was reading and I just lost ___ of time.", ["track"]],
  [
    "People in the 16-24 ___ bracket are usually more comfortable with technology than many older people.",
    ["age"],
  ],
  [
    "There was still another hour of the flight left, so I whiled the time ___ by doing a crossword.",
    ["away"],
  ],
  [
    "The fact that he lost to a six-year-old in the first round of the chess tournament is rather a ___ point with Craig.",
    ["sore"],
  ],
];

const triples: [string, string[]][] = [
  [
    "We will be writing to you in due ___ regarding the matter.\nMy doctor has put me on a ___ of tablets to help with the pain in my knees.\nDuring the ___ of the day, I gradually got more and more short-tempered.",
    ["course"],
  ],
  [
    "We were aiming to raise one million euros for charity, but we ___ short by quite a long way.\nI did a survey online and it said that I ___ into the category of people who should consider a career change.\nJane seemed confident going into the interview, but then she ___ to pieces and made a complete mess of it.",
    ["fell"],
  ],
  [
    "It's important that parents take ___ out of their schedules to sit down and talk to their children.\nIt's not going to be easy to finish the work within the ___ frame we've been given.\nBy the ___ you've finished getting ready, it'll be too late to go!",
    ["time"],
  ],
  [
    "You'll have a ___ persuading your dad to lend you the car.\nIt's a good ___ it's stopped raining or the picnic would be ruined.\nThe situation isn't really ideal, but we'll just have to make the best of a bad ___ .",
    ["job"],
  ],
  [
    "We're going to have to get a ___ on or we won't get to the campsite before nightfall.\nThe police followed the suspected drug dealer's every ___ for months.\nJake's got loads of energy and he seems to be constantly on the ___ .",
    ["move"],
  ],
  [
    "Thanks for the lift home, and if you could just ___ me at the corner, that would be great.\nGail wouldn't tell me what she'd got me for my birthday, but she did ___ a hint that it had something to do with music.\nI can't believe that the coach decided to ___ me from the team after just one bad match.",
    ["drop"],
  ],
];

const wordFormation: {
  before: string;
  after: string;
  cue: string;
  answers: string[];
}[] = [
  {
    before: "Women should be treated just the same as men in the ",
    after: ".",
    cue: "WORK",
    answers: ["workplace"],
  },
  {
    before: "The snow has made the road completely ",
    after: ".",
    cue: "PASS",
    answers: ["impassable"],
  },
  {
    before: "What was ",
    after:
      " in my mind was the question of whether Dave knew about the incident or not.",
    cue: "UP",
    answers: ["uppermost"],
  },
  {
    before:
      "Everyone played well, but the performance of the star striker was absolutely ",
    after: ".",
    cue: "STAND",
    answers: ["outstanding"],
  },
  {
    before:
      "The police were expecting trouble at the football match, but in the end it was fairly ",
    after: ".",
    cue: "EVENT",
    answers: ["uneventful"],
  },
  {
    before: "The company is going through something of a ",
    after: " period at the moment.",
    cue: "TRANSIT",
    answers: ["transitional", "transition"],
  },
  {
    before: "The accident was caused by a ",
    after: " lack of concentration on the part of the driver.",
    cue: "MOMENT",
    answers: ["momentary"],
  },
  {
    before: "Everyone in the office hopes you have a ",
    after: " recovery from your operation.",
    cue: "SPEED",
    answers: ["speedy"],
  },
  {
    before: "Cheap rates are only ",
    after: " during the low season.",
    cue: "APPLY",
    answers: ["applicable"],
  },
  {
    before: "The boss was accused of ",
    after: " the company funds.",
    cue: "MANAGE",
    answers: ["mismanaging"],
  },
];

const transformations: [string, string][] = [
  [
    "We know that most people prefer buying a car from someone they trust.\n**known**\nMost people ___ buying a car from someone they trust.",
    "are known to prefer",
  ],
  [
    "I have got such a lot of work at the moment that I can't afford to take the day off.\n**snowed**\nI ___ at the moment so I can't afford to take the day off.",
    "am snowed under with work|am snowed under at work",
  ],
  [
    "We expect the President will start speaking at eleven.\n**due**\nThe President ___ at eleven.",
    "is due to start speaking",
  ],
  [
    "At the start of the meeting, Ashley summarised what had been discussed last time.\n**kicked**\nAshley ___ a summary of what had been discussed last time.",
    "kicked off the meeting with|kicked the meeting off with",
  ],
  [
    "A test was planned for the following Monday so I spent the weekend revising.\n**going**\nI spent the weekend revising because ___ the following Monday.",
    "I was going to have a test|we were going to have a test",
  ],
  [
    "Karen was about to leave the house when the phone rang.\n**point**\nKaren was ___ the house when the phone rang.",
    "on the point of leaving|just on the point of leaving",
  ],
  [
    "You have to work here for two years before they consider you for promotion.\n**been**\nThey will consider you for promotion ___ for two years.",
    "once you've been working here|when you've been working here|after you've been working here|once you have been working here|when you have been working here|after you have been working here",
  ],
  [
    "They have been considering widening the road for some time now.\n**under**\nWidening the road ___ for some time now.",
    "has been under consideration",
  ],
];

const multipleChoice: [string, string[], string][] = [
  [
    "They are unlikely to find any new evidence because so much time has ___ since the crime.",
    ["A spanned", "B postponed", "C lapsed", "D elapsed"],
    "D",
  ],
  [
    "Three Mexican fishermen were rescued today after ___ at sea for nine months.",
    ["A wandering", "B roaming", "C drifting", "D sinking"],
    "C",
  ],
  [
    "By the time we ___ out on a Sunday, the bathroom was full of water.",
    [
      "A have a plumber come",
      "B got a plumber coming",
      "C got a plumber to come",
      "D had a plumber to come",
    ],
    "C",
  ],
  [
    "These days, I only see Morgan once in a ___ moon.",
    ["A green", "B grey", "C blue", "D white"],
    "C",
  ],
  [
    "Nobody at the time knew that Patrick ___ one day end up running the company.",
    ["A would", "B can", "C will", "D may"],
    "A",
  ],
  [
    "The accused ___ out to prove his innocence.",
    ["A put", "B had", "C set", "D took"],
    "C",
  ],
  [
    "My only ambition, really, is to settle down and ___ a family.",
    ["A grow", "B raise", "C bring", "D make"],
    "B",
  ],
  [
    "Experts say that there were a number of reasons for the fall of the Roman Empire.\nThere ___ a number of reasons for the fall of the Roman Empire.",
    [
      "A are said to have been",
      "B said to be",
      "C are said being",
      "D was said being",
    ],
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

export function RevisionTest2() {
  return (
    <article className="c1-overview c1-u2-practice c1-review" id="c1-rt2">
      <WorkbookExercise
        edition="c1-c2"
        unit="rt2"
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
        unit="rt2"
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
        unit="rt2"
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
        unit="rt2"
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
        unit="rt2"
        letter="E"
        instruction="Choose the correct answer. (1 mark per answer)"
      >
        {(state) => (
          <ol start={35} className="d1-workbook-list">
            {multipleChoice.map(([prompt, options, answer], i) => {
              const value = state.answers[String(i + 1)] ?? "";
              return (
                <li key={prompt}>
                  <p>
                    {prompt.split("\n").map((line, lineIndex) => (
                      <span key={lineIndex}>
                        {lineIndex > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </p>
                  <div className="c1-review-options">
                    {options.map((option) => {
                      const [letter, ...rest] = option.split(" ");
                      const selected = value === letter;
                      return (
                        <label key={letter}>
                          <input
                            type="radio"
                            name={`rt2e${i}`}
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
