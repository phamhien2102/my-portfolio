"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import { PairBankExercise } from "./pair-bank-exercise";

const storeKey = "destination-c1-c2:unit-10";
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
  type?: "input" | "choice" | "circle" | "tick" | "transform" | "pair";
  items: Item[];
  bank?: string[];
};

const exercises: ExerciseData[] = [
  {
    letter: "A",
    type: "pair",
    instruction: "Complete using the correct form of the words in the boxes.",
    items: [
      {
        prompt:
          "I think Dave's ___ the magazine's importance. It actually has a very small readership.",
        answers: ["exaggerating"],
        pairBank: ["boast", "contradicted", "exaggerating", "flattering"],
      },
      {
        prompt:
          "Caroline said the hotel was fantastic and then Paul immediately ___ her and said it wasn't actually very nice at all.",
        answers: ["contradicted"],
        pairBank: ["boast", "contradicted", "exaggerating", "flattering"],
      },
      {
        prompt:
          "I know Suzanne's wealthy but there's no need for her to ___ about it to everyone all the time.",
        answers: ["boast"],
        pairBank: ["boast", "contradicted", "exaggerating", "flattering"],
      },
      {
        prompt: "Adam said I could be a professional model but I think he was just ___ me.",
        answers: ["flattering"],
        pairBank: ["boast", "contradicted", "exaggerating", "flattering"],
      },
      {
        prompt: "The politician has continually ___ his innocence.",
        answers: ["asserted"],
        pairBank: ["alleged", "asserted", "insist", "utter"],
      },
      {
        prompt: "As your lawyer, I ___ on your telling me the truth.",
        answers: ["insist"],
        pairBank: ["alleged", "asserted", "insist", "utter"],
      },
      {
        prompt: "Thompson is ___ to have accepted a bribe from a local businesswoman.",
        answers: ["alleged"],
        pairBank: ["alleged", "asserted", "insist", "utter"],
      },
      {
        prompt: "Don't ___ a single word until you've spoken to your lawyer.",
        answers: ["utter"],
        pairBank: ["alleged", "asserted", "insist", "utter"],
      },
      {
        prompt: "You know you can ___ in me at any time, don't you?",
        answers: ["confide"],
        pairBank: ["confide", "confirm", "convey", "disclosed"],
      },
      {
        prompt: "We would like to ___ that your application has been approved.",
        answers: ["confirm"],
        pairBank: ["confide", "confirm", "convey", "disclosed"],
      },
      {
        prompt: "Your password will not be ___ to any third party.",
        answers: ["disclosed"],
        pairBank: ["confide", "confirm", "convey", "disclosed"],
      },
      {
        prompt: "I can't begin to ___ how sorry I am for the trouble I've caused.",
        answers: ["convey"],
        pairBank: ["confide", "confirm", "convey", "disclosed"],
      },
      {
        prompt: "I could hear the audience ___ but couldn't make out any distinct comments.",
        answers: ["murmuring"],
        pairBank: ["mumble", "murmuring", "stumbles", "stuttering"],
      },
      {
        prompt: "It's so embarrassing when a newsreader ___ over their words.",
        answers: ["stumbles"],
        pairBank: ["mumble", "murmuring", "stumbles", "stuttering"],
      },
      {
        prompt: "I stood there ___ in shock, unable to think of anything sensible to say.",
        answers: ["stuttering"],
        pairBank: ["mumble", "murmuring", "stumbles", "stuttering"],
      },
      {
        prompt: "Please don't ___ when you're talking to me. Open your mouth when you talk!",
        answers: ["mumble"],
        pairBank: ["mumble", "murmuring", "stumbles", "stuttering"],
      },
      {
        prompt: "Linda was ___ about that new sitcom on ITV. She said it's hilarious.",
        answers: ["raving"],
        pairBank: ["quibbling", "rants", "raving", "scribbling"],
      },
      {
        prompt: "Stop ___ on the desk!",
        answers: ["scribbling"],
        pairBank: ["quibbling", "rants", "raving", "scribbling"],
      },
      {
        prompt:
          "There's no point ___ over the bill. It's only a few euros more than we thought it would be anyway.",
        answers: ["quibbling"],
        pairBank: ["quibbling", "rants", "raving", "scribbling"],
      },
      {
        prompt: "When my boss gets in a bad mood, she just ___ at everybody.",
        answers: ["rants"],
        pairBank: ["quibbling", "rants", "raving", "scribbling"],
      },
      {
        prompt:
          "Here's a ___ for all budding writers out there. Never let the truth get in the way of a good story!",
        answers: ["tip"],
        pairBank: ["clarification", "context", "gist", "tip"],
      },
      {
        prompt: "Please do contact me if you require further ___ on any of these issues.",
        answers: ["clarification"],
        pairBank: ["clarification", "context", "gist", "tip"],
      },
      {
        prompt:
          "I understood the ___ of her argument, but I can't say I understood all the fine points.",
        answers: ["gist"],
        pairBank: ["clarification", "context", "gist", "tip"],
      },
      {
        prompt: "They quoted me completely out of ___. I didn't mean that at all.",
        answers: ["context"],
        pairBank: ["clarification", "context", "gist", "tip"],
      },
    ],
  },
  {
    letter: "B",
    type: "circle",
    instruction: "Circle the correct word.",
    passage:
      "• Are you fed up with complicated (1) ___ in official documents that's impossible to fully (2) ___?\n• Do you hear politicians use (3) ___ and (4) ___ language and realise you haven't got a/an (5) ___ what they really mean?\n• Do you find doctors' handwriting (6) ___ on prescriptions?\nWe (7) ___ all uses of language that confuse rather than explain.\nLet's be (8) ___. A lot of people in public life could do much better.\nSign our (9) ___ today and make your feelings clear.",
    items: [
      { prompt: "(1)", answers: ["jargon"], choices: ["jargon", "slang"] },
      { prompt: "(2)", answers: ["comprehend"], choices: ["comprehend", "contradict"] },
      { prompt: "(3)", answers: ["vague"], choices: ["vague", "relevant"] },
      { prompt: "(4)", answers: ["ambiguous"], choices: ["literal", "ambiguous"] },
      { prompt: "(5)", answers: ["inkling"], choices: ["inkling", "hint"] },
      { prompt: "(6)", answers: ["illegible"], choices: ["colloquial", "illegible"] },
      { prompt: "(7)", answers: ["denounce"], choices: ["declare", "denounce"] },
      { prompt: "(8)", answers: ["blunt"], choices: ["blunt", "sharp"] },
      { prompt: "(9)", answers: ["petition"], choices: ["placard", "petition"] },
    ],
  },
  {
    letter: "C",
    instruction: "Write a word from the box in each gap.",
    bank: [
      "anchor",
      "broadcast",
      "caption",
      "correspondent",
      "coverage",
      "footnote",
      "pamphlet",
      "prerecorded",
      "spine",
      "trailer",
    ],
    items: [
      {
        prompt: "The programme doesn't go out live. It's ___.",
        answers: ["prerecorded", "pre-recorded"],
      },
      {
        prompt: "And now let's go over to our political ___, who's live at Westminster.",
        answers: ["correspondent"],
      },
      {
        prompt: "The title of a book is usually printed on the cover and on the ___.",
        answers: ["spine"],
      },
      {
        prompt: "I'd really love to be the main ___ hosting a national, nightly news show.",
        answers: ["anchor"],
      },
      {
        prompt: "There's usually massive media ___ when a celebrity couple splits up.",
        answers: ["coverage"],
      },
      {
        prompt: "I haven't seen the film yet but I saw the ___; it looks quite interesting.",
        answers: ["trailer"],
      },
      {
        prompt: "There's no ___ under this photo so I don't know who it's of.",
        answers: ["caption"],
      },
      {
        prompt:
          "If you think I need to provide more detail, I'll add a short ___ at the bottom of the page.",
        answers: ["footnote"],
      },
      {
        prompt: "I think they ___ the show live usually, don't they?",
        answers: ["broadcast"],
      },
      {
        prompt: "Someone in the street gave me a small ___ about energy conservation at home.",
        answers: ["pamphlet"],
      },
    ],
  },
  {
    letter: "D",
    instruction: "Write a word from the box in the correct form in each gap.",
    bank: [
      "columnist",
      "critic",
      "ghostwriter",
      "handbook",
      "manifesto",
      "novelist",
      "reviewer",
      "subtitles",
      "supplement",
      "tabloid",
    ],
    title: "Dear …, writing",
    passage:
      "When you're a freelance writer, there are many varied opportunities open to you. You may be working on that great work of fiction and know that within a couple of years you'll be regarded as a hugely successful (1) ___, but until then there are bills to be paid. The Sunday colour (2) ___ are filled with feature articles. They all have to be written, and they're often written by freelancers. Offer your services. Know two languages? Consider doing the (3) ___ for foreign films and TV programmes. They're usually commissioned on a film-by-film basis. Enjoy politics? Offer to help a political party to produce its next (4) ___ – for a small fee, of course. Like technology? Someone has to write the instructions or (5) ___ that comes with every piece of equipment we buy. It could be you! Set yourself up as a gossip (6) ___, film (7) ___ or book (8) ___ for a small local newspaper. Once you've got some pieces behind you, you can move on to a bigger paper, or even a national (9) ___. And when you've made a few contacts and had a few things published, there's a fair amount of work out there for (10) ___ – people who write celebrities' autobiographies for them.",
    items: [
      { prompt: "1", answers: ["novelist"] },
      { prompt: "2", answers: ["supplements"] },
      { prompt: "3", answers: ["subtitles"] },
      { prompt: "4", answers: ["manifesto"] },
      { prompt: "5", answers: ["handbook"] },
      { prompt: "6", answers: ["columnist"] },
      { prompt: "7", answers: ["critic"] },
      { prompt: "8", answers: ["reviewer"] },
      { prompt: "9", answers: ["tabloid"] },
      { prompt: "10", answers: ["ghostwriters"] },
    ],
  },
  {
    letter: "E",
    instruction: "Write a phrasal verb from the box in the correct form in each gap.",
    bank: [
      "blurt out",
      "dry up",
      "get across",
      "pass on",
      "shout down",
      "speak out",
      "talk over",
      "talk round",
    ],
    items: [
      {
        prompt: "Could you ___ the message to Darren when you see him, please?",
        answers: ["pass on"],
      },
      {
        prompt:
          "I knew it was supposed to be a secret but I just ___ it ___ before I could stop myself!",
        answers: ["blurted", "out"],
        blanks: 2,
      },
      {
        prompt:
          "Rudy was really opposed to the idea at the start, but we managed to ___ him ___ in the end.",
        answers: ["talk", "round"],
        blanks: 2,
      },
      {
        prompt:
          "I've tried to explain to Sean how I feel several times, but I just can't seem to ___ my point of view ___.",
        answers: ["get", "across"],
        blanks: 2,
      },
      {
        prompt:
          "Dave and I ___ the whole thing ___ last night and we've agreed to have separate holidays this year.",
        answers: ["talked", "over"],
        blanks: 2,
      },
      {
        prompt:
          "All of us who oppose this new road need to ___ against it as loudly and clearly as we can.",
        answers: ["speak out"],
      },
      {
        prompt: "The Minister was ___ by protestors angry at the government's proposals.",
        answers: ["shouted down"],
      },
      {
        prompt: "My speech is okay but I just hope I don't ___ as soon as I get to the podium.",
        answers: ["dry up"],
      },
    ],
  },
  {
    letter: "F",
    instruction: "Write one word in each gap.",
    items: [
      {
        prompt: "No one's supposed to know yet, so don't ___ on, whatever you do!",
        answers: ["let"],
      },
      {
        prompt: "The magazine ___ out every Friday.",
        answers: ["comes"],
      },
      {
        prompt: "News ___ around very fast in this town!",
        answers: ["gets"],
      },
      {
        prompt:
          "I couldn't believe it when Jake ___ out with the news that he was going to move to Australia.",
        answers: ["came"],
      },
      {
        prompt:
          "You'll need to ___ your views across extremely diplomatically otherwise some people might take offence.",
        answers: ["put"],
      },
      {
        prompt: "We've ___ down our beliefs and policies very clearly in our latest manifesto.",
        answers: ["set"],
      },
      {
        prompt: "Everyone except Meg ___ on immediately that I was only joking.",
        answers: ["caught"],
      },
      {
        prompt:
          "I've been trying to explain the situation to Ben for weeks but I just don't seem to be able to ___ through to him.",
        answers: ["get"],
      },
    ],
  },
  {
    letter: "G",
    type: "tick",
    instruction:
      "Phrasal verbs with *down*, such as *shout down*, are sometimes connected to the idea of 'defeating someone or being defeated'. Tick the phrasal verbs which are also connected to a similar idea.",
    items: [
      {
        prompt: "Rose backed down when she realised she was wrong.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt: "With my arthritis, it's actually quite difficult to bend down.",
        answers: [""],
        tick: false,
      },
      {
        prompt: "I almost broke down in tears when I heard the news.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt: "If the vote goes the wrong way, it could bring down the government.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt: "The council's planning to clamp down on youths drinking in the streets.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt:
          "The Minister was forced to climb down in the face of so much evidence against his position.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt: "The government's planning to crack down on anti-social behaviour.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt: "I was in such a hurry, I just gobbled down my breakfast and left.",
        answers: [""],
        tick: false,
      },
      {
        prompt: "Both Jo and I went down with food poisoning on the first day of the holiday.",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
      {
        prompt: "I'll just jot a few notes down while we talk.",
        answers: [""],
        tick: false,
      },
      {
        prompt: "Gareth really let me down when he told Andrea what I'd told him in confidence.",
        answers: [""],
        tick: false,
      },
      {
        prompt: "Dave didn't want to get married at first, but I've managed to wear him down!",
        answers: ["✓", "✔", "tick", "yes"],
        tick: true,
      },
    ],
  },
  {
    letter: "H",
    instruction: "Write one word in each gap.",
    items: [
      {
        prompt:
          "Obviously it goes ___ saying that I don't want you to tell anyone else about this.",
        answers: ["without"],
      },
      {
        prompt:
          "Reading ___ the lines, it seems that the government's considering tightening media regulations.",
        answers: ["between"],
      },
      {
        prompt:
          "I'm afraid that book's ___ of print, but I'll see if we can find a second-hand copy for you somewhere.",
        answers: ["out"],
      },
      {
        prompt:
          "I followed your instructions ___ the letter but I still couldn't get the printer to work properly.",
        answers: ["to"],
      },
      {
        prompt:
          "Getting Elaine to edit your article is just asking ___ trouble; you know how pedantic and opinionated she is!",
        answers: ["for"],
      },
      {
        prompt:
          "___ answer to your question, no, I have never had any business dealings with Mr Partridge.",
        answers: ["In"],
      },
      {
        prompt:
          "Even if you've got a great idea for a novel, it's incredibly hard putting pen ___ paper for the first time.",
        answers: ["to"],
      },
      {
        prompt: "Put your ideas down ___ paper and we'll discuss them at the next meeting.",
        answers: ["on"],
      },
      {
        prompt: "You've had some good news, haven't you? It's written all ___ your face!",
        answers: ["over"],
      },
    ],
  },
  {
    letter: "I",
    type: "transform",
    instruction:
      "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. You must use between three and eight words, including the word given.",
    items: [
      {
        prompt:
          "The adverts look exactly the same as the articles in this magazine.\ndifference\nIt's impossible ___ the adverts in this magazine.",
        answers: [
          "to tell the difference between the articles and",
          "to tell the difference between the articles &",
        ],
      },
      {
        prompt:
          "I assume you've checked your facts carefully.\nread\nI ___ you've checked your facts carefully.",
        answers: ["take it as read that", "take it as read"],
      },
      {
        prompt:
          "You've got to persuade the editor not to publish that story.\nout\nYou've got to ___ that story.",
        answers: ["talk the editor out of publishing", "talk him out of publishing"],
      },
      {
        prompt:
          "Terry and I started arguing about the situation in the Middle East.\ninto\nI ___ about the situation in the Middle East.",
        answers: ["got into an argument with Terry", "got into an argument with him"],
      },
      {
        prompt:
          "I'm sure we'll be able to agree on this matter.\nunderstanding\nI'm sure we'll be able to ___ on this matter.",
        answers: [
          "come to an understanding",
          "reach an understanding",
          "come to / reach an understanding",
        ],
      },
      {
        prompt:
          "I'd discuss this with Phil before making a final decision.\ndiscussion\nI'd ___ before making a final decision.",
        answers: [
          "have a discussion with Phil about this",
          "have a discussion about this with Phil",
        ],
      },
    ],
  },
  {
    letter: "J",
    instruction: "For each question, write one word which can be used in all three sentences.",
    items: [
      {
        prompt:
          "All of your managers seem to ___ very highly of you. / There were no problems to ___ of with the printing. / As an investigative journalist, I'm a bit of a crusader, so to ___.",
        answers: ["speak"],
      },
      {
        prompt:
          "Do please spread the ___ about my new website. / I think you should have a ___ with Sue about this. / I knew from the ___ go this book would be difficult to write.",
        answers: ["word"],
      },
      {
        prompt:
          "Helen and I are barely on ___ terms these days. / Generally ___, we liked your screenplay very much. / Well, ___ as someone who's in the public eye constantly, I must say I do value my privacy.",
        answers: ["speaking"],
      },
      {
        prompt:
          "Many politicians will only speak to journalists if their comments are off the ___. / I'd appreciate the chance to set the ___ straight on this matter. / We're trying to compile a ___ of all previous holders of the post.",
        answers: ["record"],
      },
      {
        prompt:
          "When you stop being prime minister, not many people take any ___ of what you think any more. / The library will be closed until further ___. / They contacted me at very short ___ and said I had to go to South America to report on the elections there.",
        answers: ["notice"],
      },
      {
        prompt:
          "No politician ever tells the complete truth in my ___. / Don't break any rules – just do it by the ___. / I always know what Fred's thinking – I can read him like a ___.",
        answers: ["book"],
      },
      {
        prompt:
          "Mr Davis has so far refused to ___ the charges that have been levelled against him. / When you're self-employed, you don't have to ___ to anyone but yourself. / We believe this new radio show will ___ the needs of all those who wish to take part in current affairs discussions in the afternoon.",
        answers: ["answer"],
      },
    ],
  },
  {
    letter: "K",
    instruction:
      "Each of the words in bold is in the wrong sentence. Write the correct words on the line.",
    items: [
      {
        prompt: "Don't tell Irene any of your secrets. She's got a very big **grapevine**!",
        answers: ["mouth"],
      },
      {
        prompt: "Keep me **clean** about any developments.",
        answers: ["posted"],
      },
      {
        prompt: "Billy, stop telling **drift** about your sister.",
        answers: ["tales"],
      },
      {
        prompt:
          "The Minister's disappearance speaks **cards** about his involvement in the corruption scandal.",
        answers: ["volumes"],
      },
      {
        prompt: "I heard through the **tales** that you and Rick are thinking of splitting up.",
        answers: ["grapevine"],
      },
      {
        prompt: "Get it off your **word** and tell me exactly what's wrong.",
        answers: ["chest"],
      },
      {
        prompt:
          "You should just put your **hat** on the table and tell them you're leaving unless they give you a pay rise.",
        answers: ["cards"],
      },
      {
        prompt: "Keep it under your **stick**, but Julie's going to have a baby.",
        answers: ["hat"],
      },
      {
        prompt:
          "I wasn't sure whether to tell you, but then I thought it was best to come **posted** about it myself before you found out from someone else.",
        answers: ["clean"],
      },
      {
        prompt: "I give you my **mouth** that I won't tell anybody.",
        answers: ["word"],
      },
      {
        prompt: "If I catch your **volumes**, you're saying you're leaving me. Is that right?",
        answers: ["drift"],
      },
      {
        prompt:
          "Eddie thought I was a football fan – he must have got completely the wrong end of the **chest**.",
        answers: ["stick"],
      },
    ],
  },
  {
    letter: "L",
    instruction: "Complete the sentences by changing the form of the word in capitals.",
    items: [
      {
        prompt:
          "She stood there completely ___, so I had no idea at all what she was thinking. (**EXPRESS**)",
        answers: ["expressionless"],
      },
      {
        prompt: "Film studios spend millions of dollars on ___ for new movies. (**PUBLIC**)",
        answers: ["publicity"],
      },
      {
        prompt: "That news conference was ___ boring! (**SPEAK**)",
        answers: ["unspeakably"],
      },
      {
        prompt: "I'm not very keen on the ___ of this dictionary definition. (**WORD**)",
        answers: ["wording"],
      },
      {
        prompt: "The problem with Michael is that he's just so ___ – he never shuts up! (**TALK**)",
        answers: ["talkative"],
      },
      {
        prompt:
          "I don't think you should have any ___ marks in your PhD dissertation. (**EXCLAIM**)",
        answers: ["exclamation"],
      },
      {
        prompt: "Any actor who becomes known for one role is in danger of becoming ___. (**TYPE**)",
        answers: ["typecast"],
      },
      {
        prompt: "Advertising is particularly effective on people who are highly ___. (**SUGGEST**)",
        answers: ["suggestible"],
      },
      {
        prompt: "There are so many swear words in this article that I think it's ___. (**PRINT**)",
        answers: ["unprintable"],
      },
      {
        prompt: "Rose was extremely ___ that we rewrite the introduction. (**INSIST**)",
        answers: ["insistent"],
      },
    ],
  },
  {
    letter: "M",
    type: "tick",
    instruction:
      "The prefix *over-*, as in *overstate*, is used with many nouns, adjectives and verbs to suggest the idea of 'too much'. Which of these words can take *over-* to mean 'too much'?",
    items: [
      { prompt: "act", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "book", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "cook", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "crowded", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "do", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "dressed", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "excited", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "grown", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "heat", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "priced", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "protective", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "rate", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "react", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "read", answers: [""], tick: false },
      { prompt: "spend", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "step", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "stretched", answers: ["✓", "✔", "tick", "yes"], tick: true },
      { prompt: "surprised", answers: [""], tick: false },
      { prompt: "try", answers: [""], tick: false },
      { prompt: "weight", answers: ["✓", "✔", "tick", "yes"], tick: true },
    ],
  },
  {
    letter: "N",
    instruction: "Complete the sentences using words with *over-* in exercise M.",
    items: [
      {
        prompt:
          "The rice and sauce were okay, but I thought the chicken was a little ___ and tough.",
        answers: ["overcooked", "overdone"],
      },
      {
        prompt: "Everyone else was in jeans and T-shirts – I felt completely ___.",
        answers: ["overdressed"],
      },
      {
        prompt: "I've ___ this month and haven't got any money left!",
        answers: ["overspent"],
      },
      {
        prompt: "Calm down! You're getting ___!",
        answers: ["overexcited"],
      },
      {
        prompt: "You've really ___ the mark this time. How could you be so thoughtless?",
        answers: ["overstepped"],
      },
      {
        prompt:
          "The house is in good condition, but the garden is completely ___ and needs a lot of work.",
        answers: ["overgrown"],
      },
      {
        prompt: "The doctor said I was ___ so she's put me on a diet.",
        answers: ["overweight"],
      },
      {
        prompt: "It's a nice vase, but I think it's a bit ___. Let's find something cheaper.",
        answers: ["overpriced"],
      },
    ],
  },
  {
    letter: "O",
    instruction:
      "Use the word given in capitals at the end of the line to form a word that fits in the space in the same line.",
    passage:
      "The (1 SAY) ___ 'never judge a book by its cover' could not be more true for Ridiculous Rules by Marjorie Allen. The cover is completely blank, whereas the book is crammed full of wonderful examples and anecdotes. Allen is an (2 SPEAK) ___ critic of much of what is taught to native and non-native speakers of English, and has issued a (3 DECLARE) ___ of war against textbooks and style books which tell lies. Take the ridiculous and (4 MEAN) ___ rule of never ending a sentence with a preposition. The lovely – if famous – story goes, that Winston Churchill, well known for his numerous (5 WRITE) ___ as well as for being British Prime Minister during the Second World War, received a manuscript back from an ignorant (6 EDIT) ___, who had told him rather rudely that he had to (7 PHRASE) ___ a sentence which ended with a preposition. Churchill responded by making the simple yet forceful (8 STATE) ___ in the margin: 'This is an impertinence up with which I will not put.' – the (9 IMPLY) ___ being that not to end a sentence with a preposition often sounds ridiculous in English. Sadly, Allen informs us that the story is probably mere (10 HEAR) ___, and that Churchill may have actually only written 'rubbish!' in the margin.",
    items: [
      { prompt: "1", answers: ["saying"] },
      { prompt: "2", answers: ["outspoken"] },
      { prompt: "3", answers: ["declaration"] },
      { prompt: "4", answers: ["meaningless"] },
      { prompt: "5", answers: ["writings"] },
      { prompt: "6", answers: ["editor"] },
      { prompt: "7", answers: ["rephrase"] },
      { prompt: "8", answers: ["statement"] },
      { prompt: "9", answers: ["implication"] },
      { prompt: "10", answers: ["hearsay"] },
    ],
  },
];

const categoryHeadings: Record<string, string> = {
  A: "Topic vocabulary: Communication",
  C: "Topic vocabulary: The media",
  E: "Phrasal verbs",
  H: "Phrases, patterns and collocations",
  K: "Idioms",
  L: "Word formation",
};

const normalise = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/\s+/g, " ")
    .replace(/[.!?]+$/, "")
    .replace(/^\(+|\)+$/g, "");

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
    return item.answers.some((answer) => normalise(answer) === normalise(value));
  }
  return item.answers.some((answer) => answersMatch(answer, value));
}

export function Unit10Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!confirm("Reset Unit 10 answers?")) return;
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
    <article id="c1-u10-practice" className="c1-u2-practice c1-u3-practice">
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
            {exercise.type === "circle" ? (
              <PassageCircle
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
            ) : exercise.passage ? (
              <PassageGaps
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
                      {item.bankBefore && (
                        <ul className="c1-u2-bank">
                          {item.bankBefore.map((word) => (
                            <li key={word}>{word}</li>
                          ))}
                        </ul>
                      )}
                      {exercise.type === "tick" ? (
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
  const splitter = letter === "O" ? /(\(\d+ [A-Z]+\) ___)/ : /(\(\d+\) ___)/;
  return (
    <div className="c1-u2-passage">
      {(exercise.passage ?? "").split(splitter).map((part, index) => {
        const match =
          letter === "O" ? part.match(/^\((\d+) ([A-Z]+)\) ___$/) : part.match(/^\((\d+)\) ___$/);
        if (!match) return <span key={index}>{formatPrompt(part)}</span>;
        const itemIndex = Number(match[1]) - 1;
        const item = exercise.items[itemIndex];
        const id = `${letter}-${itemIndex}`;
        const value = saved[id] ?? "";
        const correct = isCorrect(item, value);
        const cue = letter === "O" ? match[2] : undefined;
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
            {checked && (
              <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
            )}
            {revealed && <span className="d1-workbook-solution">{item.answers.join(" / ")}</span>}
          </span>
        );
      })}
    </div>
  );
}

function PassageCircle({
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
    <div className="c1-u2-passage" style={{ whiteSpace: "pre-wrap" }}>
      {(exercise.passage ?? "").split(/(\(\d+\) ___)/).map((part, index) => {
        const match = part.match(/^\((\d+)\) ___$/);
        if (!match) return <span key={index}>{formatPrompt(part)}</span>;
        const itemIndex = Number(match[1]) - 1;
        const item = exercise.items[itemIndex];
        const id = `${exercise.letter}-${itemIndex}`;
        const value = saved[id] ?? "";
        const correct = isCorrect(item, value);
        const result = checked
          ? correct
            ? "correct"
            : value
              ? "incorrect"
              : "unanswered"
          : undefined;
        return (
          <span className="c1-u2-passage-gap c1-inline-choice" key={index}>
            <span
              className="c1-inline-options"
              role="radiogroup"
              aria-label={`Exercise ${exercise.letter}, item ${itemIndex + 1}`}
              data-result={result}
            >
              {item.choices?.map((choice, choiceIndex) => {
                const selected = normalise(value) === normalise(choice);
                return (
                  <label className="d1-word-choice" key={choice}>
                    {choiceIndex > 0 && <span aria-hidden="true"> / </span>}
                    <input
                      type="radio"
                      name={id}
                      value={choice}
                      checked={selected}
                      onChange={() => save(id, choice)}
                    />
                    <span data-result={selected ? result : undefined}>{choice}</span>
                  </label>
                );
              })}
            </span>
            {checked && <AnswerFeedback result={result} />}
            {revealed && <span className="d1-workbook-solution">Answer: {item.answers[0]}</span>}
          </span>
        );
      })}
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
