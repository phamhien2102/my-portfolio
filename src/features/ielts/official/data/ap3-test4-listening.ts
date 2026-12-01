import type { OfficialListening } from "../types";

export const ap3Test4Listening: OfficialListening = {
  audioSrc: "/ielts/official/ap3-test-4.mp3",
  durationMinutes: 40,
  parts: [
    {
      part: 1,
      title: "First Day at Work",
      audioStartSec: 0,
      groups: [
        {
          kind: "notes",
          title: "Questions 1–6",
          instructions: "Complete the notes below.",
          limit: "ONE WORD AND/OR A NUMBER",
          heading: "First day at work",
          sections: [
            {
              items: [
                {
                  kind: "gap",
                  n: 1,
                  text: "Name of supervisor: ____",
                  answer: ["Kaeden", "kaeden"],
                  why: 'Kaeden spells his name out: "It\'s K-A-E-D-E-N, in case you ever need to write it."',
                },
                {
                  kind: "gap",
                  n: 2,
                  text: "Where to leave coat and bag: use ____ in staffroom",
                  answer: ["lockers", "locker"],
                  why: 'Kaeden: "I\'ll take you to the staffroom. Put your coat and rucksack in one of the lockers there."',
                },
                {
                  kind: "text",
                  text: "See Tiffany in HR:",
                },
                {
                  kind: "gap",
                  n: 3,
                  text: "– to give ____ number",
                  answer: ["passport"],
                  why: 'Charlotte: "I was told to bring my passport with me. HR need to take a note of the number in it." — Kaeden: "That\'s right."',
                },
                {
                  kind: "gap",
                  n: 4,
                  text: "– to collect ____",
                  answer: ["uniform"],
                  why: 'Kaeden: "OK. Tiffany will give you a uniform."',
                },
                {
                  kind: "gap",
                  n: 5,
                  text: "Location of HR office: on ____ floor",
                  answer: ["third", "3rd"],
                  why: 'Kaeden: "The staffroom\'s on the first floor, and HR are a couple of floors above that, on the third floor."',
                },
                {
                  kind: "gap",
                  n: 6,
                  text: "Supervisor's mobile number: ____",
                  answer: ["0412665903", "0412 665 903", "0412-665-903"],
                  why: 'Kaeden: "It\'s oh-four-one-two double-six-five nine-oh-three."',
                },
              ],
            },
          ],
        },
        {
          kind: "table",
          title: "Questions 7–10",
          instructions: "Complete the table below.",
          limit: "ONE WORD ONLY",
          caption: "Responsibilities",
          columns: ["Section", "Task 1", "Task 2", "Notes"],
          rows: [
            ["Bakery section", "Check sell-by dates", "Change price labels", "Use {{7}} labels"],
            [
              "Sushi takeaway counter",
              "Re-stock with {{8}} boxes if needed",
              "Wipe preparation area and clean the sink",
              "Do not clean any knives",
            ],
            [
              "Meat and fish counters",
              "Clean the serving area, including the weighing scales",
              "Collect {{9}} for the fish from the cold-room",
              "Must wear special {{10}}",
            ],
          ],
          gaps: [
            {
              n: 7,
              answer: ["yellow"],
              why: 'Kaeden: "When something needs a new price label, put a yellow one on the package, next to the original price."',
            },
            {
              n: 8,
              answer: ["plastic"],
              why: 'Kaeden: "Beneath those is where we keep the plastic boxes — we run out of those really quickly, so you should bring more from the storeroom."',
            },
            {
              n: 9,
              answer: ["ice"],
              why: 'Kaeden: "The fish is laid on ice, but when that starts to melt, you\'ll need to get more from the cold-room."',
            },
            {
              n: 10,
              answer: ["gloves"],
              why: 'Kaeden: "But make sure you put on thermal gloves when you take anything out of the cold-room."',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Kaeden",
          text: "Hello Charlotte. I'm Kaeden, one of the supervisors. Welcome to the team.",
        },
        {
          speaker: "Charlotte",
          text: "Hi Aiden.",
        },
        {
          speaker: "Kaeden",
          text: "It's Kaeden.",
        },
        {
          speaker: "Charlotte",
          text: "I'm so sorry.",
        },
        {
          speaker: "Kaeden",
          text: "Don't worry. People often get my name wrong; they never know how to spell it. It's K-A-E-D-E-N, in case you ever need to write it.",
        },
        {
          speaker: "Charlotte",
          text: "I'll try and remember.",
        },
        {
          speaker: "Kaeden",
          text: "So, there are a few practical things you need to sort out this morning. Then I'll show you what you're going to do today.",
        },
        {
          speaker: "Charlotte",
          text: "The email I received said to go to the front desk, to show my letter of appointment and pick up my badge.",
        },
        {
          speaker: "Kaeden",
          text: "You'll need that for the staffroom and other areas of the supermarket where shoppers aren't allowed. So, after you've finished at the front desk, I'll take you to the staffroom. Put your coat and rucksack in one of the lockers there. Take whichever one is free.",
        },
        {
          speaker: "Charlotte",
          text: "Will I have a key?",
        },
        {
          speaker: "Kaeden",
          text: "Yes. Try not to lose it. At the end of the day, leave it in the door for the next person to use.",
        },
        {
          speaker: "Charlotte",
          text: "Will do.",
        },
        {
          speaker: "Kaeden",
          text: "You also need to go to the HR department to see Tiffany. She's really helpful.",
        },
        {
          speaker: "Charlotte",
          text: "I was told to bring my passport with me. HR need to take a note of the number in it.",
        },
        {
          speaker: "Kaeden",
          text: "That's right. Or you can show your ID card.",
        },
        {
          speaker: "Charlotte",
          text: "I don't have one of those.",
        },
        {
          speaker: "Kaeden",
          text: "OK. Tiffany will give you a uniform. They have lots in different sizes, so you just tell her what you need. I won't come with you to HR — I've got to go and sort something else out. Problem with a bread slicer.",
        },
        {
          speaker: "Charlotte",
          text: "Is the HR office near the staffroom?",
        },
        {
          speaker: "Kaeden",
          text: "The staffroom's on the first floor, and HR are a couple of floors above that, on the third floor. There's a staircase outside the staffroom.",
        },
        {
          speaker: "Charlotte",
          text: "OK.",
        },
        {
          speaker: "Kaeden",
          text: "When you've finished with HR, come and find me in the bakery section of the shop.",
        },
        {
          speaker: "Charlotte",
          text: "I'm looking forward to getting started.",
        },
        {
          speaker: "Kaeden",
          text: "I'll just give you my phone number, in case you can't find me. Have you got your phone there?",
        },
        {
          speaker: "Charlotte",
          text: "Yes ... OK, ready.",
        },
        {
          speaker: "Kaeden",
          text: "It's oh-four-one-two double-six-five nine-oh-three.",
        },
        {
          speaker: "Charlotte",
          text: "OK, done.",
        },
        {
          speaker: "Kaeden",
          text: "So, Charlotte, your tasks today are in the bakery section, on the sushi counter, and on the meat and fish counters. The first job is to check sell-by dates on the bread and cakes. If any of the dates are today's, put a new price label on the packaging.",
        },
        {
          speaker: "Charlotte",
          text: "What if any of the labels are yesterday's dates, or older? Do I throw those items away?",
        },
        {
          speaker: "Kaeden",
          text: "Yes, but that shouldn't happen — we check the stock every day. When something needs a new price label, put a yellow one on the package, next to the original price.",
        },
        {
          speaker: "Charlotte",
          text: "OK.",
        },
        {
          speaker: "Kaeden",
          text: "After that, you'll go to the sushi takeaway counter.",
        },
        {
          speaker: "Charlotte",
          text: "Will I be preparing boxes of food?",
        },
        {
          speaker: "Kaeden",
          text: "For today, you'll just be helping the staff.",
        },
        {
          speaker: "Charlotte",
          text: "Yes, of course.",
        },
        {
          speaker: "Kaeden",
          text: "You'll see lots of flat cardboard boxes at one end of the counter. Beneath those is where we keep the plastic boxes — we run out of those really quickly, so you should bring more from the storeroom.",
        },
        {
          speaker: "Charlotte",
          text: "Is that my only task on the sushi counter?",
        },
        {
          speaker: "Kaeden",
          text: "No. You also need to clean the area where they prepare the dishes. There are cloths and bottles of spray by the sink. Oh, and please make sure you clean that too.",
        },
        {
          speaker: "Charlotte",
          text: "Sure. That's important, isn't it?",
        },
        {
          speaker: "Kaeden",
          text: "Absolutely. But you mustn't wash up knives. You have to do some training before you're allowed to touch sharp objects.",
        },
        {
          speaker: "Charlotte",
          text: "What should I do if there are any?",
        },
        {
          speaker: "Kaeden",
          text: "Ask someone to put them in the dishwasher.",
        },
        {
          speaker: "Charlotte",
          text: "OK, thanks. I don't want to get anything wrong.",
        },
        {
          speaker: "Kaeden",
          text: "Don't worry. You'll be fine. And I'll be around to help.",
        },
        {
          speaker: "Charlotte",
          text: "Right.",
        },
        {
          speaker: "Kaeden",
          text: "Finally, the meat and fish counters. You need to clean the area where staff serve customers, including wiping the weighing scales.",
        },
        {
          speaker: "Charlotte",
          text: "OK. Anything else?",
        },
        {
          speaker: "Kaeden",
          text: "The fish is laid on ice, but when that starts to melt, you'll need to get more from the cold-room.",
        },
        {
          speaker: "Charlotte",
          text: "I know the staff on the food counters wear a hat. Will that be the same for me?",
        },
        {
          speaker: "Kaeden",
          text: "You won't be serving customers directly, so no. But make sure you put on thermal gloves when you take anything out of the cold-room. The temperature's low enough in there to get frostbite from touching things.",
        },
        {
          speaker: "Charlotte",
          text: "Understood.",
        },
      ],
    },
    {
      part: 2,
      title: "Compton Park Runners Club",
      audioStartSec: 405,
      groups: [
        {
          kind: "mcq2",
          title: "Questions 11 and 12",
          instructions: "Choose TWO letters, A–E.",
          numbers: [11, 12],
          prompt:
            "Which TWO problems with some training programmes for new runners does Liz mention?",
          options: [
            { key: "A", label: "There is a risk of serious injury." },
            { key: "B", label: "They are unsuitable for certain age groups." },
            { key: "C", label: "They are unsuitable for people with health issues." },
            { key: "D", label: "It is difficult to stay motivated." },
            { key: "E", label: "There is a lack of individual support." },
          ],
          answers: ["C", "E"],
          why: 'Liz says online programmes "don\'t work for everyone — especially if you suffer from something like a heart condition or asthma" (C) and "if you have any specific questions related to your needs, there\'s no one to provide any answers" (E).',
        },
        {
          kind: "mcq2",
          title: "Questions 13 and 14",
          instructions: "Choose TWO letters, A–E.",
          numbers: [13, 14],
          prompt: "Which TWO tips does Liz recommend for new runners?",
          options: [
            { key: "A", label: "doing two runs a week" },
            { key: "B", label: "running in the evening" },
            { key: "C", label: "going on runs with a friend" },
            { key: "D", label: "listening to music during runs" },
            { key: "E", label: "running very slowly" },
          ],
          answers: ["A", "D"],
          why: 'Liz recommends: "Listening to music can be very helpful — it takes your mind off things and helps your body get into a rhythm" (D) and "aim to train regularly — twice a week is enough to begin with" (A). She advises against running very slowly (not E) or running with a competitive friend (not C).',
        },
        {
          kind: "match",
          title: "Questions 15–18",
          instructions:
            "What reason prevented each of the following members of the Compton Park Runners Club from joining until recently? Choose the correct letter, A, B, or C, next to Questions 15–18.",
          boxTitle: "Reasons",
          questionsHeading: "Club members",
          choices: [
            { key: "A", label: "a lack of confidence" },
            { key: "B", label: "a dislike of running" },
            { key: "C", label: "a lack of time" },
          ],
          questions: [
            {
              n: 15,
              text: "Ceri",
              answer: "A",
              why: "Liz: \"She'd always enjoyed running at school but wasn't sure if she'd be able to do it. She was worried about being left behind and being the slowest runner.\"",
            },
            {
              n: 16,
              text: "James",
              answer: "B",
              why: 'Liz: "James had always hated the idea of running, but a friend encouraged him to come along for a taster session..."',
            },
            {
              n: 17,
              text: "Leo",
              answer: "C",
              why: "Liz: \"Leo was worried about having to commit himself to training sessions every week and wasn't sure he'd be able to fit training into his busy schedule.\"",
            },
            {
              n: 18,
              text: "Mark",
              answer: "A",
              why: 'Liz: "He\'s never considered himself to be a sporty person... It took him months to find the courage to contact us..."',
            },
          ],
        },
        {
          kind: "mcq",
          title: "Questions 19 and 20",
          instructions: "Choose the correct letter, A, B or C.",
          questions: [
            {
              n: 19,
              text: "What does Liz say about running her first marathon?",
              options: [
                { key: "A", label: "It had always been her ambition." },
                { key: "B", label: "Her husband persuaded her to do it." },
                { key: "C", label: "She nearly gave up before the end." },
              ],
              answer: "C",
              why: 'Liz: "I managed to complete it in four hours, but I felt like giving up halfway through — it was only the support of the spectators that kept me going."',
            },
            {
              n: 20,
              text: "Liz says new runners should sign up for a race",
              options: [
                { key: "A", label: "every six months." },
                { key: "B", label: "within a few weeks of taking up running." },
                { key: "C", label: "after completing several practice runs." },
              ],
              answer: "B",
              why: "Liz: \"But after you've been training for a few weeks, it's worth putting your name down for a 5K...\"",
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Liz",
          text: "My name's Liz Fuller and I'm a running coach with Compton Park Runners Club. Welcome to my podcast. If you're thinking about taking up running — I'm here to help.",
        },
        {
          text: "There are many training programmes available online which aim to help people build up to running 5 kilometres. Some of them are great and thousands of people of all ages are taking part in 5-kilometre races across the country as a result. People like them because they're easy to follow and don't push them too hard. However, they don't work for everyone — especially if you suffer from something like a heart condition or asthma, because they're aimed at people with average fitness and running ability. Another thing is that everyone is different — and if you have any specific questions related to your needs, there's no one to provide any answers.",
        },
        {
          text: "I have a couple of simple tips I always give to new runners. I expect you've been told to run very slowly until your fitness increases — well, I find that can prevent progress. You should run at a speed that feels comfortable, but time yourself and try to run a bit faster each time. Listening to music can be very helpful — it takes your mind off things and helps your body get into a rhythm. I'd say that is better than running with a friend — especially as most people are competitive and that's not what you want when you're just starting. I don't think the time of day is especially important — some people are better in the evening, while others are morning people — but you need to be consistent, so aim to train regularly — twice a week is enough to begin with.",
        },
        {
          text: "New members often say to me that they've been put off running either because they lack confidence, or they don't have time, or they think they dislike running. Ceri, for example, joined the club two years ago at the age of 40. She'd always enjoyed running at school but wasn't sure if she'd be able to do it. She was worried about being left behind and being the slowest runner. But she says she was made to feel so welcome she soon forgot all about that.",
        },
        {
          text: "James had always hated the idea of running, but a friend encouraged him to come along for a taster session and he hasn't looked back. He never misses a training session despite having a really demanding job.",
        },
        {
          text: "Leo was worried about having to commit himself to training sessions every week and wasn't sure he'd be able to fit training into his busy schedule. But after experiencing a lot of stress at work he came along to us and gave it a go. Now he says he feels much more relaxed and he looks forward to his weekly run.",
        },
        {
          text: "Mark is quite typical of our new members. He's never considered himself to be a sporty person and it was only when he retired that he decided to take up the challenge of trying to run 5 kilometres. It took him months to find the courage to contact us, but felt reassured immediately as there were other people his age who were only just taking up running for the first time.",
        },
        {
          text: "My own journey hasn't been easy. I did my first marathon when I was 37, after having had two kids. My husband had been running marathons for years, but I never dreamed I'd be doing one with him. I managed to complete it in four hours, but I felt like giving up halfway through — it was only the support of the spectators that kept me going.",
        },
        {
          text: "I do think signing up for a race of whatever length is motivating — whether it's 5K or 25K — because it's good to have something to work towards and it gives you a sense of achievement. I did my first 10K after only six months, which was certainly very challenging and not something I'd necessarily recommend. But after you've been training for a few weeks, it's worth putting your name down for a 5K — some people find they only need a few practice runs before taking part in a race, but I'd give yourself a couple of months at least. Well, I hope that's given ...",
        },
      ],
    },
    {
      part: 3,
      title: "Packing and Grandfather's Bookshop",
      audioStartSec: 794,
      groups: [
        {
          kind: "mcq",
          title: "Questions 21–25",
          instructions: "Choose the correct letter, A, B or C.",
          questions: [
            {
              n: 21,
              text: "Kieran thinks the packing advice given by Jane's grandfather is",
              options: [
                { key: "A", label: "common sense." },
                { key: "B", label: "hard to follow." },
                { key: "C", label: "over-protective." },
              ],
              answer: "A",
              why: 'Kieran responds to the advice with "Yeah — that\'s obvious" and "Well, it\'s pretty clear that ruins them..." (= common sense).',
            },
            {
              n: 22,
              text: "How does Jane feel about the books her grandfather has given her?",
              options: [
                { key: "A", label: "They are not worth keeping." },
                { key: "B", label: "They should go to a collector." },
                { key: "C", label: "They have sentimental value for her." },
              ],
              answer: "C",
              why: "Jane: \"I should dump them really if they're going to deteriorate further, but I'd feel bad. They'll always remind me of him... Yeah — I'd regret just throwing them away.\"",
            },
            {
              n: 23,
              text: "Jane and Kieran agree that hardback books should be",
              options: [
                { key: "A", label: "put out on display." },
                { key: "B", label: "given as gifts to visitors." },
                { key: "C", label: "more attractively designed." },
              ],
              answer: "A",
              why: "Jane notes people don't keep hardbacks out on shelves as much as they used to; Kieran says \"That's such a pity. When I visit someone — if they have, say, a colourful book on a table, it's the first thing I'm drawn to,\" and Jane replies \"I agree — and book covers can be a work of art in themselves.\"",
            },
            {
              n: 24,
              text: "While talking about taking a book from a shelf, Jane",
              options: [
                { key: "A", label: "describes the mistakes other people make doing it." },
                { key: "B", label: "reflects on a significant childhood experience." },
                { key: "C", label: "explains why some books are easier to remove than others." },
              ],
              answer: "B",
              why: 'Jane: "He watched me pull a heavy book off the shelf when I was small, and it fell on the floor and broke apart... I can still remember it!"',
            },
            {
              n: 25,
              text: "What do Jane and Kieran suggest about new books?",
              options: [
                { key: "A", label: "Their parents liked buying them as presents." },
                { key: "B", label: "They would like to buy more of them." },
                { key: "C", label: "Not everyone can afford them." },
              ],
              answer: "C",
              why: 'Jane: "New books aren\'t cheap, though, are they?" — Kieran: "I guess we\'re lucky we can buy them."',
            },
          ],
        },
        {
          kind: "match",
          title: "Questions 26–30",
          instructions:
            "Where does Jane's grandfather keep each of the following types of books in his shop? Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 26–30.",
          boxTitle: "Location of books",
          questionsHeading: "Types of books",
          choices: [
            { key: "A", label: "near the entrance" },
            { key: "B", label: "in the attic" },
            { key: "C", label: "at the back of the shop" },
            { key: "D", label: "on a high shelf" },
            { key: "E", label: "near the stairs" },
            { key: "F", label: "in a specially designed space" },
            { key: "G", label: "within the café" },
          ],
          questions: [
            {
              n: 26,
              text: "rare books",
              answer: "D",
              why: 'Jane: "So, he puts them out in the shop but makes sure you need a ladder to get them."',
            },
            {
              n: 27,
              text: "children's books",
              answer: "F",
              why: 'Jane: "...he\'s got a dedicated area on the ground floor with cushions so that parents can enter with their toddlers, go there and spend some time reading to them."',
            },
            {
              n: 28,
              text: "unwanted books",
              answer: "A",
              why: 'Jane: "He hardly ever throws anything away — he just leaves unwanted books by the front door for customers to take."',
            },
            {
              n: 29,
              text: "requested books",
              answer: "C",
              why: 'Jane talks about the storage area out the back and adds: "Yeah — and books people or institutions have requested, they all go at the far end."',
            },
            {
              n: 30,
              text: "coursebooks",
              answer: "G",
              why: "Jane: \"...he's moved them downstairs to attract the students. They're actually part of the coffee shop, on low shelves all around it.\"",
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Kieran",
          text: "So Jane — you'll be off to Denmark soon to do your work placement.",
        },
        {
          speaker: "Jane",
          text: "Yes, I'm really looking forward to it and I've just started packing up all my books to put in storage.",
        },
        {
          speaker: "Kieran",
          text: "Well, I hope they don't get spoilt.",
        },
        {
          speaker: "Jane",
          text: "It's OK — my grandfather works in a bookshop and he told me how to pack them.",
        },
        {
          speaker: "Kieran",
          text: "Oh, that's helpful.",
        },
        {
          speaker: "Jane",
          text: "He says you have to support the spine otherwise the paper can come away from the cover.",
        },
        {
          speaker: "Kieran",
          text: "Yeah — that's obvious.",
        },
        {
          speaker: "Jane",
          text: "He also told me to pack them flat in the box not on their side — again because they can bend and if you leave them like that for, say, a year, it's quite hard to get them back to their normal shape.",
        },
        {
          speaker: "Kieran",
          text: "Well, it's pretty clear that ruins them, but a lot of people just can't be bothered to protect their books.",
        },
        {
          speaker: "Jane",
          text: "He always says it's such a shame that publishers don't use better-quality paper.",
        },
        {
          speaker: "Kieran",
          text: "It's the acid in the paper that causes the problem, isn't it?",
        },
        {
          speaker: "Jane",
          text: "Yeah — that's why old books go yellow. You know some of the books my grandfather's given me are like that already.",
        },
        {
          speaker: "Kieran",
          text: "Oh ...",
        },
        {
          speaker: "Jane",
          text: "I should dump them really if they're going to deteriorate further, but I'd feel bad. They'll always remind me of him. He's quite a collector, you know.",
        },
        {
          speaker: "Kieran",
          text: "Well, if they're important to you ...",
        },
        {
          speaker: "Jane",
          text: "Yeah — I'd regret just throwing them away.",
        },
        {
          speaker: "Kieran",
          text: "You know, maybe it's because I was taught to treasure books ... but I hate seeing students force open the pages — of paperbacks. They press so hard they end up breaking the spine.",
        },
        {
          speaker: "Jane",
          text: "I know, but unfortunately, paperbacks aren't designed to last a long time and people know that. Hardbacks aren't quite as weak.",
        },
        {
          speaker: "Kieran",
          text: "Yeah, they're different, I suppose. But I still don't think people value hardbacks like they used to.",
        },
        {
          speaker: "Jane",
          text: "Well, they aren't decorative, are they, like other objects. Plus, nowadays, people don't keep them out on shelves as much as they used to.",
        },
        {
          speaker: "Kieran",
          text: "That's such a pity. When I visit someone — if they have, say, a colourful book on a table, it's the first thing I'm drawn to.",
        },
        {
          speaker: "Jane",
          text: "I agree — and book covers can be a work of art in themselves. Some are really eye-catching.",
        },
        {
          speaker: "Kieran",
          text: "I've always been taught to handle books carefully. If you watch someone take a book off a shelf, well, they usually do it wrong.",
        },
        {
          speaker: "Jane",
          text: "Ah, my grandfather says, you should put your hand right over the top of the book ... or if you can't do that, pull the other books on the shelf aside so that you can hold the whole cover.",
        },
        {
          speaker: "Kieran",
          text: "When did you learn all this?",
        },
        {
          speaker: "Jane",
          text: "He watched me pull a heavy book off the shelf when I was small, and it fell on the floor and broke apart.",
        },
        {
          speaker: "Kieran",
          text: "Oh dear!",
        },
        {
          speaker: "Jane",
          text: "I can still remember it!",
        },
        {
          speaker: "Kieran",
          text: "You know what I really like?",
        },
        {
          speaker: "Jane",
          text: "What?",
        },
        {
          speaker: "Kieran",
          text: "The smell of new books.",
        },
        {
          speaker: "Jane",
          text: "Me too.",
        },
        {
          speaker: "Kieran",
          text: "My parents used to laugh at me when I was a kid because I loved putting books up to my nose. Almost as much as reading them!",
        },
        {
          speaker: "Jane",
          text: "New books aren't cheap, though, are they?",
        },
        {
          speaker: "Kieran",
          text: "I guess we're lucky we can buy them.",
        },
        {
          speaker: "Jane",
          text: "My grandfather stocks second-hand books as well as new ones and they don't smell quite as good.",
        },
        {
          speaker: "Kieran",
          text: "I'd love to have a bookshop like your grandfather. What's it like?",
        },
        {
          speaker: "Jane",
          text: "Well, it's quite big — it's got two floors and an attic, and he stocks all kinds of books really.",
        },
        {
          speaker: "Kieran",
          text: "I guess he treasures things like first editions and other rare books.",
        },
        {
          speaker: "Jane",
          text: "Yeah — you might think he'd keep those in the attic or somewhere.",
        },
        {
          speaker: "Kieran",
          text: "... so they'd be hidden?",
        },
        {
          speaker: "Jane",
          text: "Yeah. But he likes people to know that he has them. So, he puts them out in the shop but makes sure you need a ladder to get them.",
        },
        {
          speaker: "Kieran",
          text: "Right. That would prevent any thefts!",
        },
        {
          speaker: "Jane",
          text: "Uhuh.",
        },
        {
          speaker: "Kieran",
          text: "Does he stock books for children?",
        },
        {
          speaker: "Jane",
          text: "He does. He particularly likes to encourage kids to read; he always says that he used to sit under the stairs as a child with a pile of books and read them all.",
        },
        {
          speaker: "Kieran",
          text: "Is that where he keeps them, then?",
        },
        {
          speaker: "Jane",
          text: "Not exactly — he's got a dedicated area on the ground floor with cushions so that parents can enter with their toddlers, go there and spend some time reading to them.",
        },
        {
          speaker: "Kieran",
          text: "Oh cool.",
        },
        {
          speaker: "Jane",
          text: "And then there's a place for pushchairs by the front door. And a café if anyone needs refreshments.",
        },
        {
          speaker: "Kieran",
          text: "That's good to know.",
        },
        {
          speaker: "Jane",
          text: "As I said, it's a big shop and there's a storage area out the back as well.",
        },
        {
          speaker: "Kieran",
          text: "Oh, what does he keep there? Books he wants to throw away?",
        },
        {
          speaker: "Jane",
          text: "He hardly ever throws anything away — he just leaves unwanted books by the front door for customers to take.",
        },
        {
          speaker: "Kieran",
          text: "Well, that's very nice.",
        },
        {
          speaker: "Jane",
          text: "Yeah — and books people or institutions have requested, they all go at the far end.",
        },
        {
          speaker: "Kieran",
          text: "Oh.",
        },
        {
          speaker: "Jane",
          text: "He thinks it's best to keep these out of the main shopping area as they're boxed and new.",
        },
        {
          speaker: "Kieran",
          text: "Did you get your coursebooks from him?",
        },
        {
          speaker: "Jane",
          text: "Naturally. He stocks books for a lot of the colleges. He used to keep these books on the first floor, but now there's a new university in my hometown, he's moved them downstairs to attract the students. They're actually part of the coffee shop, on low shelves all around it.",
        },
        {
          speaker: "Kieran",
          text: "Pretty central then. You'll have to take me there some time!",
        },
      ],
    },
    {
      part: 4,
      title: "Tree Planting",
      audioStartSec: 1224,
      groups: [
        {
          kind: "notes",
          title: "Questions 31–40",
          instructions: "Complete the notes below.",
          limit: "ONE WORD ONLY",
          heading: "Tree planting",
          sections: [
            {
              lead: "Reforestation projects should:",
              items: [
                {
                  kind: "text",
                  text: "include a range of tree species",
                },
                {
                  kind: "gap",
                  n: 31,
                  text: "not include invasive species because of possible ____ with native species",
                  answer: ["competition"],
                  why: '"Invasive species are a significant contributor to the current global biodiversity crisis and are often in competition with native species..."',
                },
                {
                  kind: "gap",
                  n: 32,
                  text: "aim to capture carbon, protect the environment and provide sustainable sources of ____ for local people",
                  answer: ["food"],
                  why: '"These could include selecting trees that can contribute to wildlife conservation, improve the availability of food for the local community..."',
                },
                {
                  kind: "gap",
                  n: 33,
                  text: "use tree seeds with a high genetic diversity to increase resistance to ____ and climate change",
                  answer: ["disease"],
                  why: '"Using seeds with low genetic diversity generally lowers the resilience of restored forests, which can make them vulnerable to disease and unable to adapt to climate change."',
                },
                {
                  kind: "gap",
                  n: 34,
                  text: "plant trees on previously forested land which is in a bad condition, not select land which is being used for ____",
                  answer: ["agriculture"],
                  why: '"Reforesting areas which are currently exploited for agriculture should be avoided as this often leads to other areas being deforested."',
                },
              ],
            },
            {
              heading: "Large-scale reforestation projects",
              items: [
                {
                  kind: "gap",
                  n: 35,
                  text: "Base planning decisions on information from accurate ____.",
                  answer: ["maps"],
                  why: '"Having detailed and up-to-date maps identifying high-priority areas for intervention is essential."',
                },
                {
                  kind: "gap",
                  n: 36,
                  text: "Drones are useful for identifying areas in Brazil which are endangered by keeping ____ and illegal logging.",
                  answer: ["cattle"],
                  why: '"In Brazil, it\'s being used to identify and quantify how parts of the Amazon are being devastated by human activities such as rearing cattle and illegal logging."',
                },
              ],
            },
            {
              heading: "Lampang Province, Northern Thailand",
              items: [
                {
                  kind: "text",
                  text: "A forest was restored in an area damaged by mining.",
                },
                {
                  kind: "text",
                  text: "A variety of native fig trees were planted, which are important for",
                },
                {
                  kind: "text",
                  text: "– supporting many wildlife species",
                },
                {
                  kind: "gap",
                  n: 37,
                  text: "– increasing the ____ of recovery by attracting animals and birds,",
                  answer: ["speed"],
                  why: '"They are central to tropical reforestation projects as they accelerate the speed of the recovery process by attracting animals and birds..."',
                },
                {
                  kind: "gap",
                  n: 38,
                  text: "  e.g. ____ were soon attracted to the area.",
                  answer: ["monkeys"],
                  why: '"At this site, for example, after only three rainy seasons, monkeys started visiting to eat the fig fruits..."',
                },
              ],
            },
            {
              heading: "Involving local communities",
              items: [
                {
                  kind: "gap",
                  n: 39,
                  text: "Destruction of mangrove forests in Madagascar made it difficult for people to make a living from ____.",
                  answer: ["fishing"],
                  why: '"Destruction of the mangrove forests had a terrible impact on plant and animal life, and also badly affected the fishing industry, which was a major source of employment..."',
                },
                {
                  kind: "text",
                  text: "The mangrove reforestation project:",
                },
                {
                  kind: "text",
                  text: "– provided employment for local people",
                },
                {
                  kind: "text",
                  text: "– restored a healthy ecosystem",
                },
                {
                  kind: "gap",
                  n: 40,
                  text: "– protects against the higher risk of ____.",
                  answer: ["flooding"],
                  why: '"The mangroves also act as a defence against the increased threat of flooding caused by climate change."',
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Lecturer",
          text: "Tree planting now dominates political and popular agendas and is often presented as an easy answer to the climate crisis, as well as a way for business corporations to offset their carbon emissions. But unfortunately, tree planting isn't as straightforward as some people think. When the wrong trees are planted in the wrong place, it can do considerably more damage than good, failing to help either people or the environment.",
        },
        {
          text: "Reforestation projects are currently being undertaken on a huge scale in many countries and it's crucial that the right trees are selected. A mix of species should always be planted, typical of the local natural forest ecosystem and including rare and endangered species in order to create a rich ecosystem. It's important to avoid non-native species that could become invasive. Invasive species are a significant contributor to the current global biodiversity crisis and are often in competition with native species and may threaten their long-term survival.",
        },
        {
          text: "Restoring biodiversity that will maximise carbon capture is key when reforesting an area, but ideally any reforestation project should have several goals. These could include selecting trees that can contribute to wildlife conservation, improve the availability of food for the local community and maintain the stability of soil systems. Meeting as many of these goals as possible, whilst doing no harm to local communities, native ecosystems and vulnerable species, is the sign of a highly successful tree-planting scheme. To ensure the survival and resilience of a planted forest, it's vital to use tree seeds with appropriate levels of genetic diversity: the amount of genetic variation found within a species essential for their survival. Using seeds with low genetic diversity generally lowers the resilience of restored forests, which can make them vulnerable to disease and unable to adapt to climate change.",
        },
        {
          text: "Choosing the right location for reforestation projects is as important as choosing the right trees. Ultimately, the best area for planting trees would be in formerly forested areas that are in poor condition. It's better to avoid non-forested landscapes such as natural grasslands, savannas or wetlands as these ecosystems already contribute greatly to capturing carbon. It would also be advantageous to choose an area where trees could provide other benefits, such as recreational spaces. Reforesting areas which are currently exploited for agriculture should be avoided as this often leads to other areas being deforested.",
        },
        {
          text: "Large-scale reforestation projects require careful planning. Making the right decisions about where to plant trees depends on having the right information. Having detailed and up-to-date maps identifying high-priority areas for intervention is essential. Drone technology is a useful tool in helping to prioritise and monitor areas of degraded forest for restoration. In Brazil, it's being used to identify and quantify how parts of the Amazon are being devastated by human activities such as rearing cattle and illegal logging.",
        },
        {
          text: "A good example of where the right trees were picked to achieve a restored forest is in Lampang Province in Northern Thailand. A previously forested site which had been degraded through mining was reforested by a cement company together with Chiang Mai University. After spreading 60 cm of topsoil, they planted 14 different native tree species which included several species of fig. Figs are a keystone species because of the critical role they play in maintaining wildlife populations. They are central to tropical reforestation projects as they accelerate the speed of the recovery process by attracting animals and birds which act as natural seed dispersers. This helps to promote diversity through the healthy regrowth of a wide range of plant species. Unlike the majority of fruit trees, figs bear fruit all year round, providing a reliable food source for many species. At this site, for example, after only three rainy seasons, monkeys started visiting to eat the fig fruits, naturally dispersing seeds through defecation.",
        },
        {
          text: "Reforestation projects should always aim to make sure that local communities are consulted and involved in the decision-making process. The restoration of mangrove forests in Madagascar is an example of a project which has succeeded in creating real benefits for the community. Destruction of the mangrove forests had a terrible impact on plant and animal life, and also badly affected the fishing industry, which was a major source of employment for local people living in coastal areas. The reforestation project involved hiring local people to plant and care for the new mangrove trees. Millions of mangrove trees have now been planted which has resulted in the return of a healthy aquatic ecosystem. The mangroves also act as a defence against the increased threat of flooding caused by climate change. What's more, the local economy is more stable and thousands more Madagascans are now able to send their children to school. One other important point to consider ...",
        },
      ],
    },
  ],
};
