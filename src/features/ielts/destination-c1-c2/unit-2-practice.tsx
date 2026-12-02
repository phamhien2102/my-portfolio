"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";

const storeKey = "destination-c1-c2:unit-2";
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
type Item = { prompt: string; answers: string[]; choices?: string[]; blanks?: number };
type ExerciseData = {
  letter: string;
  instruction: string;
  passage?: string;
  type?: "input" | "choice" | "matching" | "multi";
  items: Item[];
  bank?: string[];
};

const exercises: ExerciseData[] = [
  {
    letter: "A",
    type: "choice",
    instruction: "Circle the correct word.",
    items: [
      {
        prompt: "Don't be so optimistic / pessimistic. Everything's going to be fine, you'll see!",
        answers: ["pessimistic"],
        choices: ["optimistic", "pessimistic"],
      },
      {
        prompt:
          "Most newspapers are usually biased / prejudiced towards a certain political outlook.",
        answers: ["biased"],
        choices: ["biased", "prejudiced"],
      },
      {
        prompt: "I'm slightly dubious / cynical about whether Sean's idea is going to work.",
        answers: ["dubious"],
        choices: ["dubious", "cynical"],
      },
      {
        prompt:
          "To suggest that it's possible to create a society without crime is a little naïve / sceptical, isn't it?",
        answers: ["naïve"],
        choices: ["naïve", "sceptical"],
      },
      {
        prompt:
          "The only ingenious / plausible explanation I can think of is that Jenna got the dates wrong.",
        answers: ["plausible"],
        choices: ["ingenious", "plausible"],
      },
      {
        prompt:
          "Please don't baffle / discriminate me with loads of technical terminology. Use plain, simple English!",
        answers: ["baffle"],
        choices: ["baffle", "discriminate"],
      },
      {
        prompt:
          "It's not always easy to assume / assess someone's suitability for a job just by talking to them in a short interview.",
        answers: ["assess"],
        choices: ["assume", "assess"],
      },
      {
        prompt: "How can the government justify / speculate spending so much on the armed forces?",
        answers: ["justify"],
        choices: ["justify", "speculate"],
      },
      {
        prompt:
          "Looking at the damage, I would estimate / deduce that the painting will cost at least €2,000 to restore properly.",
        answers: ["estimate"],
        choices: ["estimate", "deduce"],
      },
      {
        prompt:
          "I don't think you should reflect / presume that lots of people are going to help you with this project.",
        answers: ["presume"],
        choices: ["reflect", "presume"],
      },
    ],
  },
  {
    letter: "B",
    instruction:
      "Complete using the correct form of the words in the box. More than one word might fit in each gap, but try to use all the words.",
    bank: [
      "concentrate",
      "consider",
      "contemplate",
      "deliberate",
      "gather",
      "grasp",
      "ponder",
      "reckon",
      "suppose",
    ],
    items: [
      {
        prompt: "It took me quite a long time to ___ what the aim of the game was.",
        answers: ["grasp"],
      },
      {
        prompt: "The jury are still ___, but they're expected to reach a verdict soon.",
        answers: ["deliberating"],
      },
      {
        prompt: "I ___ from your tutor that you're thinking of changing course.",
        answers: ["gather"],
      },
      {
        prompt: "You really have to ___ very hard when you are doing calligraphy.",
        answers: ["concentrate"],
      },
      {
        prompt: "I'm seriously ___ asking for a pay rise tomorrow.",
        answers: ["considering", "contemplating"],
      },
      {
        prompt: "How long do you ___ it'll take to get to Manchester?",
        answers: ["reckon", "suppose"],
      },
      {
        prompt: "I don't ___ I could borrow your lecture notes this weekend, could I?",
        answers: ["suppose"],
      },
      {
        prompt:
          "If you've ever ___ the question 'Why does the universe bother to exist?', then this is the book for you.",
        answers: ["pondered", "considered", "contemplated"],
      },
      {
        prompt: "Let's not even ___ the possibility of failure.",
        answers: ["contemplate", "consider"],
      },
    ],
  },
  {
    letter: "C",
    instruction:
      "Each of the words in bold is in the wrong sentence. Write the correct words on the lines.",
    items: [
      {
        prompt:
          "I'm in a real **hunch** because I've been invited to two parties on Saturday and I don't know which one to go to.",
        answers: ["dilemma"],
      },
      {
        prompt:
          "Dave said he's got complete **guesswork** in us, and thinks we're going to do a great job.",
        answers: ["faith"],
      },
      {
        prompt:
          "Sarah's a/an **intuition** when it comes to astrophysics, but she's not very practical in everyday things.",
        answers: ["genius"],
      },
      {
        prompt:
          "You often need to use a little educated **notion** when you're starting a cryptic crossword.",
        answers: ["guesswork"],
      },
      {
        prompt:
          "I've got a/an **ideology** that someone in this office is going to get promoted soon.",
        answers: ["hunch", "intuition"],
      },
      {
        prompt: "Communism and capitalism are very different types of **dilemma**.",
        answers: ["ideology"],
      },
      {
        prompt: "Who gave you the **faith** for the main character in the book?",
        answers: ["inspiration"],
      },
      {
        prompt:
          "Detective Tacker had absolutely no evidence that Roddard was involved, but all his **paradox** told him that he was.",
        answers: ["intuition"],
      },
      {
        prompt:
          "I've got a small **inspiration** about the exam syllabus. Should I talk to Mrs Jacobs about it?",
        answers: ["query"],
      },
      {
        prompt: "Paying mothers a salary to raise their children is an interesting **genius**.",
        answers: ["notion"],
      },
      {
        prompt:
          "The fact that more people would come here if the place wasn't so crowded is a real **query**.",
        answers: ["paradox"],
      },
    ],
  },
  {
    letter: "D",
    type: "choice",
    instruction: "Choose the correct word in the letter to the editor.",
    passage:
      "Letter to the editor\nThe Prime Minister's comments yesterday on education spending miss the point, as the secondary education system also needs a major overhaul. Firstly, the system only views the weakest learners as having special (1) ___. The brightest and most (2) ___ students are not encouraged to develop to their full potential. Secondly, there's too much testing and not enough learning. My fifteen-year-old daughter, for example, has just spent the last month or so (3) ___ for exams. These aren't even real, important exams, as her GCSEs will be next year. They're just (4) ___ exams. Is the work she's been doing really going to make her more (5) ___ about her subjects, or will she forget it all tomorrow? I suspect the latter.\nThirdly, the standard (6) ___ doesn't give students any (7) ___ in developing practical work-related, living and social skills, or in skills necessary for higher education. How many students entering university have the first idea what the difference is between (8) ___ someone else's work and making good use of someone's ideas? Shouldn't they have been taught this at school? How many of them are really able to go about (9) ___ in an efficient way - a skill that's essential at university because there are no teachers to tell you what to do? Indeed, how many students (10) ___ from university totally unable to spell even simple English words correctly? The system is letting our children down.",
    items: [
      {
        prompt: "The system only views the weakest learners as having special (1) ___.",
        answers: ["C"],
        choices: ["A requests", "B desires", "C needs", "D wants"],
      },
      {
        prompt:
          "The brightest and most (2) ___ students are not encouraged to develop to their full potential.",
        answers: ["D"],
        choices: ["A inattentive", "B ignorant", "C intensive", "D conscientious"],
      },
      {
        prompt:
          "My fifteen-year-old daughter, for example, has just spent the last month or so (3) ___ for exams.",
        answers: ["A"],
        choices: ["A cramming", "B lecturing", "C reading", "D practising"],
      },
      {
        prompt: "These aren't even real, important exams ... They're just (4) ___ exams.",
        answers: ["B"],
        choices: ["A false", "B mock", "C fake", "D artificial"],
      },
      {
        prompt:
          "Is the work she's been doing really going to make her more (5) ___ about her subjects?",
        answers: ["A"],
        choices: ["A knowledgeable", "B intellectual", "C academic", "D intelligent"],
      },
      {
        prompt: "Thirdly, the standard (6) ___ doesn't give students any ...",
        answers: ["D"],
        choices: ["A timetable", "B lecture", "C seminar", "D curriculum"],
      },
      {
        prompt:
          "... doesn't give students any (7) ___ in developing practical work-related, living and social skills ...",
        answers: ["C"],
        choices: ["A lesson", "B subject", "C tuition", "D tutorial"],
      },
      {
        prompt:
          "... the difference between (8) ___ someone else's work and making good use of someone's ideas?",
        answers: ["C"],
        choices: ["A writing", "B going over", "C plagiarising", "D repeating"],
      },
      {
        prompt: "How many of them are really able to go about (9) ___ in an efficient way?",
        answers: ["D"],
        choices: ["A reviewing", "B revision", "C distance learning", "D self-study"],
      },
      {
        prompt:
          "Indeed, how many students (10) ___ from university totally unable to spell even simple English words correctly?",
        answers: ["B"],
        choices: ["A qualify", "B graduate", "C depart", "D exit"],
      },
    ],
  },
  {
    letter: "E",
    type: "matching",
    instruction: "Match to make sentences.",
    bank: [
      "A together exactly what happened that evening.",
      "B in the fact that he'd never see her again.",
      "C up a brilliant excuse to tell Rachel.",
      "D over for a while before I make a final decision.",
      "E this through properly yet.",
      "F out how to get everyone to the sports centre without Phil knowing.",
      "G upon such a great idea for a website.",
    ],
    items: [
      {
        prompt: "1 I'm going to have to mull this ...",
        answers: ["D"],
        choices: ["A", "B", "C", "D", "E", "F", "G"],
      },
      {
        prompt: "2 Detectives are still trying to piece ...",
        answers: ["A"],
        choices: ["A", "B", "C", "D", "E", "F", "G"],
      },
      {
        prompt: "3 It took him a very long time to take ...",
        answers: ["B"],
        choices: ["A", "B", "C", "D", "E", "F", "G"],
      },
      {
        prompt: "4 Tell us how you hit ...",
        answers: ["G"],
        choices: ["A", "B", "C", "D", "E", "F", "G"],
      },
      {
        prompt: "5 It took us ages to figure ...",
        answers: ["F"],
        choices: ["A", "B", "C", "D", "E", "F", "G"],
      },
      {
        prompt: "6 I've just thought ...",
        answers: ["C"],
        choices: ["A", "B", "C", "D", "E", "F", "G"],
      },
      {
        prompt: "7 I'm not sure we've thought ...",
        answers: ["E"],
        choices: ["A", "B", "C", "D", "E", "F", "G"],
      },
    ],
  },
  {
    letter: "F",
    instruction:
      "Write one word in each gap so that each second sentence has a similar meaning to the first sentence.",
    items: [
      {
        prompt:
          "I need to consider your offer very carefully before I make a decision.\nI need to ___ over your offer very carefully before I make a decision.",
        answers: ["mull"],
      },
      {
        prompt:
          "Lee had the brilliant idea of booking a clown for the end-of-term party.\nLee came ___ ___ the brilliant idea of booking a clown for the end-of-term party.",
        answers: ["up", "with"],
        blanks: 2,
      },
      {
        prompt:
          "It's time you realised that you've got responsibilities now.\nIt's time you faced ___ ___ the fact that you've got responsibilities now.",
        answers: ["up", "to"],
        blanks: 2,
      },
      {
        prompt:
          "I'm going to have to improve my spoken German before I go to Munich.\nI'm going to have to brush ___ ___ my spoken German before I go to Munich.",
        answers: ["up", "on"],
        blanks: 2,
      },
      {
        prompt:
          "I didn't like the idea at first but now I do.\nI didn't like the idea at first but I've ___ round ___ it now.",
        answers: ["come", "to"],
        blanks: 2,
      },
      {
        prompt:
          "It's a general knowledge quiz so you can't do any revision for it.\nThere's nothing to swot ___ ___ as it's a general knowledge quiz.",
        answers: ["up", "on"],
        blanks: 2,
      },
      {
        prompt:
          "We were right at the back of the hall so I couldn't hear what the speaker was saying.\nI was unable to ___ out what the speaker was saying because we were right at the back of the hall.",
        answers: ["make"],
      },
      {
        prompt:
          "We finally thought of a way to get the band into the hotel without the press knowing.\nWe finally puzzled ___ a way to get the band into the hotel without the press knowing.",
        answers: ["out"],
      },
      {
        prompt:
          "I've found out a lot of information about the history of English language teaching recently.\nI've been ___ up on the history of English language teaching recently.",
        answers: ["reading"],
      },
    ],
  },
  {
    letter: "G",
    type: "multi",
    instruction:
      "Phrasal verbs with out, such as puzzle out, are often connected to the idea of finding information. Which of these phrasal verbs with out are also connected to this idea?",
    items: [
      { prompt: "Did you **find out** what time the parents' meeting is?", answers: ["yes"] },
      {
        prompt: "I've been **checking out** whether it's better to go by ferry or plane.",
        answers: ["yes"],
      },
      {
        prompt: "Susie reckons she's **sussed out** a great way to get into the club for free.",
        answers: ["yes"],
      },
      { prompt: "We all **piled out** into the playground.", answers: ["no"] },
      { prompt: "I can't **figure out** how to change my password.", answers: ["yes"] },
      {
        prompt: "The band were completely **drowned out** by all the screaming fans.",
        answers: ["no"],
      },
      {
        prompt: "I'm going to **sound Bob out** about his investing in the company.",
        answers: ["yes"],
      },
      { prompt: "Two essays really do **stand out** from the rest.", answers: ["no"] },
      {
        prompt: "Jan's good at keeping secrets, so you'll have to **worm it out** of her!",
        answers: ["yes"],
      },
      {
        prompt: "None of us could **fathom out** why the experiment wasn't working.",
        answers: ["yes"],
      },
    ],
  },
  {
    letter: "H",
    instruction: "Write one word in each gap.",
    items: [
      {
        prompt: "Jim seems to be ___ the misapprehension that tomorrow's a holiday. It isn't.",
        answers: ["under"],
      },
      {
        prompt: "These findings cast doubt ___ previous research done in this field.",
        answers: ["on"],
      },
      {
        prompt: "This photo's a little ___ of focus, but you can still see their faces.",
        answers: ["out"],
      },
      { prompt: "Look ___ the bright side - it's nearly the end of term.", answers: ["on"] },
      { prompt: "I'm not against animal testing ___ principle.", answers: ["in"] },
      {
        prompt: "I think I'll always associate this song ___ our holiday in Majorca.",
        answers: ["with"],
      },
      {
        prompt: "You have to bear ___ mind that there'll be quite a few children there.",
        answers: ["in"],
      },
      { prompt: "Where did Susan's belief ___ reincarnation come from?", answers: ["in"] },
      {
        prompt: "Dad said that my borrowing the car tonight was ___ of the question.",
        answers: ["out"],
      },
      {
        prompt: "Hearing the news about Caroline put my small problems ___ perspective.",
        answers: ["into"],
      },
      { prompt: "What's the best course of action from your point ___ view?", answers: ["of"] },
      {
        prompt: "You were hired ___ the basis that you would be able to work on Sundays.",
        answers: ["on"],
      },
      { prompt: "___ balance, I think the government's doing a reasonable job.", answers: ["on"] },
      { prompt: "We haven't taken Julie's thoughts ___ account at all.", answers: ["into"] },
      {
        prompt:
          "___ conclusion, I'd like to thank everyone who supported me during the early years.",
        answers: ["in"],
      },
    ],
  },
  {
    letter: "I",
    instruction: "For each question, write one word which can be used in all three sentences.",
    items: [
      {
        prompt:
          "I was so tired that I couldn't even think ___. / I'll come ___ to the point - you're fired! / It's time to set the record ___ about what really happened that night.",
        answers: ["straight"],
      },
      {
        prompt:
          "She's only eight, but she has the ___ age of an 18-year-old. / Many ___ illnesses can be cured these days. / I'm not very good at ___ arithmetic.",
        answers: ["mental"],
      },
      {
        prompt:
          "Philip does a very funny ___ of Tony. / You really made an ___ on Pete - he hasn't stopped talking about you! / Why was I under the ___ that the exam was on Thursday?",
        answers: ["impression"],
      },
      {
        prompt:
          "Carter was the ___ behind the whole criminal operation. / Could I just pick your ___ about good places to eat around here? / We sat there racking our ___ trying to think of a place to take Paul and Doug in the evening.",
        answers: ["brains"],
      },
      {
        prompt:
          "Someone with no ___ of smell can't taste food well either. / I can't make ___ of this film at all - what's going on? / Unplugging a toaster before you try to fix it is just common ___, isn't it?",
        answers: ["sense"],
      },
      {
        prompt:
          "I thought Gordon's new invention wouldn't work at all, but in fact it worked like a ___. / Winning a cruise on the Queen Mary was a ___ come true for me and Albert. / I've had the same recurring ___ for four nights in a row.",
        answers: ["dream"],
      },
      {
        prompt:
          "Motorists should always show ___ for pedestrians crossing the street at a zebra crossing. / I'll give some ___ to your proposals and get back to you. / We stupidly didn't take changes in interest rates into ___ when we got a mortgage for our house.",
        answers: ["consideration"],
      },
    ],
  },
  {
    letter: "J",
    instruction: "Write one word in each gap.",
    passage:
      "I read this week that a new organisation called Don't Trust Online Information has been formed. The founder, Douglas Haverford-West, is quoted as saying, 'It's (1) ___ my principles to trust anything I read on the Internet. I've started this organisation (2) ___ the belief that there are millions like me who (3) ___ their doubts about information presented as fact that has not gone through a thorough editorial process. There's no question (4) ___ us shutting down the Internet - we don't want to do that - but DTOI has been set up with a (5) ___ to raising awareness.' I sympathise with Haverford-West, but I believe he's wrong. I made up my (6) ___ long ago not to completely trust anything I heard or read. Whether it's on the Internet or, say, in a newspaper, is irrelevant in my opinion.",
    items: [
      {
        prompt: "It's ___ my principles to trust anything I read on the Internet.",
        answers: ["against"],
      },
      {
        prompt: "I've started this organisation ___ the belief that there are millions like me ...",
        answers: ["in"],
      },
      {
        prompt: "... who ___ their doubts about information presented as fact ...",
        answers: ["have"],
      },
      { prompt: "There's no question ___ us shutting down the Internet ...", answers: ["of"] },
      { prompt: "DTOI has been set up with a ___ to raising awareness.", answers: ["view"] },
      {
        prompt: "I made up my ___ long ago not to completely trust anything I heard or read.",
        answers: ["mind"],
      },
    ],
  },
  {
    letter: "K",
    instruction:
      "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between three and eight words, including the word given.",
    items: [
      {
        prompt:
          "I never thought that we'd have legal problems.\nCROSSED\nIt ___ that we'd have legal problems.",
        answers: ["never crossed my mind"],
      },
      {
        prompt:
          "I've decided that teaching is not the right profession for me.\nCONCLUSION\nI've ___ that teaching is not the right profession for me.",
        answers: ["come to the conclusion", "arrived at the conclusion", "reached the conclusion"],
      },
      {
        prompt:
          "Could you tell me where you were last night, Mr Johnson?\nACCOUNT\nCould you ___ your whereabouts last night, Mr Johnson?",
        answers: ["give an account of"],
      },
      {
        prompt:
          "The journalist pretended that she was a parent of one of the children.\nFALSE\nThe journalist ___ that she was a parent of one of the children.",
        answers: ["gave the false impression"],
      },
      {
        prompt:
          "You have to use logic and lateral thinking in equal measure in this job.\nSTRIKE\nYou have to ___ logic and lateral thinking in this job.",
        answers: ["strike a balance between"],
      },
      {
        prompt:
          "I didn't tell Angie because I didn't want to hurt Eddie's feelings.\nCONSIDERATION\nI didn't tell Angie ___ Eddie.",
        answers: ["out of consideration for"],
      },
    ],
  },
  {
    letter: "L",
    instruction: "Complete using the words in the box.",
    bank: [
      "bell",
      "bend",
      "dark",
      "hairs",
      "head",
      "leg",
      "stock",
      "two",
      "uptake",
      "what",
      "wits",
      "wood",
    ],
    items: [
      { prompt: "The name Alan Hickson rings a ___.", answers: ["bell"] },
      {
        prompt: "Stop wasting time splitting ___ and look at the big picture.",
        answers: ["hairs"],
      },
      {
        prompt: "Ask Simon about the sales targets. He always knows what's ___.",
        answers: ["what"],
      },
      {
        prompt: "You've got to have your ___ about you to succeed in advertising.",
        answers: ["wits"],
      },
      { prompt: "Don't let success go to your ___.", answers: ["head"] },
      {
        prompt: "No one told us that Diana was leaving, but we all put two and ___ together.",
        answers: ["two"],
      },
      {
        prompt: "I'm going to go round the ___ if they don't turn that music down soon.",
        answers: ["bend"],
      },
      {
        prompt: "Let's take ___ of the situation before we make a final decision.",
        answers: ["stock"],
      },
      {
        prompt: "How did they manage to keep me completely in the ___ about this for so long?",
        answers: ["dark"],
      },
      {
        prompt: "The problem with Jane is that sometimes she can't see the ___ for the trees.",
        answers: ["wood"],
      },
      {
        prompt:
          "It took Dan a long time to understand what was going on. He's usually quicker on the ___ than that, isn't he?",
        answers: ["uptake"],
      },
      {
        prompt: "Frankly, you're completely wrong and you haven't got a ___ to stand on.",
        answers: ["leg"],
      },
    ],
  },
  {
    letter: "M",
    instruction: "Complete the sentences by changing the form of the word in capitals.",
    items: [
      {
        prompt:
          "There was quite a bit of ___ because the examiner handed out the wrong exam papers. (CONFUSE)",
        answers: ["confusion"],
      },
      {
        prompt:
          "You're acting completely ___. Just calm down and pull yourself together. (RATIONAL)",
        answers: ["irrationally"],
      },
      { prompt: "Einstein's ___ went unnoticed at school. (BRILLIANT)", answers: ["brilliance"] },
      {
        prompt: "This is generally considered to be the ___ guide to Australia. (DEFINE)",
        answers: ["definitive"],
      },
      {
        prompt:
          "It's absolutely ___ why the council decided to close down the youth club. (EXPLAIN)",
        answers: ["inexplicable"],
      },
      {
        prompt: "I just stood there and listened in ___ as Ben told me the news. (BELIEVE)",
        answers: ["disbelief"],
      },
      {
        prompt: "Greg's ___ to say the least, so I wouldn't ask him to choose a hotel. (DECIDE)",
        answers: ["indecisive"],
      },
      { prompt: "Many children create ___ friends to talk to. (IMAGINE)", answers: ["imaginary"] },
      {
        prompt:
          "He was found not guilty by reason of ___ and so was sent to a mental institution rather than prison. (SANE)",
        answers: ["insanity"],
      },
      {
        prompt:
          "Your argument is ___. Just because you want me to be a doctor doesn't mean I want to be one. (LOGIC)",
        answers: ["illogical"],
      },
    ],
  },
  {
    letter: "N",
    type: "multi",
    instruction:
      "The prefix il-, as in illogical, is often used to make a positive word negative. Which of the words in bold in the following sentences are negative forms of positive words?",
    items: [
      { prompt: "Doctors' handwriting is usually **illegible**.", answers: ["yes"] },
      { prompt: "There's a beautiful **illustration** on page six.", answers: ["no"] },
      {
        prompt: "People who are **illiterate** may need some help filling in forms.",
        answers: ["yes"],
      },
      { prompt: "She had an **illustrious** career as a local politician.", answers: ["no"] },
      {
        prompt:
          "It's a totally **illiberal** law that's just going to restrict our freedoms further.",
        answers: ["yes"],
      },
      {
        prompt: "Several senior politicians have resigned over the **illegality** of the war.",
        answers: ["yes"],
      },
      {
        prompt: "**Illegitimate** children were given very little social recognition in the past.",
        answers: ["yes"],
      },
      {
        prompt:
          "The magician didn't really cut his assistant in two - it was only an **illusion**.",
        answers: ["no"],
      },
      { prompt: "The lights **illuminated** the building beautifully at night.", answers: ["no"] },
    ],
  },
  {
    letter: "O",
    instruction: "Use the word given in capitals to form a word that fits in the space.",
    passage:
      "Rhetoric\nThe ___ (1 CONCEIVE) of ‘rhetoric’, or effective public speaking, dates back thousands of years. The underlying ___ (2 ASSUME) behind rhetoric is that how you present an argument can greatly influence whether people are persuaded by you or not. There is ___ (3 DOUBT) plenty of evidence to support this idea - it's practically ___ (4 THINK), for example, for a successful politician to be a poor communicator - but is it just a question of style winning over substance?\nCertainly, it is often said of politicians that they talk complete ___ (5 SENSE) but what they say they say with such ___ (6 CONVINCE) that we tend to believe them, at least when they're in opposition. On the other hand, ___ (7 WISE) and knowledge are of little value if you cannot communicate them effectively to your peers or to the next generation. It is the combination of clear ___ (8 REASON), sound ___ (9 JUDGE) and effective presentation and communication skills that defines true rhetoric. A true rhetorician should always come across as knowledgeable, and never as ___ (10 OPINION) or ignorant.",
    items: [
      { prompt: "1", answers: ["concept"] },
      { prompt: "2", answers: ["assumption"] },
      { prompt: "3", answers: ["undoubtedly", "doubtless"] },
      { prompt: "4", answers: ["unthinkable"] },
      { prompt: "5", answers: ["nonsense"] },
      { prompt: "6", answers: ["conviction"] },
      { prompt: "7", answers: ["wisdom"] },
      { prompt: "8", answers: ["reasoning"] },
      { prompt: "9", answers: ["judgement", "judgment"] },
      { prompt: "10", answers: ["opinionated"] },
    ],
  },
];

const categoryHeadings: Record<string, string> = {
  A: "Topic vocabulary: Thinking",
  D: "Topic vocabulary: Learning",
  E: "Phrasal verbs",
  H: "Phrases, patterns and collocations",
  L: "Idioms",
  M: "Word formation",
};

const normalise = (value: string) =>
  value.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");

export function Unit2Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
  const snapshot = useSyncExternalStore(subscribe, readSnapshot, emptySnapshot);
  let saved: Record<string, string> = {};
  try {
    saved = JSON.parse(snapshot);
  } catch {}
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  function save(id: string, value: string) {
    const next = { ...saved, [id]: value };
    setChecked((current) => ({ ...current, [id.split("-")[0]]: false }));
    try {
      localStorage.setItem(storeKey, JSON.stringify(next));
    } catch {}
    window.dispatchEvent(new Event("destination-c1-c2:answers"));
  }

  const reset = useCallback(() => {
    if (!confirm("Reset Unit 2 answers?")) return;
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
    <article id="c1-u2-practice" className="c1-u2-practice">
      {exercises.map((exercise) => (
        <div className="c1-u2-category-group" key={exercise.letter}>
          {categoryHeadings[exercise.letter] && (
            <h3 className="c1-u2-category">{categoryHeadings[exercise.letter]}</h3>
          )}
          <section className="d1-workbook-exercise">
            <h2>
              <span className="d1-exercise-letter">{exercise.letter}</span> {exercise.instruction}
            </h2>
            {exercise.bank && (
              <ul className="c1-u2-bank">
                {exercise.bank.map((word) => (
                  <li key={word}>{word}</li>
                ))}
              </ul>
            )}
            {exercise.letter === "D" ? (
              <div className="c1-u2-passage">
                {(exercise.passage ?? "")
                  .split("\n")
                  .join(" ")
                  .split(/(\(\d+\) ___)/)
                  .map((part, index) => {
                    const match = part.match(/^\((\d+)\) ___$/);
                    if (!match) return <span key={index}>{part}</span>;
                    const itemIndex = Number(match[1]) - 1;
                    const item = exercise.items[itemIndex];
                    const id = `D-${itemIndex}`;
                    const value = saved[id] ?? "";
                    const correct = isCorrect(item, value);
                    return (
                      <span className="c1-u2-passage-gap" key={index}>
                        <select
                          aria-label={`Exercise D, item ${itemIndex + 1}`}
                          value={value}
                          onChange={(event) => save(id, event.target.value)}
                          data-result={
                            checked.D
                              ? correct
                                ? "correct"
                                : value
                                  ? "incorrect"
                                  : "unanswered"
                              : undefined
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
                        {revealed.D && (
                          <span className="d1-workbook-solution">{item.answers[0]}</span>
                        )}
                      </span>
                    );
                  })}
              </div>
            ) : exercise.letter === "J" ? (
              <div className="c1-u2-passage">
                {(exercise.passage ?? "").split(/(\(\d+\) ___)/).map((part, index) => {
                  const match = part.match(/^\((\d+)\) ___$/);
                  if (!match) return <span key={index}>{part}</span>;
                  const itemIndex = Number(match[1]) - 1;
                  const item = exercise.items[itemIndex];
                  const id = `J-${itemIndex}`;
                  const value = saved[id] ?? "";
                  const correct = isCorrect(item, value);
                  return (
                    <span className="c1-u2-passage-gap" key={index}>
                      <input
                        className="d1-workbook-field"
                        aria-label={`Exercise J, item ${itemIndex + 1}`}
                        value={value}
                        onChange={(event) => save(id, event.target.value)}
                        data-result={
                          checked.J
                            ? correct
                              ? "correct"
                              : value
                                ? "incorrect"
                                : "unanswered"
                            : undefined
                        }
                      />
                      {revealed.J && (
                        <span className="d1-workbook-solution">{item.answers[0]}</span>
                      )}
                    </span>
                  );
                })}
              </div>
            ) : exercise.letter === "O" ? (
              <div className="c1-u2-passage">
                {(exercise.passage ?? "")
                  .split("\n")
                  .join(" ")
                  .split(/(___ \(\d+ [A-Z]+\))/)
                  .map((part, index) => {
                    const match = part.match(/^___ \((\d+) ([A-Z]+)\)$/);
                    if (!match) return <span key={index}>{part}</span>;
                    const itemIndex = Number(match[1]) - 1;
                    const item = exercise.items[itemIndex];
                    const id = `O-${itemIndex}`;
                    const value = saved[id] ?? "";
                    const correct = isCorrect(item, value);
                    return (
                      <span className="c1-u2-passage-gap" key={index}>
                        <input
                          className="d1-workbook-field"
                          aria-label={`Exercise O, item ${itemIndex + 1}`}
                          value={value}
                          onChange={(event) => save(id, event.target.value)}
                          data-result={
                            checked.O
                              ? correct
                                ? "correct"
                                : value
                                  ? "incorrect"
                                  : "unanswered"
                              : undefined
                          }
                        />
                        {revealed.O && (
                          <span className="d1-workbook-solution">{item.answers[0]}</span>
                        )}
                      </span>
                    );
                  })}
              </div>
            ) : (
              <ol className="d1-workbook-list">
                {exercise.items.map((item, index) => {
                  const id = `${exercise.letter}-${index}`;
                  const value = saved[id] ?? "";
                  const isChecked = Boolean(checked[exercise.letter]);
                  const selectionStarted =
                    exercise.type === "multi" &&
                    exercise.items.some(
                      (_, itemIndex) => saved[`${exercise.letter}-${itemIndex}`] === "yes",
                    );
                  const multiAnswer = value === "yes" ? "yes" : "no";
                  const correct =
                    exercise.type === "multi"
                      ? selectionStarted && item.answers.includes(multiAnswer)
                      : isCorrect(item, value);
                  const hasResponse = exercise.type === "multi" ? selectionStarted : Boolean(value);
                  return (
                    <li key={id} className="c1-u2-item">
                      {exercise.type === "choice" && item.choices ? (
                        <ChoiceItem
                          {...{
                            item,
                            id,
                            value,
                            save,
                            isChecked,
                            correct,
                            revealed: Boolean(revealed[exercise.letter]),
                          }}
                        />
                      ) : exercise.type === "matching" && item.choices ? (
                        <div className="c1-u2-match">
                          <span>{item.prompt}</span>
                          <select
                            aria-label={`Exercise E, item ${index + 1}`}
                            value={value}
                            onChange={(event) => save(id, event.target.value)}
                            data-result={
                              isChecked
                                ? correct
                                  ? "correct"
                                  : value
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
                          {isChecked && (
                            <AnswerFeedback
                              result={correct ? "correct" : value ? "incorrect" : "unanswered"}
                            />
                          )}
                          {revealed[exercise.letter] && (
                            <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>
                          )}
                        </div>
                      ) : exercise.type === "multi" ? (
                        <div className="c1-u2-multi">
                          <label className="c1-u2-select-item">
                            <input
                              type="checkbox"
                              name={id}
                              checked={value === "yes"}
                              onChange={(event) => save(id, event.target.checked ? "yes" : "")}
                            />
                            <span
                              data-result={
                                isChecked
                                  ? !hasResponse
                                    ? "unanswered"
                                    : correct
                                      ? "correct"
                                      : "incorrect"
                                  : undefined
                              }
                            >
                              {formatPrompt(item.prompt)}
                            </span>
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
                              Answer:{" "}
                              {item.answers[0] === "yes" ? "Select this item" : "Leave unselected"}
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
                        />
                      )}
                      {exercise.type !== "choice" &&
                        exercise.type !== "matching" &&
                        exercise.type !== "multi" &&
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

function Field({
  id,
  item,
  value,
  save,
  checked,
  revealed,
}: {
  id: string;
  item: Item;
  value: string;
  save: (id: string, value: string) => void;
  checked: boolean;
  revealed: boolean;
}) {
  const answers = item.answers;
  if (item.blanks && item.blanks > 1) {
    const fields = value.split("|");
    return (
      <div className="c1-u2-paired">
        <span>{item.prompt.split("\n")[0]}</span>
        <span>
          {item.prompt
            .split("\n")[1]
            .split("___")
            .map((segment, index, parts) => (
              <span key={index}>
                {segment}
                {index < parts.length - 1 && (
                  <input
                    className="d1-workbook-field"
                    aria-label={`Answer ${index + 1}`}
                    value={fields[index] ?? ""}
                    data-result={
                      checked
                        ? normalise(fields[index] ?? "") === normalise(answers[index] ?? "")
                          ? "correct"
                          : fields[index]
                            ? "incorrect"
                            : "unanswered"
                        : undefined
                    }
                    onChange={(event) => {
                      fields[index] = event.target.value;
                      save(id, fields.join("|"));
                    }}
                  />
                )}
              </span>
            ))}
        </span>
        {revealed && <span className="d1-workbook-solution">Answer: {answers.join(" / ")}</span>}
      </div>
    );
  }
  const parts = item.prompt.split("___");
  const inlineGap = parts.length > 1;
  return (
    <div className="c1-u2-fieldrow">
      <span className="c1-u2-prompt">
        {inlineGap
          ? parts.map((part, index) => (
              <span key={index}>
                {formatPrompt(part)}
                {index < parts.length - 1 && (
                  <input
                    className="d1-workbook-field"
                    aria-label={`Answer for ${id}`}
                    value={value}
                    onChange={(event) => save(id, event.target.value)}
                    data-result={
                      checked
                        ? answers.some((answer) => normalise(answer) === normalise(value))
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
          : formatPrompt(item.prompt)}
      </span>
      {!inlineGap && (
        <input
          className="d1-workbook-field"
          aria-label={`Answer for ${id}`}
          value={value}
          onChange={(event) => save(id, event.target.value)}
          data-result={
            checked
              ? answers.some((answer) => normalise(answer) === normalise(value))
                ? "correct"
                : value
                  ? "incorrect"
                  : "unanswered"
              : undefined
          }
        />
      )}
      {checked && (
        <AnswerFeedback
          result={
            answers.some((answer) => normalise(answer) === normalise(value))
              ? "correct"
              : value
                ? "incorrect"
                : "unanswered"
          }
        />
      )}
      {revealed && <span className="d1-workbook-solution">Answer: {answers.join(" / ")}</span>}
    </div>
  );
}

function formatPrompt(prompt: string) {
  return prompt
    .split(/(\*\*.*?\*\*)/g)
    .map((part, index) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={index}>{part.slice(2, -2)}</strong>
      ) : (
        <span key={index}>{part}</span>
      ),
    );
}

function isCorrect(item: Item, value: string) {
  if (item.blanks && item.blanks > 1) {
    const values = value.split("|");
    return item.answers.every(
      (answer, index) => normalise(values[index] ?? "") === normalise(answer),
    );
  }
  return item.answers.some((answer) => normalise(answer) === normalise(value));
}

function ChoiceItem({
  item,
  id,
  value,
  save,
  isChecked,
  correct,
  revealed,
}: {
  item: Item;
  id: string;
  value: string;
  save: (id: string, value: string) => void;
  isChecked: boolean;
  correct: boolean;
  revealed: boolean;
}) {
  const options = item.choices ?? [];
  if (id.startsWith("A-")) {
    const choicePair = new RegExp(`${options[0]}\\s*\\/\\s*${options[1]}`, "i");
    const [before, after = ""] = item.prompt.split(choicePair);
    return (
      <div className="c1-u2-choiceitem">
        <span className="c1-u2-prompt">
          {before}
          <span className="c1-u2-options">
            {options.map((option, optionIndex) => {
              const selected = value === option;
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
          {after}
        </span>
        {isChecked && (
          <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
        )}
        {revealed && <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>}
      </div>
    );
  }
  const selected = options.find(
    (choice) => choice.toLowerCase().includes(value.toLowerCase()) && value !== "",
  );
  return (
    <div className="c1-u2-choiceitem">
      <>
        <span>{item.prompt}</span>
        <select
          aria-label={`Choose answer for ${id}`}
          value={selected ?? ""}
          onChange={(event) => save(id, event.target.value ? event.target.value.split(" ")[0] : "")}
          data-result={
            isChecked ? (correct ? "correct" : value ? "incorrect" : "unanswered") : undefined
          }
        >
          <option value="">Select an option</option>
          {options.map((choice) => (
            <option key={choice} value={choice.split(" ")[0]}>
              {choice}
            </option>
          ))}
        </select>
      </>
      {isChecked && (
        <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
      )}
      {revealed && <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>}
    </div>
  );
}
