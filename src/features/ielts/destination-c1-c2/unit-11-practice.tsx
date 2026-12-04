"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "./course.css";

const KEY = "destination-c1-c2:unit-11";
const EVENT = "destination-c1-c2:answers";
const empty = () => "{}";
function read() {
  try {
    return localStorage.getItem(KEY) ?? "{}";
  } catch {
    return "{}";
  }
}
function subscribe(fn: () => void) {
  window.addEventListener(EVENT, fn);
  window.addEventListener("storage", fn);
  return () => {
    window.removeEventListener(EVENT, fn);
    window.removeEventListener("storage", fn);
  };
}
const norm = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/\s+/g, " ")
    .replace(/[.!?]+$/, "");
function rich(text: string) {
  return text.split(/(\*\*.*?\*\*|\*.*?\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**"))
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={index}>{part.slice(1, -1)}</em>;
    return part;
  });
}
type Item = {
  prompt: string;
  answers: string[];
  choices?: string[];
  stem?: string;
};
type Exercise = {
  letter: string;
  instruction: string;
  items: Item[];
  bank?: string[];
  passage?: string;
  title?: string;
  type?: "matching" | "circle" | "choice";
};

const matchLetters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];

const ex: Exercise[] = [
  {
    letter: "A",
    type: "matching",
    instruction: "Match to make sentences.",
    bank: [
      "A we might get served a bit more quickly.",
      "B give us a call and we'll come to pick you up.",
      "C very few people would obey the law.",
      "D you wouldn't get hiccups, would you?",
      "E they have to go through a complicated procedure.",
      "F we'd be happy to give you a good reference.",
      "G I'm pretty sure they won't let you check in.",
      "H more areas of natural beauty will be destroyed.",
      "I we'll have enough time to see a few sights.",
      "J you can't really complain about the government.",
    ],
    items: [
      { prompt: "If you stay with us for three days,", answers: ["I"], choices: matchLetters },
      {
        prompt: "If you decide not to vote in the election,",
        answers: ["J"],
        choices: matchLetters,
      },
      {
        prompt: "If you didn't eat your lunch so fast,",
        answers: ["D"],
        choices: matchLetters,
      },
      {
        prompt: "If there were a few more people working,",
        answers: ["A"],
        choices: matchLetters,
      },
      {
        prompt: "If you forget to take your passport,",
        answers: ["G"],
        choices: matchLetters,
      },
      {
        prompt: "If the hire car isn't there when you arrive,",
        answers: ["B"],
        choices: matchLetters,
      },
      {
        prompt: "If the city continues to expand,",
        answers: ["H"],
        choices: matchLetters,
      },
      {
        prompt: "If the police didn't fine people,",
        answers: ["C"],
        choices: matchLetters,
      },
      {
        prompt: "If you did decide to leave the company,",
        answers: ["F"],
        choices: matchLetters,
      },
      { prompt: "If MPs wish to resign,", answers: ["E"], choices: matchLetters },
    ],
  },
  {
    letter: "B",
    instruction: "Rewrite using an appropriate conditional form, starting with the words given.",
    items: [
      {
        stem: "Sue didn't get me a birthday present, which is why I didn't get her one.",
        prompt: "If Sue ___",
        answers: ["had got me a birthday present, I would have got her one"],
      },
      {
        stem: "We didn't pay them on time because they made a mistake with our order.",
        prompt: "If they ___",
        answers: ["hadn't made a mistake with our order, we would have paid them on time"],
      },
      {
        stem: "The climate is undergoing such radical changes that scientists are worried.",
        prompt: "If ___",
        answers: [
          "the climate wasn't undergoing such radical changes, scientists wouldn't be so worried",
          "the climate weren't undergoing such radical changes, scientists wouldn't be so worried",
        ],
      },
      {
        stem: "Did California become an important area because they found gold there?",
        prompt: "Would ___?",
        answers: ["California have become an important area if they hadn't found gold there"],
      },
      {
        stem: "It's the sunset that attracts tourists to that place.",
        prompt: "If it ___",
        answers: [
          "wasn't for the sunset, tourists wouldn't be attracted to that place",
          "weren't for the sunset, tourists wouldn't be attracted to that place",
          "wasn't for the sunset, tourists wouldn't go to that place",
          "weren't for the sunset, tourists wouldn't go to that place",
        ],
      },
      {
        stem: "There was a traffic jam on the motorway so I was late for my interview.",
        prompt: "If there ___",
        answers: [
          "hadn't been a traffic jam on the motorway, I wouldn't have been late for my interview",
        ],
      },
      {
        stem: "I suggest you use a sunblock, and then you won't go red.",
        prompt: "If I were ___",
        answers: ["you, I would use a sunblock and then you wouldn't go red"],
      },
      {
        stem: "The accident happened as a result of the driver's not paying attention to the road.",
        prompt: "If the driver ___",
        answers: ["had been paying attention to the road, the accident wouldn't have happened"],
      },
    ],
  },
  {
    letter: "C",
    instruction:
      "Complete using the correct form of the verbs in bold. Add any other words you need.",
    title: "7th March",
    passage:
      "So, today marks one year since I became a Park Ranger. If I (1) [[1]] (**do**) that then, I never (2) [[2]] (**have**) so many fantastic experiences. If you (3) [[3]] (**ask**) me now, I would say that I knew nothing when I started, but I've learnt a huge amount. In a typical day, I'll deal with complaints, check on the running of the park and lead guided tours, if any (4) [[4]] (**book**). If it's low season, I (5) [[5]] (**have**) time to check on forest management and fire control measures. It can get stressful at times, especially if visitors to the park (6) [[6]] (**get**) lost or injured. We had a case last week, which wouldn't (7) [[7]] (**happen**) if the woman involved (8) [[8]] (**be**) a bit more careful. You see, if you (9) [[9]] (**wander**) around a large National Park like this without a map, you're bound to get lost. This particular case might (10) [[10]] (**be**) so bad if it (11) [[11]] (**start**) raining. She was only wearing light clothes, so she was wet through and freezing when we found her. I dread to think what might (12) [[12]] (**happen**) if we hadn't!",
    items: [
      { prompt: "", answers: ["hadn't done"] },
      { prompt: "", answers: ["would have had"] },
      { prompt: "", answers: ["asked"] },
      { prompt: "", answers: ["are booked", "have been booked"] },
      { prompt: "", answers: ["have", "will have"] },
      { prompt: "", answers: ["get", "have got"] },
      { prompt: "", answers: ["have happened"] },
      { prompt: "", answers: ["had been"] },
      { prompt: "", answers: ["wander"] },
      { prompt: "", answers: ["not have been"] },
      { prompt: "", answers: ["hadn't started"] },
      { prompt: "", answers: ["have happened"] },
    ],
  },
  {
    letter: "D",
    type: "circle",
    instruction: "Circle the correct word or phrase.",
    items: [
      {
        prompt: "If we hadn't taken a wrong turning back there, we wouldn't ___ in this mess now.",
        choices: ["be", "have been"],
        answers: ["be"],
      },
      {
        prompt: "___ you need any further assistance, please don't hesitate to ask.",
        choices: ["Should", "Would"],
        answers: ["Should"],
      },
      {
        prompt: "___ warned people in time, a lot more lives could have been lost.",
        choices: ["Had they not", "Hadn't they"],
        answers: ["Had they not"],
      },
      {
        prompt:
          "If you ___ last weekend when the boss asked you, then you wouldn't have to work this weekend.",
        choices: ["worked", "had worked"],
        answers: ["had worked"],
      },
      {
        prompt:
          "Were all the members of staff to attend the conference, would the hotel ___ enough rooms for everyone?",
        choices: ["have", "have had"],
        answers: ["have"],
      },
      {
        prompt:
          "Had the government acted sooner, the general public wouldn't ___ so much about the current situation.",
        choices: ["be worrying", "have worried"],
        answers: ["be worrying"],
      },
      {
        prompt:
          "Tom Cruise wouldn't be the star he is today ___ made a good impression in his early films.",
        choices: ["had he not", "should he not have"],
        answers: ["had he not"],
      },
      {
        prompt: "___ to build more roads, the traffic system would collapse by 2020.",
        choices: ["Weren't we", "Were we not"],
        answers: ["Were we not"],
      },
      {
        prompt:
          "It would be hard enough to pass the exam tomorrow even if you ___ to all the lectures this year.",
        choices: ["went", "had gone"],
        answers: ["had gone"],
      },
      {
        prompt: "You can contact the hotel manager on extension 142 ___ you need to.",
        choices: ["should", "could"],
        answers: ["should"],
      },
      {
        prompt: "___ receive confirmation of your flight by e-mail, please click the link below.",
        choices: ["Shouldn't you", "Should you not"],
        answers: ["Should you not"],
      },
      {
        prompt: "I would have asked the person for ID before I let him in, if I ___ you.",
        choices: ["were", "have been"],
        answers: ["were"],
      },
    ],
  },
  {
    letter: "E",
    instruction: "Complete using the words in the box.",
    bank: ["case", "condition", "long", "otherwise", "provided", "so", "suppose", "unless"],
    items: [
      {
        prompt:
          "Do you want a highly-paid career, and, if ___, are you prepared to retrain? Contact us.",
        answers: ["so"],
      },
      {
        prompt: "I'm quite happy to lend you money, as ___ as you make sure I get it back.",
        answers: ["long"],
      },
      {
        prompt:
          "The village fair should be a great success, ___ we don't have the same problems with the weather as last year.",
        answers: ["provided"],
      },
      {
        prompt: "It'd be great to see you on Saturday evening, ___ you've already got other plans.",
        answers: ["unless"],
      },
      {
        prompt: "Could you go to the shop for me? I have to stay in in ___ the courier comes.",
        answers: ["case"],
      },
      {
        prompt: "Your idea sounds fine in theory, but just ___ something goes wrong. What then?",
        answers: ["suppose"],
      },
      {
        prompt: "Write your name at the top of your essay, ___ I won't know which one's yours.",
        answers: ["otherwise"],
      },
      {
        prompt:
          "The judge allowed the accused to stay at home on ___ she reported to the police every morning.",
        answers: ["condition"],
      },
    ],
  },
  {
    letter: "F",
    instruction: "Write one word in each gap.",
    items: [
      {
        prompt:
          "I would never be able to afford a new house if ___ wasn't for all the overtime I've been doing.",
        answers: ["it"],
      },
      {
        prompt:
          "If it hadn't ___ for the fact that his uncle was a partner in the business, Angus would never have got the job.",
        answers: ["been"],
      },
      {
        prompt: "How do you think you'd feel if someone happened ___ damage your car like that?",
        answers: ["to"],
      },
      {
        prompt: "___ for the kindness of a complete stranger, I would never have found the hotel.",
        answers: ["But"],
      },
      {
        prompt:
          "I don't think I'd be surprised in the slightest ___ Paul were to suddenly announce that he was moving abroad.",
        answers: ["if"],
      },
      {
        prompt:
          "Don't forget to mention the new schedule to Veronica if you ___ happen to see her this evening.",
        answers: ["should"],
      },
      {
        prompt:
          "Football matches would be ideal family outings ___ it not for the danger of violence.",
        answers: ["were"],
      },
      {
        prompt:
          "If it hadn't been ___ the children, I'm sure Trisha would have left Tom a long time ago.",
        answers: ["for"],
      },
      {
        prompt: "I would have lost the game ___ it not been for some quick thinking.",
        answers: ["had"],
      },
      {
        prompt: "If you ___ find the book I was asking you about, give me a call.",
        answers: ["should", "do"],
      },
    ],
  },
  {
    letter: "G",
    instruction: "Rewrite the sentences, starting with the words given.",
    items: [
      {
        stem: "The only reason we won the contract was Debbie's fantastic presentation.",
        prompt: "We wouldn't have ___",
        answers: [
          "won the contract if it hadn't been for Debbie's fantastic presentation",
          "won the contract had it not been for Debbie's fantastic presentation",
        ],
      },
      {
        stem: "The eventual arrival of the ferry prevented a fight from breaking out amongst the passengers.",
        prompt: "If it hadn't been for ___",
        answers: [
          "the eventual arrival of the ferry, a fight would have broken out amongst the passengers",
        ],
      },
      {
        stem: "None of the passengers was injured because of the driver's quick reaction.",
        prompt: "But ___",
        answers: [
          "for the driver's quick reaction, some of the passengers would have been injured",
          "for the driver's quick reaction, the passengers would have been injured",
        ],
      },
      {
        stem: "We'll have to cancel the meeting if Wendy doesn't turn up soon.",
        prompt: "Unless ___",
        answers: ["Wendy turns up soon, we'll have to cancel the meeting"],
      },
      {
        stem: "Mr Jones would be quite lonely if he didn't have his daughter's visits.",
        prompt: "Were it ___",
        answers: ["not for his daughter's visits, Mr Jones would be quite lonely"],
      },
      {
        stem: "Here's my phone number, because you might need it.",
        prompt: "In case ___",
        answers: ["you need it, here's my phone number"],
      },
      {
        stem: "Agree to be back by midnight and you can go.",
        prompt: "Providing ___",
        answers: [
          "you are back by midnight, you can go",
          "you agree to be back by midnight, you can go",
        ],
      },
      {
        stem: "Officer Hughes prevented the robbers from escaping.",
        prompt: "Had it ___",
        answers: ["not been for Officer Hughes, the robbers would have escaped"],
      },
    ],
  },
  {
    letter: "H",
    type: "choice",
    instruction: "Choose the correct answer.",
    items: [
      {
        prompt: "If you saw another student cheating in an exam, ___ somebody?",
        choices: ["A did you tell", "B do you tell", "C would you tell", "D have you told"],
        answers: ["C"],
      },
      {
        prompt: "Make sure you mix the ingredients well, ___ you might get lumps in your cake.",
        choices: ["A unless", "B otherwise", "C provided", "D supposing"],
        answers: ["B"],
      },
      {
        prompt: "Were ___ my dad, I would never have started playing tennis in the first place.",
        choices: ["A it for", "B it hadn't been for", "C it to be for", "D it not for"],
        answers: ["D"],
      },
      {
        prompt: "If I ___ hear from Nigel, I'll tell him you were asking after him.",
        choices: ["A happened", "B should happen to", "C should to", "D will happen to"],
        answers: ["B"],
      },
      {
        prompt: "The book would have been perfect ___ the ending.",
        choices: [
          "A had it not been for",
          "B it had not been for",
          "C it hadn't been for",
          "D hadn't it been for",
        ],
        answers: ["A"],
      },
      {
        prompt: "If you hadn't taken the money, you ___ in prison now.",
        choices: ["A wouldn't have been", "B hadn't been", "C haven't been", "D wouldn't be"],
        answers: ["D"],
      },
      {
        prompt: "Do you think that if we ___ earlier we might not have missed the coach?",
        choices: ["A have been leaving", "B left", "C had left", "D have left"],
        answers: ["C"],
      },
      {
        prompt: "Unless Ray ___ here soon, I'm going to leave because I'm getting bored.",
        choices: ["A doesn't get", "B gets", "C won't get", "D will get"],
        answers: ["B"],
      },
      {
        prompt: "What if I ___ you that there's a good chance I can get tickets for the concert?",
        choices: ["A were to tell", "B were telling", "C have told", "D would to tell"],
        answers: ["A"],
      },
      {
        prompt:
          "If there ___ happen to be any reason for late delivery, please inform our Accounts Department.",
        choices: ["A might", "B could", "C would", "D should"],
        answers: ["D"],
      },
    ],
  },
  {
    letter: "I",
    instruction: "Write one word in each gap.",
    title: "CFCs",
    passage:
      "Had (1) [[1]] not been for the invention of CFCs (chlorofluorocarbons) in the 1920s, at least one environmental problem might have been avoided. In fact, (2) [[2]] they to be invented today, they (3) [[3]] no doubt be immediately banned. For fifty years, though, if you bought an air conditioner or a spray, there (4) [[4]] a good chance that it contained CFCs – and those CFCs are still around in the atmosphere.\n\nIf you (5) [[5]] able to travel into the upper layers of the atmosphere, you (6) [[6]] see the chlorine and fluorine from CFCs breaking down the ozone (a form of oxygen). Ozone could damage your lungs (7) [[7]] you were to breathe it, but high in the atmosphere it performs the function of blocking ultraviolet rays from the sun, rays which can cause skin cancer if you (8) [[8]] exposed to them. We might (9) [[9]] have known about the process (10) [[10]] it not been for the work of two American scientists, Frank Rowland and Mario Molina. A number of industries fought against their conclusions, and might have won (11) [[11]] the evidence not been so clear. Rowland and Molina received the Nobel Prize for Chemistry in 1995 for their work on the ozone layer, but (12) [[12]] which we might today be facing an even greater problem.",
    items: [
      { prompt: "", answers: ["it"] },
      { prompt: "", answers: ["were"] },
      { prompt: "", answers: ["would"] },
      { prompt: "", answers: ["was"] },
      { prompt: "", answers: ["were"] },
      { prompt: "", answers: ["would", "could"] },
      { prompt: "", answers: ["if"] },
      { prompt: "", answers: ["are", "get"] },
      { prompt: "", answers: ["not", "never"] },
      { prompt: "", answers: ["had"] },
      { prompt: "", answers: ["had"] },
      { prompt: "", answers: ["for"] },
    ],
  },
  {
    letter: "J",
    instruction:
      "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between three and eight words, including the word given.",
    items: [
      {
        prompt:
          "Without this new diet, Henry would never have lost so much weight.\nit\nHad ___ this new diet, Henry would never have lost so much weight.",
        answers: ["it not been for"],
      },
      {
        prompt:
          "Unless the plans change, we'll see you on the 19th.\nno\nProvided ___ the plans, we'll see you on the 19th.",
        answers: [
          "(that) there are no changes to",
          "that there are no changes to",
          "there are no changes to",
        ],
      },
      {
        prompt:
          "If you applied now, there's a good chance you would get the job.\napply\nWere ___ , there's a good chance you would get the job.",
        answers: ["you to apply now"],
      },
      {
        prompt:
          "I didn't know about your problem so I didn't offer to help.\nhave\nIf I'd known about your problem, ___ to help.",
        answers: ["I would have offered"],
      },
      {
        prompt:
          "It could get cold at night, so take some warm clothes.\nin\nTake some warm clothes ___ cold at night.",
        answers: ["in case it gets"],
      },
      {
        prompt:
          "I'd love to travel the world if I didn't have to pay off my mortgage.\nhaving\nWere ___ to pay off my mortgage, I'd love to travel the world.",
        answers: ["it not for having", "I not having"],
      },
      {
        prompt:
          "Ten years ago, people would have complained at seeing this film.\nseen\nHad ___ , they would have complained.",
        answers: ["people seen this film ten years ago"],
      },
      {
        prompt:
          "Drivers are allowed to park here if they display a local resident permit.\ncondition\nDrivers are allowed to park here ___ they display a local resident permit.",
        answers: ["on condition that"],
      },
    ],
  },
];

function parseAlternatives(raw: string) {
  return raw
    .split("/")
    .map((part) => part.trim())
    .filter(Boolean);
}

export function Unit11Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
  const snapshot = useSyncExternalStore(subscribe, read, empty);
  let saved: Record<string, string> = {};
  try {
    saved = JSON.parse(snapshot);
  } catch {
    /* use empty */
  }
  const [checked, setChecked] = useState<Record<string, Record<string, string | null> | null>>({});
  const [shown, setShown] = useState<Record<string, boolean>>({});
  const save = (id: string, value: string) => {
    const next = { ...saved, [id]: value };
    setChecked((current) => {
      const exercise = id.slice(0, id.indexOf("-"));
      const snapshot = current[exercise];
      if (!snapshot) return current;
      return { ...current, [exercise]: { ...snapshot, [id]: null } };
    });
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage may be unavailable */
    }
    window.dispatchEvent(new Event(EVENT));
  };
  const reset = useCallback(() => {
    if (!window.confirm("Reset Unit 11 answers?")) return;
    localStorage.removeItem(KEY);
    setChecked({});
    setShown({});
    window.dispatchEvent(new Event(EVENT));
  }, []);
  const isChecked = (letter: string, id: string) => {
    const snapshot = checked[letter];
    return (
      snapshot !== null &&
      snapshot !== undefined &&
      snapshot[id] !== null &&
      snapshot[id] === saved[id]
    );
  };
  useEffect(() => {
    onResetReady?.(reset);
    return () => onResetReady?.(() => {});
  }, [onResetReady, reset]);
  const gapAnswers = (item: Item, blank: number) => {
    const gapCount = Math.max(item.prompt.split("___").length - 1, 1);
    if (gapCount > 1) return parseAlternatives(item.answers[blank] ?? "");
    return item.answers;
  };
  const matchesAnswer = (item: Item, val: string, blank = 0) => {
    const answers = gapAnswers(item, blank);
    const normalised = norm(val);
    return answers.some((a) => norm(a) === normalised);
  };
  const renderGap = (letter: string, item: Item, i: number, blank = 0) => {
    const id = `${letter}-${i}-${blank}`;
    const val = saved[id] ?? "";
    const answers = gapAnswers(item, blank);
    const correct = matchesAnswer(item, val, blank);
    const activeCheck = isChecked(letter, id);
    return (
      <span className="c1-u3-input">
        <input
          className="d1-workbook-field"
          aria-label={`Exercise ${letter}, item ${i + 1}${blank ? `, gap ${blank + 1}` : ""}`}
          value={val}
          onChange={(e) => save(id, e.target.value)}
          data-result={
            activeCheck ? (correct ? "correct" : val ? "incorrect" : "unanswered") : undefined
          }
        />
        {activeCheck && (
          <AnswerFeedback result={correct ? "correct" : val ? "incorrect" : "unanswered"} />
        )}
        {shown[letter] && (
          <span className="d1-workbook-solution">Answer: {answers.join(" / ")}</span>
        )}
      </span>
    );
  };
  const renderPrompt = (letter: string, item: Item, i: number) => {
    const parts = item.prompt.split("___");
    if (parts.length === 1)
      return (
        <>
          {rich(item.prompt)} {renderGap(letter, item, i)}
        </>
      );
    return (
      <>
        {parts.map((part, j) => (
          <span key={j}>
            {rich(part)}
            {j < parts.length - 1 && renderGap(letter, item, i, j)}
          </span>
        ))}
      </>
    );
  };
  const renderCircleChoices = (letter: string, item: Item, i: number) => {
    const id = `${letter}-${i}-0`;
    const val = saved[id] ?? "";
    const correct = item.answers.some((answer) => norm(val) === norm(answer));
    const activeCheck = isChecked(letter, id);
    const parts = item.prompt.split("___");
    return (
      <>
        <span style={{ whiteSpace: "pre-line" }}>{rich(parts[0] ?? "")}</span>
        <span
          className="c1-u3-options"
          role="group"
          aria-label={`Exercise ${letter}, item ${i + 1}`}
        >
          {item.choices!.map((choice, j) => {
            const selected = norm(val) === norm(choice);
            const good = item.answers.some((answer) => norm(answer) === norm(choice));
            return (
              <label className="d1-word-choice" key={choice}>
                {j > 0 && <span aria-hidden="true"> / </span>}
                <input
                  type="radio"
                  name={`${letter}-${i}`}
                  checked={selected}
                  onChange={() => save(id, choice)}
                />
                <span
                  data-result={
                    activeCheck && selected ? (good ? "correct" : "incorrect") : undefined
                  }
                >
                  <strong>{choice}</strong>
                </span>
              </label>
            );
          })}
        </span>
        <span style={{ whiteSpace: "pre-line" }}>{rich(parts[1] ?? "")}</span>
        {activeCheck && (
          <AnswerFeedback result={correct ? "correct" : val ? "incorrect" : "unanswered"} />
        )}
        {shown[letter] && (
          <span className="d1-workbook-solution">Answer: {item.answers.join(" / ")}</span>
        )}
      </>
    );
  };
  const renderTransform = (letter: string, item: Item, i: number) => {
    const lines = item.prompt.split("\n");
    const stem = lines[0] ?? "";
    const cue = lines[1] ?? "";
    const gapLine = lines.slice(2).join("\n");
    return (
      <>
        <div className="c1-u5-stem">{rich(stem)}</div>
        {cue && (
          <div className="c1-u5-stem">
            <strong>{cue}</strong>
          </div>
        )}
        {renderPrompt(letter, { ...item, prompt: gapLine || item.prompt }, i)}
      </>
    );
  };
  return (
    <article
      id="c1-u11-practice"
      className="c1-u2-practice c1-u3-practice c1-u5-practice c1-u7-practice c1-u11-practice"
    >
      {ex.map((e) => (
        <section className="d1-workbook-exercise" key={e.letter}>
          <h2>
            <span className="d1-exercise-letter">{e.letter}</span> {e.instruction}
          </h2>
          {e.bank && (
            <div className="c1-u2-bank">
              {e.bank.map((w, i) => (
                <span key={w}>
                  {i > 0 && <i aria-hidden="true"> • </i>}
                  {w}
                </span>
              ))}
            </div>
          )}
          {e.passage ? (
            <div className={`c1-u2-passage c1-u3-passage c1-u3-passage-${e.letter}`}>
              {e.title && (
                <h3 className={`c1-u3-passage-title c1-u3-passage-title-${e.letter}`}>{e.title}</h3>
              )}
              {e.passage.split(/(\[\[\d+\]\])/g).map((part, idx) => {
                const m = part.match(/^\[\[(\d+)\]\]$/);
                if (!m) return <span key={idx}>{rich(part)}</span>;
                const i = Number(m[1]) - 1;
                return (
                  <span className="c1-u3-passage-gap" key={idx}>
                    ({i + 1}) {renderGap(e.letter, e.items[i], i)}
                  </span>
                );
              })}
            </div>
          ) : (
            <ol className="d1-workbook-list">
              {e.items.map((item, i) => (
                <li key={`${e.letter}-${i}`}>
                  {e.type === "matching" && item.choices ? (
                    <div className="c1-u2-match">
                      <span>{item.prompt}</span>{" "}
                      <select
                        aria-label={`Exercise ${e.letter}, item ${i + 1}`}
                        value={saved[`${e.letter}-${i}-0`] ?? ""}
                        onChange={(event) => save(`${e.letter}-${i}-0`, event.target.value)}
                        data-result={
                          isChecked(e.letter, `${e.letter}-${i}-0`)
                            ? item.answers.includes(saved[`${e.letter}-${i}-0`] ?? "")
                              ? "correct"
                              : saved[`${e.letter}-${i}-0`]
                                ? "incorrect"
                                : "unanswered"
                            : undefined
                        }
                      >
                        <option value="">Choose an ending</option>
                        {item.choices.map((choice) => (
                          <option key={choice} value={choice}>
                            {choice}
                          </option>
                        ))}
                      </select>
                      {isChecked(e.letter, `${e.letter}-${i}-0`) && (
                        <AnswerFeedback
                          result={
                            item.answers.includes(saved[`${e.letter}-${i}-0`] ?? "")
                              ? "correct"
                              : saved[`${e.letter}-${i}-0`]
                                ? "incorrect"
                                : "unanswered"
                          }
                        />
                      )}
                      {shown[e.letter] && (
                        <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>
                      )}
                    </div>
                  ) : e.type === "circle" && item.choices ? (
                    renderCircleChoices(e.letter, item, i)
                  ) : e.type === "choice" && item.choices ? (
                    <>
                      <span>{rich(item.prompt)}</span>
                      <div className="c1-u3-choice-list">
                        {item.choices.map((choice, choiceIndex) => {
                          const id = `${e.letter}-${i}-0`;
                          const value = choice.slice(0, 1);
                          const val = saved[id] ?? "";
                          const selected = val === value;
                          const good = item.answers.includes(value);
                          return (
                            <label key={`${value}-${choiceIndex}`}>
                              <input
                                type="radio"
                                name={`${e.letter}-${i}`}
                                checked={selected}
                                onChange={() => save(id, value)}
                              />
                              <span
                                data-result={
                                  isChecked(e.letter, id) && selected
                                    ? good
                                      ? "correct"
                                      : "incorrect"
                                    : undefined
                                }
                              >
                                {choice}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                      {isChecked(e.letter, `${e.letter}-${i}-0`) && (
                        <AnswerFeedback
                          result={
                            item.answers.includes(saved[`${e.letter}-${i}-0`] ?? "")
                              ? "correct"
                              : saved[`${e.letter}-${i}-0`]
                                ? "incorrect"
                                : "unanswered"
                          }
                        />
                      )}
                      {shown[e.letter] && (
                        <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>
                      )}
                    </>
                  ) : item.stem ? (
                    <>
                      <div className="c1-u5-stem">{rich(item.stem)}</div>
                      {renderPrompt(e.letter, item, i)}
                    </>
                  ) : e.letter === "J" ? (
                    renderTransform(e.letter, item, i)
                  ) : (
                    renderPrompt(e.letter, item, i)
                  )}
                </li>
              ))}
            </ol>
          )}
          <div className="d1-workbook-actions">
            <button
              type="button"
              className="d1-btn d1-workbook-action"
              aria-label={`${checked[e.letter] !== undefined && checked[e.letter] !== null ? "Hide feedback" : "Check answers"} for exercise ${e.letter}`}
              data-active={checked[e.letter] !== undefined && checked[e.letter] !== null}
              onClick={() => {
                setChecked((current) => ({
                  ...current,
                  [e.letter]: current[e.letter] ? null : { ...saved },
                }));
              }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="m8 12 2.5 2.5L16 9" />
              </svg>
              <span>
                {checked[e.letter] !== undefined && checked[e.letter] !== null
                  ? "Hide feedback"
                  : "Check answers"}
              </span>
            </button>
            <button
              type="button"
              className="d1-btn d1-workbook-action"
              aria-label={`${shown[e.letter] ? "Hide answers" : "Show answers"} for exercise ${e.letter}`}
              data-active={Boolean(shown[e.letter])}
              onClick={() => setShown((s) => ({ ...s, [e.letter]: !s[e.letter] }))}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M2 12c2.2-3.5 5.6-6 10-6s7.8 2.5 10 6c-2.2 3.5-5.6 6-10 6s-7.8-2.5-10-6Z" />
                <circle cx="12" cy="12" r="2.5" />
                {shown[e.letter] && <path d="M3 3 21 21" />}
              </svg>
              <span>{shown[e.letter] ? "Hide answers" : "Show answers"}</span>
            </button>
          </div>
        </section>
      ))}
    </article>
  );
}
