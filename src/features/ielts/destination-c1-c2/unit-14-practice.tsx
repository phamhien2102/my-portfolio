"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";

const storeKey = "destination-c1-c2:unit-14";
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
  tick?: boolean;
  categoryWords?: string[];
  example?: string;
};
type ExerciseData = {
  letter: string;
  instruction: string;
  passage?: string;
  title?: string;
  type?: "input" | "choice" | "circle" | "tick" | "matching" | "transform" | "categories";
  items: Item[];
  bank?: string[];
};

const matchLetters = ["A", "B", "C", "D", "E", "F", "G"];

const exercises: ExerciseData[] = [
  {
    letter: "A",
    type: "choice",
    instruction: "Choose the correct word.",
    items: [
      {
        prompt: "Thankfully, she only suffered ___ injuries in the accident.",
        answers: ["A"],
        choices: ["A minor", "B meagre", "C minute", "D tiny"],
      },
      {
        prompt: "A half, written as a/an ___, looks like this: 1/2.",
        answers: ["A"],
        choices: ["A fraction", "B rate", "C ratio", "D equation"],
      },
      {
        prompt: "In a few hundred years' time, oil will not be nearly so ___ here on Earth.",
        answers: ["A"],
        choices: ["A abundant", "B ample", "C considerable", "D immense"],
      },
      {
        prompt: "___ is measured in cm³ or m³.",
        answers: ["C"],
        choices: ["A Mass", "B Extent", "C Volume", "D Magnitude"],
      },
      {
        prompt: "Don't wash that sweater in really hot water or it'll ___.",
        answers: ["B"],
        choices: ["A diminish", "B shrink", "C reduce", "D decrease"],
      },
      {
        prompt: "Maps on paper can only show the world in two ___.",
        answers: ["C"],
        choices: ["A areas", "B masses", "C dimensions", "D proportions"],
      },
      {
        prompt: "Why are all your clothes in a ___ on the floor?",
        answers: ["C"],
        choices: ["A bulk", "B batch", "C heap", "D sum"],
      },
      {
        prompt:
          "Sending out e-mails that people haven't asked for to ___ addresses is often known as 'spamming'.",
        answers: ["D"],
        choices: ["A sufficient", "B widespread", "C countless", "D multiple"],
      },
    ],
  },
  {
    letter: "B",
    instruction:
      "Each of the words in bold is in the wrong sentence. Write the correct words on the lines.",
    items: [
      {
        prompt: "The **uneven** age of everyone in this class is 16.5.",
        answers: ["average"],
      },
      {
        prompt: "It's impossible to **expand** how much destruction the hurricane has caused.",
        // Printed key OCR reads "quantity"; topic vocab / grammar point to "quantify".
        answers: ["quantify", "quantity"],
      },
      {
        prompt:
          "There was a severe shortage of food in the Second World War so many governments had to **force** it.",
        answers: ["ration"],
      },
      {
        prompt: "Balloons **ration** when you blow into them.",
        answers: ["expand"],
      },
      {
        prompt:
          "There isn't a/an **equidistant** number of numbers because you can always add one more onto the biggest number you can think of.",
        answers: ["finite"],
      },
      {
        prompt:
          "Russia is an absolutely **finite** country – it can take two weeks to travel from one side to the other by train.",
        answers: ["vast"],
      },
      {
        prompt: "Any point on a circle is **vast** from the centre.",
        answers: ["equidistant"],
      },
      {
        prompt:
          "There's a huge **quantity** between what the rich and the poorest members of society earn.",
        answers: ["imbalance"],
      },
      {
        prompt: "The **imbalance** that makes things drop to the ground is called gravity.",
        answers: ["force"],
      },
      {
        prompt: "The walls of the old cottage were rough and **average** in height.",
        answers: ["uneven"],
      },
      {
        prompt:
          "The density of an object is calculated by dividing its **intensity** by its volume.",
        answers: ["mass"],
      },
      {
        prompt:
          "The storm hit the coast with such **mass** that many buildings in the region were destroyed.",
        answers: ["intensity", "force"],
      },
    ],
  },
  {
    letter: "C",
    type: "circle",
    instruction: "Circle the correct word or phrase.",
    items: [
      {
        prompt:
          "The judge awarded us 1,000 euros damage / damages when the builder admitted he hadn't followed safety standards.",
        answers: ["damages"],
        choices: ["damage", "damages"],
      },
      {
        prompt:
          "The hotel was so bad I'm thinking of asking for compensation / debit from the travel agency.",
        answers: ["compensation"],
        choices: ["compensation", "debit"],
      },
      {
        prompt: "Many companies withdraw / deduct tax from your salary before you get paid.",
        answers: ["deduct"],
        choices: ["withdraw", "deduct"],
      },
      {
        prompt: "Hello. I'd like to withdraw / deduct 500 euros from my account, please.",
        answers: ["withdraw"],
        choices: ["withdraw", "deduct"],
      },
      {
        prompt:
          "You can pay in 12 monthly instalments, but you'll have to make an initial lump sum / down payment of £25.",
        answers: ["down payment"],
        choices: ["lump sum", "down payment"],
      },
      {
        prompt:
          "If you win, you can choose to receive it all in one go as a lump sum / down payment or you can have a certain amount per year for life.",
        answers: ["lump sum"],
        choices: ["lump sum", "down payment"],
      },
      {
        prompt: "I'll finance / deposit the money in your bank account in the morning.",
        answers: ["deposit"],
        choices: ["finance", "deposit"],
      },
      {
        prompt:
          "I'm thinking of speculating / depositing on the stock exchange. Do you think it's risky?",
        answers: ["speculating"],
        choices: ["speculating", "depositing"],
      },
      {
        prompt:
          "Why don't you arrange to pay your bills by direct debt / debit? That way, they're automatically paid from your account.",
        answers: ["debit"],
        choices: ["debt", "debit"],
      },
      {
        prompt: "Where is the company planning to get the sum / finance for this project from?",
        answers: ["finance"],
        choices: ["sum", "finance"],
      },
    ],
  },
  {
    letter: "D",
    instruction: "Write a word from the box in the correct form in each gap.",
    title: "Money management – an introduction",
    bank: [
      "benefit",
      "debt",
      "dividend",
      "insurance",
      "interest",
      "investment",
      "mortgage",
      "overdraft",
      "pension",
      "share",
    ],
    passage:
      "Different bank accounts pay different amounts of (1) ___. It makes sense to shop around before you open an account. If your salary doesn't always get you to the end of the month, you'll have to arrange a/an (2) ___ with your bank, so it's worth being on good terms with your bank manager. If you're planning to buy a house, you'll probably need to get a/an (3) ___. Once again, shop around to get the best deal. If you're thinking about taking out life (4) ___, make sure you talk to an independent financial advisor. They'll give you unbiased advice. Make sure you know what (5) ___ you're entitled to. If you're on a low income and have a family, you may be surprised how much you'll receive from the state each month. Even if you're only in your early twenties, it pays to plan for the future. If you can, start paying into a/an (6) ___ scheme now to ensure you have a comfortable retirement. It goes without saying that you should try to avoid getting into too much (7) ___. Only buy things on credit if you're sure you can afford to pay the monthly instalments. If you do manage to start saving a little each month, you might want to think about buying some (8) ___. Their value can go down of course, but they can be a good (9) ___, particularly in the mid- to long-term. Many companies pay an annual (10) ___ to shareholders – this can be a welcome source of extra income if the company's doing well.",
    items: [
      { prompt: "1", answers: ["interest"] },
      { prompt: "2", answers: ["overdraft"] },
      { prompt: "3", answers: ["mortgage"] },
      { prompt: "4", answers: ["insurance"] },
      { prompt: "5", answers: ["benefits"] },
      { prompt: "6", answers: ["pension"] },
      { prompt: "7", answers: ["debt"] },
      { prompt: "8", answers: ["shares"] },
      { prompt: "9", answers: ["investment"] },
      { prompt: "10", answers: ["dividend"] },
    ],
  },
  {
    letter: "E",
    instruction: "Write one word in each gap.",
    title: "Dealing with debt",
    passage:
      "If your debts are mounting (1) ___ and your financial problems are weighing you (2) ___, the first thing to do is to stay calm. Sizing (3) ___ your financial situation – however painful – is far better than just ignoring it. The next thing to do is to make a financial plan. At the top, write down your total monthly income. Then make a list of all your monthly outgoings. Break these outgoings (4) ___ into essentials (such as electricity bills and food) and luxuries (such as nights out). Cross the luxuries off – there's no more of them for the time being – and take your essential outgoings (5) ___ from your income. The amount that's remaining is the amount you can afford to pay (6) ___ to your creditors each month. Most credit card companies are willing to accept payment in instalments as they know that if you – and they – just let the debt build (7) ___ indefinitely it will never be paid off. If your essential expenses add up (8) ___ more than your income, then your situation is more serious and you'll have to consider drastic action either to increase your income or reduce the amount of money you have to pay (9) ___ each month on essentials.",
    items: [
      { prompt: "1", answers: ["up"] },
      { prompt: "2", answers: ["down"] },
      { prompt: "3", answers: ["up"] },
      { prompt: "4", answers: ["down"] },
      { prompt: "5", answers: ["away"] },
      { prompt: "6", answers: ["back"] },
      { prompt: "7", answers: ["up"] },
      { prompt: "8", answers: ["to"] },
      { prompt: "9", answers: ["out"] },
    ],
  },
  {
    letter: "F",
    type: "matching",
    instruction: "Match to make sentences.",
    bank: [
      "A up over 700 hours of flying time already.",
      "B up support is to get people in the high street to sign a petition.",
      "C it over till next year and take it in January.",
      "D up most of the land round here already.",
      "E out the company when it was threatened with closure.",
      "F blackmailers off – I'd rather go to the police and face the consequences.",
      "G together, I'm sure we can afford to get Mrs Timms a nice leaving present.",
    ],
    items: [
      {
        prompt: "The big supermarket chains have bought ...",
        answers: ["D"],
        choices: matchLetters,
      },
      {
        prompt: "If we club ...",
        answers: ["G"],
        choices: matchLetters,
      },
      {
        prompt: "Phil's clocked ...",
        answers: ["A"],
        choices: matchLetters,
      },
      {
        prompt: "One good way to drum ...",
        answers: ["B"],
        choices: matchLetters,
      },
      {
        prompt: "Six managers bought ...",
        answers: ["E"],
        choices: matchLetters,
      },
      {
        prompt: "I've got two weeks' holiday left but I think I'll carry ...",
        answers: ["C"],
        choices: matchLetters,
      },
      {
        prompt: "I'd never buy ...",
        answers: ["F"],
        choices: matchLetters,
      },
    ],
  },
  {
    letter: "G",
    type: "tick",
    instruction:
      "Phrasal verbs with *together*, such as *club together*, often contain the idea of people doing something as a group. Tick the sentences which contain that idea.",
    items: [
      {
        prompt: "Eight countries in the region have banded together to make a free-trade zone.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt:
          "I didn't know anyone was coming to dinner, so I had to cobble a meal together from whatever was in the fridge.",
        answers: [""],
        tick: false,
      },
      {
        prompt: "Why don't we all get together on Tuesday evening?",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt:
          "The twins have been behaving so badly recently. I should knock their heads together!",
        answers: [""],
        tick: false,
      },
      {
        prompt: "Everyone in the village pulled together to make the carnival a success.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt: "The only way we'll all get off this mountain alive is if we stick together.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt: "The three of us put together quite an interesting proposal.",
        answers: [""],
        tick: false,
      },
    ],
  },
  {
    letter: "H",
    type: "circle",
    instruction: "Circle the correct word.",
    items: [
      {
        prompt: "It took quite a while but at slow / long last the website's starting to take off.",
        answers: ["long"],
        choices: ["slow", "long"],
      },
      {
        prompt: "Did you really offer Liz a 50 per cent share / piece in the business?",
        answers: ["share"],
        choices: ["share", "piece"],
      },
      {
        prompt: "No, you can't borrow a thousand euros! I'm not made of / with money, you know!",
        answers: ["of"],
        choices: ["of", "with"],
      },
      {
        prompt: "Nice apartments are a bit thin / slim on the ground round here.",
        answers: ["thin"],
        choices: ["thin", "slim"],
      },
      {
        prompt: "I literally went weak on / at the knees when he told me how much he'd won.",
        answers: ["at"],
        choices: ["on", "at"],
      },
      {
        prompt: "Let's discuss this in / with depth tomorrow.",
        answers: ["in"],
        choices: ["in", "with"],
      },
      {
        prompt: "The field's just over four hectares at / in size.",
        answers: ["in"],
        choices: ["at", "in"],
      },
      {
        prompt: "They said on the news the escaped convict's still at / in large.",
        answers: ["at"],
        choices: ["at", "in"],
      },
      {
        prompt: "The problem with Jimmy is that he's such a weak / poor loser.",
        answers: ["poor"],
        choices: ["weak", "poor"],
      },
      {
        prompt: "I hate landlords who grow fat / large on the rent they collect.",
        answers: ["fat"],
        choices: ["fat", "large"],
      },
      {
        prompt: "The area used to be very rich / wealthy in tin and copper.",
        answers: ["rich"],
        choices: ["rich", "wealthy"],
      },
      {
        prompt: "It's a good business opportunity for / with my money.",
        answers: ["for"],
        choices: ["for", "with"],
      },
      {
        prompt: "There were a whole number / load of people I knew at the opening.",
        answers: ["load"],
        choices: ["number", "load"],
      },
    ],
  },
  {
    letter: "I",
    instruction: "Write one word in each gap.",
    items: [
      {
        prompt:
          "Jane just stood there and watched while we did all the work. A ___ lot of use that was!",
        answers: ["fat"],
      },
      {
        prompt: "You can make a lot of money if you work in ___ finance.",
        answers: ["high"],
      },
      {
        prompt: "We've travelled the length and ___ of the country looking for the next Teen Star!",
        answers: ["breadth"],
      },
      {
        prompt: "Hi Chloe! Long time no ___!",
        answers: ["see"],
      },
      {
        prompt: "The first moments of the universe are often known as the Big ___.",
        answers: ["Bang"],
      },
      {
        prompt:
          "It only cost five euros and we were there all day. We really did get our money's ___.",
        answers: ["worth"],
      },
      {
        prompt:
          "It's a pay and ___ car park, so get a ticket from the machine before you go shopping.",
        answers: ["display"],
      },
      {
        prompt:
          "'That was very generous of you to give half of your lunch to Tony.'\n'Share and share ___, that's what I say.'",
        answers: ["alike"],
      },
      {
        prompt: "And suddenly Diana appeared out of ___ air.",
        answers: ["thin"],
      },
      {
        prompt: "I think you're on very weak ___ with that argument.",
        answers: ["ground"],
      },
    ],
  },
  {
    letter: "J",
    instruction: "For each question, write one word which can be used in all three sentences.",
    items: [
      {
        prompt:
          "I think we're running ___ of petrol.\nNick would be a terrible teacher – he's got such a ___ temper.\nAt least she apologised for calling me in at such ___ notice.",
        answers: ["short"],
      },
      {
        prompt:
          "It ___ to shop around when you're looking for a mortgage.\nI don't mind Guy moving in for a few weeks as long as he ___ his way.\nIt always puts a smile on my face when someone ___ me a compliment.",
        answers: ["pays"],
      },
      {
        prompt:
          "You can have one more bowl of ice cream but then that's your ___.\nMaybe it's just my ___ in life never to find someone to settle down with.\nI've got a ___ on this weekend, so I doubt we'll be able to meet up unfortunately.",
        answers: ["lot"],
      },
      {
        prompt:
          "Pauline seems to be in very ___ spirits this afternoon.\nThere's quite a ___ risk of side effects with this medicine, apparently.\nIt's ___ time you started thinking about your future.",
        answers: ["high"],
      },
      {
        prompt:
          "Tom's actually quite a ___ name in the poultry industry.\nI've said I'm sorry; there's no need to make such a ___ thing out of it.\nIt's every teenager's dream to make it ___ in the entertainment business.",
        answers: ["big"],
      },
      {
        prompt:
          "I don't think I've got any ___ change, I'm afraid.\nYou made me feel so ___ when you criticised me like that in front of everyone.\nI'm really not keen on making ___ talk at parties.",
        answers: ["small"],
      },
    ],
  },
  {
    letter: "K",
    type: "transform",
    instruction:
      "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between three and eight words, including the word given.",
    items: [
      {
        prompt:
          "Some people will do anything to make money.\nlengths\nSome people will ___ to make money.",
        answers: ["go to any lengths", "go to great lengths"],
      },
      {
        prompt:
          "I don't know why you're saying this is so important.\ndeal\nI don't know why you're ___ this.",
        answers: [
          "making a big deal of",
          "making a big deal out of",
          "making such a big deal of",
          "making such a big deal out of",
        ],
      },
      {
        prompt:
          "Simon said he had no idea what he was doing for the first few weeks of his new job.\ndepth\nSimon said he ___ for the first few weeks of his new job.",
        answers: [
          "was out of his depth",
          "was completely out of his depth",
          "was totally out of his depth",
        ],
      },
      {
        prompt:
          "I think they're largely responsible for what's happened.\nsmall\nI hold them ___ responsible for what's happened.",
        answers: ["in no small way"],
      },
      {
        prompt:
          "We've searched everywhere for the lottery ticket and can't find it anywhere.\nlow\nWe've searched ___ for the lottery ticket and can't find it anywhere.",
        answers: ["high and low"],
      },
      {
        prompt:
          "We talked about investments for a very long time.\nlength\nWe talked ___ about investments.",
        answers: ["at length", "at great length", "at some length"],
      },
    ],
  },
  {
    letter: "L",
    instruction: "Each of the words or phrases in bold is incorrect. Rewrite them correctly.",
    items: [
      {
        prompt:
          "I was hoping I'd raise about 1,000 euros for the local hospital, but I fell **small** by a few hundred euros.",
        answers: ["short"],
      },
      {
        prompt:
          "Jerry and I agreed to split the costs **twenty-twenty** so we'd each pay exactly half.",
        answers: ["fifty-fifty"],
      },
      {
        prompt:
          "There are two ways to get to Innsbruck, but I think it's as **wide** as it's long.",
        answers: ["broad"],
      },
      {
        prompt:
          "My dad taught me about the importance of saving money when I was knee-high to a **locust**.",
        answers: ["grasshopper"],
      },
      {
        prompt:
          "So many politicians just seem to be trying to line their own **wallets** these days – it's disgraceful.",
        answers: ["pockets"],
      },
      {
        prompt:
          "We shouldn't worry about paying for that advert. The cost is a drop in the **sea** in terms of the whole marketing budget.",
        answers: ["ocean"],
      },
      {
        prompt: "I've decided to sell the whole business – lock, stock and **trigger**.",
        answers: ["barrel"],
      },
      {
        prompt: "Don't pay the whole bill. Let's go **half**.",
        answers: ["halves", "fifty-fifty"],
      },
      {
        prompt:
          "There are two ways to get to Innsbruck, but I think it's six of one and half a **twelve** of the other.",
        answers: ["dozen"],
      },
      {
        prompt: "Lucy managed to save quite a **clean** sum last summer.",
        answers: ["tidy"],
      },
      {
        prompt: "We're not going to make a profit this year, but we should just break **equal**.",
        answers: ["even"],
      },
      {
        prompt:
          "Colin gets a new car every August. He's just trying to **stay** up with the Joneses, if you ask me.",
        answers: ["keep"],
      },
    ],
  },
  {
    letter: "M",
    instruction: "Complete the sentences by changing the form of the word in capitals.",
    items: [
      {
        prompt: "How dare they ___ blame without knowing all the facts first. (**PORTION**)",
        answers: ["apportion"],
      },
      {
        prompt: "At the ___ of summer, the temperature can reach 50°C. (**HIGH**)",
        answers: ["height"],
      },
      {
        prompt: "I'd like to make a ___ from my bank account, please. (**DRAW**)",
        answers: ["withdrawal"],
      },
      {
        prompt:
          "Doris Carter, who is 107 today, puts her ___ down to having a loving family, and seven cups of tea a day. (**LONG**)",
        answers: ["longevity"],
      },
      {
        prompt:
          "A ___ of residents now support the proposal to build a new roundabout in the town centre. (**MAJOR**)",
        answers: ["majority"],
      },
      {
        prompt: "What strength ___ do those binoculars have? (**MAGNIFY**)",
        answers: ["magnification"],
      },
      {
        prompt:
          "We took out a loan from the bank, so we're going to have to make monthly ___ for the next five years. (**PAY**)",
        answers: ["repayments", "payments"],
      },
      {
        prompt:
          "Liskeard and Callington are basically ___ from here, so it'll take about the same time to get to either of them. (**DISTANT**)",
        answers: ["equidistant"],
      },
      {
        prompt: "Their help was hugely ___. (**BENEFIT**)",
        answers: ["beneficial"],
      },
      {
        prompt: "Please keep e-mails short. ___ makes everyone's lives easier. (**BRIEF**)",
        answers: ["Brevity", "brevity"],
      },
      {
        prompt:
          "The school's football pitch has been ___ over the summer to conform to new national standards. (**LONG**)",
        answers: ["lengthened"],
      },
      {
        prompt:
          "I don't want to ___ the agony for you, but I'm afraid you'll have to wait another two days to know how much money you've won. (**LONG**)",
        answers: ["prolong"],
      },
      {
        prompt: "You might find it hard to answer all the questions in the ___ time. (**LOT**)",
        answers: ["allotted"],
      },
    ],
  },
  {
    letter: "N",
    instruction: "Use the word given in capitals to form a word that fits in the space.",
    title: "Albert Einstein",
    passage:
      "Albert Einstein's work has enormously (1 BROAD) ___ our understanding of the universe and has had a (2 CONSIDER) ___ impact on all our lives. Thanks to his equation E=mc², we now know that energy and mass (or matter) are directly related to each other. To a very great (3 EXTEND) ___, it is Einstein who is responsible for our now knowing that space and time are actually one thing: space-time. (4 ADD) ___, without E=mc², we would not have nuclear power – and nuclear weapons – today. Einstein did not become famous because of E=mc², which was first published in 1905. At the time, his paper was (5 LARGE) ___ ignored, even by most scientists. Indeed, it was 14 years later that Einstein first made headlines round the world, when scientific evidence began to show that his Theory of General Relativity, which was an (6 EXTEND) ___ of his 1905 paper, was correct. The idea that only a tiny (7 MINOR) ___ of scientists can understand Einstein's theories comes from this media reporting. The New York Times asked its golfing correspondent to cover the story. As he was clearly out of his (8 DEEP) ___, he presumed that everyone else was too. A myth was born. Space, time, energy and mass are (9 WEIGH) ___ subjects – no pun intended – to get to grips with, but Einstein's ideas are not impossible to understand by any means. The implications of Einstein's work for our lives, however, may well be (10 FINITE) ___.",
    items: [
      { prompt: "1", answers: ["broadened"] },
      { prompt: "2", answers: ["considerable"] },
      { prompt: "3", answers: ["extent"] },
      { prompt: "4", answers: ["Additionally"] },
      { prompt: "5", answers: ["largely"] },
      { prompt: "6", answers: ["extension"] },
      { prompt: "7", answers: ["minority"] },
      { prompt: "8", answers: ["depth"] },
      { prompt: "9", answers: ["weighty"] },
      { prompt: "10", answers: ["infinite"] },
    ],
  },
  {
    letter: "O",
    type: "categories",
    instruction:
      "The prefix *en-*, as in *enlarge*, can be put on some adjectives, nouns and verbs to make verbs. Write these words, with *en-*, in the correct category.",
    bank: [
      "able",
      "act",
      "circle",
      "code",
      "danger",
      "dear",
      "force",
      "large",
      "list",
      "rage",
      "rich",
      "slave",
      "throne",
      "tomb",
      "trap",
    ],
    items: [
      {
        prompt: "put in/on (a) ...",
        example: "encircle",
        // Printed key lists these; encircle is the worked example on the page.
        categoryWords: ["encode", "endanger", "enlist", "enrage", "enthrone", "entomb", "entrap"],
        answers: ["encode", "endanger", "enlist", "enrage", "enthrone", "entomb", "entrap"],
      },
      {
        prompt: "make ...",
        example: "enlarge",
        categoryWords: ["enable", "endear", "enrich", "enslave"],
        answers: ["enable", "endear", "enrich", "enslave"],
      },
      {
        prompt: "bring into effect",
        example: "enforce",
        // Printed key lists only enforce (the page example). Bank word "act" → enact is not in the key.
        categoryWords: ["enforce"],
        answers: ["enforce"],
      },
    ],
  },
  {
    letter: "P",
    instruction: "Write a word with *en-* from exercise O in the correct form in each gap.",
    items: [
      {
        prompt: "Are you really thinking of ___ in the army?",
        answers: ["enlisting"],
      },
      {
        prompt: "This new software should ___ us to speed up the distribution process no end.",
        answers: ["enable"],
      },
      {
        prompt: "There's no point having a law if the police can't ___ it.",
        answers: ["enforce"],
      },
      {
        prompt:
          "We were completely ___ by journalists and photographers and couldn't get to the car.",
        answers: ["encircled"],
      },
      {
        prompt: "The destruction of the rainforests is ___ the survival of a number of species.",
        answers: ["endangering"],
      },
      {
        prompt: "Can we ___ the photo so we can see their faces in a bit more detail?",
        answers: ["enlarge"],
      },
    ],
  },
];

const categoryHeadings: Record<string, string> = {
  A: "Topic vocabulary: Quantity",
  C: "Topic vocabulary: Money",
  E: "Phrasal verbs",
  H: "Phrases, patterns and collocations",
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

function parseCategoryWords(value: string) {
  return value
    .split(/[\n,;/•]+/)
    .map((word) => normalise(word))
    .filter(Boolean);
}

function categoryCorrect(item: Item, value: string) {
  const expected = (item.categoryWords ?? item.answers).map((word) => normalise(word));
  const example = normalise(item.example ?? "");
  const actual = parseCategoryWords(value);
  const required = expected.filter((word) => word !== example);
  // Optional extras such as enact (bank word "act") are allowed under bring into effect.
  const allowedExtra = new Set(["enact"]);
  const extrasOk = actual.every(
    (word) => expected.includes(word) || word === example || allowedExtra.has(word),
  );
  if (required.length === 0) {
    return extrasOk;
  }
  if (actual.length === 0) return false;
  return required.every((word) => actual.includes(word)) && extrasOk;
}

function isCorrect(item: Item, value: string) {
  if (item.tick !== undefined) {
    const ticked = isTickValue(value);
    return item.tick ? ticked : !ticked;
  }
  if (item.categoryWords) {
    return categoryCorrect(item, value);
  }
  if (item.blanks && item.blanks > 1) {
    const values = value.split("|");
    return item.answers.every((answer, index) => answersMatch(answer, values[index] ?? ""));
  }
  if (item.answers.includes("✓")) {
    return item.answers.some((answer) => normalise(answer) === normalise(value));
  }
  return item.answers.some((answer) => answersMatch(answer, value));
}

export function Unit14Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!confirm("Reset Unit 14 answers?")) return;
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
    <article id="c1-u14-practice" className="c1-u2-practice c1-u3-practice">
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
            {exercise.letter === "D" || exercise.letter === "E" || exercise.letter === "N" ? (
              <PassageGaps
                exercise={exercise}
                saved={saved}
                save={save}
                checked={Boolean(checked[exercise.letter])}
                revealed={Boolean(revealed[exercise.letter])}
              />
            ) : exercise.type === "categories" ? (
              <CategoriesExercise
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
                  const correct = isCorrect(item, value);
                  const hasResponse =
                    exercise.type === "tick"
                      ? isTickValue(value) || value === "no"
                      : Boolean(value);

                  return (
                    <li key={id} className="c1-u2-item">
                      {exercise.type === "choice" && item.choices ? (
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
                      ) : exercise.type === "circle" && item.choices ? (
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
  const splitter = letter === "N" ? /(\(\d+ [A-Z]+\) ___)/ : /(\(\d+\) ___)/;
  return (
    <div className="c1-u2-passage">
      {(exercise.passage ?? "").split(splitter).map((part, index) => {
        const match =
          letter === "N" ? part.match(/^\((\d+) ([A-Z]+)\) ___$/) : part.match(/^\((\d+)\) ___$/);
        if (!match) return <span key={index}>{formatPrompt(part)}</span>;
        const itemIndex = Number(match[1]) - 1;
        const item = exercise.items[itemIndex];
        const id = `${letter}-${itemIndex}`;
        const value = saved[id] ?? "";
        const correct = isCorrect(item, value);
        const cue = letter === "N" ? match[2] : undefined;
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

function CategoriesExercise({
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
    <div className="c1-u2-categories">
      {exercise.items.map((item, index) => {
        const id = `${exercise.letter}-${index}`;
        const value = saved[id] ?? "";
        const correct = isCorrect(item, value);
        return (
          <div className="c1-u2-item" key={id}>
            <h4 className="c1-u2-category">{item.prompt}</h4>
            {item.example && (
              <p className="c1-u2-prompt">
                Example: <strong>{item.example}</strong>
              </p>
            )}
            <textarea
              className="d1-workbook-field"
              rows={4}
              aria-label={`Exercise ${exercise.letter}, category ${item.prompt}`}
              value={value}
              placeholder="Write en- words, separated by commas or new lines"
              onChange={(event) => save(id, event.target.value)}
              data-result={
                checked ? (correct ? "correct" : value ? "incorrect" : "unanswered") : undefined
              }
            />
            {checked && (
              <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
            )}
            {revealed && (
              <span className="d1-workbook-solution">
                Answer: {(item.categoryWords ?? item.answers).join(", ")}
              </span>
            )}
          </div>
        );
      })}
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
  return (
    <div className="c1-u2-choiceitem">
      <span className="c1-u2-prompt c1-inline-choice">
        {formatPrompt(before)}
        <span className="c1-inline-options" role="radiogroup" aria-label={`Answer for ${id}`}>
          {options.map((option, optionIndex) => {
            const selected = normalise(value) === normalise(option);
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
                      isChecked && selected ? (correct ? "correct" : "incorrect") : undefined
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
      {isChecked && (
        <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
      )}
      {revealed && <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>}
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

  if (item.blanks && item.blanks > 1) {
    const fields = value.split("|");
    return (
      <div className="c1-u2-fieldrow">
        <span className="c1-u2-prompt">
          {item.prompt.split("___").map((segment, blankIndex, parts) => (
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
                    const next = value.split("|");
                    while (next.length < item.blanks!) next.push("");
                    next[blankIndex] = event.target.value;
                    save(id, next.join("|"));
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
