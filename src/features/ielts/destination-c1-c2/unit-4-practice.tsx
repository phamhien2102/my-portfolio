"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";

const storeKey = "destination-c1-c2:unit-4";
const emptySnapshot = () => "{}";
function readSnapshot() {
  try {
    return localStorage.getItem(storeKey) ?? "{}";
  } catch {
    return "{}";
  }
}
function subscribe(onChange: () => void) {
  window.addEventListener("destination-c1-c2:answers", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("destination-c1-c2:answers", onChange);
    window.removeEventListener("storage", onChange);
  };
}

type Item = {
  prompt: string;
  answers: string[];
  choices?: string[];
  blanks?: number;
  tickImprove?: boolean;
  pairBank?: string[];
};
type ExerciseData = {
  letter: string;
  instruction: string;
  passage?: string;
  title?: string;
  type?: "input" | "choice" | "tick-replace" | "fill-tick" | "multi";
  items: Item[];
  bank?: string[];
};

const exercises: ExerciseData[] = [
  {
    letter: "A",
    instruction: "Complete using the correct form of the words in the box.",
    bank: [
      "decay",
      "endure",
      "innovation",
      "mature",
      "modify",
      "potential",
      "progress",
      "shift",
      "substitute",
      "switch",
    ],
    items: [
      {
        prompt: "Sometimes I wonder how many of the changes we see around us will really ___.",
        answers: ["endure"],
      },
      {
        prompt: "There has been a real ___ in attitudes towards this lately.",
        answers: ["shift"],
      },
      {
        prompt: "Mobile phones that receive TV programmes are a real ___.",
        answers: ["innovation"],
      },
      {
        prompt: "Iris has a lot of ___ and should do well in her future career.",
        answers: ["potential"],
      },
      {
        prompt:
          "You have to try to be ___ about the situation and use your experience to find a solution.",
        answers: ["mature"],
      },
      {
        prompt: "This isn't my laptop! Someone must have ___ my bag and theirs.",
        answers: ["switched"],
      },
      {
        prompt: "We've made a lot of ___ with the plans, but we still have a long way to go.",
        answers: ["progress"],
      },
      {
        prompt: "You might have learnt the theory, but there's no ___ for practical experience.",
        answers: ["substitute"],
      },
      {
        prompt: "When trees fall and start to ___, they provide a home for many insects.",
        answers: ["decay"],
      },
      {
        prompt: "I've ___ the design by giving the car six wheels instead of four.",
        answers: ["modified"],
      },
    ],
  },
  {
    letter: "B",
    type: "choice",
    instruction: "Choose the correct word.",
    title: "The changing face of Britain",
    passage:
      "It seemed to the generation of Britons alive before the Second World War that their way of life would (1) ___ for many years to come. However, the war caused a (2) ___ in British life that completely changed the (3) ___. What had been a fairly (4) ___ society up to that point, with people sharing many basic beliefs and values, underwent (5) ___ changes after the war. The (6) ___ was away from fixed social roles and towards a more (7) ___ society. Britain began to (8) ___ into its present form and many ideas that are accepted today, such as a large amount of freedom for teenagers, were at the time (9) ___ and exciting. New and (10) ___ music and fashion had a great (11) ___ on young people and the whole of Britain became less (12) ___.",
    items: [
      {
        prompt: "(1)",
        answers: ["C"],
        choices: ["A sustain", "B maintain", "C last", "D be"],
      },
      {
        prompt: "(2)",
        answers: ["A"],
        choices: ["A revolution", "B revision", "C rotation", "D rejection"],
      },
      {
        prompt: "(3)",
        answers: ["B"],
        choices: ["A social status", "B status quo", "C status symbol", "D high status"],
      },
      {
        prompt: "(4)",
        answers: ["A"],
        choices: ["A uniform", "B same", "C similar", "D identical"],
      },
      {
        prompt: "(5)",
        answers: ["D"],
        choices: ["A refined", "B potential", "C alternative", "D radical"],
      },
      {
        prompt: "(6)",
        answers: ["B"],
        choices: ["A reform", "B trend", "C fashion", "D decay"],
      },
      {
        prompt: "(7)",
        answers: ["C"],
        choices: ["A revised", "B amended", "C dynamic", "D different"],
      },
      {
        prompt: "(8)",
        answers: ["D"],
        choices: ["A refine", "B progress", "C substitute", "D evolve"],
      },
      {
        prompt: "(9)",
        answers: ["A"],
        choices: ["A novel", "B mature", "C alternate", "D steady"],
      },
      {
        prompt: "(10)",
        answers: ["D"],
        choices: ["A internal", "B incoherent", "C innate", "D innovative"],
      },
      {
        prompt: "(11)",
        answers: ["C"],
        choices: ["A substitute", "B progress", "C influence", "D innovation"],
      },
      {
        prompt: "(12)",
        answers: ["A"],
        choices: ["A conservative", "B concerned", "C convinced", "D contained"],
      },
    ],
  },
  {
    letter: "C",
    instruction: "Complete using the correct form of the words in the boxes.",
    items: [
      {
        prompt: "It's time we completely ___ the whole prison system.",
        answers: ["reform", "reformed"],
        pairBank: ["reform", "revise"],
      },
      {
        prompt: "I'd like you to ___ your report to include more information about costs.",
        answers: ["revise", "revised"],
        pairBank: ["reform", "revise"],
      },
      {
        prompt: "I thought the report in the paper completely ___ the truth.",
        answers: ["distort", "distorted"],
        pairBank: ["amend", "distort"],
      },
      {
        prompt: "I've ___ the contract and it now says that you will receive 15%.",
        answers: ["amend", "amended"],
        pairBank: ["amend", "distort"],
      },
      {
        prompt: "I sometimes find it hard to ___ a balance between work and my home life.",
        answers: ["maintain", "maintained"],
        pairBank: ["maintain", "remain"],
      },
      {
        prompt: "The important thing is to ___ calm and try to think logically.",
        answers: ["remain", "remained"],
        pairBank: ["maintain", "remain"],
      },
      {
        prompt: "You can ___ the chair to make it comfortable by pressing this button.",
        answers: ["adjust", "adjusted"],
        pairBank: ["adapt", "adjust"],
      },
      {
        prompt: "This company needs to ___ or we're not going to survive.",
        answers: ["adapt", "adapted"],
        pairBank: ["adapt", "adjust"],
      },
      {
        prompt: "Mike and I meet for coffee on ___ Saturdays.",
        answers: ["alternate"],
        pairBank: ["alternate", "alternative"],
      },
      {
        prompt: "There's a lot of traffic, so I'm trying to find an ___ route.",
        answers: ["alternative"],
        pairBank: ["alternate", "alternative"],
      },
      {
        prompt: "You'll regret it if you ___ in annoying people like that.",
        answers: ["persist", "persisted"],
        pairBank: ["persist", "sustain"],
      },
      {
        prompt: "Can the company ___ the kind of growth we've had recently?",
        answers: ["sustain", "sustained"],
        pairBank: ["persist", "sustain"],
      },
      {
        prompt: "Many people in Britain ___ to Christianity during the Roman period.",
        answers: ["convert", "converted"],
        pairBank: ["convert", "transform"],
      },
      {
        prompt: "Learning to use the Internet has really ___ my life.",
        answers: ["transform", "transformed"],
        pairBank: ["convert", "transform"],
      },
      {
        prompt: "I hope the bad weather didn't ___ your holiday.",
        answers: ["spoil", "spoilt", "spoiled"],
        pairBank: ["deteriorate", "spoil"],
      },
    ],
  },
  {
    letter: "D",
    type: "tick-replace",
    instruction:
      "If the word in bold is correct, put a tick. If it is incorrect, replace it with one of the words in bold from the other sentences.",
    items: [
      {
        prompt: "The Internet is really a vast **console** of computers, all connected together.",
        answers: ["network"],
      },
      {
        prompt: "Since we got **resource**, we've been watching music videos online.",
        answers: ["broadband"],
      },
      {
        prompt: "Early computer games seem quite **nuclear** compared to today's games.",
        answers: ["primitive"],
      },
      {
        prompt: "It seems to me that **primitive** power is far cleaner than oil.",
        answers: ["nuclear"],
      },
      {
        prompt: "These ancient tools have been **crafted** with an enormous amount of skill.",
        answers: ["✓", "✔", "tick"],
      },
      {
        prompt: "The next generation of games **technique** will have better graphics.",
        answers: ["console"],
      },
      {
        prompt:
          "There's a **network** in computing called 'beta testing', which means you test something to see if it works properly before it becomes official.",
        answers: ["technique"],
      },
      {
        prompt: "This latest **breakthrough** will mean cheaper, faster internet access for all.",
        answers: ["✓", "✔", "tick"],
      },
      {
        prompt: "The computer has finished analysing all the **broadband**.",
        answers: ["data"],
      },
      {
        prompt: "The sea is a great natural **data** but we need the right technology to use it.",
        answers: ["resource"],
      },
    ],
  },
  {
    letter: "E",
    instruction: "Complete using the correct form of the words in the box.",
    bank: [
      "click",
      "complex",
      "download",
      "electronics",
      "file",
      "manual",
      "offline",
      "online",
      "programmer",
      "upload",
    ],
    title: "WANTED: COMPUTER GEEK",
    passage:
      "Some people think 'geek' is a negative term for someone who spends all their time on computers. Well, we at Compulearn think it's a positive thing! If you're interested in becoming a computer (1) ___, if you enjoy reading the (2) ___ to find out what's really going on inside consumer (3) ___ like the latest plasma TV, then we want to hear from you. Our six-week course covers everything from (4) ___ music (5) ___ from the Internet to writing your own games. You'll learn how to (6) ___ your own website to the Internet and how to solve (7) ___ problems in the latest programming languages. Go (8) ___ now and visit us on the net. (9) ___ on 'Opportunities' and start your future now. (If for any reason our website is (10) ___, or you are unable to connect to the Internet, call us on 0800-COMPULEARN.)",
    items: [
      { prompt: "1", answers: ["programmer"] },
      { prompt: "2", answers: ["manual"] },
      { prompt: "3", answers: ["electronics"] },
      { prompt: "4", answers: ["downloading"] },
      { prompt: "5", answers: ["files"] },
      { prompt: "6", answers: ["upload"] },
      { prompt: "7", answers: ["complex"] },
      { prompt: "8", answers: ["online"] },
      { prompt: "9", answers: ["Click", "click"] },
      { prompt: "10", answers: ["offline"] },
    ],
  },
  {
    letter: "F",
    instruction:
      "Write a phrasal verb in the correct form to replace the words in italics. Use the word given in brackets.",
    items: [
      {
        prompt: "Why don't you *remove* those wet things and put something dry on? (**out**)",
        answers: ["change out of"],
      },
      {
        prompt:
          "The image on the screen slowly *disappeared* and I knew it was a computer virus. (**away**)",
        answers: ["faded away"],
      },
      {
        prompt: "Let's *try* your new game and see if it works. (**out**)",
        answers: ["test out"],
      },
      {
        prompt: "You'll regret it if you don't *make a copy of* your important data. (**up**)",
        answers: ["back up"],
      },
      {
        prompt:
          "Have you *recorded on all of* the blank CDs I gave you, or have you got some left? (**up**)",
        answers: ["used up"],
      },
      {
        prompt: "Did you hear they're thinking of *getting rid of* identity cards? (**away**)",
        answers: ["doing away with"],
      },
      {
        prompt:
          "You need to *put in using the keyboard* your details and then press 'enter'. (**in**)",
        answers: ["key in", "key"],
      },
      {
        prompt: "We should *redecorate* Jake's bedroom now he's left home. (**up**)",
        answers: ["do up"],
      },
    ],
  },
  {
    letter: "G",
    instruction: "Complete using the correct form of the phrasal verbs in the box.",
    bank: [
      "change around",
      "change into",
      "make into",
      "mix up",
      "switch on",
      "take apart",
      "turn into",
      "wear out",
    ],
    items: [
      {
        prompt:
          "Could you send someone to have a look at my computer, because nothing happens when I ___ it ___?",
        answers: ["switch", "on"],
        blanks: 2,
      },
      {
        prompt:
          "I ___ my watch ___ to see what was wrong with it, but I couldn't put it back together again!",
        answers: ["took", "apart"],
        blanks: 2,
      },
      {
        prompt: "Your essay would make more sense if you ___ the second and third paragraphs.",
        answers: ["changed around"],
      },
      {
        prompt: "One of the miracles of nature is the way a caterpillar ___ a butterfly.",
        answers: ["turns into", "changes into"],
      },
      {
        prompt: "I played so much football last season that I ___ two pairs of boots!",
        answers: ["wore out"],
      },
      {
        prompt: "In the story, Cinderella's coach ___ a pumpkin at midnight.",
        answers: ["turns into", "changes into", "turned into", "changed into"],
      },
      {
        prompt: "My CDs were all in order and now someone's ___ them ___.",
        answers: ["mixed", "up"],
        blanks: 2,
      },
      {
        prompt:
          "I think they've ___ the old library ___ a really nice space for children to read in.",
        answers: ["made|turned", "into"],
        blanks: 2,
      },
    ],
  },
  {
    letter: "H",
    type: "fill-tick",
    instruction:
      "The phrasal verb *do up* means something like 'improve'. Put the following phrasal verbs into the sentences and tick the sentences where the phrasal verb means something like 'improve'.",
    bank: [
      "bring up",
      "brush up",
      "cheer up",
      "dress up",
      "make up",
      "take up",
      "tidy up",
      "turn up",
    ],
    items: [
      {
        prompt: "Why don't you ___ yoga?",
        answers: ["take up"],
        tickImprove: false,
      },
      {
        prompt: "I was depressed all day, but I started to ___ when I saw Alec.",
        answers: ["cheer up"],
        tickImprove: true,
      },
      {
        prompt: "I'm going to ___ my French before we go on holiday.",
        answers: ["brush up"],
        tickImprove: true,
      },
      {
        prompt: "How could you ___ such a ridiculous excuse?",
        answers: ["make up"],
        tickImprove: false,
      },
      {
        prompt: "If you ___ your room, then you'll be able to find things more easily.",
        answers: ["tidy up"],
        tickImprove: true,
      },
      {
        prompt: "Why did you have to ___ the fact that Dennis has lost his job?",
        answers: ["bring up"],
        tickImprove: false,
      },
      {
        prompt: "Let's ___ and go out to that new Italian restaurant tonight.",
        answers: ["dress up"],
        tickImprove: true,
      },
      {
        prompt: "What time did Nigel finally ___ at the party, then?",
        answers: ["turn up"],
        tickImprove: false,
      },
    ],
  },
  {
    letter: "I",
    instruction: "Write one word in each gap.",
    items: [
      {
        prompt:
          "The government's decision not to publish this report represents a real ___ with tradition.",
        answers: ["break"],
      },
      {
        prompt:
          "Bill Gates made his money by satisfying the ___ for computer operating systems that were easy to use.",
        answers: ["demand", "need"],
      },
      {
        prompt:
          "You should ___ better than to spend all your time playing computer games when you've got exams next week.",
        answers: ["know"],
      },
      {
        prompt:
          "I was ___ the Web when I came across a site that had lots of information about my favourite band.",
        answers: ["surfing", "on"],
      },
      {
        prompt:
          "Click on the ___ below to become a member and enjoy everything that Musiconline has to offer.",
        answers: ["link"],
      },
      {
        prompt:
          "We've lived in this area for over 20 years, and I can tell you that things have definitely ___ for the worse.",
        answers: ["changed"],
      },
      {
        prompt:
          "When you're ___ the wheel of the new T4 sports car, it's obvious that there's a lot of computing power under the bonnet, as well as engine power.",
        answers: ["at", "behind"],
      },
      {
        prompt:
          "People's attitudes to disability are changing and more and more places have wheelchair ___ these days.",
        answers: ["access"],
      },
      {
        prompt:
          "Now, don't complain about having to spend the holidays away from your computer – it's for your own ___ and you'll thank me later.",
        answers: ["good"],
      },
      {
        prompt: "Since she changed jobs, Anne has really thrown her ___ into her career.",
        answers: ["energy"],
      },
      {
        prompt:
          "You should keep your computer system up to ___, or you might find that some programs won't run.",
        answers: ["date"],
      },
      {
        prompt:
          "The workman said that he needed a spanner and asked me to pass him one from his ___ kit.",
        answers: ["tool"],
      },
    ],
  },
  {
    letter: "J",
    instruction: "Write one word in each gap.",
    title: "Changing ambitions",
    passage:
      "It used to be accepted wisdom that higher education provides access (1) ___ better-paid careers. However, the world of work has changed in recent decades, (2) ___ one where few people had university degrees to one where they are very common. A (3) ___ many underpaid teachers, managers and other professionals are considering a career change. Swapping the desk for the (4) ___ box, many are retraining to become skilled manual workers, who are very much (5) ___ demand. Those who (6) ___ the change are finding that as plumbers, gas fitters and electricians they can earn a good (7) ___ more than they used to. Workers who (8) ___ something about these vital services can demand high fees (9) ___ customers and often enjoy considerable independence, in (10) ___ of the controlled working environment in a school or office. Of course, those who (11) ___ the break know that if it doesn't work out they can usually go back to their profession (12) ___ a later date.",
    items: [
      { prompt: "1", answers: ["to"] },
      { prompt: "2", answers: ["from"] },
      { prompt: "3", answers: ["good"] },
      { prompt: "4", answers: ["tool"] },
      { prompt: "5", answers: ["in"] },
      { prompt: "6", answers: ["make"] },
      { prompt: "7", answers: ["deal"] },
      { prompt: "8", answers: ["know"] },
      { prompt: "9", answers: ["from"] },
      { prompt: "10", answers: ["place"] },
      { prompt: "11", answers: ["make"] },
      { prompt: "12", answers: ["at"] },
    ],
  },
  {
    letter: "K",
    instruction: "For each question, write one word which can be used in all three sentences.",
    items: [
      {
        prompt:
          "There will be a help and support line when the new computer system is in ___. / I'm giving my laptop away because it's of no ___ to me any more. / What's the ___ of trying to keep up with fashions that change too quickly?",
        answers: ["use"],
      },
      {
        prompt:
          "I think it's time Megan faced up to ___ and realised that she's going to have to change her lifestyle. / There's a lot of talk about the effects of technology, but I don't think people have really changed that much in ___. / It's amazing how popular ___ TV has become in such a short time.",
        answers: ["reality"],
      },
      {
        prompt:
          "Many of today's mobile phones wouldn't look out of ___ in science fiction films. / Vikram's been offered a ___ at Oxford to study computer science. / Nothing will ever take the ___ of my old, reliable transistor radio.",
        answers: ["place"],
      },
      {
        prompt:
          "Do all these lights on the stereo serve a ___, or are they just for decoration? / Jerry seems to lack a sense of ___ since he retired. / I can't believe that Alfie would've sent you a computer virus on ___.",
        answers: ["purpose"],
      },
      {
        prompt:
          "In this game, you compete against the ___ to collect as many gold rings as you can. / People in my office waste time surfing the Net and watching the ___ until it's time to leave. / We provide full technical support for all our products around the ___.",
        answers: ["clock"],
      },
      {
        prompt:
          "During the 1970s, computer chips began to appear in people's homes in the ___ of the first games consoles. / You need to fill out the ___ online to become a member of the website. / All the players have been in good ___ lately, so it should be a good match.",
        answers: ["form"],
      },
      {
        prompt:
          "I was in the ___ of texting Debbie when my phone rang and it was her! / Recent developments mean that there is a good chance the Middle East peace ___ could be restarted. / If the monster isn't behind that door or that door, then it must be behind the third one – it's just a ___ of elimination.",
        answers: ["process"],
      },
      {
        prompt:
          "The path ___ around the side of the building. / What ___ you to come up with the idea of a clockwork radio? / The scientist ___ me into the laboratory, where an experiment was going on.",
        answers: ["led"],
      },
    ],
  },
  {
    letter: "L",
    instruction: "Complete each dialogue using the appropriate form of an idiom in the box.",
    bank: [
      "a leopard can't change its spots",
      "all mod cons",
      "break the mould",
      "change your tune",
      "have a change of heart",
      "know sth inside out",
      "reinvent the wheel",
      "stick to your guns",
      "the tools of the trade",
      "turn over a new leaf",
    ],
    items: [
      {
        prompt:
          "'Do you think they might pick Lisa on Thursday?'\n'It would really ___ for them to choose a woman to run the club, but I hope so.'",
        answers: ["break the mould"],
      },
      {
        prompt:
          "'I thought you were going to tell Nigel you were angry with him.'\n'Well, I ___ and decided to just ignore it after all.'",
        answers: ["had a change of heart"],
      },
      {
        prompt:
          "'Your son's behaviour in class has improved this term, Mrs Harris.'\n'Oh, good. Let's hope he's ___.'",
        answers: ["turned over a new leaf"],
      },
      {
        prompt:
          "'Is your research based on other people's work?'\n'Some of it. Well, there's no point ___, is there?'",
        answers: ["reinventing the wheel"],
      },
      {
        prompt:
          "'I'm not sure whether to change my mind and let Jenny go to the party.'\n'I think you should ___ and show her you're serious.'",
        answers: ["stick to your guns"],
      },
      {
        prompt:
          "'I wish Terry wouldn't be so thoughtless all the time.'\n'I know, but ___, you know.'",
        answers: ["a leopard can't change its spots"],
      },
      {
        prompt:
          "'I'm thinking of asking Felicity out on a date.'\n'You've ___, haven't you? You said she annoyed you.'",
        answers: ["changed your tune", "had a change of heart"],
      },
      {
        prompt:
          "'You've got lots of books on computing languages.'\n'It's what I do for a living, so they're just ___, really.'",
        answers: ["the tools of the trade"],
      },
      {
        prompt:
          "'You moved recently, didn't you? What's your new place like?'\n'Oh, fantastic. It's got ___ and it's handy for the train.'",
        answers: ["all mod cons"],
      },
      {
        prompt:
          "'Maria came round and fixed my computer yesterday.'\n'Oh, she ___ computers ___, doesn't she?'",
        answers: ["knows", "inside out"],
        blanks: 2,
      },
    ],
  },
  {
    letter: "M",
    instruction: "Use the word given in capitals to form a word that fits in the space.",
    passage:
      "We often think of ourselves as living in a time of (1 CONTINUE) ___ technological change and development. We tend to believe that we are unique in history in dealing with a constantly (2 EVOLVE) ___ world of gadgets, devices and innovations. However, the end of the nineteenth century and the start of the twentieth was also a time that saw many (3 REVOLT) ___ changes. People had needed to show (4 FLEXIBLE) ___ throughout the nineteenth century, as the effects of the Industrial Revolution meant constantly making (5 ADJUST) ___ to deal with changing working conditions. Towards the end of the century, though, people had to become more (6 ADAPT) ___ than ever before. The typewriter (1873), the telephone (1876), the electric light bulb (1879) and other (7 INFLUENCE) ___ developments gave people the (8 CAPABLE) ___ to live and work in ways their grandparents could not have imagined. Over the next 30 years, little remained (9 ALTER) ___ as the camera, the cinema, the phonograph, the plane and radio all had an (10 ELECTRIC) ___ effect on people and society.",
    items: [
      {
        prompt: "1",
        answers: ["continual", "continuous", "continuing"],
      },
      { prompt: "2", answers: ["evolving"] },
      { prompt: "3", answers: ["revolutionary"] },
      { prompt: "4", answers: ["flexibility"] },
      { prompt: "5", answers: ["adjustments"] },
      { prompt: "6", answers: ["adaptable"] },
      { prompt: "7", answers: ["influential"] },
      { prompt: "8", answers: ["capability"] },
      { prompt: "9", answers: ["unaltered"] },
      { prompt: "10", answers: ["electrifying"] },
    ],
  },
  {
    letter: "N",
    instruction: "Complete the sentences by changing the form of the word in capitals.",
    items: [
      {
        prompt: "The weather's been so ___ today that I don't know what to wear. (**CHANGE**)",
        answers: ["changeable"],
      },
      {
        prompt:
          "Bonnie showed a lot of ___ in the way she handled the problem with Olivia. (**MATURE**)",
        answers: ["maturity"],
      },
      {
        prompt: "The flats were built in the 1960s, but they were all ___ in the 90s. (**MODERN**)",
        answers: ["modernised", "modernized"],
      },
      {
        prompt: "Jack got in a lot of trouble for ___ breaking school rules. (**PERSIST**)",
        answers: ["persistently"],
      },
      {
        prompt: "I really don't think I'd have the ___ to finish a marathon! (**ENDURE**)",
        answers: ["endurance"],
      },
      {
        prompt: "I feel a lot better since I decided to stop eating ___ food. (**PROCESS**)",
        answers: ["processed"],
      },
      {
        prompt: "Can we ___ the lesson for next Wednesday? (**ARRANGE**)",
        answers: ["rearrange"],
      },
      {
        prompt:
          "We need to rely more on wave power, wind power and other ___ sources of energy. (**NEW**)",
        answers: ["renewable"],
      },
      {
        prompt: "I gradually lost touch with Ricardo after his ___ to Islam. (**CONVERT**)",
        answers: ["conversion"],
      },
      {
        prompt:
          "I'm scanning my gran's photos onto my computer because they'd be ___ if anything happened to them. (**PLACE**)",
        answers: ["irreplaceable"],
      },
    ],
  },
];

const categoryHeadings: Record<string, string> = {
  A: "Topic vocabulary: Change",
  D: "Topic vocabulary: Technology",
  F: "Phrasal verbs",
  I: "Phrases, patterns and collocations",
  L: "Idioms",
  M: "Word formation",
};

const normalise = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/\s+/g, " ")
    .replace(/[.!?]+$/, "");

function answersMatch(expected: string, actual: string) {
  if (expected.includes("|")) {
    return expected.split("|").some((option) => normalise(option) === normalise(actual));
  }
  return normalise(expected) === normalise(actual);
}

function isCorrect(item: Item, value: string) {
  if (item.blanks && item.blanks > 1) {
    const values = value.split("|");
    return item.answers.every((answer, index) => answersMatch(answer, values[index] ?? ""));
  }
  if (item.answers.includes("✓")) {
    return item.answers.some((answer) => normalise(answer) === normalise(value));
  }
  return item.answers.some((answer) => answersMatch(answer, value));
}

export function Unit4Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
  const snapshot = useSyncExternalStore(subscribe, readSnapshot, emptySnapshot);
  let saved: Record<string, string> = {};
  try {
    saved = JSON.parse(snapshot);
  } catch {
    /* empty */
  }
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  function save(id: string, value: string) {
    const next = { ...saved, [id]: value };
    setChecked((current) => ({ ...current, [id.split("-")[0]]: false }));
    try {
      localStorage.setItem(storeKey, JSON.stringify(next));
    } catch {
      /* storage may be unavailable */
    }
    window.dispatchEvent(new Event("destination-c1-c2:answers"));
  }

  const reset = useCallback(() => {
    if (!confirm("Reset Unit 4 answers?")) return;
    localStorage.removeItem(storeKey);
    setChecked({});
    setRevealed({});
    window.dispatchEvent(new Event("destination-c1-c2:answers"));
  }, []);

  useEffect(() => {
    onResetReady?.(reset);
    return () => onResetReady?.(() => {});
  }, [onResetReady, reset]);

  return (
    <article id="c1-u4-practice" className="c1-u2-practice c1-u3-practice">
      {exercises.map((exercise) => (
        <div className="c1-u2-category-group" key={exercise.letter}>
          {categoryHeadings[exercise.letter] && (
            <h3 className="c1-u2-category">{categoryHeadings[exercise.letter]}</h3>
          )}
          <section className="d1-workbook-exercise">
            <h2>
              <span className="d1-exercise-letter">{exercise.letter}</span>{" "}
              {formatPrompt(exercise.instruction)}
            </h2>
            {exercise.bank && (
              <ul className="c1-u2-bank">
                {exercise.bank.map((word) => (
                  <li key={word}>{word}</li>
                ))}
              </ul>
            )}
            {exercise.title && <h3 className="c1-u2-category">{exercise.title}</h3>}
            {exercise.letter === "B" ? (
              <PassageChoices
                exercise={exercise}
                saved={saved}
                save={save}
                checked={Boolean(checked.B)}
                revealed={Boolean(revealed.B)}
              />
            ) : exercise.letter === "E" || exercise.letter === "J" || exercise.letter === "M" ? (
              <PassageGaps
                exercise={exercise}
                saved={saved}
                save={save}
                checked={Boolean(checked[exercise.letter])}
                revealed={Boolean(revealed[exercise.letter])}
              />
            ) : exercise.items.some((item) => item.pairBank) ? (
              <PairBankExercise
                exercise={exercise}
                saved={saved}
                save={save}
                checked={Boolean(checked[exercise.letter])}
                revealed={Boolean(revealed[exercise.letter])}
              />
            ) : (
              <ol className="d1-workbook-list">
                {exercise.items.map((item, index) => {
                  const id = `${exercise.letter}-${index}`;
                  const value = saved[id] ?? "";
                  const isChecked = Boolean(checked[exercise.letter]);
                  const tickId = `${id}-tick`;
                  const tickValue = saved[tickId] ?? "";
                  const tickExpected = item.tickImprove ? "yes" : "no";
                  const tickActual = tickValue === "yes" ? "yes" : "no";
                  const fillCorrect = isCorrect(item, value);
                  const tickCorrect =
                    exercise.type === "fill-tick" ? tickActual === tickExpected : true;
                  const correct =
                    exercise.type === "fill-tick" ? fillCorrect && tickCorrect : fillCorrect;
                  const hasResponse =
                    exercise.type === "fill-tick"
                      ? Boolean(value) || tickValue === "yes"
                      : Boolean(value);

                  return (
                    <li key={id} className="c1-u2-item">
                      {exercise.type === "tick-replace" ? (
                        <TickReplaceItem
                          id={id}
                          item={item}
                          value={value}
                          save={save}
                          isChecked={isChecked}
                          correct={correct}
                          revealed={Boolean(revealed[exercise.letter])}
                        />
                      ) : exercise.type === "fill-tick" ? (
                        <div className="c1-u2-fieldrow">
                          <span className="c1-u2-prompt">
                            {item.prompt.split("___").map((part, partIndex, parts) => (
                              <span key={partIndex}>
                                {formatPrompt(part)}
                                {partIndex < parts.length - 1 && (
                                  <input
                                    className="d1-workbook-field"
                                    aria-label={`Exercise H, item ${index + 1}`}
                                    value={value}
                                    onChange={(event) => save(id, event.target.value)}
                                    data-result={
                                      isChecked
                                        ? fillCorrect
                                          ? "correct"
                                          : value
                                            ? "incorrect"
                                            : "unanswered"
                                        : undefined
                                    }
                                  />
                                )}
                              </span>
                            ))}
                          </span>
                          <label className="c1-u2-select-line">
                            <input
                              type="checkbox"
                              checked={tickValue === "yes"}
                              onChange={(event) => save(tickId, event.target.checked ? "yes" : "")}
                              aria-label={`Tick if improve meaning for exercise H, item ${index + 1}`}
                            />
                            <span>means ‘improve’</span>
                          </label>
                          {isChecked && (
                            <AnswerFeedback
                              result={
                                !hasResponse ? "unanswered" : correct ? "correct" : "incorrect"
                              }
                            />
                          )}
                          {revealed[exercise.letter] && (
                            <span className="d1-workbook-solution">
                              Answer: {item.answers[0]}
                              {item.tickImprove ? " ✓" : ""}
                            </span>
                          )}
                        </div>
                      ) : (
                        <Field
                          id={id}
                          item={item}
                          value={value}
                          save={save}
                          checked={isChecked}
                          revealed={Boolean(revealed[exercise.letter])}
                          index={index}
                          letter={exercise.letter}
                        />
                      )}
                      {exercise.type !== "tick-replace" &&
                        exercise.type !== "fill-tick" &&
                        checked[exercise.letter] && (
                          <AnswerFeedback
                            result={correct ? "correct" : value ? "incorrect" : "unanswered"}
                          />
                        )}
                    </li>
                  );
                })}
              </ol>
            )}
            <div className="d1-workbook-actions">
              <button
                type="button"
                className="d1-btn d1-workbook-action"
                aria-label={`${checked[exercise.letter] ? "Hide feedback" : "Check answers"} for exercise ${exercise.letter}`}
                data-active={Boolean(checked[exercise.letter])}
                onClick={() =>
                  setChecked((current) => ({
                    ...current,
                    [exercise.letter]: !current[exercise.letter],
                  }))
                }
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="m8 12 2.5 2.5L16 9" />
                </svg>
                <span>{checked[exercise.letter] ? "Hide feedback" : "Check answers"}</span>
              </button>
              <button
                type="button"
                className="d1-btn d1-workbook-action"
                aria-label={`${revealed[exercise.letter] ? "Hide answers" : "Show answers"} for exercise ${exercise.letter}`}
                data-active={Boolean(revealed[exercise.letter])}
                onClick={() =>
                  setRevealed((current) => ({
                    ...current,
                    [exercise.letter]: !current[exercise.letter],
                  }))
                }
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M2 12c2.2-3.5 5.6-6 10-6s7.8 2.5 10 6c-2.2 3.5-5.6 6-10 6s-7.8-2.5-10-6Z" />
                  <circle cx="12" cy="12" r="2.5" />
                  {revealed[exercise.letter] && <path d="M3 3 21 21" />}
                </svg>
                <span>{revealed[exercise.letter] ? "Hide answers" : "Show answers"}</span>
              </button>
            </div>
          </section>
        </div>
      ))}
    </article>
  );
}

function PassageChoices({
  exercise,
  saved,
  save,
  checked,
  revealed,
}: {
  exercise: ExerciseData;
  saved: Record<string, string>;
  save: (id: string, value: string) => void;
  checked: boolean;
  revealed: boolean;
}) {
  return (
    <div className="c1-u2-passage">
      {(exercise.passage ?? "").split(/(\(\d+\) ___)/).map((part, index) => {
        const match = part.match(/^\((\d+)\) ___$/);
        if (!match) return <span key={index}>{part}</span>;
        const itemIndex = Number(match[1]) - 1;
        const item = exercise.items[itemIndex];
        const id = `B-${itemIndex}`;
        const value = saved[id] ?? "";
        const correct = isCorrect(item, value);
        return (
          <span className="c1-u2-passage-gap" key={index}>
            <select
              aria-label={`Exercise B, item ${itemIndex + 1}`}
              value={value}
              onChange={(event) => save(id, event.target.value)}
              data-result={
                checked ? (correct ? "correct" : value ? "incorrect" : "unanswered") : undefined
              }
            >
              <option value="">({itemIndex + 1}) choose</option>
              {item.choices?.map((choice) => {
                const [letter, ...words] = choice.split(" ");
                return (
                  <option key={letter} value={letter}>
                    {letter} {words.join(" ")}
                  </option>
                );
              })}
            </select>
            {revealed && <span className="d1-workbook-solution">{item.answers[0]}</span>}
          </span>
        );
      })}
    </div>
  );
}

function PassageGaps({
  exercise,
  saved,
  save,
  checked,
  revealed,
}: {
  exercise: ExerciseData;
  saved: Record<string, string>;
  save: (id: string, value: string) => void;
  checked: boolean;
  revealed: boolean;
}) {
  const letter = exercise.letter;
  const splitter = letter === "M" ? /(\(\d+ [A-Z]+\) ___)/ : /(\(\d+\) ___)/;
  return (
    <div className="c1-u2-passage">
      {(exercise.passage ?? "").split(splitter).map((part, index) => {
        const match =
          letter === "M" ? part.match(/^\((\d+) ([A-Z]+)\) ___$/) : part.match(/^\((\d+)\) ___$/);
        if (!match) return <span key={index}>{part}</span>;
        const itemIndex = Number(match[1]) - 1;
        const item = exercise.items[itemIndex];
        const id = `${letter}-${itemIndex}`;
        const value = saved[id] ?? "";
        const correct = isCorrect(item, value);
        const cue = letter === "M" ? match[2] : undefined;
        return (
          <span className="c1-u2-passage-gap" key={index}>
            {cue && <span className="c1-part-of-speech">({cue}) </span>}
            <input
              className="d1-workbook-field"
              aria-label={`Exercise ${letter}, item ${itemIndex + 1}`}
              value={value}
              onChange={(event) => save(id, event.target.value)}
              data-result={
                checked ? (correct ? "correct" : value ? "incorrect" : "unanswered") : undefined
              }
            />
            {revealed && <span className="d1-workbook-solution">{item.answers.join(" / ")}</span>}
          </span>
        );
      })}
    </div>
  );
}

function PairBankExercise({
  exercise,
  saved,
  save,
  checked,
  revealed,
}: {
  exercise: ExerciseData;
  saved: Record<string, string>;
  save: (id: string, value: string) => void;
  checked: boolean;
  revealed: boolean;
}) {
  return (
    <ol className="d1-workbook-list c1-u4-pair-items">
      {exercise.items.map((item, index) => {
        const id = `${exercise.letter}-${index}`;
        const value = saved[id] ?? "";
        const correct = isCorrect(item, value);
        const result = checked
          ? correct
            ? "correct"
            : value
              ? "incorrect"
              : "unanswered"
          : undefined;
        const parts = item.prompt.split("___");
        const options = item.pairBank ?? [];
        const lemma = item.answers[0] ?? "";
        return (
          <li key={id}>
            <p className="c1-u4-pair-line c1-inline-choice">
              {parts.map((part, partIndex) => (
                <span key={partIndex}>
                  {formatPrompt(part)}
                  {partIndex < parts.length - 1 && (
                    <span
                      className="c1-inline-options"
                      role="radiogroup"
                      aria-label={`Exercise ${exercise.letter}, item ${index + 1}`}
                      data-result={result}
                    >
                      {options.map((option) => {
                        const selected =
                          normalise(value) === normalise(option) ||
                          (normalise(option) === normalise(lemma) &&
                            item.answers.some(
                              (answer) => normalise(answer) === normalise(value),
                            ));
                        return (
                          <label className="d1-word-choice" key={option}>
                            <input
                              type="radio"
                              name={id}
                              value={option}
                              checked={selected}
                              onChange={() => save(id, option)}
                            />
                            <span data-result={selected ? result : undefined}>{option}</span>
                          </label>
                        );
                      })}
                    </span>
                  )}
                </span>
              ))}
              {checked && <AnswerFeedback result={result} />}
              {revealed && (
                <span className="d1-workbook-solution">
                  Answer: {lemma}
                  {item.answers[1] && item.answers[1] !== lemma ? ` → ${item.answers[1]}` : ""}
                </span>
              )}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

function TickReplaceItem({
  id,
  item,
  value,
  save,
  isChecked,
  correct,
  revealed,
}: {
  id: string;
  item: Item;
  value: string;
  save: (id: string, value: string) => void;
  isChecked: boolean;
  correct: boolean;
  revealed: boolean;
}) {
  const isTick = ["✓", "✔", "tick"].includes(normalise(value));
  return (
    <div className="c1-u2-fieldrow">
      <span className="c1-u2-prompt">{formatPrompt(item.prompt)}</span>
      <input
        className="d1-workbook-field"
        aria-label={`Answer for ${id}`}
        value={value}
        onChange={(event) => save(id, event.target.value)}
        data-result={
          isChecked ? (correct ? "correct" : value ? "incorrect" : "unanswered") : undefined
        }
      />
      <button
        type="button"
        className="c1-u3-tick-button"
        aria-label={`Enter a tick for ${id}`}
        aria-pressed={isTick}
        onClick={() => save(id, isTick ? "" : "✓")}
      >
        ✓
      </button>
      {isChecked && (
        <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
      )}
      {revealed && (
        <span className="d1-workbook-solution">
          Answer: {item.answers[0] === "✓" ? "✓" : item.answers[0]}
        </span>
      )}
    </div>
  );
}

function Field({
  id,
  item,
  value,
  save,
  checked,
  revealed,
  index,
  letter,
}: {
  id: string;
  item: Item;
  value: string;
  save: (id: string, value: string) => void;
  checked: boolean;
  revealed: boolean;
  index: number;
  letter: string;
}) {
  const answers = item.answers;
  if (item.blanks && item.blanks > 1) {
    const fields = value.split("|");
    const lines = item.prompt.split("\n");
    const gapLine = lines.length > 1 ? lines[1] : lines[0];
    return (
      <div className="c1-u2-paired">
        {lines.length > 1 && <span>{formatPrompt(lines[0])}</span>}
        <span>
          {gapLine.split("___").map((segment, blankIndex, parts) => (
            <span key={blankIndex}>
              {formatPrompt(segment)}
              {blankIndex < parts.length - 1 && (
                <input
                  className="d1-workbook-field"
                  aria-label={`Exercise ${letter}, item ${index + 1}, gap ${blankIndex + 1}`}
                  value={fields[blankIndex] ?? ""}
                  data-result={
                    checked
                      ? answersMatch(answers[blankIndex] ?? "", fields[blankIndex] ?? "")
                        ? "correct"
                        : fields[blankIndex]
                          ? "incorrect"
                          : "unanswered"
                      : undefined
                  }
                  onChange={(event) => {
                    fields[blankIndex] = event.target.value;
                    save(id, fields.join("|"));
                  }}
                />
              )}
            </span>
          ))}
        </span>
        {revealed && (
          <span className="d1-workbook-solution">
            Answer:{" "}
            {answers
              .map((answer) => (answer.includes("|") ? answer.replace(/\|/g, "/") : answer))
              .join(" / ")}
          </span>
        )}
      </div>
    );
  }

  const parts = item.prompt.split("___");
  const inlineGap = parts.length > 1;
  const lines = item.prompt.split("\n");
  return (
    <div className="c1-u2-fieldrow">
      <span className="c1-u2-prompt">
        {inlineGap
          ? parts.map((part, partIndex) => (
              <span key={partIndex}>
                {formatPrompt(part)}
                {partIndex < parts.length - 1 && (
                  <input
                    className="d1-workbook-field"
                    aria-label={`Exercise ${letter}, item ${index + 1}`}
                    value={value}
                    onChange={(event) => save(id, event.target.value)}
                    data-result={
                      checked
                        ? isCorrect(item, value)
                          ? "correct"
                          : value
                            ? "incorrect"
                            : "unanswered"
                        : undefined
                    }
                  />
                )}
              </span>
            ))
          : lines.map((line, lineIndex) => (
              <span key={lineIndex}>
                {lineIndex > 0 && <br />}
                {formatPrompt(line)}
              </span>
            ))}
      </span>
      {!inlineGap && (
        <input
          className="d1-workbook-field"
          aria-label={`Exercise ${letter}, item ${index + 1}`}
          value={value}
          onChange={(event) => save(id, event.target.value)}
          data-result={
            checked
              ? isCorrect(item, value)
                ? "correct"
                : value
                  ? "incorrect"
                  : "unanswered"
              : undefined
          }
        />
      )}
      {revealed && <span className="d1-workbook-solution">Answer: {answers.join(" / ")}</span>}
    </div>
  );
}

function formatPrompt(prompt: string) {
  return prompt.split(/(\*\*.*?\*\*|\*.*?\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    return <span key={index}>{part}</span>;
  });
}
