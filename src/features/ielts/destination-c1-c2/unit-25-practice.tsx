"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import "./course.css";

const KEY = "destination-c1-c2:unit-25";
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
    .replace(/[.!?]+$/, "")
    .replace(/^\(+|\)+$/g, "");
function rich(text: string) {
  return text.split(/(\*\*.*?\*\*|\*.*?\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**"))
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={index}>{part.slice(1, -1)}</em>;
    return part;
  });
}

const tickAnswers = ["✓", "✔", "tick", "yes"] as const;

type CircleGap = {
  choices: string[];
  answers: string[];
  both?: boolean;
};

type Item = {
  prompt: string;
  answers: string[];
  choices?: string[];
  both?: boolean;
  stem?: string;
  gaps?: CircleGap[];
};
type Exercise = {
  letter: string;
  instruction: string;
  items: Item[];
  bank?: string[];
  passage?: string;
  title?: string;
  type?: "circle" | "choice" | "tick-rewrite" | "transform";
};

const ex: Exercise[] = [
  {
    letter: "A",
    instruction:
      "Complete each second sentence so that it has a similar meaning to the first sentence.",
    items: [
      {
        stem: "Jimmy said that he definitely wasn't going to the match on Saturday.",
        prompt: "'___,' said Jimmy.",
        answers: ["I'm definitely not going to the match on Saturday"],
      },
      {
        stem: "Alison told Ben that he'd forgotten to do the washing-up.",
        prompt: "'___, Ben!' said Alison.",
        answers: ["You've forgotten to do the washing-up"],
      },
      {
        stem: "Jason admitted that he had been lying when he'd said he had nothing to do with the breakages.",
        prompt: "'Actually, I ___,' admitted Jason.",
        answers: [
          "was lying when I said I had nothing to do with the breakages",
          "was lying when I said I had had nothing to do with the breakages",
        ],
      },
      {
        stem: "Paul told me that Dawn hadn't been particularly hard-working when she was at university.",
        prompt: "'___,' said Paul.",
        answers: ["Dawn wasn't particularly hard-working when she was at university"],
      },
      {
        stem: "Sharon shouted that she hadn't finished yet.",
        prompt: "'___!' shouted Sharon.",
        answers: ["I haven't finished yet"],
      },
      {
        stem: "Rudy said he'd meet us all at the cafe in half an hour.",
        prompt: "'___,' said Rudy.",
        answers: [
          "I'll meet you all at the cafe in half an hour",
          "I'll meet you all at the café in half an hour",
        ],
      },
      {
        stem: "Belinda's mum told her that she didn't have to eat her sprouts if she didn't want to.",
        prompt: "'___, Belinda,' said her mum.",
        answers: [
          "You don't have to eat your sprouts if you don't want to",
          "You haven't got to eat your sprouts if you don't want to",
        ],
      },
      {
        stem: "Sebastian announced that he and Tristan were going to set up a website.",
        prompt: "'Tristan ___,' announced Sebastian.",
        answers: ["and I are going to set up a website"],
      },
      {
        stem: "Karen asked Diana when she had got married.",
        prompt: "'___, Diana?' asked Karen.",
        answers: ["When did you get married"],
      },
      {
        stem: "Freda asked Bjorn if she could borrow his bike for a couple of hours.",
        prompt: "'Bjorn, ___?' asked Freda.",
        answers: [
          "can I borrow your bike for a couple of hours",
          "could I borrow your bike for a couple of hours",
        ],
      },
    ],
  },
  {
    letter: "B",
    type: "circle",
    instruction: "Circle the correct word or phrase. If both are correct, circle both.",
    items: [
      {
        prompt: "When I told Mr Peters that the dog ___ eaten my homework, he didn't believe me.",
        choices: ["has", "had"],
        answers: ["had"],
      },
      {
        prompt: "Adam told me that his girlfriend ___ eat meat at all.",
        choices: ["doesn't", "didn't"],
        answers: ["doesn't", "didn't"],
        both: true,
      },
      {
        prompt:
          "When I saw Ed yesterday morning, he told me that he ___ going to look at a flat in the afternoon.",
        choices: ["is", "was"],
        answers: ["was"],
      },
      {
        prompt:
          "Roger told me about the pop quiz. He said his team ___ doing well in the first few rounds, but that it ___ wrong with the round about dance music.",
        answers: ["were / had been", "all went / had all gone"],
        gaps: [
          {
            choices: ["were", "had been"],
            answers: ["were", "had been"],
            both: true,
          },
          {
            choices: ["all went", "had all gone"],
            answers: ["all went", "had all gone"],
            both: true,
          },
        ],
      },
      {
        prompt:
          "When we watched *Death Watch III*, Paul said he ___ never seen a worse movie in his life!",
        choices: ["has", "had"],
        answers: ["had"],
      },
      {
        prompt: "Did Galileo say that the Earth ___ round the sun?",
        choices: ["goes", "went"],
        answers: ["goes", "went"],
        both: true,
      },
      {
        prompt: "Phil told me on Friday that he ___ just bumped into Wally Deacon!",
        choices: ["has", "had"],
        answers: ["had"],
      },
      {
        prompt: "Babs announced to us all last night that she ___ finally giving up smoking.",
        choices: ["is", "was"],
        answers: ["is", "was"],
        both: true,
      },
      {
        prompt: "Did you say that you ___ want sugar in your coffee or not?",
        choices: ["do", "did"],
        answers: ["do", "did"],
        both: true,
      },
      {
        prompt:
          "I told Brian last week that the office ___ opening on Tuesday so I don't know why he showed up yesterday morning.",
        choices: ["isn't", "wasn't"],
        answers: ["wasn't"],
      },
    ],
  },
  {
    letter: "C",
    type: "tick-rewrite",
    instruction:
      "If the word or phrase in bold is correct, put a tick. If it is incorrect, rewrite it correctly.",
    items: [
      {
        prompt: "Bob did tell me that he probably **wouldn't** be coming in today.",
        answers: [...tickAnswers],
      },
      {
        prompt:
          "Last week he told us that we **don't have to** ___ do that exercise and then yesterday he said **he'd made** ___ a mistake.",
        answers: ["didn't have to", "✓"],
      },
      {
        prompt: "Did you say these bills **had to** be paid before tomorrow?",
        answers: [...tickAnswers],
      },
      {
        prompt:
          "Steve said he **could** play guitar when he was two years old. Do you believe that?",
        answers: [...tickAnswers],
      },
      {
        prompt: "Pauline told my mum that **she'd had better** get a lawyer. I think she's right.",
        answers: ["she'd better"],
      },
      {
        prompt:
          "When we went to the party, Claudia told me that I **must** be on my best behaviour all evening. It was very rude of her, I thought.",
        answers: ["had to", "was to", "should"],
      },
      {
        prompt:
          "Darren said that Mr Taylor **was to** have forgotten about the meeting, but I'm not so sure. I think he just didn't want to come.",
        answers: ["must"],
      },
      {
        prompt:
          "When I was a teenager, my dad always told me that **I'm not to** stay out later than ten o'clock.",
        answers: ["I wasn't to", "I mustn't", "I shouldn't", "wasn't to", "mustn't", "shouldn't"],
      },
      {
        prompt:
          "I was pleased when Jilly told us that she **can** help us paint the flat. If only I'd known then what that meant!",
        answers: ["could"],
      },
      {
        prompt:
          "When I was at school, my English teacher always told us that we **don't have to** ___ pay attention but we **do have to** ___ be quiet.",
        answers: ["didn't have to", "did have to"],
      },
      {
        prompt:
          "The letter they sent six months ago said that they **shall** be in touch again soon. Well, I haven't heard anything since!",
        answers: ["would", "should"],
      },
      {
        prompt:
          "Seven years ago, the Prime Minister stated that his government **will** be corruption-free. It doesn't look that way now, does it?",
        answers: ["would"],
      },
    ],
  },
  {
    letter: "D",
    instruction: "Write one word in each gap.",
    items: [
      {
        stem: "'Oh no! These shoes don't go with that suit at all!'",
        prompt:
          "I actually really liked the shoes but Maureen told me ___ didn't go with the suit I was planning to wear.",
        answers: ["they"],
      },
      {
        stem: "'This play is rubbish!'",
        prompt: "Susan told us in no uncertain terms that ___ play was rubbish.",
        answers: ["the", "that"],
      },
      {
        stem: "'My sister Chloe's coming to stay for a few days.'",
        prompt:
          "Why did Derek say that ___ sister's called Chloe? She's called Clarissa, isn't she?",
        answers: ["his"],
      },
      {
        stem: "'This is not what I ordered!'",
        prompt:
          "Mike told the waiter – quite rudely in my opinion – that ___ wasn't what he'd ordered.",
        answers: ["it", "that"],
      },
      {
        stem: "'These trainers are far too expensive!'",
        prompt: "My mum said that ___ trainers were too expensive so I didn't get them in the end.",
        answers: ["the", "those"],
      },
      {
        stem: "'My number's easy. It's 123456.'",
        prompt:
          "You don't know Sindy's phone number, do you? She did actually tell me ___ number but I stupidly forgot to write it down.",
        answers: ["her"],
      },
      {
        stem: "'Could you put these on the table?'",
        prompt: "Mum asked me to put ___ on the table.",
        answers: ["them"],
      },
      {
        stem: "'You won't believe what happened to us last night.'",
        prompt: "Angus and James told me that ___ house was broken into last night.",
        answers: ["their"],
      },
    ],
  },
  {
    letter: "E",
    instruction: "Write one word in each gap.",
    passage:
      "*Then …*\n\n**Seamus:** Hi Marios! It's Seamus. Listen, what are you doing at the moment?\n**Marios:** Right now? Nothing much. Why?\n**Seamus:** Well, do you remember last week I told you about that new gym? I'm just about to check it out and I wondered if you'd like to come too.\n**Marios:** Yeah, great! Umm … to tell you the truth, Seamus, I actually went a couple of days ago. It's really good!\n**Seamus:** Did you?\n**Marios:** Yeah, well, I'm taking part in the London Marathon next month so I'm trying to get fit.\n**Seamus:** Oh, of course you are. Well, you can show me round, then.\n**Marios:** Absolutely! Look, I was going to call you yesterday to ask you if you wanted to come with me next time, but something came up.\n**Seamus:** No, no problem. Don't worry about it.\n**Marios:** Thanks. So, where shall we meet?\n**Seamus:** Well, I'm at the office right now and the gym's only a few minutes walk from here. Do you want to come here and we'll go together?\n**Marios:** Sure. See you in about half an hour.\n**Seamus:** Okay. Bye!\n**Marios:** Bye!\n\n*Now …*\n\n(1) Seamus asked Marios what he was doing at [[1]] moment.\n(2) Marios replied that right [[2]] he was not doing anything much.\n(3) Seamus mentioned a conversation they'd had the [[3]] week.\n(4) Marios admitted that he'd been to the gym two days [[4]].\n(5) Marios reminded Seamus that he was taking part in the London Marathon [[5]] month.\n(6) Marios told Seamus that he had been planning to call him the day [[6]].\n(7) Seamus said he was at the office and suggested they meet [[7]].",
    items: [
      { prompt: "", answers: ["that"] },
      { prompt: "", answers: ["then"] },
      { prompt: "", answers: ["previous"] },
      { prompt: "", answers: ["before", "previously", "earlier"] },
      { prompt: "", answers: ["the following", "next", "the next"] },
      { prompt: "", answers: ["before"] },
      { prompt: "", answers: ["there"] },
    ],
  },
  {
    letter: "F",
    instruction:
      "Complete each second sentence so that it has a similar meaning to the first sentence.",
    items: [
      {
        stem: "'Carol and I went to a great museum when we were in Italy last month,' said Shirley.",
        prompt: "Shirley told her friends that ___.",
        answers: [
          "she and Carol had been to a great museum when they were in Italy the previous month",
          "she and Carol had been to a great museum when they had been in Italy the previous month",
          "she and Carol had been to a great museum when they were in Italy the month before",
          "she and Carol had been to a great museum when they had been in Italy the month before",
          "she and Carol had gone to a great museum when they had been in Italy the previous month",
          "she and Carol had gone to a great museum when they were in Italy the previous month",
          "she and Carol had gone to a great museum when they had been in Italy the month before",
          "she and Carol had gone to a great museum when they were in Italy the month before",
        ],
      },
      {
        stem: "'I only washed these trousers yesterday, Tony!' said his mum.",
        prompt: "Tony's mum told ___.",
        answers: [
          "him that she had only washed the trousers the day before",
          "him that she had only washed the trousers the previous day",
          "him that she had only washed those trousers the day before",
          "him that she had only washed those trousers the previous day",
        ],
      },
      {
        stem: "'You have to get all the letters sent off by tomorrow,' said Jake to his secretary as he was leaving.",
        prompt: "As he was leaving, Jake told ___.",
        answers: [
          "his secretary that he had to get all the letters sent off by the next day",
          "his secretary that he had to get all the letters sent off by the following day",
          "his secretary that he had to get all the letters sent off by the day after",
          "his secretary that she had to get all the letters sent off by the next day",
          "his secretary that she had to get all the letters sent off by the following day",
          "his secretary that she had to get all the letters sent off by the day after",
          "his secretary that he was to get all the letters sent off by the next day",
          "his secretary that he was to get all the letters sent off by the following day",
          "his secretary that he was to get all the letters sent off by the day after",
          "his secretary that she was to get all the letters sent off by the next day",
          "his secretary that she was to get all the letters sent off by the following day",
          "his secretary that she was to get all the letters sent off by the day after",
          "his secretary that he should get all the letters sent off by the next day",
          "his secretary that he should get all the letters sent off by the following day",
          "his secretary that he should get all the letters sent off by the day after",
          "his secretary that she should get all the letters sent off by the next day",
          "his secretary that she should get all the letters sent off by the following day",
          "his secretary that she should get all the letters sent off by the day after",
        ],
      },
      {
        stem: "'We shall meet you all back here in exactly half an hour from now.'",
        prompt: "Mum told me that ___.",
        answers: [
          "they would meet us all back there in exactly half an hour from then",
          "they would meet us all back there in exactly half an hour from that time",
          "they would meet us all back there in exactly half an hour from that moment",
        ],
      },
      {
        stem: "'Luckily I don't have to go into the office this Saturday,' said Olivia.",
        prompt: "Olivia said happily that ___.",
        answers: [
          "she didn't have to go into the office that Saturday",
          "she didn't have to go into the office on Saturday",
          "she didn't have to go into the office on the Saturday",
        ],
      },
      {
        stem: "'It can't be very nice having all these cars going by all the time.'",
        prompt: "Alan commented to Ros that ___.",
        answers: [
          "it couldn't be very nice having all the cars going by all the time",
          "it couldn't be very nice having those cars going by all the time",
          "it couldn't be very nice having all those cars going by all the time",
        ],
      },
      {
        stem: "'I'll put these in water right now.'",
        prompt: "Daniel's mum said that ___.",
        answers: [
          "she would put them in water right then",
          "she would put them in water right away",
          "she would put them in water immediately",
        ],
      },
      {
        stem: "'I told Dan two days ago that this report would have to be rewritten,' said Greg.",
        prompt: "Greg told Jeanne that ___.",
        answers: [
          "he had told Dan two days previously that the report would have to be rewritten",
          "he had told Dan two days before that the report would have to be rewritten",
        ],
      },
    ],
  },
  {
    letter: "G",
    type: "transform",
    instruction:
      "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between three and eight words, including the word given.",
    items: [
      {
        prompt:
          "'Will you come with me to the concert next Thursday?' Andrea asked Gareth.\ngo\nAndrea asked Gareth if ___ to the concert the following Thursday.",
        answers: ["he would go with her"],
      },
      {
        prompt:
          "'Does the train get in at four o'clock?' asked Pete.\nwhether\nPete asked ___ at four o'clock.",
        answers: ["whether the train got in"],
      },
      {
        prompt:
          "'Have you been talking on the phone all evening, Tim?' asked his dad.\nif\nTim's dad asked ___ on the phone all evening.",
        answers: ["him if he'd been talking", "if he'd been talking"],
      },
      {
        prompt: "'Are you all coming tomorrow?' Fiona asked us.\nwhether\nFiona asked ___ day.",
        answers: [
          "us whether we were all coming the following",
          "us whether we were all coming the next",
          "us whether we were all going the following",
          "us whether we were all going the next",
        ],
      },
      {
        prompt:
          "'Doesn't Jerry live near you anymore?' asked Dominic.\nme\nDominic asked whether ___ any more.",
        answers: ["Jerry lived near me", "Jerry lives near me"],
      },
      {
        prompt:
          "'Shall I send you an e-mail about it, Trevor?' asked Kevin.\nhim\nKevin asked ___ an e-mail about it.",
        answers: ["Trevor if he should send him", "Trevor whether he should send him"],
      },
      {
        prompt:
          "'Shall I help you do the dishes, Carlo?' said Robert.\noffered\nRobert ___ the dishes.",
        answers: ["offered to help Carlo do", "offered to do"],
      },
      {
        prompt:
          "'Do we really have to go to bed right now?' Toby asked his parents.\ndid\nToby asked his parents ___ go to bed right then.",
        answers: ["if they really did have to", "whether they really did have to"],
      },
    ],
  },
  {
    letter: "H",
    type: "circle",
    instruction: "Circle the correct word or phrase.",
    items: [
      {
        prompt: "Kostas didn't dare ask Eleni where ___ been the previous evening.",
        choices: ["had she", "she had"],
        answers: ["she had"],
      },
      {
        prompt: "I was tempted to ask why ___ to sit next to Li Han so badly.",
        choices: ["did Ranji want", "Ranji wanted"],
        answers: ["Ranji wanted"],
      },
      {
        prompt: "We did ask Carol who ___ invited but for some reason she wouldn't tell us.",
        choices: ["she had", "had she"],
        answers: ["she had"],
      },
      {
        prompt: "Can you believe it? Fred actually asked me how ___ send an e-mail!",
        choices: ["to", "could he"],
        answers: ["to"],
      },
      {
        prompt: "No one has asked me why ___ come to work yesterday.",
        choices: ["didn't I", "I didn't"],
        answers: ["I didn't"],
      },
      {
        prompt: "I'm going to ask them what on earth ___ they were doing.",
        choices: ["did they think", "they thought"],
        answers: ["they thought"],
      },
      {
        prompt: "Ask that man over there who ___ complain to.",
        choices: ["should we", "to"],
        answers: ["to"],
      },
      {
        prompt: "Doug and Sally didn't even ask me how ___ going.",
        choices: ["the website was", "was the website"],
        answers: ["the website was"],
      },
    ],
  },
  {
    letter: "I",
    instruction: "Write a verb from the box in the correct form in each gap.",
    bank: [
      "attack",
      "do",
      "get",
      "like",
      "make",
      "pass",
      "take",
      "talk",
      "turn",
      "use",
      "want",
      "work",
    ],
    items: [
      {
        prompt: "You'd better ask the security guard how ___ into the building at the weekend.",
        answers: ["to get"],
      },
      {
        prompt: "That was so nice of them to ask whether I ___ to stay the night.",
        answers: ["wanted", "would like"],
      },
      {
        prompt:
          "I know you asked me ___ the washing-up now but it'll only take a minute, I promise.",
        answers: ["not to do"],
      },
      {
        prompt: "Why did the officer order his men ___ when he knew they were outnumbered?",
        answers: ["to attack"],
      },
      {
        prompt: "I would ask you ___ judgement until you know all the facts.",
        answers: ["not to pass"],
      },
      {
        prompt: "I couldn't believe it when Sandy came out and asked me if I ___ drugs before.",
        answers: ["had taken"],
      },
      {
        prompt: "I don't like asking you ___ on a Saturday, but I'm afraid there's no alternative.",
        answers: ["to work"],
      },
      {
        prompt: "You should have asked your mother which cloth ___. She'd know.",
        answers: ["to use"],
      },
      {
        prompt: "It was funny when you were asked by the technician how ___ the computer on.",
        answers: ["to turn"],
      },
      {
        prompt:
          "She very kindly asked me if I ___ fruit cake and said there was a fruit salad if I preferred.",
        answers: ["liked", "wanted", "didn't like", "didn't want"],
      },
      {
        prompt: "Go and ask your dad ___ us a coffee, would you?",
        answers: ["to make", "to get"],
      },
      {
        prompt: "I'm sorry, but we've been instructed ___ to reporters under any circumstances.",
        answers: ["not to talk"],
      },
    ],
  },
  {
    letter: "J",
    type: "choice",
    instruction: "Choose the correct answer.",
    items: [
      {
        stem: "Do you deny ___ this with the defendant on the day in question?",
        prompt: "",
        choices: ["A to discuss", "B discussing", "C of having discussed", "D to have discussed"],
        answers: ["B"],
      },
      {
        stem: "Why did you refuse ___ the police officer's questions? It only makes you look guilty!",
        prompt: "",
        choices: ["A to answer", "B answering", "C that you answer", "D for answering"],
        answers: ["A"],
      },
      {
        stem: "It's about time Mrs Richards apologised to me ___ me a gossip in front of everybody.",
        prompt: "",
        choices: ["A to have called", "B from calling", "C that she called", "D for having called"],
        answers: ["D"],
      },
      {
        stem: "She may claim ___ a PhD but nobody's ever actually seen the certificate.",
        prompt: "",
        choices: ["A having", "B for having", "C to have", "D if she has"],
        answers: ["C"],
      },
      {
        stem: "The kids suggested ___ a pizza tonight. What do you think?",
        prompt: "",
        choices: ["A to get", "B we'll get", "C getting", "D for getting"],
        answers: ["C"],
      },
      {
        stem: "I do agree there ___ simple solution to this problem.",
        prompt: "",
        choices: ["A is no", "B be not", "C not to be", "D not being"],
        answers: ["A"],
      },
      {
        stem: "Tammy responded ___ that at least she'd never lied to her parents.",
        prompt: "",
        choices: ["A to say", "B that she said", "C by saying", "D with having said"],
        answers: ["C"],
      },
      {
        stem: "I'm begging ___.",
        prompt: "",
        choices: ["A you to stay", "B that you stay", "C your staying", "D you for staying"],
        answers: ["A"],
      },
    ],
  },
  {
    letter: "K",
    instruction: "Write one word in each gap.",
    title: "Hobbies",
    passage:
      "The next time someone asks me (1) [[1]] my hobbies are, or, indeed, (2) [[2]] I have any hobbies, I'm tempted to refuse (3) [[3]] answer. Better still, I'll turn the question round and ask them to (4) [[4]] me what their hobbies are. Doubtless they'll claim to (5) [[5]] an avid collector of rare postage stamps, or an expert builder-of-cathedrals-out-of-matchsticks, but I shan't believe it. I don't think we should deny (6) [[6]] any longer: the hobby is dead. I would like to suggest (7) [[7]], from now on, the word 'hobby' is erased from our vocabulary. You may accuse me (8) [[8]] being naïve, but I strongly believe the facts support my case. Ask any teenager – or adult, for that matter – how they (9) [[9]] their spare time. They'll respond (10) [[10]] a list of activities – going to the gym, playing computer games, watching TV, downloading music, hanging out with friends, surfing the Internet, going to the pub, playing football – none of which can sensibly be called a hobby.",
    items: [
      { prompt: "", answers: ["what"] },
      { prompt: "", answers: ["if", "whether"] },
      { prompt: "", answers: ["to"] },
      { prompt: "", answers: ["tell"] },
      { prompt: "", answers: ["be"] },
      { prompt: "", answers: ["it"] },
      { prompt: "", answers: ["that"] },
      { prompt: "", answers: ["of"] },
      { prompt: "", answers: ["spend", "fill"] },
      { prompt: "", answers: ["with"] },
    ],
  },
];

function parseAlternatives(raw: string) {
  return raw
    .split("/")
    .map((part) => part.trim())
    .filter(Boolean);
}

function isTickValue(value: string) {
  return ["✓", "✔", "tick", "yes"].includes(norm(value));
}

function matchesAny(val: string, answers: string[]) {
  const normalised = norm(val);
  if (answers.some((a) => ["✓", "✔", "tick", "yes"].includes(norm(a)))) {
    return isTickValue(val);
  }
  return answers.some((a) => parseAlternatives(a).some((opt) => norm(opt) === normalised));
}

export function Unit25Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!window.confirm("Reset Unit 25 answers?")) return;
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

  const renderGap = (letter: string, item: Item, i: number, blank = 0, tick = false) => {
    const id = `${letter}-${i}-${blank}`;
    const val = saved[id] ?? "";
    const answers = gapAnswers(item, blank);
    const correct = matchesAny(val, answers.length ? answers : item.answers);
    const activeCheck = isChecked(letter, id);
    const solution = answers.some((a) => ["✓", "✔", "tick", "yes"].includes(norm(a)))
      ? "✓"
      : (answers.length ? answers : item.answers)
          .filter((a) => !["✔", "tick", "yes"].includes(norm(a)))
          .join(" / ");
    return (
      <span className="c1-u3-input">
        {tick && (
          <button
            type="button"
            className="c1-u3-tick-button"
            aria-label={`Enter a tick for exercise ${letter}, item ${i + 1}`}
            aria-pressed={isTickValue(val)}
            onClick={() => save(id, isTickValue(val) ? "" : "✓")}
          >
            ✓
          </button>
        )}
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

  const renderPrompt = (letter: string, item: Item, i: number, tick = false) => {
    const parts = item.prompt.split("___");
    if (parts.length === 1)
      return (
        <>
          {rich(item.prompt)} {renderGap(letter, item, i, 0, tick)}
        </>
      );
    return (
      <>
        {parts.map((part, j) => (
          <span key={j}>
            {rich(part)}
            {j < parts.length - 1 && renderGap(letter, item, i, j, tick)}
          </span>
        ))}
      </>
    );
  };

  const renderOneCircleGroup = (
    letter: string,
    i: number,
    blank: number,
    choices: string[],
    answers: string[],
    both: boolean,
  ) => {
    const id = `${letter}-${i}-${blank}`;
    const val = saved[id] ?? "";
    const picked = val.split(" | ").filter(Boolean);
    const correct = both
      ? answers.every((answer) => picked.some((value) => norm(value) === norm(answer))) &&
        picked.length === answers.length
      : answers.some((answer) => norm(val) === norm(answer));
    const activeCheck = isChecked(letter, id);
    return (
      <>
        <span
          className="c1-u3-options"
          role="group"
          aria-label={`Exercise ${letter}, item ${i + 1}${blank ? `, gap ${blank + 1}` : ""}`}
        >
          {choices.map((choice, j) => {
            const selected = both
              ? picked.some((value) => norm(value) === norm(choice))
              : norm(val) === norm(choice);
            const good = answers.some((answer) => norm(answer) === norm(choice));
            return (
              <label className="d1-word-choice" key={`${choice}-${j}`}>
                {j > 0 && <span aria-hidden="true"> / </span>}
                <input
                  type={both ? "checkbox" : "radio"}
                  name={`${letter}-${i}-${blank}`}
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
        {activeCheck && (
          <AnswerFeedback result={correct ? "correct" : val ? "incorrect" : "unanswered"} />
        )}
        {shown[letter] && (
          <span className="d1-workbook-solution">Answer: {answers.join(" / ")}</span>
        )}
      </>
    );
  };

  const renderCircleChoices = (letter: string, item: Item, i: number) => {
    if (item.gaps?.length) {
      const parts = item.prompt.split("___");
      return (
        <>
          {parts.map((part, j) => (
            <span key={j}>
              <span style={{ whiteSpace: "pre-line" }}>{rich(part)}</span>
              {j < parts.length - 1 &&
                item.gaps![j] &&
                renderOneCircleGroup(
                  letter,
                  i,
                  j,
                  item.gaps![j].choices,
                  item.gaps![j].answers,
                  Boolean(item.gaps![j].both),
                )}
            </span>
          ))}
        </>
      );
    }
    const parts = item.prompt.split("___");
    return (
      <>
        <span style={{ whiteSpace: "pre-line" }}>{rich(parts[0] ?? "")}</span>
        {renderOneCircleGroup(letter, i, 0, item.choices!, item.answers, Boolean(item.both))}
        <span style={{ whiteSpace: "pre-line" }}>{rich(parts[1] ?? "")}</span>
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

  const renderChoiceItem = (letter: string, item: Item, i: number) => {
    const id = `${letter}-${i}-0`;
    const val = saved[id] ?? "";
    return (
      <>
        {item.stem && (
          <div className="c1-u5-stem" style={{ whiteSpace: "pre-line" }}>
            {rich(item.stem)}
          </div>
        )}
        {item.prompt ? <span>{rich(item.prompt.replace("___", "……"))}</span> : null}
        <div className="c1-u3-choice-list">
          {item.choices!.map((choice, choiceIndex) => {
            const value = choice.slice(0, 1);
            const selected = val === value;
            const good = item.answers.includes(value);
            return (
              <label key={`${value}-${choiceIndex}`}>
                <input
                  type="radio"
                  name={`${letter}-${i}`}
                  checked={selected}
                  onChange={() => save(id, value)}
                />
                <span
                  data-result={
                    isChecked(letter, id) && selected ? (good ? "correct" : "incorrect") : undefined
                  }
                >
                  {choice}
                </span>
              </label>
            );
          })}
        </div>
        {isChecked(letter, id) && (
          <AnswerFeedback
            result={item.answers.includes(val) ? "correct" : val ? "incorrect" : "unanswered"}
          />
        )}
        {shown[letter] && <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>}
      </>
    );
  };

  return (
    <article
      id="c1-u25-practice"
      className="c1-u2-practice c1-u3-practice c1-u5-practice c1-u7-practice c1-u9-practice c1-u13-practice c1-u15-practice c1-u17-practice c1-u19-practice c1-u23-practice c1-u25-practice"
    >
      {ex.map((e) => (
        <section className="d1-workbook-exercise" key={e.letter}>
          <h2>
            <span className="d1-exercise-letter">{e.letter}</span> {rich(e.instruction)}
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
                if (!m)
                  return (
                    <span key={idx} style={{ whiteSpace: "pre-line" }}>
                      {rich(part)}
                    </span>
                  );
                const i = Number(m[1]) - 1;
                return (
                  <span className="c1-u3-passage-gap" key={idx}>
                    {renderGap(e.letter, e.items[i], i)}
                  </span>
                );
              })}
            </div>
          ) : (
            <ol className="d1-workbook-list">
              {e.items.map((item, i) => (
                <li key={`${e.letter}-${i}`}>
                  {e.type === "tick-rewrite" ? (
                    renderPrompt(e.letter, item, i, true)
                  ) : e.type === "circle" && (item.choices || item.gaps) ? (
                    renderCircleChoices(e.letter, item, i)
                  ) : e.type === "choice" && item.choices ? (
                    renderChoiceItem(e.letter, item, i)
                  ) : e.type === "transform" ? (
                    renderTransform(e.letter, item, i)
                  ) : item.stem ? (
                    <>
                      <div className="c1-u5-stem">{rich(item.stem)}</div>
                      {renderPrompt(e.letter, item, i)}
                    </>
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
