"use client";

import {
  WorkbookExercise,
  AnswerField,
  AnswerFeedback,
  answerResult,
} from "../destination/workbook-exercise";
import "./course.css";

const boxJ = [
  "board",
  "break",
  "check",
  "club",
  "crack",
  "hit",
  "paper",
  "put",
  "single",
  "summon",
  "wear",
];

const boxL = [
  "bully",
  "consultant",
  "curator",
  "dependant",
  "descendant",
  "extrovert",
  "minister",
  "monarch",
  "predecessor",
  "sibling",
  "spouse",
];

const transformations: [string, string][] = [
  [
    "'I haven't made any firm decisions yet,' said Laurence.\n**open**\nLaurence said he ___ at that time.",
    "had left his options open|had still left his options open|had kept his options open|had still kept his options open|was leaving his options open|was still leaving his options open|was keeping his options open|was still keeping his options open",
  ],
  [
    "Paul and Pete share so many similar interests.\n**common**\nPaul ___ Pete.",
    "has so much in common with|has so many interests in common with",
  ],
  [
    "It would be in your interest to take an earlier train on Sunday.\n**off**\nYou would ___ an earlier train on Sunday.",
    "be better off taking",
  ],
  [
    "I've become extremely good at missing the rush hour over the last few weeks.\n**fine**\nI've got missing the rush hour ___ over the last few weeks.",
    "down to a fine art",
  ],
  [
    "Although Rudy really didn't want to play cricket on Sunday, he agreed in the end.\n**dead**\nDespite ___ cricket on Sunday, Rudy agreed in the end.",
    "being dead against playing|being dead set against playing|him being dead against playing|him being dead set against playing|his being dead against playing|his being dead set against playing",
  ],
  [
    "Karen should be made responsible for dealing with customer complaints.\n**charge**\nIt's high time Karen ___ dealing with customer complaints.",
    "was in charge of|was put in charge of",
  ],
  [
    "My parents are furious with me for getting a tattoo and so have grounded me.\n**arms**\nMy parents, ___ getting a tattoo, have grounded me.",
    "who are up in arms about my|who are up in arms about me",
  ],
  [
    "'I don't think we're going to survive, David,' I said, but of course we did.\n**tale**\nI told David I thought we ___ , but of course we did.",
    "wouldn't live to tell the tale",
  ],
  [
    "I'd prefer to come out on top in the end, though!\n**laugh**\nI'd rather ___ in the end, though!",
    "have had the last laugh|I had the last laugh",
  ],
  [
    "I wish coffee didn't affect me.\n**effect**\nIf ___ me.",
    "only coffee had no effect on|only coffee didn't have an effect on|only coffee didn't have any effect on",
  ],
];

const triples: [string, string[]][] = [
  [
    "He's actually quite a ___ name in the world of bathroom fittings.\nIt was very ___ of you to admit you were wrong.\nThere's no need to make such a ___ thing out of this; it's not that important.",
    ["big"],
  ],
  [
    "Ted's got a bit of a ___ temper so don't say anything to upset him.\nWhy do I always seem to draw the ___ straw?\nWe're running ___ of sugar again.",
    ["short"],
  ],
  [
    "I'll be with you in a ___ of days.\nThat's not a fact, it's a ___ of opinion.\nNo ___ how much you try, you'll never get me to change my mind.",
    ["matter"],
  ],
  [
    "You'd better get your ___ together and start learning your lines.\nThey were caught in the ___ of handing over the drugs.\nAngie was just putting on an ___ – she wasn't really upset.",
    ["act"],
  ],
  [
    "We're going to be in ___ trouble if anyone catches us.\nThere was ___ silence for a second, then everyone started laughing.\nTurn left at the corner, and the cathedral's ___ ahead.",
    ["dead"],
  ],
  [
    "The suffering of those poor innocent people just makes me ___ at heart.\nI'm ___ and tired of her constant criticisms.\nWhere have you been? We've been worried ___ !",
    ["sick"],
  ],
  [
    "I hope the judge makes an ___ of him and throws him in jail.\nCould you give me a more specific ___ ?\nAs a teacher, you have to set an ___ to the children.",
    ["example"],
  ],
  [
    "Am I ___ in thinking you've just moved to Basingstoke?\nYou've got no ___ to answer me back like that.\nDo animals have the concept of ___ and wrong?",
    ["right"],
  ],
  [
    "Simon, this is Angela, my ___ half.\nLet's play draughts or, ___ yet, chess.\nDon't you think you had ___ think about this a bit more carefully?",
    ["better"],
  ],
  [
    "You're cutting it ___ , aren't you? The meeting's just about to start.\nMake sure you read the ___ print before you sign.\nThere's a ___ line between good business practice and corruption.",
    ["fine"],
  ],
];

const multipleChoiceE: [string, string[], string][] = [
  [
    "My jeans ___ in the wash and they're too small for me now.",
    ["A reduced", "B deteriorated", "C shrank", "D diminished"],
    "C",
  ],
  [
    "Would you like to arrange to pay by direct ___ ?",
    ["A debt", "B debit", "C deposit", "D dividend"],
    "B",
  ],
  [
    "I threw some biscuit ___ on the ground and a whole load of pigeons swooped down and started eating them.",
    ["A grains", "B specks", "C flakes", "D crumbs"],
    "D",
  ],
  [
    "The insects looked and tasted so horrible, I ___ with disgust as I tried to force them down.",
    ["A gloated", "B grinned", "C grimaced", "D chuckled"],
    "C",
  ],
  [
    "Have you been ___ against tetanus in the last ten years?",
    ["A prescribed", "B diagnosed", "C injected", "D inoculated"],
    "D",
  ],
  [
    "There's no way the police will be able to ___ this law.",
    ["A enforce", "B administer", "C dominate", "D reign"],
    "A",
  ],
  [
    "The union is seriously considering taking industrial ___ .",
    ["A activity", "B action", "C contract", "D reactor"],
    "B",
  ],
  [
    "Has Britain's influence in the world ___ since the Second World War?",
    ["A decayed", "B worsened", "C declined", "D devastated"],
    "C",
  ],
  [
    "Da Vinci's Mona Lisa is ___ ; if it was destroyed no amount of money could ever replace it.",
    ["A priceless", "B worthless", "C valueless", "D invaluable"],
    "A",
  ],
  [
    "I wouldn't call her a close friend. She's more of a/an ___ really.",
    ["A ancestor", "B successor", "C acquaintance", "D peer"],
    "C",
  ],
];

const verbForms: [string, string[]][] = [
  ["It's high time ___ the house painted. (**we / get**)", ["we got"]],
  [
    "___ to you from the start, I wouldn't be in this mess now. (**I / listen**)",
    ["Had I listened"],
  ],
  [
    "I do wish ___ Jim, but you have so it's too late now, isn't it? (**you / tell**)",
    ["you hadn't told"],
  ],
  [
    "___ English and American literature at university for three years, she went on to a highly successful career in journalism. (**study**)",
    ["Having studied"],
  ],
  [
    "Frank told me ___ to the aquarium several times that year already, so didn't really want to go again. (**he / go**)",
    ["he had been"],
  ],
  [
    "If ___ any faster, I'd be breaking the speed limit! (**I / drive**)",
    ["I drove", "I was driving", "I were driving", "I were to drive"],
  ],
  ["It's time for ___ your homework, young man. (**you / do**)", ["you to do"]],
  [
    "Would you sooner ___ Bill and Trisha round, or don't you mind if they come? (**I / invite**)",
    ["I didn't invite"],
  ],
  [
    "___ to hear tomorrow that you've been offered the job, how would you react? (**you / be**)",
    ["Were you"],
  ],
  [
    "___ to wait for over an hour to see a customer services officer put me in an extremely bad mood. (**make**)",
    ["Being made"],
  ],
];

const gapG: [string, string[]][] = [
  ["I hear Lizzie's taken ___ asking people to call her Elizabeth from now on.", ["to"]],
  [
    "He may have just lost the leadership election, but I wouldn't write ___ his political career just yet.",
    ["off"],
  ],
  ["We need to spread ___ in a long line and search the whole field thoroughly.", ["out"]],
  [
    "The initial proposals were watered ___ by the supervising committee to make them more acceptable to the board of directors.",
    ["down"],
  ],
  ["I heard about your father's illness. He is going to pull ___ , isn't he?", ["through"]],
  ["You mustn't let the bigger kids push you ___ !", ["around"]],
  ["I don't think Doug's eating properly. He looks like he's wasting ___ .", ["away"]],
  ["It didn't take me long to cotton ___ to the fact that Gareth was rather unpunctual.", ["on"]],
  ["How do you intend to drum ___ support for this?", ["up"]],
  ["I give ___ ! Tell me the answer.", ["in", "up"]],
];

const wordFormationH: [string, string, string[]][] = [
  ["Why do they put so many ___ in processed food?", "ADD", ["additives"]],
  ["If we ___ the photo, you'll see his face in much more detail.", "LARGE", ["enlarge"]],
  ["Don't you think it's a bit early to ___ blame?", "PORTION", ["apportion"]],
  [
    "Your comments may well have done ___ damage to management-union relations.",
    "REPAIR",
    ["irreparable"],
  ],
  ["This flat's a lot more ___ than the others we've seen.", "SPACE", ["spacious"]],
  [
    "The rumours are completely ___ and I would urge everyone not to believe them.",
    "SUBSTANCE",
    ["unsubstantiated"],
  ],
  [
    "Your credit card bill provides a record of all financial ___ carried out in the previous month.",
    "ACT",
    ["transactions", "activity", "acts"],
  ],
  [
    "Although we feel that the earth is stationary, in fact this is ___ . We're moving through space, and spinning, all the time.",
    "ILLUSION",
    ["illusory"],
  ],
  ["Too many families in this country still suffer from financial ___ .", "HARD", ["hardship"]],
  [
    "Being the hardest natural substance, diamond is practically ___ .",
    "DESTROY",
    ["indestructible"],
  ],
];

const wrongWordI: [string, string[]][] = [
  [
    "I don't mind whether we go out or stay in. It's six of one and half a **blot** of the other, really.",
    ["dozen"],
  ],
  ["That new office block really is a **face** on the landscape, isn't it?", ["blot"]],
  ["What's it like living right in the middle of the commuter **strings**?", ["belt"]],
  ["I hope Dad doesn't fly off the **pride** when I tell him I crashed the car.", ["handle"]],
  ["I found it hard to keep a straight **tape** when Mr Taylor was telling us off.", ["face"]],
  [
    "If I pull a few **dozen**, I don't think you'll have any problems getting planning permission.",
    ["strings"],
  ],
  [
    "We were hoping to open next Thursday, but we've been delayed by all the red **wavelength**.",
    ["tape"],
  ],
  ["This hotel really is the last **handle** in luxury.", ["word"]],
  ["This trophy here definitely takes **word** of place in my collection.", ["pride"]],
  [
    "I'm glad we're on the same **belt** over this; it would be awful if we disagreed.",
    ["wavelength"],
  ],
];

const phrasalJ: [string, string[]][] = [
  [
    "___ down on illegal immigration is this government's number one priority.",
    ["Cracking", "cracking"],
  ],
  [
    "The report completely ___ over the problem of the shortage of nurses; it just doesn't deal with it at all.",
    ["papers"],
  ],
  [
    "Shopkeepers in the town centre have ___ up windows in anticipation of rioting during the demonstration.",
    ["boarded"],
  ],
  ["We're having a solar-panelled water-heating system ___ in next week.", ["put"]],
  ["The Prime Minister ___ back at critics accusing her of being soft on crime.", ["hit"]],
  [
    "Three firefighters have been ___ out for bravery above and beyond the call of duty.",
    ["singled"],
  ],
  ["I'm thinking of ___ out that new jazz club tonight. Do you want to come along?", ["checking"]],
  [
    "Dad was completely against me getting my ears pierced but I ___ him down in the end.",
    ["wore"],
  ],
  [
    "Mrs Thompson's leaving at the end of term. Shall we ___ together and get her a leaving present?",
    ["club"],
  ],
  [
    "I don't know how I'm going to ___ up the courage to tell George he can't stay here after all.",
    ["summon"],
  ],
];

const matchingL: [string, string[]][] = [
  ["a specialising doctor", ["consultant"]],
  ["someone who is cruel to people smaller or weaker than they are", ["bully"]],
  ["someone who relies on you for financial support", ["dependant"]],
  ["a husband or wife", ["spouse"]],
  ["someone who did your job before you", ["predecessor"]],
  ["someone who looks after objects in a museum", ["curator"]],
  ["a relative of someone from a previous generation", ["descendant"]],
  ["someone who is lively in social situations", ["extrovert"]],
  ["a brother or sister", ["sibling"]],
  ["a king or queen", ["monarch"]],
];

const circleM: {
  before: string;
  choices: [string, string];
  after: string;
  answers: string[];
}[] = [
  {
    before: "I want you to give this the ",
    choices: ["tallest", "highest"],
    after: " priority.",
    answers: ["highest"],
  },
  {
    before: "At long ",
    choices: ["last", "end"],
    after: ", a washing powder that really does clean whiter than white.",
    answers: ["last"],
  },
  {
    before: "Good hairdressers are a bit thin on the ",
    choices: ["land", "ground"],
    after: " round here.",
    answers: ["ground"],
  },
  {
    before: "Why don't you ",
    choices: ["table", "chair"],
    after: " a proposal at the next meeting?",
    answers: ["table"],
  },
  {
    before: "Cleaner air would really improve our ",
    choices: ["quality", "standard"],
    after: " of life.",
    answers: ["quality"],
  },
  {
    before: "It's just a ",
    choices: ["stomach", "gut"],
    after: " reaction but I'd say he's lying.",
    answers: ["gut"],
  },
  {
    before: "The King in his graciousness will deign to ",
    choices: ["consent", "grant"],
    after: " your request, Bolitho.",
    answers: ["grant"],
  },
  {
    before: "Teenagers who start smoking often do so as a result of peer ",
    choices: ["pressure", "force"],
    after: ".",
    answers: ["pressure"],
  },
  {
    before: "That's a ",
    choices: ["model", "brand"],
    after: " new Rolls Royce!",
    answers: ["brand"],
  },
  {
    before: "The typical ",
    choices: ["nuclear", "atomic"],
    after: " family consists of two parents and two children.",
    answers: ["nuclear"],
  },
];

const gapN: [string, string[]][] = [
  ["Tony doesn't really fancy going out tonight and ___ do I, to be honest.", ["neither", "nor"]],
  [
    "If you haven't got ___ money to buy ice creams as well as chocolate, just get the chocolate.",
    ["enough"],
  ],
  ["If ___ the flight got in at a reasonable time.", ["only"]],
  ["___ as we wanted to take the flat, we just couldn't arrange a mortgage in time.", ["Much"]],
  ["Even ___ you do feel better tomorrow, it's probably better if you don't go to school.", ["if"]],
  [
    "The Prime Minister said that we should all carry on as normal ___ the increased risk of attack.",
    ["despite"],
  ],
  ["The film is ___ near as good as the book.", ["nowhere"]],
  [
    "I do find ___ hard to believe that it will be possible one day to travel through time.",
    ["it"],
  ],
  [
    "You're talking as ___ you understood what Sean's going through. You don't, you know!",
    ["if", "though"],
  ],
  ["___ did we realise that we were next on the list.", ["Little"]],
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

export function ProgressTest2() {
  return (
    <article className="c1-overview c1-u2-practice c1-review" id="c1-pt2">
      <WorkbookExercise
        edition="c1-c2"
        unit="pt2"
        letter="A"
        instruction="Use the word given in capitals to form a word that fits in the space. (1 mark per answer)"
      >
        {(state) => (
          <div className="c1-review-passage">
            <strong>The RNLI</strong>
            <br />
            <br />
            The RNLI (Royal National Lifeboat Institution) is an organisation (1){" "}
            <AnswerField state={state} item={1} id="1" answers={["independent"]} />{" "}
            <strong>(DEPEND)</strong> of government control, dedicated to saving lives at sea. The
            RNLI has an active fleet of several hundred lifeboats around the length and (2){" "}
            <AnswerField state={state} item={2} id="2" answers={["breadth"]} />{" "}
            <strong>(BROAD)</strong> of Britain&apos;s coastline. Since it was founded in 1824, the
            RNLI has had an extremely (3){" "}
            <AnswerField state={state} item={3} id="3" answers={["significant"]} />{" "}
            <strong>(SIGNIFY)</strong> impact on maritime safety, saving over 130,000 lives. Because
            the RNLI is not funded by the government, it relies on the (4){" "}
            <AnswerField state={state} item={4} id="4" answers={["goodwill"]} />{" "}
            <strong>(GOOD)</strong> of the public to cover its costs, its income coming from
            membership fees and (5){" "}
            <AnswerField state={state} item={5} id="5" answers={["charitable"]} />{" "}
            <strong>(CHARITY)</strong> donations. Some people have raised (6){" "}
            <AnswerField state={state} item={6} id="6" answers={["objections"]} />{" "}
            <strong>(OBJECT)</strong> to this, saying that such an (7){" "}
            <AnswerField state={state} item={7} id="7" answers={["invaluable"]} />{" "}
            <strong>(VALUE)</strong> service should be government-funded. The lifeboat crews are
            almost all volunteers. They are generally (8){" "}
            <AnswerField state={state} item={8} id="8" answers={["acknowledged", "known"]} />{" "}
            <strong>(KNOW)</strong> by the British people as being (9){" "}
            <AnswerField state={state} item={9} id="9" answers={["exemplary"]} />{" "}
            <strong>(EXAMPLE)</strong> in their (10){" "}
            <AnswerField state={state} item={10} id="10" answers={["selflessness"]} />{" "}
            <strong>(SELF)</strong>, frequently putting their lives at risk to save others.
          </div>
        )}
      </WorkbookExercise>

      <WorkbookExercise
        edition="c1-c2"
        unit="pt2"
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
        unit="pt2"
        letter="C"
        instruction="Write one word in each gap. (1 mark per answer)"
      >
        {(state) => (
          <div className="c1-review-passage">
            <strong>Krakatoa</strong>
            <br />
            <br />
            Volcanic eruption has been a constant threat to our natural environment for millions of
            years, but seldom in recent times (21){" "}
            <AnswerField state={state} item={21} id="1" answers={["has"]} /> a volcano erupted with
            the ferocity of Krakatoa.
            <br />
            <br />
            Krakatoa, (22) <AnswerField state={state} item={22} id="2" answers={["which"]} /> is a
            volcanic island group in Indonesia, erupted on 27th August 1883. (23){" "}
            <AnswerField state={state} item={23} id="3" answers={["Not"]} /> only was the explosion
            (24) <AnswerField state={state} item={24} id="4" answers={["so"]} /> loud that it was
            heard as far away (more than 3,000 km) as Perth in Australia, but it is also recognised
            as (25) <AnswerField state={state} item={25} id="5" answers={["being"]} /> the loudest
            sound (26) <AnswerField state={state} item={26} id="6" answers={["ever"]} /> recorded.
            <br />
            <br />
            Tens of thousands of people in the region were killed, many (27){" "}
            <AnswerField
              state={state}
              item={27}
              id="7"
              answers={["drowning", "dying", "perishing"]}
            />{" "}
            in the enormous tsunamis which the eruption produced – tsunamis which eventually reached
            South Africa and the English Channel.
            <br />
            <br />
            The explosion also had a major effect on the (28){" "}
            <AnswerField state={state} item={28} id="8" answers={["entire", "whole"]} />{" "}
            world&apos;s weather system. The volcanic dust in the atmosphere reduced the (29){" "}
            <AnswerField state={state} item={29} id="9" answers={["amount"]} /> of sunlight reaching
            the earth&apos;s surface, reducing global temperatures by more than one degree
            centigrade. Only after five years had passed (30){" "}
            <AnswerField state={state} item={30} id="10" answers={["did"]} /> global temperatures
            begin to return to normal.
          </div>
        )}
      </WorkbookExercise>

      <WorkbookExercise
        edition="c1-c2"
        unit="pt2"
        letter="D"
        instruction="For each question, write one word which can be used in all three sentences. (1 mark per answer)"
      >
        {(state) => (
          <ol start={31} className="d1-workbook-list">
            {triples.map(([prompt, answers], i) => (
              <li key={prompt}>
                <div className="c1-review-prompt">
                  {prompt.split("___").map((part, j, parts) => (
                    <span key={j}>
                      {part}
                      {j < parts.length - 1 && (
                        <AnswerField
                          state={state}
                          item={i + 31}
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
        unit="pt2"
        letter="E"
        instruction="Choose the correct answer. (1 mark per answer)"
      >
        {(state) => <McqList items={multipleChoiceE} start={41} namePrefix="pt2e" state={state} />}
      </WorkbookExercise>

      <WorkbookExercise
        edition="c1-c2"
        unit="pt2"
        letter="F"
        instruction="Complete using the correct form of the verbs in brackets. (1 mark per answer)"
      >
        {(state) => (
          <ol start={51} className="d1-workbook-list">
            {verbForms.map(([prompt, answers], i) => (
              <li key={prompt}>
                <div className="c1-review-prompt">
                  {prompt.split("___").map((part, j) => (
                    <span key={j}>
                      {formatReviewText(part)}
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
                </div>
              </li>
            ))}
          </ol>
        )}
      </WorkbookExercise>

      <WorkbookExercise
        edition="c1-c2"
        unit="pt2"
        letter="G"
        instruction="Write one word in each gap. (1 mark per answer)"
      >
        {(state) => (
          <ol start={61} className="d1-workbook-list">
            {gapG.map(([prompt, answers], i) => (
              <li key={prompt}>
                {prompt.split("___").map((part, j) => (
                  <span key={j}>
                    {part}
                    {j < prompt.split("___").length - 1 && (
                      <AnswerField
                        state={state}
                        item={i + 61}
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
        unit="pt2"
        letter="H"
        instruction="Complete the sentences by changing the form of the word in capitals. (1 mark per answer)"
      >
        {(state) => (
          <ol start={71} className="d1-workbook-list">
            {wordFormationH.map(([prompt, capital, answers], i) => (
              <li key={prompt}>
                {prompt.split("___").map((part, j) => (
                  <span key={j}>
                    {part}
                    {j < prompt.split("___").length - 1 && (
                      <AnswerField
                        state={state}
                        item={i + 71}
                        id={String(i + 1)}
                        answers={answers}
                      />
                    )}
                  </span>
                ))}{" "}
                <strong>({capital})</strong>
              </li>
            ))}
          </ol>
        )}
      </WorkbookExercise>

      <WorkbookExercise
        edition="c1-c2"
        unit="pt2"
        letter="I"
        instruction="Each of the words in bold is in the wrong sentence. Rewrite them correctly. (1 mark per answer)"
      >
        {(state) => (
          <ol start={81} className="d1-workbook-list">
            {wrongWordI.map(([prompt, answers], i) => (
              <li key={prompt}>
                <div className="c1-review-prompt">
                  {formatReviewText(prompt)}{" "}
                  <AnswerField state={state} item={i + 81} id={String(i + 1)} answers={answers} />
                </div>
              </li>
            ))}
          </ol>
        )}
      </WorkbookExercise>

      <WorkbookExercise
        edition="c1-c2"
        unit="pt2"
        letter="J"
        instruction="Complete using the words in the box in the correct form. There is one word you will not need. (1 mark per answer)"
      >
        {(state) => (
          <>
            <ul className="c1-u2-bank">
              {boxJ.map((word) => (
                <li key={word}>{word}</li>
              ))}
            </ul>
            <ol start={91} className="d1-workbook-list">
              {phrasalJ.map(([prompt, answers], i) => (
                <li key={prompt}>
                  {prompt.split("___").map((part, j) => (
                    <span key={j}>
                      {part}
                      {j < prompt.split("___").length - 1 && (
                        <AnswerField
                          state={state}
                          item={i + 91}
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
        unit="pt2"
        letter="K"
        instruction="Write one word in each gap. (1 mark per answer)"
      >
        {(state) => (
          <div className="c1-review-passage">
            <p>
              <strong>Jenny:</strong> Hi Penny! Long time no (101){" "}
              <AnswerField state={state} item={101} id="1" answers={["see"]} /> !
            </p>
            <p>
              <strong>Penny:</strong> Hi Jen! Yeah, it has been a long time, hasn&apos;t it? I
              haven&apos;t had much free time recently. I&apos;ve got such a lot (102){" "}
              <AnswerField state={state} item={102} id="2" answers={["on", "happening"]} /> at work
              at the moment.
            </p>
            <p>
              <strong>Jenny:</strong> Getting on (103){" "}
              <AnswerField state={state} item={103} id="3" answers={["top"]} /> of you, is it?
            </p>
            <p>
              <strong>Penny:</strong> That&apos;s about the (104){" "}
              <AnswerField state={state} item={104} id="4" answers={["size", "extent"]} /> of it,
              yes. The truth is I&apos;m my own (105){" "}
              <AnswerField state={state} item={105} id="5" answers={["worst"]} /> enemy. I take on
              far too many projects for my own good. I&apos;m going to have to cut back in the very
              (106) <AnswerField state={state} item={106} id="6" answers={["near"]} /> future,
              otherwise I&apos;ll go mad!
            </p>
            <p>
              <strong>Jenny:</strong> Well, as a (107){" "}
              <AnswerField state={state} item={107} id="7" answers={["matter"]} /> of fact, I&apos;m
              glad I ran into you. Sharon and I are having a little get-together on Friday night. Do
              feel (108) <AnswerField state={state} item={108} id="8" answers={["free"]} /> to come
              along. We&apos;d love to see you.
            </p>
            <p>
              <strong>Penny:</strong> Thanks! I&apos;ll certainly (109){" "}
              <AnswerField state={state} item={109} id="9" answers={["do"]} /> my best.
            </p>
            <p>
              <strong>Jenny:</strong> You&apos;re in for a (110){" "}
              <AnswerField state={state} item={110} id="10" answers={["treat"]} /> if you do make
              it. Sharon&apos;s doing her wonderful lamb curry!
            </p>
            <p>
              <strong>Penny:</strong> Lovely!
            </p>
          </div>
        )}
      </WorkbookExercise>

      <WorkbookExercise
        edition="c1-c2"
        unit="pt2"
        letter="L"
        instruction="Match a word from the box with each phrase. You will not need one of the words. (1 mark per answer)"
      >
        {(state) => (
          <>
            <ul className="c1-u2-bank">
              {boxL.map((word) => (
                <li key={word}>{word}</li>
              ))}
            </ul>
            <ol start={111} className="d1-workbook-list">
              {matchingL.map(([prompt, answers], i) => (
                <li key={prompt}>
                  {prompt}{" "}
                  <AnswerField state={state} item={i + 111} id={String(i + 1)} answers={answers} />
                </li>
              ))}
            </ol>
          </>
        )}
      </WorkbookExercise>

      <WorkbookExercise
        edition="c1-c2"
        unit="pt2"
        letter="M"
        instruction="Circle the correct word. (1 mark per answer)"
      >
        {(state) => (
          <ol start={121} className="d1-workbook-list">
            {circleM.map((item, i) => {
              const id = String(i + 1);
              const value = state.answers[id] ?? "";
              const correct = item.answers.some(
                (answer) => answer.toLowerCase() === value.toLowerCase(),
              );
              return (
                <li key={item.before + item.after}>
                  <p className="c1-inline-choice">
                    {item.before}
                    {item.choices.map((choice) => {
                      const selected = value === choice;
                      return (
                        <button
                          key={choice}
                          type="button"
                          className="d1-word-choice"
                          data-selected={selected || undefined}
                          data-result={
                            state.feedbackVisible && selected
                              ? correct
                                ? "correct"
                                : "incorrect"
                              : undefined
                          }
                          onClick={() => state.update(id, choice)}
                        >
                          {choice}
                        </button>
                      );
                    })}
                    {item.after}
                  </p>
                  <AnswerFeedback
                    result={state.feedbackVisible ? answerResult(true, value, correct) : undefined}
                    solution={state.showAnswers ? `Answer: ${item.answers.join(" / ")}` : undefined}
                  />
                </li>
              );
            })}
          </ol>
        )}
      </WorkbookExercise>

      <WorkbookExercise
        edition="c1-c2"
        unit="pt2"
        letter="N"
        instruction="Write one word in each gap. (1 mark per answer)"
      >
        {(state) => (
          <ol start={131} className="d1-workbook-list">
            {gapN.map(([prompt, answers], i) => (
              <li key={prompt}>
                {prompt.split("___").map((part, j) => (
                  <span key={j}>
                    {part}
                    {j < prompt.split("___").length - 1 && (
                      <AnswerField
                        state={state}
                        item={i + 131}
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

      <p className="c1-review-total">Total mark: 150</p>
    </article>
  );
}
