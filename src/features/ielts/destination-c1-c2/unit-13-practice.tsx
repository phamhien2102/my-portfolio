"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "./course.css";

const KEY = "destination-c1-c2:unit-13";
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
  both?: boolean;
  stem?: string;
};
type Exercise = {
  letter: string;
  instruction: string;
  items: Item[];
  bank?: string[];
  passage?: string;
  title?: string;
  type?: "circle" | "choice";
};

const ex: Exercise[] = [
  {
    letter: "A",
    instruction: "Write the verbs in brackets in the correct form in each gap.",
    title: "The importance of nothing",
    passage:
      "There is a lateral thinking question which asks: 'If the Romans (1) [[1]] (**have**) all the technology we have today, why would they not have been able to get to the moon?' (2) [[2]] (**we / be**) to think about this logically, we would probably be unable to come up with a satisfactory reason. However, with lateral thinking, there is a perfectly reasonable explanation. (3) [[3]] (**the Romans / be**) as technologically advanced as we are, they would indeed be stuck here on Earth. Why? Because if, 2,000 years ago, they (4) [[4]] (**employ**) a Roman centurion to count down their Roman space rocket, he would have started at ten (in Latin, of course), got down to one and then stopped. The Romans had no word for 'zero', so there would have been no 'Lift-off!'\n\nOf course, the truth is that if these hypothetical Romans (5) [[5]] (**have**) the number 'zero', it would be impossible for them to have all our technology. If the concept of zero (6) [[6]] (**develop**), we would not have computers today. Modern maths and physics relies absolutely on there being a numeral to represent nothingness. It may seem obvious to us now that zero should exist, but many philosophers in the past were very uncomfortable with the idea. The ancient Greeks tied themselves in logical knots by stating: 'If nothing (7) [[7]] (**be**) a number, then it would be something. And if it (8) [[8]] (**do**) become something, then it would no longer be nothing.' If it (9) [[9]] (**be**) for an Indian mathematician called Brahmagupta, who knows what would have happened? He wrote the earliest known text stating that zero was a number. If he (10) [[10]] (**do**), we might not have set foot on the moon either.",
    items: [
      { prompt: "", answers: ["had had"] },
      { prompt: "", answers: ["Were we"] },
      { prompt: "", answers: ["Had the Romans been"] },
      { prompt: "", answers: ["had employed"] },
      { prompt: "", answers: ["did not have", "didn't have"] },
      {
        prompt: "",
        answers: [
          "hadn't developed",
          "hadn't been developed",
          "had not developed",
          "had not been developed",
        ],
      },
      { prompt: "", answers: ["were", "was"] },
      { prompt: "", answers: ["did"] },
      {
        prompt: "",
        answers: ["hadn't been", "had not been", "wasn't", "weren't", "was not", "were not"],
      },
      { prompt: "", answers: ["hadn't done", "had not done"] },
    ],
  },
  {
    letter: "B",
    instruction:
      "Write the verbs in brackets in the correct form in each gap to make hypothetical situations.",
    items: [
      {
        prompt:
          "Supposing you ___ (**have**) the chance to spend a year in space, would you take it?",
        answers: ["had"],
      },
      {
        prompt: "What if we ___ (**decide**) to run away right now and never come back?",
        answers: ["decided"],
      },
      {
        prompt:
          "Suppose all your friends ___ (**say**) bad things about you behind your back and you found out. What would you do?",
        answers: ["were saying", "had been saying", "said"],
      },
      {
        prompt:
          "Imagine you ___ (**have**) any money or any means of getting any. What on earth could you do?",
        answers: ["didn't have", "did not have"],
      },
      {
        prompt: "What if the Internet ___ (**invent**)? Wouldn't that be weird?",
        answers: ["hadn't been invented", "had not been invented"],
      },
      {
        prompt:
          "Supposing the sun ___ (**stop**) shining right now, how long would it take for us to realise?",
        answers: ["stopped"],
      },
      {
        prompt:
          "Imagine we ___ (**just / tell**) that a huge meteor was on its way to Earth. What would be the best thing to do?",
        answers: ["had just been told"],
      },
      {
        prompt: "Suppose you ___ (**can**) travel back in time. Where would you go?",
        answers: ["could"],
      },
      {
        prompt: "What if everyone in the world ___ (**speak**) the same language?",
        answers: ["spoke"],
      },
      {
        prompt: "Suppose it ___ (**prove**) that aliens existed and were living among us!",
        answers: ["was proved", "were proved", "had been proved"],
      },
      {
        prompt:
          "I do realise it'll probably never happen but imagine her song ___ (**become**) really popular!",
        answers: ["became"],
      },
      {
        prompt:
          "What if you ___ (**give**) three wishes by a genie in a bottle? What would you wish for?",
        answers: ["were given", "had been given"],
      },
      {
        prompt:
          "Supposing you ___ (**wake**) up one morning and found you'd gone back in time, how would you feel?",
        answers: ["woke"],
      },
      {
        prompt:
          "I know we can't travel faster than the speed of light but suppose for a moment that we ___ (**be**) able to.",
        answers: ["were"],
      },
      {
        prompt: "Imagine that humans ___ (**can**) speak. How do you think we'd communicate?",
        answers: ["couldn't", "could not"],
      },
    ],
  },
  {
    letter: "C",
    type: "choice",
    instruction:
      "Look at the questions that follow each sentence and circle the answer, A, B or C which is not correct.",
    items: [
      {
        stem: "Why do you always act as if you were better than everyone else, John?\nIs John better than everyone else?",
        prompt: "",
        choices: ["A Yes, he is.", "B No, he isn't.", "C He might think he is."],
        answers: ["A"],
      },
      {
        stem: "Rod often acts as if he had lots of brothers and sisters.\nDoes Rod have lots of brothers and sisters?",
        prompt: "",
        choices: ["A Yes, he does.", "B No, he doesn't.", "C He could have but we don't know."],
        answers: ["A"],
      },
      {
        stem: "They look as if they've been running fast.\nHave they been running fast?",
        prompt: "",
        choices: [
          "A Yes, they're probably sweating.",
          "B No, they haven't.",
          "C They could well have been.",
        ],
        answers: ["B"],
      },
      {
        stem: "There's no need to be frightened of him. Just treat him as if you didn't know he'd spent some time in prison.\nDo you know about the time he spent in prison?",
        prompt: "",
        choices: ["A Yes, you do.", "B No, you know nothing about it.", "C You probably do."],
        answers: ["B"],
      },
      {
        stem: "It was scary! At one point, it felt like we weren't ever going to get out of that jungle alive.\nHow did you feel in the jungle?",
        prompt: "",
        choices: [
          "A You would get out of it easily.",
          "B You would possibly die in the jungle.",
          "C You didn't know if you would survive the jungle or not.",
        ],
        answers: ["A"],
      },
      {
        stem: "Sara looked as if she had just woken up.\nHow did Sara look?",
        prompt: "",
        choices: [
          "A She looked tired and she wasn't wearing her make-up.",
          "B She certainly hadn't just woken up then.",
          "C She could possibly just have looked tired but got up a lot earlier.",
        ],
        answers: ["B"],
      },
    ],
  },
  {
    letter: "D",
    instruction:
      "Write the verbs in brackets in the correct form in each gap. When a situation is hypothetical or unlikely, use unreal tenses.",
    items: [
      {
        prompt:
          "Dave talks as though he ___ (**grow up**) in the UK, but he actually only moved here three months ago.",
        answers: ["had grown up"],
      },
      {
        prompt:
          "I was such a mess when I got home I looked as if I ___ (**drag**) through a hedge backwards!",
        answers: ["had been dragged"],
      },
      {
        prompt: "It was such a bad case of flu that I honestly felt as if I ___ (**go**) to die.",
        answers: ["was going", "were going"],
      },
      {
        prompt:
          "When I saw Corin on TV last night, it felt as if he ___ (**do**) chat shows for ages. I can't believe this was his first one!",
        answers: ["had been doing"],
      },
      {
        prompt:
          "Hardip looked as if he ___ (**have**) the worst possible news. In fact, he'd failed his finals.",
        answers: ["had had"],
      },
      {
        prompt:
          "Don't you think Maria sometimes looks as though she ___ (**wish**) she'd been born in another century?",
        answers: ["wishes"],
      },
      {
        prompt:
          "Rupert often dresses as though he ___ (**roll**) in money but he's actually on the dole.",
        answers: ["was rolling", "were rolling"],
      },
      {
        prompt: "You kids are behaving as if it ___ (**be**) a school night. It is, you know!",
        answers: ["wasn't", "weren't", "was not", "were not"],
      },
      {
        prompt: "How can you sit there as if nothing ___ (**happen**)?",
        answers: ["had happened"],
      },
    ],
  },
  {
    letter: "E",
    instruction:
      "Make each of these statements or questions as polite as possible by using past tenses.",
    items: [
      {
        prompt: "What time ___ (**you, want**) to be woken tomorrow morning?",
        answers: ["did you want"],
      },
      {
        prompt: "I ___ (**look**) for an engagement present for a young couple.",
        answers: ["was looking"],
      },
      {
        prompt: "We ___ (**wonder**) whether you ___ (**want**) to go out this evening.",
        answers: ["were wondering/wondered", "wanted"],
      },
      {
        prompt: "Excuse me, sir. ___ (**you, plan**) to park there for long?",
        answers: ["Were you planning", "Did you plan"],
      },
      {
        prompt: "___ (**you, wish**) to see me about something, Mr Patel?",
        answers: ["Did you wish", "Were you wishing"],
      },
      {
        prompt: "___ (**you, look**) for anything in particular?",
        answers: ["Were you looking"],
      },
      {
        prompt: "___ (**you, want**) milk and sugar in your tea?",
        answers: ["Did you want"],
      },
      {
        prompt: "I ___ (**hope**) you ___ (**give**) me a hand tomorrow.",
        answers: ["was hoping/hoped/had hoped", "'d give/would give"],
      },
      {
        prompt: "How long ___ (**you, intend**) to stay here?",
        answers: ["did you intend", "were you intending"],
      },
      {
        prompt: "I ___ (**wonder**) if you ___ (**pay**) by credit card, madam.",
        answers: ["was wondering/wondered", "would be paying/would pay"],
      },
    ],
  },
  {
    letter: "F",
    instruction: "Write a verb from the box in the correct form in each gap.",
    bank: [
      "allow",
      "buy",
      "call",
      "do",
      "get up",
      "give",
      "go",
      "learn",
      "look",
      "make",
      "start",
      "stop",
    ],
    items: [
      {
        prompt: "It's high time you ___ smoking. It's a disgusting habit!",
        answers: ["stopped"],
      },
      {
        prompt: "It's time you ___ for a job, young man!",
        answers: ["looked", "were looking"],
      },
      {
        prompt: "I think it's time we ___ a new carpet. This one's got holes in it!",
        answers: ["bought"],
      },
      {
        prompt: "It's time for you kids ___ your homework.",
        answers: ["to do"],
      },
      {
        prompt: "It's about time the government ___ listening to the views of ordinary people.",
        answers: ["started"],
      },
      {
        prompt: "Wake up, Bonnie. It's time ___ now.",
        answers: ["to get up"],
      },
      {
        prompt: "Don't you think it's time you ___ a pay rise?",
        answers: ["were given"],
      },
      {
        prompt:
          "It's time for you ___ a partner in the firm; you've been with them for over eight years, after all.",
        answers: ["to be made"],
      },
      {
        prompt: "It's definitely time I ___ to stay out after ten o'clock at night.",
        answers: ["was allowed"],
      },
      {
        prompt: "It's time for us ___ now, Sammy. Are you ready?",
        answers: ["to go"],
      },
      {
        prompt: "Isn't it about time you ___ to drive?",
        answers: [
          "learnt",
          "learned",
          "were learning",
          "learnt to",
          "learned to",
          "were learning to",
        ],
      },
      {
        prompt: "Is it a good time ___ Aunty Audrey? What time is it in Australia?",
        answers: ["to call"],
      },
    ],
  },
  {
    letter: "G",
    instruction:
      "Write a word or short phrase in each gap so that each second sentence has a similar meaning to the first sentence.",
    items: [
      {
        stem: "We'd prefer the successful candidate to have previous experience in the field.",
        prompt: "We'd rather the successful candidate ___ previous experience in the field.",
        answers: ["had"],
      },
      {
        stem: "Would you prefer me to come back later?",
        prompt: "Would you rather ___ later?",
        answers: ["I came back"],
      },
      {
        stem: "To be honest, I'd prefer you not to tell anyone about this.",
        prompt: "To be honest, I'd rather ___ anyone about this.",
        answers: ["you didn't tell", "you did not tell"],
      },
      {
        stem: "I'd prefer us to get a new kitchen rather than go on an expensive holiday.",
        prompt: "I'd sooner ___ a new kitchen than ___ on an expensive holiday.",
        answers: ["we got", "went"],
      },
      {
        stem: "Dad said he'd prefer Brian to be living nearer home and I agree with him.",
        prompt: "Dad said he'd rather Brian ___ nearer home and I agree with him.",
        answers: ["was living", "lived"],
      },
      {
        stem: "I would prefer her to be sent on a training course rather than sacked.",
        prompt: "I would rather ___ on a training course than sacked.",
        answers: ["she was sent", "she were sent"],
      },
      {
        stem: "I'd prefer us not to talk about this right now, if you don't mind.",
        prompt: "I'd sooner ___ about this right now, if you don't mind.",
        answers: ["we didn't talk", "we did not talk", "not talk"],
      },
      {
        stem: "Of course I would have preferred you to tell me the truth!",
        prompt: "Of course I would rather ___ me the truth!",
        answers: ["you'd told", "you had told"],
      },
      {
        stem: "I think Jeanne would definitely prefer to have a traditional wedding.",
        prompt: "I think Jeanne would definitely rather ___ a traditional wedding.",
        answers: ["have"],
      },
      {
        stem: "We would have preferred them not to have stayed so long, that's true.",
        prompt: "We would sooner ___ so long, that's true.",
        answers: ["they hadn't stayed", "they had not stayed"],
      },
    ],
  },
  {
    letter: "H",
    type: "circle",
    instruction: "Circle the correct word or phrase. If both are correct, circle both.",
    items: [
      {
        prompt: "All of my friends have got mobiles. I wish I ___ one too!",
        choices: ["have", "had"],
        answers: ["had"],
      },
      {
        prompt: "Don't you sometimes wish you ___ this company?",
        choices: ["ran", "were running"],
        answers: ["ran", "were running"],
        both: true,
      },
      {
        prompt: "If only we ___ the map at home!",
        choices: ["didn't leave", "hadn't left"],
        answers: ["hadn't left"],
      },
      {
        prompt: "If only we ___ have to go to school tomorrow!",
        choices: ["don't", "didn't"],
        answers: ["didn't"],
      },
      {
        prompt: "I do wish the bus ___. I'm going to be late.",
        choices: ["came", "would come"],
        answers: ["would come"],
      },
      {
        prompt: "Do you ever wish that you ___ really well?",
        choices: ["sang", "could sing"],
        answers: ["sang", "could sing"],
        both: true,
      },
      {
        prompt:
          "There's only really one thing I regret. I wish I could ___ to university but of course, in those days, it just wasn't possible.",
        choices: ["go", "have gone"],
        answers: ["have gone"],
      },
      {
        prompt: "Excuse me, I wish I ___ to the person in charge.",
        choices: ["spoke", "to speak"],
        answers: ["to speak"],
      },
      {
        prompt: "I ___ it snows tomorrow!",
        choices: ["wish", "hope"],
        answers: ["hope"],
      },
      {
        prompt: "Why on earth does Geoffrey wish he ___ a knighthood?",
        choices: ["would be given", "they would give him"],
        answers: ["they would give him"],
      },
      {
        prompt: "Well, I don't think it's a very sensible business venture, but I do wish you ___.",
        choices: ["luck", "lucky"],
        answers: ["luck"],
      },
      {
        prompt: "My grandfather always wished that he ___ taller.",
        choices: ["was", "had been"],
        answers: ["was", "had been"],
        both: true,
      },
      {
        prompt:
          "If only you ___ watching Thomas instead of checking your e-mail. He wouldn't have fallen off the slide then.",
        choices: ["were", "you'd been"],
        answers: ["you'd been"],
      },
      {
        prompt: "I do wish the taxi driver ___ so slowly. We're never going to get there!",
        choices: ["didn't go", "wasn't going"],
        answers: ["wasn't going"],
      },
      {
        prompt: "If only Peggy ___ sent off. I'm sure we'd have won the match.",
        choices: ["wasn't", "hadn't been"],
        answers: ["hadn't been"],
      },
    ],
  },
  {
    letter: "I",
    type: "choice",
    instruction: "Choose the correct answer.",
    items: [
      {
        prompt:
          "Imagine ___ when the ancient Egyptians built the pyramids. How would your life have been different?",
        choices: ["A you'd been living", "B you're living", "C you live", "D you've been living"],
        answers: ["A"],
      },
      {
        prompt: "What if your cat suddenly ___ to you right now? How would you react?",
        choices: [
          "A had started talking",
          "B is starting to talk",
          "C starts talking",
          "D started talking",
        ],
        answers: ["D"],
      },
      {
        prompt: "Would Rubik have become rich if he ___ the Rubik's Cube?",
        choices: [
          "A hadn't invented",
          "B hadn't been inventing",
          "C didn't invent",
          "D wasn't inventing",
        ],
        answers: ["A"],
      },
      {
        prompt: "It's high time ___ rid of this old sofa.",
        choices: ["A we got", "B we get", "C for us to get", "D to get"],
        answers: ["A"],
      },
      {
        prompt:
          "It's amazing how Jenny acts as though she and Darren ___ serious problems at the moment.",
        choices: ["A aren't having", "B weren't having", "C hadn't had", "D hadn't been having"],
        answers: ["B"],
      },
      {
        prompt: "___ either of you want some more dessert?",
        choices: ["A Had", "B Would", "C Did", "D Were"],
        answers: ["C"],
      },
      {
        prompt:
          "If you ___ to attend the wedding, would you still have to reply to the invitation?",
        choices: [
          "A aren't planning",
          "B don't plan",
          "C weren't planning",
          "D hadn't been planning",
        ],
        answers: ["C"],
      },
      {
        prompt:
          "Apparently, Lewis would rather we ___ anything special for his 18th birthday next month.",
        choices: [
          "A don't organise",
          "B didn't organise",
          "C haven't organised",
          "D aren't going to organise",
        ],
        answers: ["B"],
      },
    ],
  },
  {
    letter: "J",
    instruction:
      "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between three and eight words, including the word given.",
    items: [
      {
        prompt:
          "Pauline doesn't want to be given a main part in the school play.\nrather\nPauline ___ a main part in the school play.",
        answers: ["would rather not be given"],
      },
      {
        prompt:
          "We didn't get to meet the Minister and that was a great shame.\nonly\nIf ___ to meet the Minister!",
        answers: ["only we had got", "we had only got"],
      },
      {
        prompt:
          "Why don't they stop making so much noise downstairs?\nwish\nI ___ making so much noise downstairs!",
        answers: ["wish they'd stop", "wish they would stop"],
      },
      {
        prompt:
          "What a shame I didn't see his face when you told him the news.\ncould\nI wish ___ his face when you told him the news.",
        answers: ["I could have seen"],
      },
      {
        prompt:
          "Don't you think they should bring out a new version of MatchPlayer?\nabout\nDon't you think it's ___ out a new version of MatchPlayer?",
        answers: ["about time they brought"],
      },
      {
        prompt:
          "I only knew about the meeting because Cynthia rang me.\nif\nI wouldn't have known about the meeting ___ me.",
        answers: ["if Cynthia hadn't rung", "if Cynthia had not rung"],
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

function matchesAny(val: string, answers: string[]) {
  const normalised = norm(val);
  return answers.some((a) => parseAlternatives(a).some((opt) => norm(opt) === normalised));
}

export function Unit13Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Unit 13 answers?")) return;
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
    return item.answers.flatMap((a) => parseAlternatives(a));
  };

  const renderGap = (letter: string, item: Item, i: number, blank = 0) => {
    const id = `${letter}-${i}-${blank}`;
    const val = saved[id] ?? "";
    const answers = gapAnswers(item, blank);
    const correct = matchesAny(val, answers.length ? answers : item.answers);
    const activeCheck = isChecked(letter, id);
    const solution = (answers.length ? answers : item.answers).join(" / ");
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
        {shown[letter] && <span className="d1-workbook-solution">Answer: {solution}</span>}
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
    const picked = val.split(" | ").filter(Boolean);
    const both = Boolean(item.both);
    const correct = both
      ? item.answers.every((answer) => picked.some((value) => norm(value) === norm(answer))) &&
        picked.length === item.answers.length
      : item.answers.some((answer) => norm(val) === norm(answer));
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
            const selected = both
              ? picked.some((value) => norm(value) === norm(choice))
              : norm(val) === norm(choice);
            const good = item.answers.some((answer) => norm(answer) === norm(choice));
            return (
              <label className="d1-word-choice" key={`${choice}-${j}`}>
                {j > 0 && <span aria-hidden="true"> / </span>}
                <input
                  type={both ? "checkbox" : "radio"}
                  name={`${letter}-${i}`}
                  checked={selected}
                  onChange={() => {
                    if (!both) return save(id, choice);
                    save(
                      id,
                      selected
                        ? picked.filter((value) => norm(value) !== norm(choice)).join(" | ")
                        : [...picked, choice].join(" | "),
                    );
                  }}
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
      id="c1-u13-practice"
      className="c1-u2-practice c1-u3-practice c1-u5-practice c1-u7-practice c1-u9-practice c1-u13-practice"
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
                  {e.type === "circle" && item.choices ? (
                    renderCircleChoices(e.letter, item, i)
                  ) : e.type === "choice" && item.choices ? (
                    <>
                      {item.stem && (
                        <div className="c1-u5-stem" style={{ whiteSpace: "pre-line" }}>
                          {rich(item.stem)}
                        </div>
                      )}
                      {item.prompt ? <span>{rich(item.prompt)}</span> : null}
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
