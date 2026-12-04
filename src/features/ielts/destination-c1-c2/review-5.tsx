"use client";

import {
  WorkbookExercise,
  AnswerField,
  AnswerFeedback,
  answerResult,
} from "../destination/workbook-exercise";
import "./course.css";

const cloze: [string[], string][] = [
  [["A given", "B taken", "C made", "D put"], "B"],
  [["A speech", "B ways", "C words", "D terms"], "C"],
  [["A got", "B put", "C taken", "D caught"], "D"],
  [["A says", "B responds", "C tells", "D answers"], "D"],
  [["A insist", "B assist", "C consist", "D desist"], "A"],
  [["A pronounced", "B renounced", "C denounced", "D announced"], "C"],
  [["A assented", "B assigned", "C asserted", "D associated"], "C"],
  [["A treatment", "B coverage", "C handling", "D usage"], "B"],
  [["A exaggerate", "B boast", "C flatter", "D extend"], "A"],
  [["A gist", "B hint", "C hunch", "D inkling"], "D"],
];

const transformations: [string, string][] = [
  [
    "My dad's not happy with me at all because he heard me swearing.\n**books**\nI ___ because he heard me swearing.",
    "am not in my dad's good books|am in my dad's bad books",
  ],
  [
    "There's no need for me to tell you that you'll be paid handsomely for this.\n**saying**\nIt ___ that you'll be paid handsomely for this.",
    "goes without saying",
  ],
  [
    "He hasn't announced anything, but my take on the situation is that the Prime Minister's going to resign soon.\n**lines**\nHe hasn't announced anything, but, ___ , I'd say that the Prime Minister's going to resign soon.",
    "reading between the lines",
  ],
  [
    "Tom and Barbara aren't talking to each other at the moment.\n**terms**\nTom and Barbara aren't ___ at the moment.",
    "on speaking terms",
  ],
  [
    "Persuading Adrian to lie for you was a bad thing to do.\n**talked**\nYou should ___ for you.",
    "not have talked Adrian into lying",
  ],
  [
    "I'm sure she discussed this with Bob first.\n**word**\nShe ___ this first.",
    "must have had a word with Bob about|must have had a word about|would have had a word with Bob about|would have had a word about|will have had a word with Bob about|will have had a word about",
  ],
  [
    "I'm sure Jasmin didn't misunderstand, Carol.\n**stick**\nJasmin can't ___ , Carol.",
    "have got the wrong end of the stick",
  ],
  [
    "It's not necessary for you to promise – I know I can trust you.\n**word**\nYou ___ – I know I can trust you.",
    "don't need to give me your word|don't have to give me your word|do not need to give me your word|do not have to give me your word",
  ],
];

const wordFormation: {
  before: string;
  after: string;
  cue: string;
  answers: string[];
}[] = [
  {
    before: "Under her fine ",
    after: ", circulation has increased by 100,000.",
    cue: "EDIT",
    answers: ["editorship"],
  },
  {
    before: "It's pure ",
    after: " – there's no evidence to support these allegations at all.",
    cue: "HEAR",
    answers: ["hearsay"],
  },
  {
    before: "The factory's closure will have far-reaching ",
    after: " for the whole region.",
    cue: "IMPLY",
    answers: ["implications"],
  },
  {
    before: "Saying Shakespeare was 'quite a good writer' is a bit of ",
    after: ", don't you think?",
    cue: "STATE",
    answers: ["an understatement"],
  },
  {
    before: "Greg's not a very ",
    after: " person, really.",
    cue: "TALK",
    answers: ["talkative"],
  },
  {
    before: "There's ",
    after: " rule in this office that we all go out for a drink together after work on a Friday.",
    cue: "WRITE",
    answers: ["an unwritten"],
  },
  {
    before: "In formal writing, it is unusual to make use of the ",
    after: " mark to express surprise.",
    cue: "EXCLAIM",
    answers: ["exclamation"],
  },
  {
    before: "You are ",
    after: " forbidden to use a calculator in this examination.",
    cue: "EXPRESS",
    answers: ["expressly"],
  },
];

const gapWords: [string, string[]][] = [
  ["What day of the week does that magazine come ___ on?", ["out"]],
  ["Mum took some persuading, but we managed to talk her ___ in the end.", ["round"]],
  ["I can't give you permission now – I'll have to talk it ___ with your mother first.", ["over"]],
  ["I know it's a secret but you can tell me. I won't let ___ , I promise!", ["on"]],
  [
    "I stupidly blurted ___ in front of Rachel that it's your fortieth birthday next week.",
    ["out"],
  ],
  [
    "I've learnt all my lines for the play now, but there's always the fear that you'll dry ___ when you actually get on stage.",
    ["up"],
  ],
  ["It's time somebody spoke ___ loudly and clearly against this war.", ["out"]],
  ["The Minister was shouted ___ by hecklers and was unable to finish her speech.", ["down"]],
];

const multipleChoice: [string, string[], string][] = [
  [
    "You ___ that film last week – it was only released yesterday.",
    ["A can't have seen", "B couldn't see", "C mustn't have seen", "D didn't need to see"],
    "A",
  ],
  [
    "___ we better get an expert's opinion on this before we make a decision?",
    ["A Hadn't", "B Oughtn't", "C Didn't", "D Shouldn't"],
    "A",
  ],
  [
    "I'd love ___ afford to take a month or two off.",
    ["A I could", "B to can", "C that I will", "D to be able to"],
    "D",
  ],
  [
    "They're definitely not going to call now, so we might ___ go to bed.",
    ["A and", "B too", "C as well", "D also"],
    "C",
  ],
  [
    "___ stand up when the teacher entered the room at your school?",
    ["A Had you", "B Did you have to", "C Must you", "D Needed you to"],
    "B",
  ],
  [
    "Tamsin ___ to her graduation ceremony, but she decided not to in the end.",
    ["A could go", "B can go", "C can have gone", "D could have gone"],
    "D",
  ],
  [
    "You ___ have told us you were going to be a bit late!",
    ["A could", "B may", "C would", "D will"],
    "A",
  ],
  [
    "Thankfully we ___ another ticket as Jean didn't turn up.",
    ["A needn't have got", "B didn't need to get", "C needed not to get", "D hadn't to get"],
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

export function Review5() {
  return (
    <article className="c1-overview c1-u2-practice c1-review" id="c1-r5">
      <WorkbookExercise
        edition="c1-c2"
        unit="r5"
        letter="A"
        instruction="Choose the correct answer. (1 mark per answer)"
      >
        {(state) => (
          <>
            <div className="c1-review-passage">
              <strong>Wikipedia</strong>
              <br />
              <br />
              The online encyclopaedia Wikipedia challenges our preconceptions about factual
              information. Before Wikipedia, it was (1) ......................... as read that
              encyclopaedias were written by paid experts. In other (2) ......................... ,
              before Wikipedia, the &apos;reader&apos; of an encyclopaedia had no control over the
              content. Wikipedia has changed all that, as anyone is allowed to edit and add content.
              The idea has certainly (3) ......................... on and, for millions of people,
              Wikipedia (4) ......................... a vital need. Wikipedia&apos;s founders (5){" "}
              ......................... that, on the whole, the information on the site is no less
              accurate than more traditional encyclopaedias. Despite this, critics have (6){" "}
              ......................... the site for its inaccuracies. Articles on the site have
              certainly (7) ......................... things which are not in fact true. However,
              although these have received wide media (8) ......................... , they
              essentially (9) ......................... the problem. Most people have little (10){" "}
              ......................... how many inaccuracies there are in traditional printed
              encyclopaedias too.
            </div>
            <ol className="d1-workbook-list">
              {cloze.map(([options, answer], i) => {
                const value = state.answers[String(i + 1)] ?? "";
                return (
                  <li key={i}>
                    <div className="c1-review-options">
                      {options.map((option) => {
                        const [letter, ...rest] = option.split(" ");
                        const selected = value === letter;
                        return (
                          <label key={letter}>
                            <input
                              type="radio"
                              name={`r5a${i}`}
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
          </>
        )}
      </WorkbookExercise>
      <WorkbookExercise
        edition="c1-c2"
        unit="r5"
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
        unit="r5"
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
        unit="r5"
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
        unit="r5"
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
                            name={`r5e${i}`}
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
