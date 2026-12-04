"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import { PairBankExercise } from "./pair-bank-exercise";
import "./course.css";

const storeKey = "destination-c1-c2:unit-20";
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
  bankBefore?: string[];
  pairBank?: string[];
  tick?: boolean;
};
type ExerciseData = {
  letter: string;
  instruction: string;
  passage?: string;
  title?: string;
  type?: "input" | "choice" | "circle" | "tick" | "transform" | "pair" | "matching";
  items: Item[];
  bank?: string[];
};

const matchLetters = ["A", "B", "C", "D", "E", "F", "G", "H"];

const exercises: ExerciseData[] = [
  {
    letter: "A",
    type: "circle",
    instruction: "Circle the correct word.",
    items: [
      {
        prompt: "The operation can only go ahead if the child's parents consent / submit to it.",
        answers: ["consent"],
        choices: ["consent", "submit"],
      },
      {
        prompt:
          "In Britain, prisoners are not entitled / exempt to vote in elections, but I think they should be allowed to.",
        answers: ["entitled"],
        choices: ["entitled", "exempt"],
      },
      {
        prompt: "Colonel Wilson commands / intimidates over 5,000 men.",
        answers: ["commands"],
        choices: ["commands", "intimidates"],
      },
      {
        prompt: "We need to plan carefully to eliminate / prohibit all risk of failure.",
        answers: ["eliminate"],
        choices: ["eliminate", "prohibit"],
      },
      {
        prompt: "Queen Victoria saw many changes during her time as dictator / monarch.",
        answers: ["monarch"],
        choices: ["dictator", "monarch"],
      },
      {
        prompt:
          "It's one thing having this law, but unless the police enforce / reinforce it, it's useless.",
        answers: ["enforce"],
        choices: ["enforce", "reinforce"],
      },
      {
        prompt: "I don't think I'll ever master / reign surfing.",
        answers: ["master"],
        choices: ["master", "reign"],
      },
      {
        prompt:
          "Our manager at work just tries to bully / conquer us all into doing what she wants.",
        answers: ["bully"],
        choices: ["bully", "conquer"],
      },
      {
        prompt:
          "But surely the council don't have the aggression / authority to change the law, do they?",
        answers: ["authority"],
        choices: ["aggression", "authority"],
      },
      {
        prompt:
          "Didn't the government foresee that there would be a lot of controversy / unrest in the papers about this latest proposal?",
        answers: ["controversy"],
        choices: ["controversy", "unrest"],
      },
    ],
  },
  {
    letter: "B",
    type: "pair",
    instruction: "Complete using the words in the box.",
    items: [
      {
        prompt: "Bill Clinton, ___ President of the United States, arrived in Beijing today.",
        answers: ["former"],
        pairBank: [
          "benign",
          "former",
          "inferior",
          "mainstream",
          "minister",
          "reluctant",
          "society",
          "subjective",
          "superior",
          "vulnerable",
        ],
      },
      {
        prompt:
          "After years in small political parties, I gradually became more interested in ___ politics.",
        answers: ["mainstream"],
        pairBank: [
          "benign",
          "former",
          "inferior",
          "mainstream",
          "minister",
          "reluctant",
          "society",
          "subjective",
          "superior",
          "vulnerable",
        ],
      },
      {
        prompt:
          "My boss doesn't know what he's doing, but I can't tell him that because he's ___ to me.",
        answers: ["superior"],
        pairBank: [
          "benign",
          "former",
          "inferior",
          "mainstream",
          "minister",
          "reluctant",
          "society",
          "subjective",
          "superior",
          "vulnerable",
        ],
      },
      {
        prompt: "I was ___ to help her, but I had no choice.",
        answers: ["reluctant"],
        pairBank: [
          "benign",
          "former",
          "inferior",
          "mainstream",
          "minister",
          "reluctant",
          "society",
          "subjective",
          "superior",
          "vulnerable",
        ],
      },
      {
        prompt:
          "You might think people want this law, but that's just your ___ opinion and you don't have any facts to back it up.",
        answers: ["subjective"],
        pairBank: [
          "benign",
          "former",
          "inferior",
          "mainstream",
          "minister",
          "reluctant",
          "society",
          "subjective",
          "superior",
          "vulnerable",
        ],
      },
      {
        prompt:
          "A dictator might appear ___, but you never know when they might start to abuse their power.",
        answers: ["benign"],
        pairBank: [
          "benign",
          "former",
          "inferior",
          "mainstream",
          "minister",
          "reluctant",
          "society",
          "subjective",
          "superior",
          "vulnerable",
        ],
      },
      {
        prompt: "We must do all we can to help those who are in a ___ position.",
        answers: ["vulnerable"],
        pairBank: [
          "benign",
          "former",
          "inferior",
          "mainstream",
          "minister",
          "reluctant",
          "society",
          "subjective",
          "superior",
          "vulnerable",
        ],
      },
      {
        prompt: "Each department is controlled by a ___, who is part of the government.",
        answers: ["minister"],
        pairBank: [
          "benign",
          "former",
          "inferior",
          "mainstream",
          "minister",
          "reluctant",
          "society",
          "subjective",
          "superior",
          "vulnerable",
        ],
      },
      {
        prompt: "Don't think I'm ___ to you. I'm just as good as you are.",
        answers: ["inferior"],
        pairBank: [
          "benign",
          "former",
          "inferior",
          "mainstream",
          "minister",
          "reluctant",
          "society",
          "subjective",
          "superior",
          "vulnerable",
        ],
      },
      {
        prompt: "I'm sick of worrying about what ___ thinks and I'm just going to do what I want.",
        answers: ["society"],
        pairBank: [
          "benign",
          "former",
          "inferior",
          "mainstream",
          "minister",
          "reluctant",
          "society",
          "subjective",
          "superior",
          "vulnerable",
        ],
      },
    ],
  },
  {
    letter: "C",
    instruction: "Complete using the correct form of the words in the box.",
    bank: [
      "dominate",
      "impose",
      "label",
      "liberate",
      "resist",
      "restrict",
      "subject",
      "summon",
      "undermine",
      "victimise",
    ],
    title: "Power",
    passage:
      "We are (1) ___ to many different forms of power. There are those forms of power that exist by law: the right of the government to (2) ___ laws on a country and to (3) ___ what we are allowed to do. There is also the right of courts to (4) ___ people to appear to stand trial or to give evidence. There is also, of course, power on a more personal level. People are constantly struggling for power and social status. This might take the form of attempting to (5) ___ a conversation, something that is relatively easy to (6) ___ since it is so obvious. It is more difficult to (7) ___ ourselves from other forms of social power. When we are (8) ___ as 'this' or 'that' by other people and put into a category, that too is a form of power. Bosses at work might (9) ___ their employees by making them work long hours. A parent might (10) ___ their child's self-confidence with constant criticism. Power is everywhere and the more you understand it, the more you may be able to control it.",
    items: [
      { prompt: "1", answers: ["subject", "subjected"] },
      { prompt: "2", answers: ["impose"] },
      { prompt: "3", answers: ["restrict"] },
      { prompt: "4", answers: ["summon"] },
      { prompt: "5", answers: ["dominate"] },
      { prompt: "6", answers: ["resist"] },
      { prompt: "7", answers: ["liberate"] },
      { prompt: "8", answers: ["labelled", "labeled"] },
      { prompt: "9", answers: ["victimise", "victimize"] },
      { prompt: "10", answers: ["undermine"] },
    ],
  },
  {
    letter: "D",
    instruction: "Complete using the correct form of the words in the box.",
    bank: [
      "bureaucracy",
      "community",
      "convict",
      "corruption",
      "deterrent",
      "institution",
      "legislation",
      "prejudice",
      "reform",
      "state",
    ],
    title: "Crime and punishment",
    passage:
      "The demand for prison (1) ___ has steadily increased as more and more people have come to see that locking people up in (2) ___ simply doesn't reduce crime. Not only does it fail to act as a (3) ___, but it does very little to help (4) ___ readjust to life back in the (5) ___ after they have served their time. Prisons are isolated places, where prisoners learn from other criminals, and where bullying, bribery and other forms of (6) ___ spread. Once outside prison, offenders face (7) ___, which tends to force them back into a life of crime. Even once the (8) ___ recognises the need for change, it is notoriously slow. It usually demands new (9) ___ to change the system, and while the slow processes of (10) ___ go on, more and more lives are affected.",
    items: [
      { prompt: "1", answers: ["reform"] },
      { prompt: "2", answers: ["institutions"] },
      { prompt: "3", answers: ["deterrent"] },
      { prompt: "4", answers: ["convicts"] },
      { prompt: "5", answers: ["community"] },
      { prompt: "6", answers: ["corruption"] },
      { prompt: "7", answers: ["prejudice"] },
      { prompt: "8", answers: ["state"] },
      { prompt: "9", answers: ["legislation"] },
      { prompt: "10", answers: ["bureaucracy"] },
    ],
  },
  {
    letter: "E",
    instruction:
      "If the word in bold is correct, put a tick. If it is incorrect, replace it with one of the words in bold from the other sentences.",
    items: [
      {
        prompt:
          "It's ridiculous to think that we should **advocate** passports and just let everyone go where they like.",
        answers: ["abolish"],
      },
      {
        prompt:
          "What I don't understand is why the government aren't doing the work that this **heritage** is doing.",
        answers: ["charity"],
      },
      {
        prompt:
          "Don't you think that our library system is an important part of our national **action**?",
        answers: ["heritage"],
      },
      {
        prompt: "Unions are threatening industrial **class** unless the pay offer is increased.",
        answers: ["action"],
      },
      {
        prompt: "Do you **alleviate** capital punishment for very serious offences?",
        answers: ["advocate"],
      },
      {
        prompt:
          "Derren came from a working **immigration** background but eventually became a lord.",
        answers: ["class"],
      },
      {
        prompt: "Warning: We will **abolish** anyone caught shoplifting.",
        answers: ["prosecute"],
      },
      {
        prompt:
          "I suppose I was **privileged** to go to private school, but I don't think about it much.",
        answers: ["✓", "✔", "tick", "privileged"],
      },
      {
        prompt: "More must be done to **prosecute** the suffering of the poorest in society.",
        answers: ["alleviate"],
      },
      {
        prompt:
          "High levels of **charity** to Australia from Europe in the nineteenth century meant there was a rapid increase in its population.",
        answers: ["immigration"],
      },
    ],
  },
  {
    letter: "F",
    type: "matching",
    instruction: "Match to make sentences.",
    bank: [
      "A in to this kind of blackmail from the workers.",
      "B off with just 100 hours' community service.",
      "C in at this election because it doesn't make any difference.",
      "D down from her position on abortion.",
      "E over the business and rearranged things.",
      "F up when the alarm went off.",
      "G about the changes that we so desperately need.",
      "H back at her critics and claimed she had done nothing wrong.",
    ],
    items: [
      {
        prompt: "No matter what I said, Chris refused to back ...",
        answers: ["D"],
        choices: matchLetters,
      },
      {
        prompt: "Hardly had they locked the shop ...",
        answers: ["F"],
        choices: matchLetters,
      },
      {
        prompt: "Only radical action will bring ...",
        answers: ["G"],
        choices: matchLetters,
      },
      {
        prompt: "What annoys me is that the man got ...",
        answers: ["B"],
        choices: matchLetters,
      },
      {
        prompt: "The Prime Minister hit ...",
        answers: ["H"],
        choices: matchLetters,
      },
      {
        prompt: "Things have certainly improved since you took ...",
        answers: ["E"],
        choices: matchLetters,
      },
      {
        prompt: "The authorities shouldn't give ...",
        answers: ["A"],
        choices: matchLetters,
      },
      {
        prompt: "I don't care who gets ...",
        answers: ["C"],
        choices: matchLetters,
      },
    ],
  },
  {
    letter: "G",
    type: "transform",
    instruction:
      "Write a word in each gap so that each second sentence has a similar meaning to the first sentence.",
    items: [
      {
        prompt:
          "They're gradually getting rid of the old-style passports.\n→\nThey're ___ out the old-style passports.",
        answers: ["phasing"],
      },
      {
        prompt:
          "Did you know that you can choose not to pay into the state pension scheme?\n→\nDid you know that you can ___ out of the state pension scheme?",
        answers: ["opt"],
      },
      {
        prompt:
          "The police are making a special effort to deal with illegal parking around here.\n→\nThe police are ___ down on illegal parking around here.",
        answers: ["cracking"],
      },
      {
        prompt:
          "Police officers in plain clothes tried to join the crowd and not be noticed.\n→\nPolice officers in plain clothes tried to ___ in with the crowd.",
        answers: ["blend"],
      },
      {
        prompt: "You shouldn't let Stephanie bully you.\n→\nYou should ___ up to Stephanie.",
        answers: ["stand"],
      },
      {
        prompt:
          "The press directed most of their criticism at the Deputy Prime Minister.\n→\nThe Deputy Prime Minister was ___ out for criticism by the press.",
        answers: ["singled"],
      },
      {
        prompt:
          "I wish you wouldn't speak to me as if you were superior.\n→\nI wish you wouldn't ___ down to me.",
        answers: ["talk"],
      },
      {
        prompt:
          "Kyle got in trouble for bullying kids in the playground.\n→\nKyle got in trouble for ___ kids around in the playground.",
        answers: ["pushing"],
      },
    ],
  },
  {
    letter: "H",
    type: "tick",
    instruction:
      "Some phrasal verbs with *up*, such as *lock up*, have meanings connected to 'fastening or restricting'. Tick the sentences where the phrasal verb has a meaning connected to 'fastening or restricting'.",
    items: [
      {
        prompt: "I heard on the news that terrorists have **blown** a train **up** in India.",
        answers: [""],
        tick: false,
      },
      {
        prompt: "I think it's cruel to leave a dog **chained up** like that all day.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt: "It's freezing outside. **Do up** your coat before you go out.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt:
          "Sorry! I didn't mean to **mess** your room **up**, but I was looking for something.",
        answers: [""],
        tick: false,
      },
      {
        prompt: "Why don't you **sew up** that hole in your jeans before you go out?",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt: "The parcel was **taped up** so I had to use scissors to open it.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt: "I found a rope to **tie** the burglar **up** with and then I called the police.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt: "Can you help me? I can't **zip up** my top.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
    ],
  },
  {
    letter: "I",
    instruction: "Write one word in each gap.",
    title: "The Hoody",
    passage:
      "The hooded top, or 'hoody', has become something of a symbol of youth crime in Britain. It seems to get a mention whenever the newspapers get (1) ___ the subject. Those wearing them are often classed (2) ___ yobs or hooligans, even when they have done nothing (3) ___ the law. The problem is that hoodies can easily hide their identity from CCTV cameras. Those (4) ___ authority in some places such as shopping centres have even gone so far as to ban people wearing hoodies. They claim that the threat of crime (5) ___ them the right to do it, but there is a danger that young people will actually be provoked (6) ___ behaving in antisocial ways through rules like this. They may feel that those (7) ___ power are discriminating against them, and that they refuse to listen when they deny (8) ___ done anything wrong. It seems to be a classic example (9) ___ older people feeling threatened by the fashions of the young. At the end of the day, what the members of their peer (10) ___ think will always be more important to the young than what people running shopping centres think they should or shouldn't wear.",
    items: [
      { prompt: "1", answers: ["onto"] },
      { prompt: "2", answers: ["as"] },
      { prompt: "3", answers: ["against"] },
      { prompt: "4", answers: ["in"] },
      { prompt: "5", answers: ["gives"] },
      { prompt: "6", answers: ["into"] },
      { prompt: "7", answers: ["in"] },
      { prompt: "8", answers: ["having"] },
      { prompt: "9", answers: ["of"] },
      { prompt: "10", answers: ["group"] },
    ],
  },
  {
    letter: "J",
    instruction: "For each question, write one word which can be used in all three sentences.",
    items: [
      {
        prompt:
          "We don't go out during the week as a ___, but we'll make an exception tonight.\nPeople must be made to respect the ___ of law, or we'll have anarchy.\nA good ___ of thumb is that you should allow 15 minutes per exercise in the exam.",
        answers: ["rule"],
      },
      {
        prompt:
          "Did you hear that the guy who lives in the flat upstairs has been ___ with burglary?\nI couldn't believe they ___ me three euros for a bottle of water!\nThe children ran out of the school gate and ___ down the hill.",
        answers: ["charged"],
      },
      {
        prompt:
          "We have it on good ___ that they're thinking of closing the local office.\nThe professor spoke with ___ on the subject of young people and crime.\nResponsibility for running the prison has been taken out of the hands of the local ___.",
        answers: ["authority"],
      },
      {
        prompt:
          "The headteacher punished Aaron severely in order to make an ___ of him.\nWhy can't you follow your brother's ___ and go to university?\nGive me one ___ of a place round here where young people can go in the evenings.",
        answers: ["example"],
      },
      {
        prompt:
          "The politician ___ all responsibility for the prison escape.\nThe authorities ___ the couple's request to be allowed to stay in Britain.\nI didn't believe Abigail when she ___ knowing who had stolen the money.",
        answers: ["denied"],
      },
      {
        prompt:
          "My parents have decided to lay down the ___ so I can't come out this weekend.\nThis government's top priority is ___ and order.\nHave things improved since the Freedom of Information Act became ___?",
        answers: ["law"],
      },
    ],
  },
  {
    letter: "K",
    type: "choice",
    instruction: "Choose the correct answer.",
    items: [
      {
        prompt: "We all have to follow the rules, and none of us is ___ the law.",
        choices: ["A beyond", "B over", "C above", "D onto"],
        answers: ["C"],
      },
      {
        prompt: "Apparently, before the fight some of the youths had ___ themselves with knives.",
        choices: ["A fitted", "B installed", "C armed", "D readied"],
        answers: ["C"],
      },
      {
        prompt: "The woman was convicted and sentenced ___ six months in prison.",
        choices: ["A for", "B on", "C with", "D to"],
        answers: ["D"],
      },
      {
        prompt: "Since it was a minor offence, Derek was sent to ___ prison.",
        choices: ["A an open", "B an easy", "C a soft", "D a weak"],
        answers: ["A"],
      },
      {
        prompt: "A middle-aged man was seen running away from the ___ of the crime.",
        choices: ["A place", "B scene", "C location", "D point"],
        answers: ["B"],
      },
      {
        prompt: "I work such long hours that I don't really have time for much of a ___ life.",
        choices: ["A friendly", "B outgoing", "C social", "D free"],
        answers: ["C"],
      },
      {
        prompt: "Don't worry – the documents are safely ___ lock and key at my place.",
        choices: ["A under", "B in", "C on", "D within"],
        answers: ["A"],
      },
      {
        prompt: "The most powerful force in a teenager's life is probably ___ pressure.",
        choices: ["A friend", "B peer", "C company", "D crowd"],
        answers: ["B"],
      },
      {
        prompt:
          "We are pleased to inform you that we have decided to ___ your request for British citizenship.",
        choices: ["A give", "B grant", "C permit", "D donate"],
        answers: ["B"],
      },
      {
        prompt: "We finally managed to ___ our way through the crowd and reach the exit.",
        choices: ["A create", "B insist", "C move", "D force"],
        answers: ["D"],
      },
    ],
  },
  {
    letter: "L",
    type: "pair",
    instruction: "Complete using the words in the box.",
    items: [
      {
        prompt:
          "You can't just bury your ___ in the sand and hope that this problem goes away, you know.",
        answers: ["head"],
        pairBank: [
          "book",
          "hand",
          "head",
          "law",
          "live",
          "powers",
          "strings",
          "tape",
          "thumb",
          "way",
        ],
      },
      {
        prompt: "My dad pulled a few ___ and got me the job.",
        answers: ["strings"],
        pairBank: [
          "book",
          "hand",
          "head",
          "law",
          "live",
          "powers",
          "strings",
          "tape",
          "thumb",
          "way",
        ],
      },
      {
        prompt: "You can't just take the ___ into your own hands and attack someone like that.",
        answers: ["law"],
        pairBank: [
          "book",
          "hand",
          "head",
          "law",
          "live",
          "powers",
          "strings",
          "tape",
          "thumb",
          "way",
        ],
      },
      {
        prompt:
          "Ian's really under his boss's ___ and isn't allowed to make any decisions himself.",
        answers: ["thumb"],
        pairBank: [
          "book",
          "hand",
          "head",
          "law",
          "live",
          "powers",
          "strings",
          "tape",
          "thumb",
          "way",
        ],
      },
      {
        prompt: "It was a difficult game, but I eventually managed to gain the upper ___.",
        answers: ["hand"],
        pairBank: [
          "book",
          "hand",
          "head",
          "law",
          "live",
          "powers",
          "strings",
          "tape",
          "thumb",
          "way",
        ],
      },
      {
        prompt: "Our neighbour's a bit strange, but ___ and let live, I always say.",
        answers: ["live"],
        pairBank: [
          "book",
          "hand",
          "head",
          "law",
          "live",
          "powers",
          "strings",
          "tape",
          "thumb",
          "way",
        ],
      },
      {
        prompt: "The ___ that be have decided to ban skateboarding in the park.",
        answers: ["powers"],
        pairBank: [
          "book",
          "hand",
          "head",
          "law",
          "live",
          "powers",
          "strings",
          "tape",
          "thumb",
          "way",
        ],
      },
      {
        prompt: "I had to get through a lot of red ___, but I finally got the documents I needed.",
        answers: ["tape"],
        pairBank: [
          "book",
          "hand",
          "head",
          "law",
          "live",
          "powers",
          "strings",
          "tape",
          "thumb",
          "way",
        ],
      },
      {
        prompt: "If you let Vanessa have her own ___ all the time, you'll spoil her.",
        answers: ["way"],
        pairBank: [
          "book",
          "hand",
          "head",
          "law",
          "live",
          "powers",
          "strings",
          "tape",
          "thumb",
          "way",
        ],
      },
      {
        prompt:
          "This is the third time Heather's been caught – they're really going to throw the ___ at her this time.",
        answers: ["book"],
        pairBank: [
          "book",
          "hand",
          "head",
          "law",
          "live",
          "powers",
          "strings",
          "tape",
          "thumb",
          "way",
        ],
      },
    ],
  },
  {
    letter: "M",
    instruction:
      "Use the word given in capitals at the end of the line to form a word that fits in the space in the same line.",
    title: "A Reader Writes …",
    passage:
      "We have all had the experience, I am sure, of feeling (1 POWER) ___ in the face of civil servants. All nations need bureaucrats, but too many have become (2 INSTITUTE) ___ and inflexible. While some carry out their jobs (3 DUTY) ___, others apply the letter of the law but not the spirit, and behave in an (4 OFFICE) ___ manner, relying on computers and rules to tell them what is (5 PERMIT) ___ and what is not. The number of civil servants has increased (6 SIGNIFY) ___ under this current government, which I believe is a good (7 INDICATE) ___ of where their priorities lie. I agree with Jack Turner (Letters, 16th May) that it is a (8 CRIME) ___ waste of taxpayers' money and I find his argument that we only need one third of them very (9 PERSUADE) ___ indeed. We in this country have (10 ARGUE) ___ the biggest civil service in this part of the world and it is time something was done about it. Yours sincerely, A. P. Kennedy (Mrs)",
    items: [
      { prompt: "1", answers: ["powerless"] },
      { prompt: "2", answers: ["institutionalised", "institutionalized"] },
      { prompt: "3", answers: ["dutifully"] },
      { prompt: "4", answers: ["officious"] },
      { prompt: "5", answers: ["permissible"] },
      { prompt: "6", answers: ["significantly"] },
      { prompt: "7", answers: ["indicator", "indication"] },
      { prompt: "8", answers: ["criminal"] },
      { prompt: "9", answers: ["persuasive"] },
      { prompt: "10", answers: ["arguably"] },
    ],
  },
  {
    letter: "N",
    instruction: "Each of the words in bold is in an incorrect form. Rewrite them correctly.",
    items: [
      {
        prompt: "The **domineering** view is that it's time this Prime Minister went.",
        answers: ["predominant"],
      },
      {
        prompt: "Since the factory closed, many people in the area have been living in **hardly**.",
        answers: ["hardship"],
      },
      {
        prompt: "I find a lot of what is on TV these days offensive and **moralise**.",
        answers: ["immoral"],
      },
      {
        prompt: "Did you know that you can claim **charity** donations against tax?",
        answers: ["charitable"],
      },
      {
        prompt: "Peter gave the ball a **mightily** kick and sent it over the wall.",
        answers: ["mighty"],
      },
      {
        prompt: "From what she said, I think Katie is **prejudicial** against black people.",
        answers: ["prejudiced"],
      },
      {
        prompt: "Calm down! There's no need to get so **aggression** about the situation!",
        answers: ["aggressive"],
      },
      {
        prompt: "Verity won a prize at school for her **example** behaviour.",
        answers: ["exemplary"],
      },
      {
        prompt:
          "It's not often you see such agreement between the opposition and the **governor** party.",
        answers: ["governing"],
      },
      {
        prompt:
          "I'm sure Scott wouldn't have hit the other boy if he hadn't had some kind of **provocative**.",
        answers: ["provocation"],
      },
      {
        prompt:
          "Lois can be so **arguable** sometimes and never seems to listen to the other person's point of view.",
        answers: ["argumentative"],
      },
      {
        prompt: "I know I'm successful, but I only got where I am today by working **hardly**.",
        answers: ["hard"],
      },
      {
        prompt:
          "I'm only telling you this **officialdom**, but it looks like you are going to be promoted.",
        answers: ["unofficially"],
      },
      {
        prompt:
          "This problem may seem **significance** to you, but I can assure you that the council takes it very seriously.",
        answers: ["insignificant"],
      },
      {
        prompt:
          "After the recent civil war, the country is almost **government** and crime rates have soared.",
        answers: ["ungovernable"],
      },
      {
        prompt:
          "I managed to **persuasive** Mike from sacking you, but just be more careful next time.",
        answers: ["dissuade"],
      },
    ],
  },
  {
    letter: "O",
    type: "tick",
    instruction:
      "The prefix *mis-*, as in *misgovern*, can be used with some nouns and verbs to mean 'bad/badly' or 'wrong/wrongly'. Tick the words below which can form words using *mis-*.",
    items: [
      { prompt: "apply", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "behave", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "calculate", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "conduct", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "direct", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "fire", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "fortune", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "hear", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "inform", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "judge", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "lead", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "listen", answers: [""], tick: false },
      { prompt: "manage", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "organise", answers: [""], tick: false },
      { prompt: "place", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "print", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "read", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "satisfy", answers: [""], tick: false },
      { prompt: "spell", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "trust", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "understand", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "use", answers: ["✓", "✔", "tick", "yes"], tick: true },
    ],
  },
  {
    letter: "P",
    instruction: "Complete the sentences using words formed in exercise O in the correct form.",
    items: [
      {
        prompt: "Oh, I thought you said Saturday. I must have ___ you.",
        answers: ["misheard", "misunderstood"],
      },
      {
        prompt: "I hope I never have the ___ to meet that horrible man ever again!",
        answers: ["misfortune"],
      },
      {
        prompt: "The secretary was arrested for ___ the club's money.",
        answers: ["misusing", "mismanaging"],
      },
      {
        prompt:
          "When I looked at the bill, I realised that they had ___ it by nearly five per cent.",
        answers: ["miscalculated"],
      },
      {
        prompt: "Now, be good. I don't want you to ___ while Mrs Charlton is here.",
        answers: ["misbehave"],
      },
      {
        prompt: "I always ___ 'potato' because I always think there's an 'e' on the end.",
        answers: ["misspell"],
      },
      {
        prompt:
          "I used to think Molly was unfriendly, but I think I ___ her and she's actually quite nice.",
        answers: ["misjudged"],
      },
      {
        prompt: "The gun ___ and injured the soldier.",
        answers: ["misfired"],
      },
    ],
  },
];

const categoryHeadings: Record<string, string> = {
  A: "Topic vocabulary: Power",
  D: "Topic vocabulary: Social issues",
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

function isTickValue(value: string) {
  return ["✓", "✔", "tick", "yes"].includes(normalise(value));
}

function isCorrect(item: Item, value: string) {
  if (item.tick !== undefined) {
    const ticked = isTickValue(value);
    return item.tick ? ticked : !ticked;
  }
  if (item.blanks && item.blanks > 1) {
    const values = value.split("|");
    return item.answers.every((answer, index) => answersMatch(answer, values[index] ?? ""));
  }
  if (item.answers.includes("✓")) {
    return item.answers.some((answer) => answersMatch(answer, value));
  }
  return item.answers.some((answer) => answersMatch(answer, value));
}

export function Unit20Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!confirm("Reset Unit 20 answers?")) return;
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
    <article id="c1-u20-practice" className="c1-u2-practice c1-u3-practice">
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
            {exercise.letter === "C" ||
            exercise.letter === "D" ||
            exercise.letter === "I" ||
            exercise.letter === "M" ? (
              <PassageGaps
                exercise={exercise}
                saved={saved}
                save={save}
                checked={Boolean(checked[exercise.letter])}
                revealed={Boolean(revealed[exercise.letter])}
              />
            ) : exercise.type === "pair" ? (
              <PairBankExercise
                letter={exercise.letter}
                items={exercise.items}
                saved={saved}
                save={save}
                checked={Boolean(checked[exercise.letter])}
                revealed={Boolean(revealed[exercise.letter])}
                isCorrect={isCorrect}
                formatPrompt={formatPrompt}
                normalise={normalise}
              />
            ) : (
              <ol className="d1-workbook-list">
                {exercise.items.map((item, index) => {
                  const id = `${exercise.letter}-${index}`;
                  const value = saved[id] ?? "";
                  const isChecked = Boolean(checked[exercise.letter]);
                  const correct = isCorrect(item, value);
                  const hasResponse =
                    exercise.type === "tick"
                      ? isTickValue(value) || value === "no"
                      : Boolean(value);

                  return (
                    <li key={id} className="c1-u2-item">
                      {item.bankBefore && (
                        <ul className="c1-u2-bank">
                          {item.bankBefore.map((word) => (
                            <li key={word}>{word}</li>
                          ))}
                        </ul>
                      )}
                      {exercise.type === "circle" && item.choices ? (
                        <CircleItem
                          id={id}
                          item={item}
                          value={value}
                          save={save}
                          isChecked={isChecked}
                          correct={correct}
                          revealed={Boolean(revealed[exercise.letter])}
                        />
                      ) : exercise.type === "matching" && item.choices ? (
                        <MatchingItem
                          id={id}
                          item={item}
                          value={value}
                          save={save}
                          isChecked={isChecked}
                          correct={correct}
                          revealed={Boolean(revealed[exercise.letter])}
                          letter={exercise.letter}
                          index={index}
                        />
                      ) : exercise.type === "choice" && item.choices ? (
                        <McqItem
                          id={id}
                          item={item}
                          value={value}
                          save={save}
                          isChecked={isChecked}
                          correct={correct}
                          revealed={Boolean(revealed[exercise.letter])}
                          letter={exercise.letter}
                          index={index}
                        />
                      ) : exercise.type === "tick" ? (
                        <TickItem
                          id={id}
                          item={item}
                          index={index}
                          value={value}
                          save={save}
                          isChecked={isChecked}
                          correct={correct}
                          revealed={Boolean(revealed[exercise.letter])}
                          letter={exercise.letter}
                        />
                      ) : exercise.type === "transform" ? (
                        <TransformItem
                          id={id}
                          item={item}
                          value={value}
                          save={save}
                          checked={isChecked}
                          revealed={Boolean(revealed[exercise.letter])}
                          letter={exercise.letter}
                          index={index}
                        />
                      ) : (
                        <>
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
                          {isChecked && (
                            <AnswerFeedback
                              result={
                                correct
                                  ? "correct"
                                  : hasResponse || value
                                    ? "incorrect"
                                    : "unanswered"
                              }
                            />
                          )}
                        </>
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
  const withCue = letter === "M";
  const splitter = withCue ? /(\(\d+ [A-Z]+\) ___)/ : /(\(\d+\) ___)/;
  return (
    <div className="c1-u2-passage">
      {(exercise.passage ?? "").split(splitter).map((part, index) => {
        const match = withCue
          ? part.match(/^\((\d+) ([A-Z]+)\) ___$/)
          : part.match(/^\((\d+)\) ___$/);
        if (!match) return <span key={index}>{formatPrompt(part)}</span>;
        const itemIndex = Number(match[1]) - 1;
        const item = exercise.items[itemIndex];
        const id = `${letter}-${itemIndex}`;
        const value = saved[id] ?? "";
        const correct = isCorrect(item, value);
        const cue = withCue ? match[2] : undefined;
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

function CircleItem({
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
  const options = item.choices ?? [];
  const choicePair = new RegExp(
    `${options[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\/\\s*${options[1].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`,
    "i",
  );
  const [before, after = ""] = item.prompt.split(choicePair);
  const answer = item.answers[0] ?? "";
  return (
    <div className="c1-u2-choiceitem">
      <span className="c1-u2-prompt c1-inline-choice">
        {formatPrompt(before)}
        <span className="c1-inline-options" role="radiogroup" aria-label={`Answer for ${id}`}>
          {options.map((option, optionIndex) => {
            const isAnswer = normalise(option) === normalise(answer);
            const selected = revealed ? isAnswer : normalise(value) === normalise(option);
            return (
              <span className="c1-u2-option" key={option}>
                {optionIndex > 0 && <span aria-hidden="true"> / </span>}
                <label className="d1-word-choice">
                  <input
                    type="radio"
                    name={id}
                    value={option}
                    checked={selected}
                    onChange={() => save(id, option)}
                  />
                  <span
                    data-result={
                      revealed
                        ? isAnswer
                          ? "correct"
                          : undefined
                        : isChecked && selected
                          ? correct
                            ? "correct"
                            : "incorrect"
                          : undefined
                    }
                  >
                    {option}
                  </span>
                </label>
              </span>
            );
          })}
        </span>
        {formatPrompt(after)}
      </span>
      {isChecked && !revealed && (
        <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
      )}
    </div>
  );
}

function MatchingItem({
  id,
  item,
  value,
  save,
  isChecked,
  correct,
  revealed,
  letter,
  index,
}: {
  id: string;
  item: Item;
  value: string;
  save: (id: string, value: string) => void;
  isChecked: boolean;
  correct: boolean;
  revealed: boolean;
  letter: string;
  index: number;
}) {
  return (
    <div className="c1-u2-match">
      <span>{item.prompt}</span>
      <select
        aria-label={`Exercise ${letter}, item ${index + 1}`}
        value={value}
        onChange={(event) => save(id, event.target.value)}
        data-result={
          isChecked ? (correct ? "correct" : value ? "incorrect" : "unanswered") : undefined
        }
      >
        <option value="">Choose an ending</option>
        {item.choices?.map((choice) => (
          <option key={choice} value={choice}>
            {choice}
          </option>
        ))}
      </select>
      {isChecked && (
        <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
      )}
      {revealed && <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>}
    </div>
  );
}

function McqItem({
  id,
  item,
  value,
  save,
  isChecked,
  correct,
  revealed,
  letter,
  index,
}: {
  id: string;
  item: Item;
  value: string;
  save: (id: string, value: string) => void;
  isChecked: boolean;
  correct: boolean;
  revealed: boolean;
  letter: string;
  index: number;
}) {
  const parts = item.prompt.split("___");
  return (
    <div className="c1-u2-choiceitem">
      <span className="c1-u2-prompt">
        {parts.map((part, partIndex) => (
          <span key={partIndex}>
            {formatPrompt(part)}
            {partIndex < parts.length - 1 && (
              <select
                aria-label={`Exercise ${letter}, item ${index + 1}`}
                value={value}
                onChange={(event) => save(id, event.target.value)}
                data-result={
                  isChecked ? (correct ? "correct" : value ? "incorrect" : "unanswered") : undefined
                }
              >
                <option value="">choose</option>
                {item.choices?.map((choice) => {
                  const [optionLetter, ...words] = choice.split(" ");
                  return (
                    <option key={optionLetter} value={optionLetter}>
                      {optionLetter} {words.join(" ")}
                    </option>
                  );
                })}
              </select>
            )}
          </span>
        ))}
      </span>
      {isChecked && (
        <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
      )}
      {revealed && <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>}
    </div>
  );
}

function TickItem({
  id,
  item,
  index,
  value,
  save,
  isChecked,
  correct,
  revealed,
  letter,
}: {
  id: string;
  item: Item;
  index: number;
  value: string;
  save: (id: string, value: string) => void;
  isChecked: boolean;
  correct: boolean;
  revealed: boolean;
  letter: string;
}) {
  const ticked = isTickValue(value);
  return (
    <div className="c1-u2-fieldrow">
      <label className="c1-u2-select-line">
        <input
          type="checkbox"
          checked={ticked}
          onChange={(event) => save(id, event.target.checked ? "✓" : "")}
          aria-label={`Exercise ${letter}, item ${index + 1}: ${item.prompt}`}
        />
        <span>{formatPrompt(item.prompt)}</span>
      </label>
      {isChecked && <AnswerFeedback result={correct ? "correct" : "incorrect"} />}
      {revealed && (
        <span className="d1-workbook-solution">Answer: {item.tick ? "✓" : "(no tick)"}</span>
      )}
    </div>
  );
}

function TransformItem({
  id,
  item,
  value,
  save,
  checked,
  revealed,
  letter,
  index,
}: {
  id: string;
  item: Item;
  value: string;
  save: (id: string, value: string) => void;
  checked: boolean;
  revealed: boolean;
  letter: string;
  index: number;
}) {
  const lines = item.prompt.split("\n");
  const cue = lines[1] ?? "";
  const gapLine = lines[2] ?? lines[lines.length - 1] ?? "";
  const parts = gapLine.split("___");
  const correct = isCorrect(item, value);
  return (
    <div className="c1-u2-paired">
      <span>{formatPrompt(lines[0] ?? "")}</span>
      <strong className="c1-part-of-speech">{cue}</strong>
      <span>
        {parts.map((segment, blankIndex) => (
          <span key={blankIndex}>
            {formatPrompt(segment)}
            {blankIndex < parts.length - 1 && (
              <input
                className="d1-workbook-field"
                aria-label={`Exercise ${letter}, item ${index + 1}`}
                value={value}
                onChange={(event) => save(id, event.target.value)}
                data-result={
                  checked ? (correct ? "correct" : value ? "incorrect" : "unanswered") : undefined
                }
              />
            )}
          </span>
        ))}
      </span>
      {checked && (
        <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
      )}
      {revealed && <span className="d1-workbook-solution">Answer: {item.answers.join(" / ")}</span>}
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
                    aria-label={`Exercise ${letter}, item ${index + 1}${parts.length > 2 ? `, gap ${partIndex + 1}` : ""}`}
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
