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
    before: "The author thanks his editor in the ",
    after: " section at the front of the book.",
    cue: "KNOW",
    answers: [
      "acknowledgement",
      "acknowledgements",
      "acknowledgment",
      "acknowledgments",
    ],
  },
  {
    before: "The rise in crime is extremely small – almost ",
    after: ", in fact.",
    cue: "NEGLECT",
    answers: ["negligible"],
  },
  {
    before: "Only a ",
    after: " of people offered to help set things up for the event.",
    cue: "HAND",
    answers: ["handful"],
  },
  {
    before: "Some analysts worry that violence on TV might ",
    after: " children to violence in real life.",
    cue: "SENSE",
    answers: ["desensitise", "desensitize"],
  },
  {
    before: "He was ",
    after: " the greatest writer of his generation.",
    cue: "ARGUE",
    answers: ["arguably"],
  },
  {
    before: "The headmistress commended her on her ",
    after: " behaviour.",
    cue: "EXAMPLE",
    answers: ["exemplary"],
  },
  {
    before: "The newspaper report before the trial may have had a ",
    after: " effect on the verdict.",
    cue: "PREJUDICE",
    answers: ["prejudicial"],
  },
  {
    before: "They were attacked without any ",
    after: " at all.",
    cue: "PROVOKE",
    answers: ["provocation"],
  },
];

const transformations: [string, string][] = [
  [
    "That man over there lost his temper in the public meeting.\n**handle**\nThat's ___ in the public meeting.",
    "the man who flew off the handle|the man that flew off the handle",
  ],
  [
    "We honestly all found it almost impossible not to laugh when we saw Josh's new haircut.\n**face**\nHonestly, ___ almost impossible when we saw Josh's new haircut.",
    "keeping a straight face was|our keeping a straight face was",
  ],
  [
    "The phone bill was so expensive that Dave was furious.\n**arms**\nDave was ___ an expensive phone bill.",
    "up in arms about such",
  ],
  [
    "She vividly described the expedition and that made it seem exciting.\n**life**\nThe thing ___ was her vivid description.",
    "which brought the expedition to life|that brought the expedition to life",
  ],
  [
    "You'd better talk to those in charge about that.\n**powers**\nYou'd better talk to ___ about that.",
    "the powers that be",
  ],
  [
    "You know you're not allowed to cheat, Lucy.\n**against**\nYou know ___ , Lucy.",
    "cheating is against the rules|it's against the rules to cheat|it is against the rules to cheat",
  ],
  [
    "My supervisor had just said I couldn't have the day off when her boss said I could.\n**denied**\nNo sooner ___ a day off than her boss said I could have one.",
    "had my supervisor denied my request to have|had my supervisor denied me",
  ],
  [
    "Severely punishing people like that hardly ever has any effect.\n**book**\nHardly ever ___ people like that have any effect.",
    "does throwing the book at",
  ],
];

const triples: [string, string[]][] = [
  [
    "What ___ is he going to specialise in at university?\nI'm a British ___ , which means I have the right to live and work in Britain.\nHe's always getting off the ___ in his lessons so we have to study the coursebook ourselves.",
    ["subject"],
  ],
  [
    "The arrow hit the target ___ centre.\nWhy are you so ___ set against having a flatmate?\nYou're in ___ trouble!",
    ["dead"],
  ],
  [
    "The band certainly use the stage to full ___ on their latest tour.\nShe's just saying that for ___ ; she doesn't mean it.\nWhen will the new regulations come into ___ ?",
    ["effect"],
  ],
  [
    "They invited us to dinner so it's only right that we respond in ___ .\nI didn't say anything of the ___ !\nWhat ___ of laptop are you thinking of getting?",
    ["kind"],
  ],
  [
    "They're unlikely to stick to the truce, but you ___ in hope, don't you?\nI have to work one Saturday a month, but I can ___ with that.\nI didn't think we'd ___ to tell the tale, to be honest.",
    ["live"],
  ],
  [
    "It's time to lay down the ___ to the twins about bedtimes.\nThe Conservative Party are the natural party of ___ and order.\nVigilantes are people who take the ___ into their own hands.",
    ["law"],
  ],
  [
    "Could I speak to someone in ___ , please?\nI have it on good ___ that the factory's going to be closed down.\nMost of these services will be provided by your local ___ .",
    ["authority"],
  ],
  [
    "We tend not to go out on Saturday evenings any more, as a ___ .\nDivide by eight and multiply by five is a good ___ of thumb.\nThe ___ of law has completely broken down in some quarters of the city.",
    ["rule"],
  ],
  [
    "You should be setting an ___ to your younger sister.\nThe judge said she was going to make an ___ of Watkins to deter other burglars.\nLet me give you another ___ of what I'm talking about.",
    ["example"],
  ],
  [
    "To have access to clean drinking water should be a basic human ___ in my opinion.\nYou've got no ___ to take my things without asking me first.\nHumans have to be taught the difference between ___ and wrong.",
    ["right"],
  ],
];

const gapWords: [string, string[]][] = [
  [
    "I've got to summon ___ the courage to tell my parents I'm not going to university after all.",
    ["up"],
  ],
  [
    "People began to cotton ___ that Doug was leaving when he started emptying his desk.",
    ["on"],
  ],
  ["I've come ___ in spots all over my back.", ["out"]],
  [
    "The police are planning to crack ___ on drink-driving over the holiday period.",
    ["down"],
  ],
  ["You were lucky to get ___ with just a warning.", ["off", "away"]],
  [
    "I would single this poem ___ for its wonderful use of imagery.",
    ["out"],
  ],
  ["Carl's speech went ___ very well at the reception, didn't it?", ["down"]],
  [
    "The Prime Minister had to back ___ in the face of fierce opposition to the scheme.",
    ["down"],
  ],
];

const multipleChoice: [string, string[], string][] = [
  [
    "___ rare artefacts were they that the museum decided to insure them.",
    ["A So", "B Such", "C Too", "D Very"],
    "B",
  ],
  [
    "Even ___ I work all night I won't finish.",
    ["A although", "B if", "C so", "D when"],
    "B",
  ],
  [
    "Little ___ that it was actually all a joke.",
    ["A my realising", "B for me to realise", "C I realised", "D did I realise"],
    "D",
  ],
  [
    "Do you think you could pull a few ___ for me and get someone at the office to look at my drawings?",
    ["A strings", "B chords", "C ropes", "D wires"],
    "A",
  ],
  [
    "I didn't get the job, but I'll just have to ___ and bear it, won't I?",
    ["A smile", "B grin", "C smirk", "D beam"],
    "B",
  ],
  [
    "This drug has no known ___ effects.",
    ["A fringe", "B corner", "C edge", "D side"],
    "D",
  ],
  [
    "___ as I'd love to, I won't be able to come.",
    ["A Though", "B Despite", "C Even", "D Much"],
    "D",
  ],
  [
    "I hope the government reduces the amount of ___ tape required to start a new company.",
    ["A green", "B blue", "C red", "D yellow"],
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

export function RevisionTest5() {
  return (
    <article className="c1-overview c1-u2-practice c1-review" id="c1-rt5">
      <WorkbookExercise
        edition="c1-c2"
        unit="rt5"
        letter="A"
        instruction="Complete the sentences by changing the form of the word in capitals. (1 mark per answer)"
      >
        {(state) => (
          <ol className="d1-workbook-list">
            {wordFormation.map((item, i) => (
              <li key={item.cue + item.before}>
                {item.before}
                <AnswerField
                  state={state}
                  item={i + 1}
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
        unit="rt5"
        letter="B"
        instruction="Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between three and eight words, including the word given. (2 marks per answer)"
      >
        {(state) => (
          <ol start={9} className="d1-workbook-list">
            {transformations.map(([prompt, answers], i) => (
              <li key={i}>
                <div className="c1-review-prompt">
                  {prompt.split("___").map((part, j) => (
                    <span key={j}>
                      {formatReviewText(part)}
                      {j < prompt.split("___").length - 1 && (
                        <AnswerField
                          state={state}
                          item={i + 9}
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
        unit="rt5"
        letter="C"
        instruction="For each question, write one word which can be used in all three sentences. (1 mark per answer)"
      >
        {(state) => (
          <ol start={17} className="d1-workbook-list">
            {triples.map(([prompt, answers], i) => (
              <li key={prompt}>
                <div className="c1-review-prompt">
                  {prompt.split("___").map((part, j, parts) => (
                    <span key={j}>
                      {part}
                      {j < parts.length - 1 && (
                        <AnswerField
                          state={state}
                          item={i + 17}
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
        unit="rt5"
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
        unit="rt5"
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
                            name={`rt5e${i}`}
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
