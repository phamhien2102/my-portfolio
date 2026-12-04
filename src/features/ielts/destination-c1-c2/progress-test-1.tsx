"use client";

import {
  WorkbookExercise,
  AnswerField,
  AnswerFeedback,
  answerResult,
} from "../destination/workbook-exercise";
import "./course.css";

const boxD = [
  "abrupt",
  "alternate",
  "ambiguous",
  "colloquial",
  "ingenious",
  "provisional",
  "simultaneous",
  "timely",
];

const boxF = ["apart", "down", "in", "on", "out", "over", "through", "up"];

const gapB: [string, string[]][] = [
  [
    "Did you hear that Rita told Charles the wrong time for the meeting ___ purpose so that he'd be late?",
    ["on"],
  ],
  [
    "We will be writing to you ___ due course with details of the conditions of your employment.",
    ["in"],
  ],
  ["She didn't understand what I was driving ___ so I had to make it very simple for her.", ["at"]],
  ["The company is currently ___ discussion with the bank regarding a large loan.", ["in"]],
  ["I think you need to focus more ___ the central character of the book in your essay.", ["on"]],
  ["From now ___ , all orders must be accompanied by form E4-17.", ["on"]],
  [
    "I didn't manage to book anything, so we'll just have to trust ___ luck and hope we find rooms when we get there.",
    ["to"],
  ],
  [
    "There are a number of changes ___ the way, and I'm afraid that some people will lose their jobs.",
    ["on"],
  ],
];

const transformations: [string, string][] = [
  [
    "We need to do two hours' work before we can take a break.\n**been**\nWe can't take a break ___ two hours.",
    "until we have been working for",
  ],
  [
    "I was just about to ask Amy to marry me when she told me she wanted to split up!\n**verge**\nI was just ___ Amy to marry me when she told me she wanted to split up!",
    "on the verge of asking",
  ],
  [
    "We were going to be 12 for dinner, but Vicky couldn't come in the end.\n**meant**\nThere ___ 12 for dinner, but Vicky couldn't come in the end.",
    "were meant to be|were meant to have been",
  ],
  [
    "Dad decided to pay a mechanic to look at the car when he couldn't find the problem.\n**looked**\nDad decided to ___ by a mechanic when he couldn't find the problem.",
    "have the car looked at|get the car looked at",
  ],
  [
    "Jan has been having problems with her e-mail so it's quite likely she hasn't got your message.\n**well**\nJan ___ your message because she's been having e-mail problems.",
    "may well not have got|might well not have got",
  ],
  [
    "Letting Brittany walk home on her own was a mistake.\n**have**\nYou ___ Brittany walk home on her own.",
    "oughtn't to have let|shouldn't have let",
  ],
  [
    "I strongly suggest that you don't forget your dictionary next lesson.\n**better**\nYou ___ your dictionary next lesson.",
    "had better not forget",
  ],
  [
    "I'm sure that the only thing that prevented me from leaving university was my dad's advice.\n**it**\nI'm sure that ___ I would have left university.",
    "had it not been for my dad's advice",
  ],
  [
    "You have to put more effort in if you want to succeed.\n**fail**\nYou ___ you put more effort in.",
    "will fail unless|are going to fail unless",
  ],
  [
    "The start of the debate is scheduled for six.\n**due**\nThe debate ___ at six.",
    "is due to start",
  ],
];

const boxFillD: [string, string[]][] = [
  ["What you've written here is a bit ___ and your position isn't really clear.", ["ambiguous"]],
  [
    "We've made a/an ___ decision, but you'll know our final decision at the end of the week.",
    ["provisional"],
  ],
  [
    "I've just bought myself a/an ___ device that turns any mobile into a metal detector.",
    ["ingenious"],
  ],
  ["You might hear native speakers saying 'ain't' in ___ speech.", ["colloquial"]],
  ["My flying lessons came to a/an ___ halt when the flying school closed down.", ["abrupt"]],
  ["Only the ___ intervention of the managing director prevented a costly mistake.", ["timely"]],
  [
    "The film was the first to have a/an ___ launch in the US, Europe and Japan.",
    ["simultaneous", "a simultaneous"],
  ],
];

const gapF: [string, string[]][] = [
  ["Timmy's only six, but he comes ___ with the funniest things sometimes.", ["out", "up"]],
  [
    "The destruction of this area of habitat will mean that some species of plant will die ___.",
    ["out"],
  ],
  ["You're going to have to knuckle ___ if you don't want to fail the exam next month.", ["down"]],
  ["Could you pass a message ___ to your brother?", ["on"]],
  [
    "I see that you've managed to take the dishwasher ___ , but can you put it back together again?",
    ["apart"],
  ],
  ["I decided to have a few lessons to brush ___ my German before I went on holiday.", ["up"]],
  [
    "I had to give a talk about history, so I spent the weekend reading ___ on the Second World War.",
    ["up"],
  ],
  ["Mull my offer ___ for a few days and then let me know what you think.", ["over"]],
  [
    "You'll have to postpone your holiday because I'm afraid something has cropped ___ at work.",
    ["up"],
  ],
  ["I can't believe you've already got ___ the lemonade I bought at the supermarket.", ["through"]],
];

const triples: [string, string[]][] = [
  [
    "Have you ever seen Ivor doing an ___ of Mike? It's hilarious!\nI'm going to wear my new suit to the interview to make a good ___.\nWe were under the ___ that the order would be delivered by today.",
    ["impression"],
  ],
  [
    "Let's just ___ through what's going to be happening at the wedding tomorrow.\nWe should have finished building by the end of July, if we don't ___ into any problems.\nI always get a headache when we visit Georgia because she just lets her kids ___ riot.",
    ["run"],
  ],
  [
    "I don't know what the ___ for the council's decision was, but it doesn't seem like a good idea.\nI've been promoted to assistant manager on a temporary ___ , but I hope it'll become permanent.\nOn the ___ of your interview, we're very happy to be able to offer you a position at our company.",
    ["basis"],
  ],
  [
    "The new legislation has ___ up a number of unexpected problems.\nThe board of directors have ___ the budget out and asked that we look at the figures again.\nMr Parris turned round from the blackboard and demanded to know who had ___ the piece of paper.",
    ["thrown"],
  ],
  [
    "The detectives checked everyone's story and by a ___ of elimination they were left with one suspect.\nIt is hoped that the current peace ___ will bring the civil war to an end.\nI was in the ___ of cooking dinner when Madison rang to say that she'd be late.",
    ["process"],
  ],
  [
    "Our teacher keeps a ___ of our test scores so that she can see how much we've progressed.\nI wrote my autobiography because I want to set the ___ straight about a few things that have appeared in the press.",
    ["record"],
  ],
];

const gapH: [string, string[]][] = [
  ["No matter what we said, Dimitris ___ to his guns and wouldn't change his mind.", ["stuck"]],
  ["The fact that Jenny and Ben didn't invite us to the wedding ___ volumes.", ["speaks", "spoke"]],
  ["Matt finally decided to ___ clean and admitted that he'd broken the TV.", ["come"]],
  [
    "Take the second left and then just ___ your nose and the post office is on the right.",
    ["follow"],
  ],
  ["As soon as the kids got to the party, they ___ a beeline for the ice cream.", ["made"]],
  [
    "You should sit down and ___ stock of your life and decide whether this is the right thing to do.",
    ["take"],
  ],
  ["Jill ___ cars inside out, so why don't you get her to have a look at the engine?", ["knows"]],
  ["I ___ two and two together and realised that Tracy had been lying to me.", ["put"]],
];

const multipleChoiceI: [string, string[], string][] = [
  [
    "I expect you'll feel a lot better when you ___ your exams out of the way.",
    ["A will get", "B have got", "C had got", "D are getting"],
    "B",
  ],
  [
    "I suppose I found it hard at my new school because I just ___ to the situation.",
    ["A didn't use", "B used not", "C wasn't used", "D wasn't getting used"],
    "C",
  ],
  [
    "By the end of next month Annabel and I ___ out with each other for three years.",
    ["A will have been going", "B will go", "C have been going", "D will be going"],
    "A",
  ],
  [
    "We have to leave now because we are due ___ in Edinburgh by six.",
    ["A being", "B to being", "C to be", "D be"],
    "C",
  ],
  [
    "Our plane tickets never arrived, ___ in the post.",
    ["A were lost", "B having lost", "C had been lost", "D having been lost"],
    "D",
  ],
  [
    "It ___ that there is easily enough food in the world to feed everyone.",
    ["A has been calculated", "B calculates", "C being calculated", "D would calculate"],
    "A",
  ],
  [
    "It was the first time I ___ in such an important match.",
    ["A was ever playing", "B have ever played", "C have ever been playing", "D had ever played"],
    "D",
  ],
  [
    "It turned out that I ___ have bought Frank a present after all.",
    ["A mustn't", "B oughtn't", "C needn't", "D mightn't"],
    "C",
  ],
];

const multipleChoiceJ: [string, string[], string][] = [
  [
    "Nobody has any firm information, so we can only ___ on what caused the accident.",
    ["A guess", "B contemplate", "C speculate", "D assume"],
    "C",
  ],
  [
    "Cars have been banned from the city centre, which makes the area much safer for ___.",
    ["A passersby", "B onlookers", "C pedestrians", "D footmen"],
    "C",
  ],
  [
    "There has been a real boom in ___ electronics over the last three decades.",
    ["A consumer", "B customer", "C buyer", "D client"],
    "A",
  ],
  [
    "When I realised that I'd left my homework at home, I quickly ___ back to get it.",
    ["A crept", "B dashed", "C crawled", "D drifted"],
    "B",
  ],
  [
    "I know it's got his name on the cover, but he used a ___.",
    ["A correspondent", "B model", "C ghostwriter", "D fellow"],
    "C",
  ],
  [
    "The text doesn't give you the answer explicitly – you have to ___ it from the evidence.",
    ["A convert", "B grasp", "C reckon", "D deduce"],
    "D",
  ],
  [
    "Are you having a ___ exam before you sit the actual exam in June?",
    ["A fake", "B mock", "C false", "D dress"],
    "B",
  ],
  [
    "I couldn't decide what to write about, when I suddenly ___ upon the idea of doing something on writer's block.",
    ["A thought", "B chanced", "C hit", "D arrived"],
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

function McqList({
  items,
  start,
  namePrefix,
  state,
}: {
  items: [string, string[], string][];
  start: number;
  namePrefix: string;
  state: {
    answers: Record<string, string>;
    feedbackVisible: boolean;
    showAnswers: boolean;
    update: (id: string, value: string) => void;
  };
}) {
  return (
    <ol start={start} className="d1-workbook-list">
      {items.map(([prompt, options, answer], i) => {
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
                      name={`${namePrefix}${i}`}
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
                state.feedbackVisible ? answerResult(true, value, value === answer) : undefined
              }
              solution={state.showAnswers ? `Answer: ${answer}` : undefined}
            />
          </li>
        );
      })}
    </ol>
  );
}

export function ProgressTest1() {
  return (
    <article className="c1-overview c1-u2-practice c1-review" id="c1-pt1">
      <WorkbookExercise
        edition="c1-c2"
        unit="pt1"
        letter="A"
        instruction="Use the word given in capitals at the end of the line to form a word that fits in the space in the same line. (1 mark per answer)"
      >
        {(state) => (
          <div className="c1-review-passage">
            <strong>Car review: the XR1200</strong>
            <br />
            <br />
            Although still a relative (1){" "}
            <AnswerField state={state} item={1} id="1" answers={["newcomer"]} />{" "}
            <strong>(COME)</strong> to the world of high-performance sports cars, General Autos has
            (2) <AnswerField state={state} item={2} id="2" answers={["undergone"]} />{" "}
            <strong>(GO)</strong> quite a transformation since their first effort, the Xtreme,
            attracted such (3){" "}
            <AnswerField state={state} item={3} id="3" answers={["unfavourable"]} />{" "}
            <strong>(FAVOUR)</strong> comment in the motoring press, which led to disappointing
            sales. Their latest effort, the XR1200 (4){" "}
            <AnswerField state={state} item={4} id="4" answers={["convertible"]} />{" "}
            <strong>(CONVERT)</strong> , went into (5){" "}
            <AnswerField state={state} item={5} id="5" answers={["production"]} />{" "}
            <strong>(PRODUCE)</strong> last month, and I had the chance to test-drive one. To say
            that the XR1200 is better than the Xtreme is a huge (6){" "}
            <AnswerField state={state} item={6} id="6" answers={["understatement"]} />{" "}
            <strong>(STATE)</strong> . Not only is it much better, it represents a (7){" "}
            <AnswerField state={state} item={7} id="7" answers={["revolutionary"]} />{" "}
            <strong>(REVOLT)</strong> new approach to this class of car. From the seats to the angle
            of the steering wheel, everything on this car is (8){" "}
            <AnswerField state={state} item={8} id="8" answers={["adjustable"]} />{" "}
            <strong>(ADJUST)</strong> , meaning that you can set the car up to fit you perfectly.
            The engine, too, is easy to set up for maximum efficiency, with the help of powerful
            dual (9) <AnswerField state={state} item={9} id="9" answers={["processors"]} />{" "}
            <strong>(PROCESS)</strong> that monitor performance 1,000 times a second. Even the
            bodywork incorporates state-of-the-art ideas, with a new durable material that should
            mean that your XR1200 (10){" "}
            <AnswerField state={state} item={10} id="10" answers={["outlasts"]} />{" "}
            <strong>(LAST)</strong> almost anything else on the road.
          </div>
        )}
      </WorkbookExercise>

      <WorkbookExercise
        edition="c1-c2"
        unit="pt1"
        letter="B"
        instruction="Write one word in each gap. (1 mark per answer)"
      >
        {(state) => (
          <ol start={11} className="d1-workbook-list">
            {gapB.map(([prompt, answers], i) => (
              <li key={prompt}>
                {prompt.split("___").map((part, j) => (
                  <span key={j}>
                    {part}
                    {j < prompt.split("___").length - 1 && (
                      <AnswerField
                        state={state}
                        item={i + 11}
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
        unit="pt1"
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
        unit="pt1"
        letter="D"
        instruction="Complete using the words in the box. There is one word you will not need to use. (1 mark per answer)"
      >
        {(state) => (
          <>
            <ul className="c1-u2-bank">
              {boxD.map((word) => (
                <li key={word}>{word}</li>
              ))}
            </ul>
            <ol start={29} className="d1-workbook-list">
              {boxFillD.map(([prompt, answers], i) => (
                <li key={prompt}>
                  {prompt.split("___").map((part, j) => (
                    <span key={j}>
                      {part}
                      {j < prompt.split("___").length - 1 && (
                        <AnswerField
                          state={state}
                          item={i + 29}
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
        unit="pt1"
        letter="E"
        instruction="Write one word in each gap. (1 mark per answer)"
      >
        {(state) => (
          <div className="c1-review-passage">
            <strong>Instant decisions</strong>
            <br />
            <br />
            We often assume the best way to come to a decision is to (36){" "}
            <AnswerField state={state} item={36} id="1" answers={["take", "spend"]} /> ages taking
            (37) <AnswerField state={state} item={37} id="2" answers={["into"]} /> account a lot of
            information before we arrive (38){" "}
            <AnswerField state={state} item={38} id="3" answers={["at"]} /> our conclusion. We weigh
            the evidence (39) <AnswerField state={state} item={39} id="4" answers={["in"]} /> the
            belief that instant decisions are unreliable. However, there are arguments (40){" "}
            <AnswerField state={state} item={40} id="5" answers={["for"]} /> a reassessment of that
            view. It may be that from (41){" "}
            <AnswerField state={state} item={41} id="6" answers={["time"]} /> to time our
            subconscious mind does a better job (42){" "}
            <AnswerField state={state} item={42} id="7" answers={["in"]} /> a moment than our
            conscious mind does.
            <br />
            <br />
            When Evelyn Harrison, an expert on sculpture, (43){" "}
            <AnswerField state={state} item={43} id="8" answers={["was"]} /> shown a statue that the
            J. Paul Getty Museum had purchased for $10 million, she blurted (44){" "}
            <AnswerField state={state} item={44} id="9" answers={["out"]} /> that it was a fake. It
            came (45) <AnswerField state={state} item={45} id="10" answers={["as"]} /> a shock to
            the museum. Harrison was unable to explain why she had formed that impression, but it
            was enough to cast doubt (46){" "}
            <AnswerField state={state} item={46} id="11" answers={["on"]} /> the statue. Now most
            experts have come (47){" "}
            <AnswerField state={state} item={47} id="12" answers={["around", "round"]} /> to her
            position, but how did she tell the (48){" "}
            <AnswerField state={state} item={48} id="13" answers={["difference"]} /> between that
            and the real article so quickly?
            <br />
            <br />
            It&apos;s probable that her subconscious mind sorted through information that (49){" "}
            <AnswerField state={state} item={49} id="14" answers={["escaped"]} /> the notice of her
            conscious mind. Although we are rarely, (50){" "}
            <AnswerField state={state} item={50} id="15" answers={["if"]} /> ever, aware of our
            subconscious mind, it can be surprisingly effective.
          </div>
        )}
      </WorkbookExercise>

      <WorkbookExercise
        edition="c1-c2"
        unit="pt1"
        letter="F"
        instruction="Complete using the words in the box. You will have to use some words more than once. There is one word you will not need to use. (1 mark per answer)"
      >
        {(state) => (
          <>
            <ul className="c1-u2-bank">
              {boxF.map((word) => (
                <li key={word}>{word}</li>
              ))}
            </ul>
            <ol start={51} className="d1-workbook-list">
              {gapF.map(([prompt, answers], i) => (
                <li key={prompt}>
                  {prompt.split("___").map((part, j) => (
                    <span key={j}>
                      {part}
                      {j < prompt.split("___").length - 1 && (
                        <AnswerField
                          state={state}
                          item={i + 51}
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
        unit="pt1"
        letter="G"
        instruction="For each question, write one word which can be used in all three sentences. (1 mark per answer)"
      >
        {(state) => (
          <ol start={61} className="d1-workbook-list">
            {triples.map(([prompt, answers], i) => (
              <li key={prompt}>
                <div className="c1-review-prompt">
                  {prompt.split("___").map((part, j, parts) => (
                    <span key={j}>
                      {part}
                      {j < parts.length - 1 && (
                        <AnswerField
                          state={state}
                          item={i + 61}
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
        unit="pt1"
        letter="H"
        instruction="Write one word in each gap. (1 mark per answer)"
      >
        {(state) => (
          <ol start={67} className="d1-workbook-list">
            {gapH.map(([prompt, answers], i) => (
              <li key={prompt}>
                {prompt.split("___").map((part, j) => (
                  <span key={j}>
                    {part}
                    {j < prompt.split("___").length - 1 && (
                      <AnswerField
                        state={state}
                        item={i + 67}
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
        unit="pt1"
        letter="I"
        instruction="Choose the correct answer. (1 mark per answer)"
      >
        {(state) => <McqList items={multipleChoiceI} start={75} namePrefix="pt1i" state={state} />}
      </WorkbookExercise>

      <WorkbookExercise
        edition="c1-c2"
        unit="pt1"
        letter="J"
        instruction="Choose the correct answer. (1 mark per answer)"
      >
        {(state) => <McqList items={multipleChoiceJ} start={83} namePrefix="pt1j" state={state} />}
      </WorkbookExercise>

      <p className="c1-review-total">Total mark: 100</p>
    </article>
  );
}
