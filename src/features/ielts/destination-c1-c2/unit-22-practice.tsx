"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnswerFeedback } from "../destination/workbook-exercise";
import { PairBankExercise } from "./pair-bank-exercise";
import "./course.css";

const storeKey = "destination-c1-c2:unit-22";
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

const tickAnswers = ["✓", "✔", "tick", "yes"] as const;
const crossAnswers = ["✗", "✕", "x", "cross", "no"] as const;

type Item = {
  prompt: string;
  answers: string[];
  choices?: string[];
  both?: boolean;
  blanks?: number;
  bankBefore?: string[];
  pairBank?: string[];
  tick?: boolean;
  mark?: "tick" | "cross";
};
type ExerciseData = {
  letter: string;
  instruction: string;
  passage?: string;
  title?: string;
  type?: "input" | "choice" | "circle" | "tick" | "tick-rewrite" | "tick-cross" | "pair";
  items: Item[];
  bank?: string[];
};

const artsPairBanks = {
  book: ["bestseller", "paperback"],
  song: ["lines", "lyrics"],
  music: ["recital", "score"],
  show: ["retrospective", "curator"],
  value: ["worthless", "priceless"],
  work: ["jobs", "works"],
} as const;

const idiomBank = [
  "edge",
  "fuel",
  "heel",
  "line",
  "par",
  "pride",
  "show",
  "sight",
  "top",
  "whistle",
  "word",
  "world",
];

const exercises: ExerciseData[] = [
  {
    letter: "A",
    type: "circle",
    instruction: "Circle the correct word. If both are correct, circle both.",
    items: [
      {
        prompt:
          "The procedure's good, but I think we can better / streamline it further to make it more efficient.",
        answers: ["streamline"],
        choices: ["better", "streamline"],
      },
      {
        prompt:
          "The shell of the building has been completely renovated / refurbished and the interior decorators will be starting inside next week.",
        answers: ["renovated"],
        choices: ["renovated", "refurbished"],
      },
      {
        prompt:
          "The Minister's inflammatory comments are just exacerbating / aggravating an already difficult situation. He should think before he opens his mouth next time.",
        answers: ["exacerbating", "aggravating"],
        choices: ["exacerbating", "aggravating"],
        both: true,
      },
      {
        prompt:
          "The inspectors are going to be evaluating / valuing the performance of every teacher.",
        answers: ["evaluating"],
        choices: ["evaluating", "valuing"],
      },
      {
        prompt:
          "In Berkshire, a lorry carrying chemicals has crashed into a river and has decayed / contaminated the local water supply.",
        answers: ["contaminated"],
        choices: ["decayed", "contaminated"],
      },
      {
        prompt:
          "I set the school record for the 100m over eight years ago and it's never been strengthened / bettered to this day.",
        answers: ["bettered"],
        choices: ["strengthened", "bettered"],
      },
      {
        prompt: "This new browser should enhance / reinforce everyone's experience online.",
        answers: ["enhance"],
        choices: ["enhance", "reinforce"],
      },
      {
        prompt:
          "The number of school-leavers going on to university has declined / devastated since the government introduced tuition fees.",
        answers: ["declined"],
        choices: ["declined", "devastated"],
      },
      {
        prompt: "We must never let inflation surpass / outclass the three per cent mark again.",
        answers: ["surpass"],
        choices: ["surpass", "outclass"],
      },
      {
        prompt: "This accident has wrecked / worsened Dagli's chances of competing in the final.",
        answers: ["wrecked", "worsened"],
        choices: ["wrecked", "worsened"],
        both: true,
      },
      {
        prompt:
          "Pop songs have cheapened / worsened the word 'love' so that it's meaningless nowadays.",
        answers: ["cheapened"],
        choices: ["cheapened", "worsened"],
      },
      {
        prompt:
          "The rock festival was fun, but it was marred by the organisation, which was a chaos / shambles.",
        answers: ["shambles"],
        choices: ["chaos", "shambles"],
      },
      {
        prompt:
          "The face in the picture is angelic, except for that tiny blemish / flaw just below the eye – can you see it? – that seems to be some kind of scar or birthmark.",
        answers: ["blemish"],
        choices: ["blemish", "flaw"],
      },
    ],
  },
  {
    letter: "B",
    type: "circle",
    instruction: "Circle the word which best matches each statement.",
    items: [
      {
        prompt: "'I've never seen a more beautiful diamond!' exquisite / sound",
        answers: ["exquisite"],
        choices: ["exquisite", "sound"],
      },
      {
        prompt: "'His honesty is the only feature about him that's positive.' redeeming / ultimate",
        answers: ["redeeming"],
        choices: ["redeeming", "ultimate"],
      },
      {
        prompt: "'These metal railings are really old and brown.' stale / rusty",
        answers: ["rusty"],
        choices: ["stale", "rusty"],
      },
      {
        prompt: "'It's just not good enough.' invaluable / inadequate",
        answers: ["inadequate"],
        choices: ["invaluable", "inadequate"],
      },
      {
        prompt: "'The workmanship on this cabinet isn't very good.' detrimental / shoddy",
        answers: ["shoddy"],
        choices: ["detrimental", "shoddy"],
      },
      {
        prompt: "'This CD-ROM drive isn't working properly.' defective / detrimental",
        answers: ["defective"],
        choices: ["defective", "detrimental"],
      },
      {
        prompt: "'This apple's completely black.' rotten / stale",
        answers: ["rotten"],
        choices: ["rotten", "stale"],
      },
      {
        prompt: "'This was the most important reason for us.' optimum / prime",
        answers: ["prime"],
        choices: ["optimum", "prime"],
      },
      {
        prompt: "'The job couldn't have been done without your help.' exquisite / invaluable",
        answers: ["invaluable"],
        choices: ["exquisite", "invaluable"],
      },
      {
        prompt: "'The price seems reasonable to me. I'll take it.' ultimate / satisfactory",
        answers: ["satisfactory"],
        choices: ["ultimate", "satisfactory"],
      },
      {
        prompt: "'This bread's not very fresh.' rotten / stale",
        answers: ["stale"],
        choices: ["rotten", "stale"],
      },
      {
        prompt:
          "'I think the government's measures are going to do quite a lot of damage.' detrimental / defective",
        answers: ["detrimental"],
        choices: ["detrimental", "defective"],
      },
      {
        prompt: "'It's the most exciting experience you'll ever have!' ultimate / optimum",
        answers: ["ultimate"],
        choices: ["ultimate", "optimum"],
      },
      {
        prompt: "'I think it was a sensible decision.' prime / sound",
        answers: ["sound"],
        choices: ["prime", "sound"],
      },
      {
        prompt: "'This is exactly what I need.' ideal / prime",
        answers: ["ideal"],
        choices: ["ideal", "prime"],
      },
      {
        prompt: "'Excellent work. Well done!' satisfactory / first-rate",
        answers: ["first-rate"],
        choices: ["satisfactory", "first-rate"],
      },
      {
        prompt: "'Four is the right number of people for this project.' ultimate / optimum",
        answers: ["optimum"],
        choices: ["ultimate", "optimum"],
      },
    ],
  },
  {
    letter: "C",
    type: "pair",
    instruction: "Write a word from the boxes in each gap.",
    items: [
      {
        prompt:
          "I haven't read Susan Bashworth's latest yet but I've heard it's very good. It became a ___ within weeks of being published.",
        answers: ["bestseller"],
        pairBank: [...artsPairBanks.book],
      },
      {
        prompt: "I'm actually waiting for it to come out in ___ before I get it.",
        answers: ["paperback"],
        pairBank: [...artsPairBanks.book],
      },
      {
        prompt: "I've learnt all my ___ for the play, which was easy.",
        answers: ["lines"],
        pairBank: [...artsPairBanks.song],
      },
      {
        prompt: "We have to sing a song at the end and I'm just no good at remembering ___.",
        answers: ["lyrics"],
        pairBank: [...artsPairBanks.song],
      },
      {
        prompt:
          "The school orchestra's giving a ___ tonight which sounds quite interesting. They've got a guest conductor who's quite famous.",
        answers: ["recital"],
        pairBank: [...artsPairBanks.music],
      },
      {
        prompt: "Apparently, he's written the ___ for a number of movies.",
        answers: ["score"],
        pairBank: [...artsPairBanks.music],
      },
      {
        prompt:
          "We went to that ___ of Lewis' paintings at the Granchester Museum last week. It was very good.",
        answers: ["retrospective"],
        pairBank: [...artsPairBanks.show],
      },
      {
        prompt:
          "We got chatting to the ___, who told us a very interesting story about one picture ...",
        answers: ["curator"],
        pairBank: [...artsPairBanks.show],
      },
      {
        prompt:
          "He told us that someone had found it in their attic, thought it was ___ and so gave it to a neighbour.",
        answers: ["worthless"],
        pairBank: [...artsPairBanks.value],
      },
      {
        prompt: "In fact, it turned out to be ___!",
        answers: ["priceless"],
        pairBank: [...artsPairBanks.value],
      },
      {
        prompt: "One of the ___ I'd love to do is restoring damaged or faded works of art.",
        answers: ["jobs"],
        pairBank: [...artsPairBanks.work],
      },
      {
        prompt:
          "It must be really satisfying seeing an old painting come to life again when restoring damaged or faded ___ of art.",
        answers: ["works"],
        pairBank: [...artsPairBanks.work],
      },
    ],
  },
  {
    letter: "D",
    instruction:
      "Complete using the words in the box in the correct form. There is one word you will not need.",
    bank: [
      "abstract",
      "auction",
      "audition",
      "fine",
      "installation",
      "item",
      "masterpiece",
      "period",
      "sketch",
    ],
    title: "An alternative to galleries",
    passage:
      "When most of us think of works of art, we tend to think of pieces in galleries, whether they be famous (1) ___ (such as da Vinci's Mona Lisa) hanging on the wall, or bizarre (2) ___ (such as a pile of bricks with a red shoe on top). Certainly, galleries are one of the main ways in which people can view art. Another way is to go to a/an (3) ___. You don't have to be rich to attend (entrance is usually free), although if you're going to bid for a Van Gogh, you'd better take your bank details with you. They're actually a great way to learn about art, because the catalogue gives detailed information about each piece, and there's often more variety than in a gallery. On any one day, there may be (4) ___ in pencil (artists generally do these before painting the actual picture), (5) ___ art (which includes sculptures and ceramics as well as paintings), collector's (6) ___ (anything from broomsticks to postcards), (7) ___ paintings (the catalogue will help you work out what the artist was trying to express) and even (8) ___ furniture.",
    items: [
      { prompt: "1", answers: ["masterpieces"] },
      { prompt: "2", answers: ["installations"] },
      { prompt: "3", answers: ["auction"] },
      { prompt: "4", answers: ["sketches"] },
      { prompt: "5", answers: ["fine"] },
      { prompt: "6", answers: ["items"] },
      { prompt: "7", answers: ["abstract"] },
      { prompt: "8", answers: ["period"] },
    ],
  },
  {
    letter: "E",
    instruction:
      "Write one word in each gap so the second sentence has a similar meaning to the first sentence.",
    items: [
      {
        prompt:
          "You'll have to improve your general knowledge before you go on that quiz show.\n→\nYou'll have to ___ up on your general knowledge before you go on that quiz show.",
        answers: ["brush"],
      },
      {
        prompt:
          "The car was so badly damaged it had to be destroyed.\n→\nThe car was so badly damaged it had to be ___ off.",
        answers: ["written"],
      },
      {
        prompt:
          "One of the poems is particularly noteworthy due to its interesting use of imagery.\n→\nOne of the poems particularly ___ out due to its interesting use of imagery.",
        answers: ["stands"],
      },
      {
        prompt:
          "If attendance doesn't improve soon, the play will probably have to close.\n→\nIf attendance doesn't ___ up soon, the play will probably have to close.",
        answers: ["pick"],
      },
      {
        prompt:
          "I've heard a new gallery has opened in St Ives, so I'm going to see what it's like.\n→\nI've heard a new gallery has opened in St Ives, so I'm going to ___ it out.",
        answers: ["check"],
      },
      {
        prompt:
          "Susan only just passed her history of art course.\n→\nSusan ___ through her history of art course.",
        answers: ["scraped"],
      },
      {
        prompt:
          "The photo's got a couple of marks on it, so I'll scan it and make it look better with some software I've got.\n→\nThe photo's got a couple of marks on it, so I'll scan it and ___ it up with some software I've got.",
        answers: ["touch"],
      },
      {
        prompt:
          "On the show today, we're going to completely change the look of the Simpsons' spare bedroom.\n→\nOn the show today, we're going to completely ___ over the Simpsons' spare bedroom.",
        answers: ["make"],
      },
    ],
  },
  {
    letter: "F",
    type: "tick-rewrite",
    instruction:
      "If a word is in the wrong sentence, write the correct word on the line. If it is correct, put a tick.",
    items: [
      {
        prompt:
          "The party was a bit boring to start with but everyone **livened** up when Rod got out his guitar.",
        answers: [...tickAnswers],
      },
      {
        prompt:
          "I'm not very pleased with this drawing actually as I think I've **papered** up the perspective a little.",
        answers: ["messed"],
      },
      {
        prompt:
          "I've only **wasted** this up for now – I won't be able to fix it properly until we get home.",
        answers: ["patched"],
      },
      {
        prompt:
          "Julie and Simone have **messed** over their differences while they get their business set up, but I'm sure they'll start arguing again pretty soon.",
        answers: ["papered"],
      },
      {
        prompt:
          "The Prime Minister responded that it was the previous administration which had **patched** the film industry down.",
        answers: ["run"],
      },
      {
        prompt:
          "Luckily, the weather **brightened** up in the afternoon so we were able to hold the reception outside after all.",
        answers: [...tickAnswers],
      },
      {
        prompt: "As kids, we always **ran** ourselves up when our grandparents came to visit.",
        answers: ["smartened"],
      },
      {
        prompt:
          "The holiday at the health farm was awful. They only gave us a few vegetables every evening – I almost **smartened** away!",
        answers: ["wasted"],
      },
    ],
  },
  {
    letter: "G",
    type: "circle",
    instruction: "Circle the correct word.",
    items: [
      {
        prompt: "I want this mess cleared up right now. Did I make / do myself clear?",
        answers: ["make"],
        choices: ["make", "do"],
      },
      {
        prompt: "It's nice / good and warm in here.",
        answers: ["nice"],
        choices: ["nice", "good"],
      },
      {
        prompt:
          "Off the top of my brain / head, I'd say this diamond's worth at least a million euros.",
        answers: ["head"],
        choices: ["brain", "head"],
      },
      {
        prompt: "You're cutting it fine / well. The meeting starts in about two minutes.",
        answers: ["fine"],
        choices: ["fine", "well"],
      },
      {
        prompt:
          "To the top / best of my knowledge, there aren't any Picassos on the market at the moment.",
        answers: ["best"],
        choices: ["top", "best"],
      },
      {
        prompt:
          "That Ferrari Craig's just bought is brand / model new. It must have cost him a fortune!",
        answers: ["brand"],
        choices: ["brand", "model"],
      },
      {
        prompt:
          "Lee's his own worst friend / enemy. He complains he hasn't sold any of his paintings, but he won't show them to anyone.",
        answers: ["enemy"],
        choices: ["friend", "enemy"],
      },
      {
        prompt:
          "There's been bad blood / mood between them ever since Trevor accused Charlton of sabotaging his opening night.",
        answers: ["blood"],
        choices: ["blood", "mood"],
      },
      {
        prompt:
          "That's the last time I lie to a client for Mrs Richards. I'm not going to do her dirty job / work for her any more.",
        answers: ["work"],
        choices: ["job", "work"],
      },
      {
        prompt: "My mum's got organising her Christmas card list round / down to a fine art.",
        answers: ["down"],
        choices: ["round", "down"],
      },
    ],
  },
  {
    letter: "H",
    instruction: "For each question, write one word which can be used in all three sentences.",
    items: [
      {
        prompt:
          "The caterers didn't turn up and the guest of honour was late so we had to make the ___ of a rather disastrous situation.\nI know you're not very keen on art, but just do your ___ in the exam.\nI didn't get the job in the end, but it's probably for the ___.",
        answers: ["best"],
      },
      {
        prompt:
          "I'm afraid we're ___ out of that CD.\nAs soon as I get out of prison, I'm determined to make a ___ start.\nAnd now, ___ from their blockbuster tour of the USA, here's ... The Goldsmiths!",
        answers: ["fresh"],
      },
      {
        prompt:
          "She wants to make a ___ break and leave the publishing industry completely.\nThe doctors have given me a completely ___ bill of health.\nThis term, you all start again with a ___ sheet, so I won't hold anything you did wrong last term against you.",
        answers: ["clean"],
      },
      {
        prompt:
          "Is long hair back in ___?\nI actually don't know much about that ___ of architecture.\nIf I was a rock star, I'd make sure I was treated with ___ wherever I went.",
        answers: ["style"],
      },
      {
        prompt:
          "I bumped into an ___ flame of mine in Woolworth's this morning.\nDave's an ___ hand when it comes to doing the carnival disco – he's been doing it for years.\nI'm afraid we're going to have to consider putting Mum in an ___ people's home.",
        answers: ["old"],
      },
      {
        prompt:
          "They think I'm stupid but I'm not going to let them get the ___ of me.\nWe could stay at a hotel near the festival or, ___ yet, camp in the grounds.\nYes, I'm certainly all the ___ for two weeks in the sun.",
        answers: ["better"],
      },
    ],
  },
  {
    letter: "I",
    instruction: "Write one word in each gap.",
    title: "Contemporary Art",
    passage:
      "There is a widely held view that artistic standards have got (1) ___ over the last 100 years or so and that contemporary art is (2) ___ a bad way, the cliched response being 'my three-year-old child could have done better than that'. Yet many pieces sell for millions of dollars within the art world. How can we get to the (3) ___ of this seeming contradiction? Those new (4) ___ contemporary art should be forgiven for this kind of response, but it is largely a matter of their ignorance rather than the reality. What needs to be (5) ___ clear is that contemporary art is at the cutting edge; painting a lifelike picture of a racehorse is no longer an option for an artist attempting to break new ground. Were contemporary artists to produce pictures like this, we would actually have the (6) ___ of all worlds – a stagnant and backward-looking artistic tradition. Having said that, some contemporary art is of poor (7) ___, but that's true of every art (8) ___ at any point in history. We can only decide that novels are great, for example, by having mediocre or bad novels to compare them to. However, those (9) ___ the top of the contemporary art world are producing innovative and challenging pieces. At (10) ___ best, contemporary art is as exciting and productive as it's possible for art to be. There is, of course, a (11) ___ line between quality contemporary art and pseudo-art. Abstract pictures produced by cats, for example, have no real place in the contemporary art world. They merely relieve the gullible and the ignorant of their money.",
    items: [
      { prompt: "1", answers: ["worse"] },
      { prompt: "2", answers: ["in"] },
      // Key lists bottom/heart; the gap reads "get to the ___ of", which fits bottom.
      { prompt: "3", answers: ["bottom", "heart"] },
      { prompt: "4", answers: ["to"] },
      { prompt: "5", answers: ["made"] },
      { prompt: "6", answers: ["worst"] },
      { prompt: "7", answers: ["quality"] },
      { prompt: "8", answers: ["form"] },
      { prompt: "9", answers: ["at"] },
      { prompt: "10", answers: ["its"] },
      { prompt: "11", answers: ["fine"] },
    ],
  },
  {
    letter: "J",
    type: "pair",
    instruction: "Complete using the words in the box.",
    items: [
      {
        prompt:
          "Soccer Maestro is undoubtedly the last ___ in online football simulation games at the moment.",
        answers: ["word"],
        pairBank: idiomBank,
      },
      {
        prompt:
          "The picture that takes ___ of place on our mantelpiece, though, is the one of our granddaughter graduating.",
        answers: ["pride"],
        pairBank: idiomBank,
      },
      {
        prompt:
          "You're a ___ for sore eyes, Claire! Thank goodness you're here – we desperately need your input.",
        answers: ["sight"],
        pairBank: idiomBank,
      },
      {
        prompt:
          "Jean Paul is clearly a very talented designer. His one Achilles' ___, however, may be his lack of business sense.",
        answers: ["heel"],
        pairBank: idiomBank,
      },
      {
        prompt:
          "The buffet at the party was out of this ___! I've never tasted such exquisite strawberries.",
        answers: ["world"],
        pairBank: idiomBank,
      },
      {
        prompt:
          "Amis' new novel is slightly below ___ for a writer of his stature; I was a little disappointed.",
        answers: ["par"],
        pairBank: idiomBank,
      },
      {
        prompt:
          "All the bands were fantastic, but The Editors and Franz Ferdinand really stole the ___.",
        answers: ["show"],
        pairBank: idiomBank,
      },
      {
        prompt:
          "I'm happy to simplify things for the readers, but I draw the ___ at telling them blatant untruths.",
        answers: ["line"],
        pairBank: idiomBank,
      },
      {
        prompt:
          "I think the media's response has been a little over the ___ – it's only a TV programme, after all.",
        answers: ["top"],
        pairBank: idiomBank,
      },
      {
        prompt:
          "Recent allegations in the press about price-fixing at the auction house have only added ___ to the fire regarding speculation about Dotheby's future.",
        answers: ["fuel"],
        pairBank: idiomBank,
      },
      {
        prompt:
          "I've spent the whole morning vacuuming the inside of the car. It's now clean as a ___.",
        answers: ["whistle"],
        pairBank: idiomBank,
      },
      {
        prompt:
          "The Gordon Gallery clearly has the ___ over other modern art galleries; they have the largest collection, and the largest budget to spend on acquiring new pieces.",
        answers: ["edge"],
        pairBank: idiomBank,
      },
    ],
  },
  {
    letter: "K",
    instruction: "Use the word given in capitals to form a word that fits in the space.",
    items: [
      {
        prompt:
          "Well, she did study ___ at Oxford, so it's hardly surprising she knows Latin and Ancient Greek. (*CLASS*)",
        answers: ["classics"],
      },
      {
        prompt: "The Pet Shop Boys' sound is ___ and unique. (*IMITATE*)",
        answers: ["inimitable"],
      },
      {
        prompt:
          "What this painting says to me is that we live in a world of ___ and despair. (*DESTROY*)",
        answers: ["destruction"],
      },
      {
        prompt:
          "I've got enormous ___ for Ben; he's achieved such a lot in such a short space of time. (*ADMIRE*)",
        answers: ["admiration"],
      },
      {
        prompt:
          "The main reason I believe children shouldn't be exposed to violence on TV is that they're so ___ at that age. (*IMPRESS*)",
        answers: ["impressionable"],
      },
      {
        prompt:
          "I'm a bit of a ___, so I can spend all day agonising over which choice of two words to use. (*PERFECT*)",
        answers: ["perfectionist"],
      },
      {
        prompt:
          "Maybe I am an ___; but what's wrong with wanting every human being to have access to clean drinking water? (*IDEAL*)",
        answers: ["idealist"],
      },
      {
        prompt: "I've read that many performers suffered feelings of ___ as children. (*ADEQUATE*)",
        answers: ["inadequacy"],
      },
      {
        prompt:
          "I don't know how ___ it would be to get some of these old postcards valued. (*WORTH*)",
        answers: ["worthwhile"],
      },
      {
        prompt: "We'll find out how much the jewellery's worth at the ___ next Thursday. (*VALUE*)",
        answers: ["valuation"],
      },
      {
        prompt:
          "Now the government's ___ the papers, we can find out what really happened. (*CLASS*)",
        answers: ["declassified"],
      },
      {
        prompt:
          "Being director of the National Gallery is an ___ responsibility but thankfully I have a number of highly experienced experts to help me. (*AWE*)",
        answers: ["awesome"],
      },
      {
        prompt:
          "With her experience as both an actor and a director, Tabitha is a very ___ successor to Albert Weeks as Chairperson of the National Theatre. (*WORTH*)",
        answers: ["worthy"],
      },
      {
        prompt:
          "There were some very interesting clay ___ dating from the third century BC at the museum. (*ART*)",
        answers: ["artefacts", "artifacts", "artworks"],
      },
      {
        prompt:
          "Stage fright is an understatement! Performing on stage for the first time was the most ___ experience I've ever had. (*TERROR*)",
        answers: ["terrifying"],
      },
      {
        prompt:
          "Don't throw away consumer packaging. Most of it's ___ if you use a little creativity. (*USE*)",
        answers: ["reusable"],
      },
      {
        prompt: "There's a ___ difference between photography and still-life drawing. (*QUALITY*)",
        answers: ["qualitative"],
      },
    ],
  },
  {
    letter: "L",
    instruction: "Use the word given in capitals to form a word that fits in the space.",
    title: "The working world of: Jacob Lawson",
    passage:
      "This week we look at the working life of Jacob Lawson, who buys and sells items on Internet auction sites. In the old days, before the Internet, I had to trawl through hundreds of (1 CLASS) ___ ads each week and go to car boot sales at the weekend. Auction sites like eBay, though, are extremely (2 IMPRESS) ___ and a great (3 IMPROVE) ___. It's just (4 TERROR) ___ what you can do at the click of a button. I love it! I generally buy and sell (5 COLLECT) ___ items. These could be anything – from carriage clocks to knives and forks to plastic (6 ART) ___ flowers. (7 COLLECT) ___ are interested in the strangest things – and there's always money to be made. The best money comes from items that are in very good condition – often because they're (8 USE) ___ and still in their packaging, but there's also a market for things like second-hand pottery or glassware that might have (9 PERFECT) ___. I'm quite successful. One of my (10 STRONG) ___ is that I've got a very good rating on most of these sites – people I've sold to have given me very good reviews, so new customers trust me. I'm also good at spotting what's (11 VALUE) ___ and what's completely (12 WORTH) ___. For example, here's a pair of (13 MATCH) ___ earrings. The description says they're diamond, but if you click on the picture, a trained eye like mine can tell immediately they're (14 IMITATE) ___. Diamond's basically (15 DESTROY) ___, you see, and these have got damage marks on them. So I won't be buying them. Ideally, it's better to actually see the (16 GOOD) ___ you're buying before you purchase them, but these auction sites have pretty good policies if you're not satisfied with your purchase, and I've never had any problems.",
    items: [
      { prompt: "1", answers: ["classified"] },
      { prompt: "2", answers: ["impressive"] },
      { prompt: "3", answers: ["improvement"] },
      { prompt: "4", answers: ["terrific"] },
      { prompt: "5", answers: ["collector's", "collectable"] },
      { prompt: "6", answers: ["artificial"] },
      { prompt: "7", answers: ["Collectors", "collectors"] },
      { prompt: "8", answers: ["unused"] },
      { prompt: "9", answers: ["imperfections"] },
      { prompt: "10", answers: ["strengths"] },
      { prompt: "11", answers: ["valuable"] },
      { prompt: "12", answers: ["worthless"] },
      { prompt: "13", answers: ["matching"] },
      { prompt: "14", answers: ["imitation", "imitations"] },
      { prompt: "15", answers: ["indestructible"] },
      { prompt: "16", answers: ["goods"] },
    ],
  },
  {
    letter: "M",
    type: "tick-cross",
    instruction:
      "The prefix *in-* can often mean 'not' or 'no'. However, in words such as *invaluable*, *in-* does not mean 'not' or 'no'. Tick the words where it means 'not' or 'no'. Put a cross next to the words where it doesn't.",
    items: [
      {
        prompt: "The **inbound** flight from Chicago has been delayed due to bad weather.",
        answers: [...crossAnswers],
        mark: "cross",
      },
      {
        prompt: "I really do value my **independence**.",
        answers: [...tickAnswers],
        mark: "tick",
      },
      {
        prompt: "The whole family was **infamous** round here for their antisocial behaviour.",
        answers: [...crossAnswers],
        mark: "cross",
      },
      {
        prompt: "I left the organisation eventually because of all the **infighting**.",
        answers: [...crossAnswers],
        mark: "cross",
      },
      {
        prompt: "This material is **inflammable**, isn't it?",
        answers: [...crossAnswers],
        mark: "cross",
      },
      {
        prompt: "What an **ingenious** idea.",
        answers: [...crossAnswers],
        mark: "cross",
      },
      {
        prompt: "The place will soon be **inhabitable**, won't it?",
        answers: [...crossAnswers],
        mark: "cross",
      },
      {
        prompt: "The whole area feels very **inhospitable**.",
        answers: [...tickAnswers],
        mark: "tick",
      },
      {
        prompt: "The situation is **intolerable**.",
        answers: [...tickAnswers],
        mark: "tick",
      },
      {
        prompt: "She was charged with being disorderly and **intoxicated**.",
        answers: [...crossAnswers],
        mark: "cross",
      },
    ],
  },
];

const categoryHeadings: Record<string, string> = {
  A: "Topic vocabulary: Quality",
  C: "Topic vocabulary: The arts",
  E: "Phrasal verbs",
  G: "Phrases, patterns and collocations",
  J: "Idioms",
  K: "Word formation",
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
  return tickAnswers.some((answer) => normalise(answer) === normalise(value));
}

function isCrossValue(value: string) {
  return crossAnswers.some((answer) => normalise(answer) === normalise(value));
}

function isCorrect(item: Item, value: string) {
  if (item.both) {
    const picked = value.split(" | ").filter(Boolean);
    return (
      item.answers.every((answer) => picked.some((entry) => answersMatch(answer, entry))) &&
      picked.length === item.answers.length
    );
  }
  if (item.mark === "tick") return isTickValue(value);
  if (item.mark === "cross") return isCrossValue(value);
  if (item.answers.some((answer) => isTickValue(answer))) {
    return item.answers.some((answer) => answersMatch(answer, value));
  }
  return item.answers.some((answer) => answersMatch(answer, value));
}

function solutionLabel(item: Item) {
  if (item.mark === "tick" || item.answers.some((answer) => isTickValue(answer))) return "✓";
  if (item.mark === "cross") return "✗";
  if (item.both) return item.answers.join(" / ");
  return item.answers.filter((answer) => !isTickValue(answer) && !isCrossValue(answer)).join(" / ");
}

export function Unit22Practice({ onResetReady }: { onResetReady?: (reset: () => void) => void }) {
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
    if (!confirm("Reset Unit 22 answers?")) return;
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
    <article id="c1-u22-practice" className="c1-u2-practice c1-u3-practice">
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
            {exercise.letter === "D" || exercise.letter === "I" || exercise.letter === "L" ? (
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
                  const hasResponse = Boolean(value);

                  return (
                    <li key={id} className="c1-u2-item">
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
                      ) : exercise.type === "tick-rewrite" ? (
                        <TickRewriteItem
                          id={id}
                          item={item}
                          value={value}
                          save={save}
                          isChecked={isChecked}
                          correct={correct}
                          revealed={Boolean(revealed[exercise.letter])}
                        />
                      ) : exercise.type === "tick-cross" ? (
                        <TickCrossItem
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
  const withCue = letter === "L";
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
            {revealed && <span className="d1-workbook-solution">{solutionLabel(item)}</span>}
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
  const both = Boolean(item.both);
  const picked = value.split(" | ").filter(Boolean);
  const choicePair = new RegExp(
    `${options[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\/\\s*${options[1].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`,
    "i",
  );
  const [before, after = ""] = item.prompt.split(choicePair);
  return (
    <div className="c1-u2-choiceitem">
      <span className="c1-u2-prompt c1-inline-choice">
        {formatPrompt(before)}
        <span
          className="c1-inline-options"
          role={both ? "group" : "radiogroup"}
          aria-label={`Answer for ${id}`}
        >
          {options.map((option, optionIndex) => {
            const isAnswer = item.answers.some((answer) => normalise(answer) === normalise(option));
            const selected = revealed
              ? isAnswer
              : both
                ? picked.some((entry) => normalise(entry) === normalise(option))
                : normalise(value) === normalise(option);
            return (
              <span className="c1-u2-option" key={option}>
                {optionIndex > 0 && <span aria-hidden="true"> / </span>}
                <label className="d1-word-choice">
                  <input
                    type={both ? "checkbox" : "radio"}
                    name={id}
                    value={option}
                    checked={selected}
                    onChange={() => {
                      if (!both) return save(id, option);
                      save(
                        id,
                        selected
                          ? picked
                              .filter((entry) => normalise(entry) !== normalise(option))
                              .join(" | ")
                          : [...picked, option].join(" | "),
                      );
                    }}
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
      {revealed && <span className="d1-workbook-solution">Answer: {solutionLabel(item)}</span>}
    </div>
  );
}

function TickRewriteItem({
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
  const isTick = isTickValue(value);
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
      {revealed && <span className="d1-workbook-solution">Answer: {solutionLabel(item)}</span>}
    </div>
  );
}

function TickCrossItem({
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
  const crossed = isCrossValue(value);
  return (
    <div className="c1-u2-fieldrow">
      <span className="c1-u2-prompt">{formatPrompt(item.prompt)}</span>
      <span
        className="c1-inline-options"
        role="group"
        aria-label={`Exercise ${letter}, item ${index + 1}`}
      >
        <button
          type="button"
          className="c1-u3-tick-button"
          aria-label={`Tick for exercise ${letter}, item ${index + 1}`}
          aria-pressed={ticked}
          onClick={() => save(id, ticked ? "" : "✓")}
        >
          ✓
        </button>
        <button
          type="button"
          className="c1-u3-tick-button"
          aria-label={`Cross for exercise ${letter}, item ${index + 1}`}
          aria-pressed={crossed}
          onClick={() => save(id, crossed ? "" : "✗")}
        >
          ✗
        </button>
      </span>
      {isChecked && (
        <AnswerFeedback result={correct ? "correct" : value ? "incorrect" : "unanswered"} />
      )}
      {revealed && <span className="d1-workbook-solution">Answer: {solutionLabel(item)}</span>}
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
