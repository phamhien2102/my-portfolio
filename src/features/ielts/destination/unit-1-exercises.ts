export const helen = [
  [
    "morning",
    "Helen beside an alarm clock",
    "every day / get up / at half past seven",
    "Every day, Helen gets up at half past seven.",
  ],
  [
    "lunch",
    "Helen eating fast food",
    "often / eat fast food for lunch",
    "Helen often eats fast food for lunch.",
    "Often, Helen eats fast food for lunch.",
  ],
  [
    "coffee",
    "Helen having coffee with friends",
    "in the evening / usually / meet her friends for coffee",
    "In the evening, Helen usually meets her friends for coffee.",
    "Helen usually meets her friends for coffee in the evening.",
  ],
  [
    "cinema",
    "Helen watching a film at the cinema",
    "once a week / watch a film at the cinema",
    "Once a week, Helen watches a film at the cinema.",
    "Helen watches a film at the cinema once a week.",
  ],
  ["gym", "Helen exercising at the gym", "rarely / go to the gym", "Helen rarely goes to the gym."],
  [
    "driving",
    "Helen taking a driving lesson",
    "have a driving lesson / twice a week",
    "Helen has a driving lesson twice a week.",
    "Twice a week, Helen has a driving lesson.",
  ],
] as const;

type Blank = { answer: string; also: string[] };
export type Sentence = (string | Blank)[];

const blank = (answer: string, ...also: string[]): Blank => ({ answer, also });

export const continuous: Sentence[] = [
  ["Gordon? I think he ", blank("is writing", "'s writing"), " (write) a letter at the moment."],
  ["Yes, the match is on TV now, but we ", blank("are losing", "'re losing"), " (lose)."],
  [
    "Right now, Margaret ",
    blank("is having", "'s having"),
    " (have) a shower. Do you want to ring later?",
  ],
  ["Sally ", blank("is staying", "'s staying"), " (stay) with her aunt for a few days."],
  [
    "I ",
    blank("am not lying", "'m not lying"),
    " (lie)! It’s true! I did see Madonna at the supermarket.",
  ],
  [
    "Josh ",
    blank("is always using", "'s always using"),
    " (always / use) my bike! It’s so annoying.",
  ],
  [
    "We ",
    blank("are having", "'re having"),
    " (have) lunch, but I can come round and help you later.",
  ],
  [blank("Are you playing"), " (you / play) music up there? It’s really noisy!"],
];

export const rewrite = [
  ["", "Are top musicians studying", " for many years?", "Do top musicians study"],
  [
    "What’s going on? I hope you ",
    "don’t touch",
    " my things!",
    "aren’t touching",
    "are not touching",
  ],
  ["It’s a small business, so each person ", "is doing", " lots of different jobs.", "does"],
  [
    "",
    "Does Christine listen",
    " to the radio, or is that the TV I can hear?",
    "Is Christine listening",
  ],
  [
    "I ",
    "am usually buying",
    " a special ticket each week for the bus because it’s cheaper.",
    "usually buy",
  ],
  ["Our washing machine ", "is starting", " when you press this button.", "starts"],
  ["How’s the match going? ", "Does our team win?", "", "Is our team winning?"],
  ["Many people ", "are enjoying", " spending time on the beach on holiday.", "enjoy"],
] as const;

export const choices = [
  ["I ", "work", "am working", " at the local library for the summer.", 2],
  ["We ", "don’t go", "aren’t going", " to the theatre very often.", 1],
  ["Stacy ", "gets", "is getting", " ready for school, so she can’t come to the phone.", 2],
  [
    "",
    "Does Gary ever talk",
    "Is Gary ever talking",
    " about his expedition to the Amazon jungle?",
    1,
  ],
  ["In squash, you ", "hit", "are hitting", " a ball against a wall.", 1],
  ["I ", "read", "am reading", " a newspaper at least once a week.", 1],
  ["", "Do you practise", "Are you practising", " the piano for two hours every day?", 1],
  ["Nadine and Claire ", "do", "are doing", " quite well at school at the moment.", 2],
  ["A good friend ", "knows", "is knowing", " when you’re upset about something.", 1],
  ["How ", "do you spell", "are you spelling", " your name?", 1],
] as const;

export const mixed: Sentence[] = [
  ["In Monopoly, you ", blank("move"), " around the board, buying houses and hotels."],
  [blank("Are"), " you ", blank("watching"), " this programme or can I turn the TV off?"],
  ["Regular exercise ", blank("helps"), " you to stay healthy."],
  ["I ", blank("am using", "'m using"), " my brother’s guitar until I get a new one."],
  [blank("Does"), " Simon always ", blank("do"), " the washing-up after lunch?"],
  [blank("Do"), " you ", blank("have"), " any sweaters in a larger size?"],
  ["You ", blank("aren’t holding", "are not holding"), " the kite right. Let me show you."],
  ["Dad ", blank("belongs"), " to the local astronomy club."],
];

type Verb = { phrase: string; corrections: string[] };
const verb = (phrase: string, ...corrections: string[]): Verb => ({ phrase, corrections });

export const backgammon: (string | Verb)[] = [
  "One game I ",
  verb("am loving", "love"),
  " ",
  verb("is"),
  " backgammon. You ",
  verb("are throwing", "throw"),
  " the dice and then you ",
  verb("move"),
  " your pieces around the board. It ",
  verb("is seeming", "seems"),
  " quite easy, but in fact you ",
  verb("are needing", "need"),
  " to be quite careful. When your piece ",
  verb("lands"),
  " on one of the other person’s pieces, you ",
  verb("are taking", "take"),
  " it off the board and you ",
  verb("send"),
  " it back to the beginning. You ",
  verb("are winning", "win"),
  " by getting all your pieces to the end and off the board. Some people ",
  verb("are preferring", "prefer"),
  " chess, but I ",
  verb("am not understanding", "don’t understand", "do not understand"),
  " that game. Right now, I ",
  verb("wait", "am waiting", "'m waiting"),
  " to have a game with my brother. He ",
  verb("does", "is doing", "'s doing"),
  " his homework. I usually ",
  verb("win"),
  ", so I ",
  verb("think"),
  " he ",
  verb("doesn’t want"),
  " to play a game with me!",
];
