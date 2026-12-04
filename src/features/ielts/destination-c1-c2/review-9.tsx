"use client";

import {
  WorkbookExercise,
  AnswerField,
  AnswerFeedback,
  answerResult,
} from "../destination/workbook-exercise";
import "./course.css";

const bank = ["black", "come", "cotton", "crease", "get", "pass", "play", "pull", "ward"];

const transformations: [string, string][] = [
  [
    "That's the impressionist the audience didn't like.\n**badly**\nThat's the impressionist ___ the audience.",
    "who went down badly with|that went down badly with|who was received badly by|that was received badly by",
  ],
  [
    "He was arrested when they caught him driving a stolen vehicle.\n**act**\nBeing ___ a stolen vehicle, he was arrested.",
    "caught in the act of driving",
  ],
  [
    "Where we live now is nothing like Coventry city centre, where we used to live.\n**cry**\nWhere we live now is ___ Coventry city centre, where we used to live.",
    "a far cry from",
  ],
  [
    "The price of prescriptions will increase tomorrow.\n**effect**\nThe price of prescriptions will increase ___ tomorrow.",
    "with effect from",
  ],
  [
    "I can't understand why anyone would want to commit suicide, can you?\n**own**\nI can't understand why anyone would want to ___ , can you?",
    "take their own life|take his own life|take her own life|take one's own life",
  ],
  ["You're going to enjoy tonight!\n**treat**\nYou're ___ tonight!", "in for a treat"],
  [
    "Honestly, it was impossible not to laugh when Mrs Harrison slipped in the corridor.\n**face**\nHonestly, ___ was impossible when Mrs Harrison slipped in the corridor.",
    "keeping a straight face",
  ],
  [
    "The parents of that girl are furious about her expulsion.\n**arms**\nThat's the girl ___ about her expulsion.",
    "whose parents are up in arms",
  ],
];

const wordFormation: [string, string, string[]][] = [
  ["Don't be so ___. Can't you see you've upset Guy?", "SENSE", ["insensitive"]],
  ["Steve's bought a ___ little gadget for tuning his guitar.", "HAND", ["handy"]],
  [
    "I want to make sure all my ___ will be financially secure if I'm incapacitated in any way.",
    "DEPEND",
    ["dependants", "dependents"],
  ],
  [
    "The audience showed their ___ by booing and slowly clapping their hands.",
    "APPROVE",
    ["disapproval"],
  ],
  [
    "I don't consider myself a political ___ , but I am interested in current affairs.",
    "ACT",
    ["activist"],
  ],
  [
    "At the start of the seminar, they gave us a number of handouts and a nice little ___ to keep them all in.",
    "FOLD",
    ["folder"],
  ],
  [
    "There's a risk factor with all medication, but honestly the risk with this particular drug is ___.",
    "NEGLECT",
    ["negligible"],
  ],
  ["We still don't know whether the plan will ever come to ___ or not.", "FRUIT", ["fruition"]],
];

const verbGaps: [string, string[]][] = [
  [
    "I thought Tim was serious at first, but then I ___ on to the fact that he was pulling Graham's leg.",
    ["cottoned"],
  ],
  ["I've ___ out in a rash all over my body.", ["come"]],
  [
    "I almost ___ up when I heard Doug was going to be playing Romeo in the school play.",
    ["creased"],
  ],
  ["I'm afraid Mr Jenkins ___ away in his sleep last night.", ["passed"]],
  ["He's in a critical condition in hospital, so we're all praying he'll ___ through.", ["pull"]],
  ["I started to feel dizzy and then completely ___ out.", ["blacked"]],
  [
    "Did people really think that if you hung garlic by your bed it would ___ off vampires?",
    ["ward"],
  ],
  ["My grandad's old war wound is ___ up again, he says.", ["playing"]],
];

const multipleChoice: [string, string[], string][] = [
  [
    "I got totally fed up with telesales, ___ being quite good at it.",
    ["A although", "B despite", "C however", "D even if"],
    "B",
  ],
  [
    "___ they get the letter tomorrow, you still won't get a reply before the weekend.",
    ["A Even though", "B Even if", "C While", "D However"],
    "B",
  ],
  [
    "The woman ___ is being held at Granchester Police Station.",
    ["A who arrested", "B arresting", "C arrested", "D was arrested"],
    "C",
  ],
  [
    "Britain has been in the European Community for more than 30 years. ___ , there are still occasional calls for its withdrawal.",
    ["A However", "B Despite", "C Even though", "D In spite of"],
    "A",
  ],
  [
    "___ I'd like to help you out, I'm afraid I just haven't got any spare money at the moment.",
    ["A Even", "B Despite", "C Much as", "D Try as"],
    "C",
  ],
  [
    "Is that the bookshop ___ they've also got a café?",
    ["A where", "B which", "C whose", "D with whom"],
    "A",
  ],
  [
    "You're the first person I've met ___ political views are more left-wing than mine!",
    ["A who has", "B who's", "C whose", "D for whom"],
    "C",
  ],
  [
    "This government would destroy all our civil liberties, ___ half a chance.",
    ["A giving", "B being given", "C given", "D having been given"],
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

export function Review9() {
  return (
    <article className="c1-overview c1-u2-practice c1-review" id="c1-r9">
      <WorkbookExercise
        edition="c1-c2"
        unit="r9"
        letter="A"
        instruction="Write one word in each gap. (1 mark per answer)"
      >
        {(state) => (
          <div className="c1-review-passage">
            <strong>Crying</strong>
            <br />
            <br />A boyfriend or girlfriend we love dumps us. How do we react? Most of us go through
            a period of crying our eyes (1){" "}
            <AnswerField state={state} item={1} id="1" answers={["out"]} /> . But have you ever
            wondered why humans cry? Most mammals produce tears to clean and lubricate the eyes but
            humans are unique – perhaps with the exception of gorillas and elephants – in producing
            tears in response (2) <AnswerField state={state} item={2} id="2" answers={["to"]} />{" "}
            emotional stimuli. We might feel (3){" "}
            <AnswerField state={state} item={3} id="3" answers={["like"]} /> crying when we hear sad
            news, or even cry (4) <AnswerField state={state} item={4} id="4" answers={["with"]} />{" "}
            happiness. Scientists are unsure what, if any, benefits there are from crying as it
            seems to have little or no immediate effect (5){" "}
            <AnswerField state={state} item={5} id="5" answers={["on"]} /> the situation that has
            produced the tears. However, many people do say that they feel the benefits (6){" "}
            <AnswerField state={state} item={6} id="6" answers={["of"]} /> a good cry in that after
            it they are emotionally stronger, so it&apos;s possible that crying does in some way
            help us to get (7) <AnswerField state={state} item={7} id="7" answers={["over"]} />{" "}
            difficult emotional situations.
            <br />
            <br />
            Some societies look down on adults crying. This attitude is sometimes seen in the
            society&apos;s language. Expressions such as &apos;there&apos;s no point crying over (8){" "}
            <AnswerField state={state} item={8} id="8" answers={["spilt", "spilled"]} /> milk&apos;
            and &apos;(9) <AnswerField state={state} item={9} id="9" answers={["grin"]} /> and bear
            it&apos; in English reflect a culture that – at least historically – does not value
            adult crying.
            <br />
            <br />
            Crying can also be used as a means of deception. If you cry &apos;crocodile tears&apos;,
            you are (10) <AnswerField state={state} item={10} id="10" answers={["putting"]} /> on an
            act – pretending to be upset when in fact you are not.
          </div>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r9"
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
        unit="r9"
        letter="C"
        instruction="Complete the sentences by changing the form of the word in capitals. (1 mark per answer)"
      >
        {(state) => (
          <ol start={19} className="d1-workbook-list">
            {wordFormation.map(([prompt, cue, answers], i) => (
              <li key={cue + i}>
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
                ))}{" "}
                <strong>({cue})</strong>
              </li>
            ))}
          </ol>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r9"
        letter="D"
        instruction="Write a verb from the box in the correct form in each gap. There is one verb you will not need. (1 mark per answer)"
      >
        {(state) => (
          <>
            <ul className="c1-u2-bank">
              {bank.map((word) => (
                <li key={word}>{word}</li>
              ))}
            </ul>
            <ol start={27} className="d1-workbook-list">
              {verbGaps.map(([prompt, answers], i) => (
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
        unit="r9"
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
                            name={`r9e${i}`}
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
