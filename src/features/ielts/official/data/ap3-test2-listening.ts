import type { OfficialListening } from "../types";

export const ap3Test2Listening: OfficialListening = {
  audioSrc: "/ielts/official/ap3-test-2.mp3",
  durationMinutes: 40,
  parts: [
    {
      part: 1,
      title: "Guitar Group",
      audioStartSec: 0,
      groups: [
        {
          kind: "notes",
          title: "Questions 1–6",
          instructions: "Complete the form below.",
          limit: "ONE WORD AND/OR A NUMBER",
          heading: "Guitar Group",
          sections: [
            {
              items: [
                {
                  kind: "gap",
                  n: 1,
                  text: "Coordinator: Gary ____",
                  answer: ["Mathieson", "mathieson"],
                  why: "Coleman: \"He's called a 'coordinator' — his name's Gary Mathieson... M-A-T-H-I-E-S-O-N.\"",
                },
                {
                  kind: "gap",
                  n: 2,
                  text: "Level: ____",
                  answer: ["beginners", "beginner"],
                  why: 'Coleman: "When I first spoke to Gary on the phone, he said it was a class for beginners..."',
                },
                {
                  kind: "gap",
                  n: 3,
                  text: "Place: the ____",
                  answer: ["college"],
                  why: 'Coleman: "...as the group got bigger, he decided to book a room at the college in town."',
                },
                {
                  kind: "gap",
                  n: 4,
                  text: "____ Street",
                  answer: ["New", "new"],
                  why: 'Coleman: "It\'s just beyond there at the bottom of New Street near the city roundabout."',
                },
                {
                  kind: "text",
                  text: "First floor, Room T347",
                },
                {
                  kind: "gap",
                  n: 5,
                  text: "Time: Thursday morning at ____",
                  answer: ["11", "11.00", "11:00", "11 am", "11am", "eleven", "eleven am"],
                  why: 'Coleman: "We meet on Thursdays. It used to be 10.30 and that suited me well, but now we meet at 11."',
                },
                {
                  kind: "gap",
                  n: 6,
                  text: "Recommended website: 'The perfect ____'",
                  answer: ["instrument"],
                  why: "Coleman: \"There's a website called 'The perfect instrument' that sells all kinds of guitars, violins and so on.\"",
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
          caption: "A typical 45-minute guitar lesson",
          columns: ["Time", "Activity", "Notes"],
          rows: [
            ["5 minutes", "tuning guitars", "using an app or by {{7}}"],
            [
              "10 minutes",
              "strumming chords using our thumbs",
              "keeping time while the teacher is {{8}}",
            ],
            ["15 minutes", "playing songs", "often listening to a {{9}} of a song"],
            [
              "10 minutes",
              "playing single notes and simple tunes",
              "playing together, then {{10}}",
            ],
            ["5 minutes", "noting things to practise at home", ""],
          ],
          gaps: [
            {
              n: 7,
              answer: ["ear"],
              why: 'Coleman: "Some people have an app they use, but others do it by ear."',
            },
            {
              n: 8,
              answer: ["clapping"],
              why: 'Coleman: "...we\'re so bad at keeping time, so Gary starts clapping to help us."',
            },
            {
              n: 9,
              answer: ["recording"],
              why: 'Coleman: "He often brings a recording of the song and plays it to us first."',
            },
            {
              n: 10,
              answer: ["alone"],
              why: 'Coleman: "The only trouble is that he sometimes gets us to play one at a time — you know, alone."',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Woman",
          text: "Hi Coleman, how are you?",
        },
        {
          speaker: "Coleman",
          text: "Good, thanks.",
        },
        {
          speaker: "Woman",
          text: "I wanted to have a chat with you because our friend Josh told me that you've joined a guitar group and it sounds interesting. I'd really like to learn myself.",
        },
        {
          speaker: "Coleman",
          text: "Why don't you come along? I'm sure there's room for another person.",
        },
        {
          speaker: "Woman",
          text: "Really? So — who runs the classes?",
        },
        {
          speaker: "Coleman",
          text: "He's called a 'coordinator' — his name's Gary Mathieson.",
        },
        {
          speaker: "Woman",
          text: "Let me note that down. Gary ... How do you spell his surname?",
        },
        {
          speaker: "Coleman",
          text: "It's M-A-T-H-I-E-S-O-N.",
        },
        {
          speaker: "Woman",
          text: "Right, thanks.",
        },
        {
          speaker: "Coleman",
          text: "He's retired, actually, but he's a really nice guy and he used to play in a lot of bands.",
        },
        {
          speaker: "Woman",
          text: "Thanks. So how long have you been going?",
        },
        {
          speaker: "Coleman",
          text: "About a month now.",
        },
        {
          speaker: "Woman",
          text: "And could you play anything before you started?",
        },
        {
          speaker: "Coleman",
          text: "I knew a few chords, but that's all.",
        },
        {
          speaker: "Woman",
          text: "I'm sure everyone will be better than me.",
        },
        {
          speaker: "Coleman",
          text: "That's what I thought, too. When I first spoke to Gary on the phone, he said it was a class for beginners, but I was still worried that everyone would be better than me, but we were all equally hopeless!",
        },
        {
          speaker: "Woman",
          text: "Oh, that's reassuring. So where do you meet?",
        },
        {
          speaker: "Coleman",
          text: "Well, when I joined the group, they were meeting in Gary's home, but as the group got bigger, he decided to book a room at the college in town. I prefer going there.",
        },
        {
          speaker: "Woman",
          text: "I know that place. I used to go to tap dancing classes there when I was at secondary school. I haven't been since, though and I can't remember what road it's in ... is it Lock Street?",
        },
        {
          speaker: "Coleman",
          text: "It's just beyond there at the bottom of New Street near the city roundabout.",
        },
        {
          speaker: "Woman",
          text: "Yes, of course.",
        },
        {
          speaker: "Coleman",
          text: "The guitar club is on the first floor in Room T347.",
        },
        {
          speaker: "Woman",
          text: "Right. And when do you meet? Is it at the weekend?",
        },
        {
          speaker: "Coleman",
          text: "We meet on Thursdays. It used to be 10.30 and that suited me well, but now we meet at 11. The class that's in there before us asked if they could have the room for another 30 minutes.",
        },
        {
          speaker: "Woman",
          text: "Oh, I see. Well, I'd love to come, but I don't have a guitar.",
        },
        {
          speaker: "Coleman",
          text: "Well, you can always buy a second-hand one. There's a website called 'The perfect instrument' that sells all kinds of guitars, violins and so on. I'm sure you'll find something there.",
        },
        {
          speaker: "Woman",
          text: "So what's a typical lesson like with Gary?",
        },
        {
          speaker: "Coleman",
          text: "Well, he always starts by getting us to tune our guitars. That takes about five minutes.",
        },
        {
          speaker: "Woman",
          text: "Uhuh.",
        },
        {
          speaker: "Coleman",
          text: "Some people have an app they use, but others do it by ear. Gary goes round and helps them. And while he's doing that, he tells us what he's going to do during the lesson.",
        },
        {
          speaker: "Woman",
          text: "Right.",
        },
        {
          speaker: "Coleman",
          text: "First, we usually spend about ten minutes doing some strumming.",
        },
        {
          speaker: "Woman",
          text: "So is that using ... what are they called ... plectrums?",
        },
        {
          speaker: "Coleman",
          text: "No — we just use our thumbs.",
        },
        {
          speaker: "Woman",
          text: "Much easier.",
        },
        {
          speaker: "Coleman",
          text: "Gary reminds us where to put our fingers for each chord and then we play them together. Sometimes we all just start laughing because we're so bad at keeping time, so Gary starts clapping to help us.",
        },
        {
          speaker: "Woman",
          text: "Do you learn to play any songs?",
        },
        {
          speaker: "Coleman",
          text: "Yes — we do at least one song with words and chords. I mean that's harder than you think.",
        },
        {
          speaker: "Woman",
          text: "Oh, I'm sure it is!",
        },
        {
          speaker: "Coleman",
          text: "That part of the lesson takes about 15 minutes. He often brings a recording of the song and plays it to us first. Then he hands out the song and if there's a new chord in it, we practise that before we play it together — but really slowly.",
        },
        {
          speaker: "Woman",
          text: "Do you do any finger picking?",
        },
        {
          speaker: "Coleman",
          text: "That's the last ten minutes of the lesson, when we pick out the individual notes from a tune he's made up. It's always quite simple.",
        },
        {
          speaker: "Woman",
          text: "That must be hard, though.",
        },
        {
          speaker: "Coleman",
          text: "It is, but people like it because they can really concentrate and if we're all playing well, it sounds quite impressive. The only trouble is that he sometimes gets us to play one at a time — you know, alone.",
        },
        {
          speaker: "Woman",
          text: "That's scary.",
        },
        {
          speaker: "Coleman",
          text: "It is, but I've got used to it now. At the end he spends about five minutes telling us what to practise for the following week.",
        },
        {
          speaker: "Woman",
          text: "Well, thanks Coleman. I'll go and have a look at that website, I think.",
        },
      ],
    },
    {
      part: 2,
      title: "Working as a Lifeboat Volunteer",
      audioStartSec: 482,
      groups: [
        {
          kind: "mcq",
          title: "Questions 11–16",
          instructions: "Choose the correct letter, A, B or C.",
          heading: "Working as a lifeboat volunteer",
          questions: [
            {
              n: 11,
              text: "What made David leave London and move to Northsea?",
              options: [
                { key: "A", label: "He was eager to develop a hobby." },
                { key: "B", label: "He wanted to work shorter hours." },
                { key: "C", label: "He found his job in website design unsatisfying." },
              ],
              answer: "A",
              why: '"I\'d been really keen on boats as a teenager, and I thought if I went to live by the sea I might be able to pursue that interest a bit more in my free time."',
            },
            {
              n: 12,
              text: "The Lifeboat Institution in Northsea was built with money provided by",
              options: [
                { key: "A", label: "a local organisation." },
                { key: "B", label: "a local resident." },
                { key: "C", label: "the local council." },
              ],
              answer: "B",
              why: '"It was built 15 years ago with funds provided by a generous member of the public who\'d lived here all her life."',
            },
            {
              n: 13,
              text: "In his health assessment, the doctor was concerned about the fact that David",
              options: [
                { key: "A", label: "might be colour blind." },
                { key: "B", label: "was rather short-sighted." },
                { key: "C", label: "had undergone eye surgery." },
              ],
              answer: "A",
              why: '"They gave me tests for colour blindness and they thought I might have a problem there, but it turned out I was OK."',
            },
            {
              n: 14,
              text: "After arriving at the lifeboat station, they aim to launch the boat within",
              options: [
                { key: "A", label: "five minutes." },
                { key: "B", label: "six to eight minutes." },
                { key: "C", label: "eight and a half minutes." },
              ],
              answer: "B",
              why: '"Our target\'s to get there in five minutes, then we try to get the boat off the dock and out to sea in another six to eight minutes."',
            },
            {
              n: 15,
              text: "As a 'helmsman', David has the responsibility of deciding",
              options: [
                { key: "A", label: "who will be the members of his crew." },
                { key: "B", label: "what equipment it will be necessary to take." },
                { key: "C", label: "if the lifeboat should be launched." },
              ],
              answer: "C",
              why: "\"And it's ultimately my decision whether it's safe to launch the boat.\"",
            },
            {
              n: 16,
              text: "As well as going out on the lifeboat, David",
              options: [
                { key: "A", label: "gives talks on safety at sea." },
                { key: "B", label: "helps with fundraising." },
                { key: "C", label: "recruits new volunteers." },
              ],
              answer: "A",
              why: '"...so I speak to youth groups and sailing clubs in the area about the sorts of problems that sailors and swimmers can have if the weather suddenly gets bad."',
            },
          ],
        },
        {
          kind: "mcq2",
          title: "Questions 17 and 18",
          instructions: "Choose TWO letters, A–E.",
          numbers: [17, 18],
          prompt: "Which TWO things does David say about the lifeboat volunteer training?",
          options: [
            { key: "A", label: "The residential course developed his leadership skills." },
            { key: "B", label: "The training in use of ropes and knots was quite brief." },
            { key: "C", label: "The training exercises have built up his mental strength." },
            {
              key: "D",
              label: "The casualty care activities were particularly challenging for him.",
            },
            {
              key: "E",
              label: "The wave tank activities provided practice in survival techniques.",
            },
          ],
          answers: ["C", "E"],
          why: 'David says the training has "given me the confidence to deal with extreme situations without panicking" (C) and the wave-tank let volunteers "get experience at what to do if the boat turned over in a storm at night" (E).',
        },
        {
          kind: "mcq2",
          title: "Questions 19 and 20",
          instructions: "Choose TWO letters, A–E.",
          numbers: [19, 20],
          prompt: "Which TWO things does David find most motivating about the work he does?",
          options: [
            { key: "A", label: "working as part of a team" },
            { key: "B", label: "experiences when working in winter" },
            { key: "C", label: "being thanked by those he has helped" },
            { key: "D", label: "the fact that it keeps him fit" },
            { key: "E", label: "the chance to develop new equipment" },
          ],
          answers: ["A", "B"],
          why: 'David highlights the close team ("They\'re a great group — we\'re like a family really", A) and winter callouts ("it\'s the colder months that can be the most rewarding time... you realise that you can make a huge difference to the outcome", B).',
        },
      ],
      transcript: [
        {
          speaker: "David",
          text: "I never really planned to be a lifeboat volunteer when I came to live in Northsea. I'd been working in London as a website designer, but although that was interesting, I didn't like city life. I'd been really keen on boats as a teenager, and I thought if I went to live by the sea I might be able to pursue that interest a bit more in my free time. Then I found that the Lifeboat Institution was looking for volunteers, so I decided to apply.",
        },
        {
          text: "The Lifeboat Institution building here in Northsea's hard to miss, it's one of the largest in the country. It was built 15 years ago with funds provided by a generous member of the public who'd lived here all her life. As the Lifeboat Institution is a charity that relies on that kind of donation, rather than funding provided by the government, that was a huge help to us.",
        },
        {
          text: "When I applied, I had to have a health assessment. The doctors were particularly interested in my vision. I used to be short-sighted, so I'd had to wear glasses, but I'd had laser eye surgery two years earlier so that was OK. They gave me tests for colour blindness and they thought I might have a problem there, but it turned out I was OK.",
        },
        {
          text: "When the coastguard gets an alert, all the volunteers are contacted and rush to the lifeboat station. Our target's to get there in five minutes, then we try to get the boat off the dock and out to sea in another six to eight minutes. Our team's proud that we usually achieve that — the average time across the country's eight and a half minutes.",
        },
        {
          text: "I've recently qualified as what's called a 'helmsman', which means I have the ultimate responsibility for the lifeboat. I have to check that the equipment we use is in working order — the crew have special life jackets that can support up to four people in the water. And it's ultimately my decision whether it's safe to launch the boat. But it's very rare not to launch it, even in the worst weather.",
        },
        {
          text: "As well as going out on the lifeboat, my work involves other things too. A lot of people underestimate how quickly conditions can change at sea, so I speak to youth groups and sailing clubs in the area about the sorts of problems that sailors and swimmers can have if the weather suddenly gets bad. We also have a lot of volunteers who organise activities to raise money for us, and we couldn't manage without them.",
        },
        {
          text: "The training we get is a continuous process, focusing on technical competence and safe handling techniques, and it's given me the confidence to deal with extreme situations without panicking. I was glad I'd done a first aid course before I started, as that's a big help with the casualty care activities we do. We've done a lot on how to deal with ropes and tie knots — that's an essential skill. After a year, I did a one-week residential course, led by specialists. They had a wave-tank where they could create extreme weather conditions — so we could get experience at what to do if the boat turned over in a storm at night, for example.",
        },
        {
          text: "Since I started, I've had to deal with a range of emergency situations. But the work's hugely motivating. It's not just about saving lives — I've learned a lot about the technology involved. My background in IT's been useful here, and I can use my expertise to help other volunteers. They're a great group — we're like a family really, which helps when you're dragging yourself out of bed on a cold stormy night. But actually, it's the colder months that can be the most rewarding time. That's when the incidents tend to be more serious, and you realise that you can make a huge difference to the outcome.",
        },
      ],
    },
    {
      part: 3,
      title: "Recycling Footwear",
      audioStartSec: 866,
      groups: [
        {
          kind: "mcq",
          title: "Questions 21–24",
          instructions: "Choose the correct letter, A, B or C.",
          questions: [
            {
              n: 21,
              text: "At first, Don thought the topic of recycling footwear might be too",
              options: [
                { key: "A", label: "limited in scope." },
                { key: "B", label: "hard to research." },
                { key: "C", label: "boring for listeners." },
              ],
              answer: "A",
              why: "Don: \"Well, before I started reading it, I thought recycling footwear, well, although it's quite interesting, perhaps there isn't enough to say about it...\"",
            },
            {
              n: 22,
              text: "When discussing trainers, Bella and Don disagree about",
              options: [
                { key: "A", label: "how popular they are among young people." },
                { key: "B", label: "how suitable they are for school." },
                { key: "C", label: "how quickly they wear out." },
              ],
              answer: "B",
              why: 'Don: "...don\'t they look a bit casual for school uniform? I don\'t think they\'re right for that." — Bella: "Actually, I think some of them look quite smart on pupils..."',
            },
            {
              n: 23,
              text: "Bella says that she sometimes recycles shoes because",
              options: [
                { key: "A", label: "they no longer fit." },
                { key: "B", label: "she no longer likes them." },
                { key: "C", label: "they are no longer in fashion." },
              ],
              answer: "B",
              why: "Bella: \"I've recycled some perfectly good shoes, that haven't gone out of fashion and still fit, just because they don't look great on me any more.\"",
            },
            {
              n: 24,
              text: "What did the article say that confused Don?",
              options: [
                { key: "A", label: "Public consumption of footwear has risen." },
                { key: "B", label: "Less footwear is recycled now than in the past." },
                { key: "C", label: "People dispose of more footwear than they used to." },
              ],
              answer: "B",
              why: "Don: \"But then it said that the amount of recycled footwear has fallen: it's 6 percent now compared to a previous level of 11 percent. That doesn't seem to make sense.\"",
            },
          ],
        },
        {
          kind: "match",
          title: "Questions 25–28",
          instructions:
            "What reasons did the recycling manager give for rejecting footwear, according to the students? Choose FOUR answers from the box and write the correct letter, A–F, next to Questions 25–28.",
          boxTitle: "Reasons",
          questionsHeading: "Footwear",
          choices: [
            { key: "A", label: "one shoe was missing" },
            { key: "B", label: "the colour of one shoe had faded" },
            { key: "C", label: "one shoe had a hole in it" },
            { key: "D", label: "the shoes were brand new" },
            { key: "E", label: "the shoes were too dirty" },
            { key: "F", label: "the stitching on the shoes was broken" },
          ],
          questions: [
            {
              n: 25,
              text: "the high-heeled shoes",
              answer: "E",
              why: 'Don: "...in a very wet field so the heels were too stained with mud and grass to re-sell them."',
            },
            {
              n: 26,
              text: "the ankle boots",
              answer: "B",
              why: 'Don: "One of the shoes was a much lighter shade than the other one — it had obviously been left in the sun."',
            },
            {
              n: 27,
              text: "the baby shoes",
              answer: "A",
              why: "Bella: \"You'd think it would have been easy to find the other, but it wasn't.\"",
            },
            {
              n: 28,
              text: "the trainers",
              answer: "C",
              why: 'Don: "One of the soles was so worn under the foot that you could put your finger through it."',
            },
          ],
        },
        {
          kind: "mcq",
          title: "Questions 29–30",
          instructions: "Choose the correct letter, A, B or C.",
          questions: [
            {
              n: 29,
              text: "Why did the project to make 'new' shoes out of old shoes fail?",
              options: [
                { key: "A", label: "People believed the 'new' pairs of shoes were unhygienic." },
                {
                  key: "B",
                  label: "There were not enough good parts to use in the old shoes.",
                },
                { key: "C", label: "The shoes in the 'new' pairs were not completely alike." },
              ],
              answer: "C",
              why: "Bella: \"Well, people didn't refuse them for that reason [germs], did they? It was because the pairs of shoes weren't identical.\"",
            },
            {
              n: 30,
              text: "Bella and Don agree that they can present their topic",
              options: [
                { key: "A", label: "from a new angle." },
                { key: "B", label: "with relevant images." },
                { key: "C", label: "in a straightforward way." },
              ],
              answer: "A",
              why: 'Bella: "It\'s not as simple as you first think, and we can show that by taking a very different approach to it." — Don: "Absolutely."',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Bella",
          text: "Hi Don — did you get the copy of the article on recycling footwear that I emailed you?",
        },
        {
          speaker: "Don",
          text: "Yeah — it's here ... I've had a look at it.",
        },
        {
          speaker: "Bella",
          text: "So do you think it's a good topic for our presentation?",
        },
        {
          speaker: "Don",
          text: "Well, before I started reading it, I thought recycling footwear, well, although it's quite interesting, perhaps there isn't enough to say about it, cos we put shoes in recycling bins, they go to charity shops and that's about it.",
        },
        {
          speaker: "Bella",
          text: "... but there's much more to it than that.",
        },
        {
          speaker: "Don",
          text: "I realise that now and I'm keen to research the topic more.",
        },
        {
          speaker: "Bella",
          text: "That's great.",
        },
        {
          speaker: "Don",
          text: "One of the things I didn't realise until I read the article was just how many pairs of trainers get recycled!",
        },
        {
          speaker: "Bella",
          text: "Well, a lot of young people wear them all the time now. They've become more popular than ordinary shoes.",
        },
        {
          speaker: "Don",
          text: "I know. I guess they are very hard-wearing, but don't they look a bit casual for school uniform? I don't think they're right for that.",
        },
        {
          speaker: "Bella",
          text: "Actually, I think some of them look quite smart on pupils ... better than a scruffy old pair of shoes. So do you keep shoes a long time?",
        },
        {
          speaker: "Don",
          text: "Yes. Though I do tend to wear my old pairs for doing dirty jobs like cleaning my bike.",
        },
        {
          speaker: "Bella",
          text: "I must admit, I've recycled some perfectly good shoes, that haven't gone out of fashion and still fit, just because they don't look great on me any more. That's awful isn't it?",
        },
        {
          speaker: "Don",
          text: "I think it's common because there's so much choice. The article did say that recent sales of footwear have increased enormously.",
        },
        {
          speaker: "Bella",
          text: "That didn't surprise me.",
        },
        {
          speaker: "Don",
          text: "No. But then it said that the amount of recycled footwear has fallen: it's 6 percent now compared to a previous level of 11 percent. That doesn't seem to make sense.",
        },
        {
          speaker: "Bella",
          text: "That's because not everything goes through the recycling process. Some footwear just isn't good enough to re-sell, for one reason or another, and gets rejected. So let's find some examples in the article of footwear that was rejected for recycling.",
        },
        {
          speaker: "Don",
          text: "OK. I think there are some in the interview with the recycling manager. Yeah — here it is.",
        },
        {
          speaker: "Bella",
          text: "Mmm. Let's start with the ladies' high-heeled shoes. What did he say about those?",
        },
        {
          speaker: "Don",
          text: "He said they were probably expensive — the material was suede and they were beige in colour — it looked like someone had only worn them once, but in a very wet field so the heels were too stained with mud and grass to re-sell them.",
        },
        {
          speaker: "Bella",
          text: "OK ... and the leather ankle boots. What was wrong with them?",
        },
        {
          speaker: "Don",
          text: "Apparently, the heels were worn — but that wasn't the problem. One of the shoes was a much lighter shade than the other one — it had obviously been left in the sun. I suppose even second-hand shoes should look the same!",
        },
        {
          speaker: "Bella",
          text: "Sure. Then there were the red baby shoes.",
        },
        {
          speaker: "Don",
          text: "Oh yes — we're told to tie shoes together when we put them in a recycling bin, but people often don't bother.",
        },
        {
          speaker: "Bella",
          text: "You'd think it would have been easy to find the other, but it wasn't. That was a shame because they were obviously new.",
        },
        {
          speaker: "Don",
          text: "The trainers were interesting. He said they looked like they'd been worn by a marathon runner.",
        },
        {
          speaker: "Bella",
          text: "Yeah — weren't they split?",
        },
        {
          speaker: "Don",
          text: "Not exactly. One of the soles was so worn under the foot that you could put your finger through it. Well, we could certainly use some of those examples in our presentation to explain why 90 percent of shoes that people take to recycling centres or bins get thrown into landfill.",
        },
        {
          speaker: "Bella",
          text: "Mmm. What did you think about the project his team set up to avoid this by making new shoes out of the good parts of old shoes?",
        },
        {
          speaker: "Don",
          text: "It sounded like a good idea. They get so many shoes, they should be able to match parts. I wasn't surprised that it failed, though. I mean who wants to buy second-hand shoes really? Think of all the germs you could catch!",
        },
        {
          speaker: "Bella",
          text: "Well, people didn't refuse them for that reason, did they? It was because the pairs of shoes weren't identical.",
        },
        {
          speaker: "Don",
          text: "They still managed to ship them overseas, though.",
        },
        {
          speaker: "Bella",
          text: "That's another area we need to discuss.",
        },
        {
          speaker: "Don",
          text: "You know I used to consider this topic just from my own perspective, by thinking about my own recycling behaviour without looking at the bigger picture. So much happens once shoes leave the recycling area.",
        },
        {
          speaker: "Bella",
          text: "It's not as simple as you first think, and we can show that by taking a very different approach to it.",
        },
        {
          speaker: "Don",
          text: "Absolutely. So let's discuss ...",
        },
      ],
    },
    {
      part: 4,
      title: "Tardigrades",
      audioStartSec: 1277,
      groups: [
        {
          kind: "notes",
          title: "Questions 31–40",
          instructions: "Complete the notes below.",
          limit: "ONE WORD ONLY",
          heading: "Tardigrades",
          sections: [
            {
              items: [
                {
                  kind: "text",
                  text: "more than 1,000 species, 0.05–1.2 millimetres long",
                },
                {
                  kind: "gap",
                  n: 31,
                  text: "also known as water 'bears' (due to how they ____) and 'moss piglets'",
                  answer: ["move"],
                  why: "\"They are also sometimes called 'water bears': 'water' because that's where they thrive best, and 'bear' because of the way they move.\"",
                },
              ],
            },
            {
              heading: "Physical appearance",
              items: [
                {
                  kind: "gap",
                  n: 32,
                  text: "a ____ round body and four pairs of legs",
                  answer: ["short"],
                  why: '"They have a body which is short, and also rounded — a bit like a barrel — and the body comprises four segments."',
                },
                {
                  kind: "gap",
                  n: 33,
                  text: "claws or ____ for gripping",
                  answer: ["discs"],
                  why: '"I should also say that some species don\'t have any claws; what they have are discs, and these work by means of suction. They enable the tardigrade to cling on to surfaces or to grip its prey."',
                },
                {
                  kind: "text",
                  text: "absence of respiratory organs",
                },
                {
                  kind: "gap",
                  n: 34,
                  text: "body filled with a liquid that carries both ____ and blood",
                  answer: ["oxygen"],
                  why: '"Instead, oxygen and also blood are transported in a fluid that fills the cavity of the body."',
                },
                {
                  kind: "gap",
                  n: 35,
                  text: "mouth shaped like a ____ with teeth called stylets",
                  answer: ["tube"],
                  why: "\"The tardigrade's mouth is a kind of tube that can open outwards to reveal teeth-like structures known as 'stylets'.\"",
                },
              ],
            },
            {
              heading: "Habitat",
              items: [
                {
                  kind: "text",
                  text: "often found at the bottom of a lake or on plants",
                },
                {
                  kind: "gap",
                  n: 36,
                  text: "very resilient and can exist in very low or high ____",
                  answer: ["temperatures"],
                  why: '"...and they\'re also able to withstand temperatures as cold as −200 degrees centigrade, or highs of more than 148 degrees centigrade..."',
                },
              ],
            },
            {
              heading: "Cryptobiosis",
              items: [
                {
                  kind: "text",
                  text: "In dry conditions, they roll into a ball called a 'tun'.",
                },
                {
                  kind: "text",
                  text: "They stay alive with a much lower metabolism than usual.",
                },
                {
                  kind: "gap",
                  n: 37,
                  text: "A type of ____ ensures their DNA is not damaged.",
                  answer: ["protein"],
                  why: '"While in a state of cryptobiosis, tardigrades produce a protein that protects their DNA."',
                },
                {
                  kind: "gap",
                  n: 38,
                  text: "Research is underway to find out how many days they can stay alive in ____.",
                  answer: ["space"],
                  why: '"There are currently several tests taking place in space, to determine how long tardigrades might be able to survive there."',
                },
              ],
            },
            {
              heading: "Feeding",
              items: [
                {
                  kind: "gap",
                  n: 39,
                  text: "consume liquids, e.g., those found in moss or ____",
                  answer: ["seaweed"],
                  why: '"They suck the juices from moss, or extract fluid from seaweed..."',
                },
                {
                  kind: "text",
                  text: "may eat other tardigrades",
                },
              ],
            },
            {
              heading: "Conservation status",
              items: [
                {
                  kind: "gap",
                  n: 40,
                  text: "They are not considered to be ____.",
                  answer: ["endangered"],
                  why: '"...tardigrades have not been evaluated by the International Union for Conservation of Nature and are not on any endangered list."',
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Speaker",
          text: "For my project on invertebrates, I chose to study tardigrades. These are microscopic — or to be more precise — near-microscopic animals. There are well over a thousand known species of these tiny animals, which belong to the phylum Tardigrada. Most tardigrades range in length from 0.05 to 1 millimetre, though the largest species can grow to be 1.2 millimetres in length. They are also sometimes called 'water bears': 'water' because that's where they thrive best, and 'bear' because of the way they move. 'Moss piglet' is another name for tardigrades because of the way they look when viewed from the front. They were first discovered in Germany in 1773 by Johann Goeze, who coined the name Tardigrada.",
        },
        {
          text: "As I say, there are many different species of tardigrade — too many to describe here — but, generally speaking, the different species share similar physical traits. They have a body which is short, and also rounded — a bit like a barrel — and the body comprises four segments. Each segment has a pair of legs, at the end of which are between four and eight sharp claws. I should also say that some species don't have any claws; what they have are discs, and these work by means of suction. They enable the tardigrade to cling on to surfaces or to grip its prey. Within the body, there are no lungs, or any organs for breathing at all. Instead, oxygen and also blood are transported in a fluid that fills the cavity of the body.",
        },
        {
          text: "As far as the tardigrade's head is concerned, the best way I can describe this is that it looks rather strange — a bit squashed even — though many of the websites I looked at described its appearance as cute, which isn't exactly very scientific. The tardigrade's mouth is a kind of tube that can open outwards to reveal teeth-like structures known as 'stylets'. These are sharp enough to pierce plant or animal cells.",
        },
        {
          text: "So, where are tardigrades found? Well, they live in every part of the world, in a variety of habitats: most commonly, on the bed of a lake, or on many kinds of plants or in very wet environments. There's been some interesting research which has found that tardigrades are capable of surviving radiation and very high pressure, and they're also able to withstand temperatures as cold as −200 degrees centigrade, or highs of more than 148 degrees centigrade, which is incredibly hot.",
        },
        {
          text: "It has been said that tardigrades could survive long after human beings have been wiped out, even in the event of an asteroid hitting the earth. If conditions become too extreme and tardigrades are at risk of drying out, they enter a state called cryptobiosis. They curl into a ball, called a tun — that's T-U-N — by retracting their head and legs, and their metabolism drops to less than one percent of normal levels. They can remain like this until they are re-introduced to water, when they will come back to life in a matter of a few hours. While in a state of cryptobiosis, tardigrades produce a protein that protects their DNA. In 2016, scientists revived two tardigrades that had been tuns for more than 30 years. There was a report that, in 1948, a 120-year-old tun was revived, but this experiment has never been repeated. There are currently several tests taking place in space, to determine how long tardigrades might be able to survive there. I believe the record so far is 10 days.",
        },
        {
          text: "So, erm, moving on. In terms of their diet, tardigrades consume liquids in order to survive. Although they have teeth, they don't use these for chewing. They suck the juices from moss, or extract fluid from seaweed, but some species prey on other tardigrades, from other species or within their own. I suppose this isn't surprising, given that tardigrades are mainly comprised of liquid and are coated with a type of gel.",
        },
        {
          text: "Finally, I'd like to mention the conservation status of tardigrades. It is estimated that they have been in existence for approximately half a billion years and, in that time, they have survived five mass extinctions. So, it will probably come as no surprise to you, that tardigrades have not been evaluated by the International Union for Conservation of Nature and are not on any endangered list. Some researchers have described them as thriving. Does anyone have any questions they'd like to ask?",
        },
      ],
    },
  ],
};
