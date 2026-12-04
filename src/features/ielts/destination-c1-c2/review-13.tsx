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
    "'I've decided I really want to go on a cruise round the Med this summer,' said Molly.\n**heart**\nMolly says ___ on a cruise round the Med this summer.",
    "she has set her heart on going|that she has set her heart on going|her heart is set on going",
  ],
  [
    "He told us that getting a later plane was our only option.\n**but**\n'You ___ a later plane,' he said.",
    "have no option but to get|have got no option but to get",
  ],
  [
    "'Does Tony follow current affairs closely?' asked Susie.\n**interest**\nSusie asked me ___ current affairs.",
    "whether Tony takes a close interest in|if Tony takes a close interest in|whether Tony had a close interest in|if Tony had a close interest in|whether Tony has a keen interest in|if Tony has a keen interest in|whether Tony had a keen interest in|if Tony had a keen interest in",
  ],
  [
    "'I'm going to enjoy myself now the exams are over,' said Heidi.\n**hair**\nHeidi said she ___ now the exams were over.",
    "was going to let her hair down",
  ],
  [
    "As the plane finally stopped on the runway, it was immediately surrounded by fire engines.\n**rest**\nAs the plane finally ___ on the runway, it was immediately surrounded by fire engines.",
    "came to rest",
  ],
  [
    "Pete said that Josh doesn't usually tell lies.\n**like**\n'It ___ lies,' said Pete.",
    "isn't like Josh to tell|is not like Josh to tell",
  ],
  [
    "'Let's not make any plans and just see what happens,' said Dawn.\n**ear**\nDawn suggested ___ and just seeing what happened.",
    "playing it by ear",
  ],
  [
    "I decided right there and then to buy it and now I really regret it!\n**whim**\nI ___ and now I really regret it!",
    "bought it on a whim",
  ],
];

const wordFormation: {
  before: string;
  after: string;
  cue: string;
  answers: string[];
}[] = [
  {
    before: "Alfie does have a ",
    after: " to get upset if he loses.",
    cue: "TEND",
    answers: ["tendency"],
  },
  {
    before: "I don't see why someone should be given ",
    after: " treatment at an airport just because they're famous.",
    cue: "PREFER",
    answers: ["preferential"],
  },
  {
    before: "I was given the ",
    after: " task of telling the team that funding had been withdrawn from the project.",
    cue: "ENVY",
    answers: ["unenviable"],
  },
  {
    before: "The Minister attempted to ",
    after: " the dispute, saying it was just a minor disagreement.",
    cue: "PLAY",
    answers: ["downplay"],
  },
  {
    before: "I hate going clothes shopping with Carlo – he's so ",
    after: " that he takes hours to find anything he likes.",
    cue: "CHOICE",
    answers: ["choosy"],
  },
  {
    before: "I'm afraid I left the chicken in the oven a bit long so it's a little ",
    after: ".",
    cue: "DO",
    answers: ["overdone"],
  },
  {
    before: "I wouldn't describe myself as a ",
    after: " person, but I do enjoy the occasional game of golf.",
    cue: "SPORT",
    answers: ["sporty"],
  },
  {
    before: "A ",
    after:
      " learner is less likely to retain the content of the lesson than one who is enthusiastic about his or her learning.",
    cue: "MOTIVE",
    answers: ["demotivated"],
  },
];

const boxGaps: [string, string[]][] = [
  ["We've never really ___ in for camping holidays, have we Susan?", ["gone"]],
  [
    "The plot ___ around a group of pensioners in a retirement home.",
    ["centres", "centred", "centers", "centered"],
  ],
  ["See you later! Don't ___ into any trouble, will you?", ["get"]],
  ["I didn't like this song at first but it's really ___ on me recently.", ["grown"]],
  ["Could you ___ me up from school at half past five today?", ["pick"]],
  [
    "The first volume of her autobiography ___ in her childhood and her arrival in Hollywood.",
    ["takes", "took"],
  ],
  ["We'll need ten minutes or so to ___ up before the game.", ["warm"]],
  ["Stop ___ about!", ["messing"]],
];

const multipleChoice: [string, string[], string][] = [
  [
    "I get so stressed at work it's hard sometimes to ___ in the evenings.",
    ["A unwind", "B undo", "C undergo", "D untie"],
    "A",
  ],
  [
    "How dare you accuse me ___!",
    ["A to cheat", "B cheating", "C that I cheat", "D of cheating"],
    "D",
  ],
  [
    "You know what they ___: variety is the spice of life!",
    ["A say", "B tell", "C speak", "D state"],
    "A",
  ],
  [
    "The interviewer asked ___ the question.",
    [
      "A for him answering 12 times",
      "B that he answer 12 times",
      "C him 12 times to answer",
      "D 12 times his answering",
    ],
    "C",
  ],
  [
    "Was it always an ___ of yours to play for France?",
    ["A urge", "B adoration", "C anticipation", "D aspiration"],
    "D",
  ],
  [
    "Jon asked Todd if ___ arrested!",
    ["A he was ever", "B was he ever", "C he had ever been", "D had he ever been"],
    "C",
  ],
  [
    "The play wasn't very good but it wasn't very bad either. ___, I'd say.",
    ["A Medium", "B Mediocre", "C Metric", "D Mellow"],
    "B",
  ],
  [
    "Going down white-water rapids in a canoe must be extremely ___! Does your heart start beating really fast?",
    ["A trivial", "B mundane", "C sedentary", "D exhilarating"],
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

export function Review13() {
  return (
    <article className="c1-overview c1-u2-practice c1-review" id="c1-r13">
      <WorkbookExercise
        edition="c1-c2"
        unit="r13"
        letter="A"
        instruction="Write one word in each gap. (1 mark per answer)"
      >
        {(state) => (
          <div className="c1-review-passage">
            <strong>Teenagers</strong>
            <br />
            <br />
            Until very recently, teenagers have been hooked on television. Parents have worried that
            their children are becoming fat, lazy (1){" "}
            <AnswerField state={state} item={1} id="1" answers={["couch"]} /> potatoes, and
            teenagers seem to have preferred watching TV (2){" "}
            <AnswerField state={state} item={2} id="2" answers={["to"]} /> almost any other activity
            in the home. Except perhaps sleeping. But no more! According to the latest statistics,
            teenagers have (3) <AnswerField state={state} item={3} id="3" answers={["gone"]} /> off
            TV and are turning off in droves. Given the choice (4){" "}
            <AnswerField state={state} item={4} id="4" answers={["between"]} /> TV and the internet,
            it&apos;s clear what most teens prefer. The internet (5){" "}
            <AnswerField
              state={state}
              item={5}
              id="5"
              answers={["meets", "answers", "fulfils", "fulfills"]}
            />{" "}
            an interactive, social need that TV doesn&apos;t. Teenagers at a loose (6){" "}
            <AnswerField state={state} item={6} id="6" answers={["end"]} /> in their bedrooms can
            hang (7) <AnswerField state={state} item={7} id="7" answers={["out"]} /> with their
            mates in cyberspace. As websites such as MySpace have (8){" "}
            <AnswerField state={state} item={8} id="8" answers={["taken"]} /> off, teenagers have
            been only (9) <AnswerField state={state} item={9} id="9" answers={["too"]} /> eager to
            join in their millions and spend hours a day – and night – online. We&apos;re witnessing
            the birth of the generation of the &apos;keyboard potato&apos;, for (10){" "}
            <AnswerField state={state} item={10} id="10" answers={["want"]} /> of a better
            expression.
          </div>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r13"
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
        unit="r13"
        letter="C"
        instruction="Complete the sentences by changing the form of the word in capitals. (1 mark per answer)"
      >
        {(state) => (
          <ol start={19} className="d1-workbook-list">
            {wordFormation.map((item, i) => (
              <li key={item.cue + item.before}>
                {item.before}
                <AnswerField
                  state={state}
                  item={i + 19}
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
        unit="r13"
        letter="D"
        instruction="Complete using the words in the box in the correct form. You will not need one of the words. (1 mark per answer)"
      >
        {(state) => (
          <>
            <p className="d1-word-bank">
              centre · get · go · grow · mess · pick · seek · take · warm
            </p>
            <ol start={27} className="d1-workbook-list">
              {boxGaps.map(([prompt, answers], i) => (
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
          </>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r13"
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
                            name={`r13e${i}`}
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
