import type { OfficialListening } from "../types";

export const cam21Test4Listening: OfficialListening = {
  audioSrc: "/ielts/cam21/test-4.mp3",
  durationMinutes: 40,
  parts: [
    {
      part: 1,
      title: "Survey about shopping in Broadbeach",
      audioStartSec: 0,
      groups: [
        {
          kind: "notes",
          title: "Questions 1–10",
          instructions: "Complete the form below.",
          limit: "ONE WORD ONLY",
          heading: "Survey about shopping in Broadbeach",
          sections: [
            {
              items: [
                {
                  kind: "gap",
                  n: 1,
                  text: "Name: Martyn ____",
                  answer: ["Leigh"],
                  why: 'Martyn spells his surname out: "It\'s L-E-I-G-H."',
                },
                {
                  kind: "gap",
                  n: 2,
                  text: "Today's journey to Broadbeach town centre: used his ____",
                  answer: ["motorbike"],
                  why: "He says: \"normally I catch the bus, but I'm on my motorbike today because I'm going to work later.\"",
                },
                {
                  kind: "gap",
                  n: 3,
                  text: "Purpose of today's trip: has visited the ____",
                  answer: ["hairdresser"],
                  why: 'He says: "I\'ve just been to the hairdresser. You see, I have a job interview at the council in a few days."',
                },
                {
                  kind: "gap",
                  n: 4,
                  text: "looking for a new ____",
                  answer: ["suit"],
                  why: 'He adds: "And now I\'m on my way to buy a suit that I can wear to the interview."',
                },
                {
                  kind: "gap",
                  n: 5,
                  text: "collecting ____ (after repair)",
                  answer: ["laptop"],
                  why: 'He says: "I\'ve got to go and pick up my laptop. It broke a couple of days ago so I took it to the shop to get it fixed."',
                },
                {
                  kind: "gap",
                  n: 6,
                  text: "Preferred day for shopping: ____",
                  answer: ["Monday"],
                  why: "He says: \"If I'm free on a Monday, that's when I choose to come into town. The shops are less busy then, which I always prefer.\"",
                },
              ],
            },
            {
              heading: "Opinions about shopping in the town centre",
              items: [
                { kind: "text", text: "Finds the service in shops is excellent" },
                {
                  kind: "gap",
                  n: 7,
                  text: "Thinks there are too many places selling ____",
                  answer: ["coffee"],
                  why: 'Asked about the many new coffee shops, he replies: "No, there are too many of them."',
                },
                {
                  kind: "gap",
                  n: 8,
                  text: "Would like more places to buy ____",
                  answer: ["books"],
                  why: "He says: \"there's only one place that sells books at the moment. It'd be nice to have a choice, you know.\"",
                },
              ],
            },
            {
              heading: "Opinions about new out-of-town Shopping Centre",
              items: [
                {
                  kind: "gap",
                  n: 9,
                  text: "Likes the ____ best",
                  answer: ["plants"],
                  why: 'He says: "The glass roof is certainly impressive. But my favourite thing is the plants they\'ve put around the building."',
                },
                {
                  kind: "gap",
                  n: 10,
                  text: "Believes the ____ is unnecessary",
                  answer: ["cinema"],
                  why: 'Asked about the new cinema, he replies: "I can\'t see any advantage in having it there because the one in town is actually bigger."',
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "WOMAN",
          text: "Good morning. I'm doing a survey of shoppers in Broadbeach. Would you have a few minutes to spare to answer some questions?",
        },
        { speaker: "MAN", text: "Oh ... erm ... yes, I guess that would be OK." },
        { speaker: "WOMAN", text: "Thank you very much. Everybody seems so busy today." },
        { speaker: "MAN", text: "Well actually I don't have loads of time, so ..." },
        {
          speaker: "WOMAN",
          text: "Oh yes, of course. It really won't take long. Could I start by taking your name please?",
        },
        { speaker: "MAN", text: "Martyn Leigh. Martyn's with a Y." },
        { speaker: "WOMAN", text: "And is your family name spelt L-double-E?" },
        { speaker: "MAN", text: "It's L-E-I-G-H." },
        {
          speaker: "WOMAN",
          text: "Thank you. We don't actually publish your name or details. It just makes it easier for me to identify people when I look at all the results at the end.",
        },
        { speaker: "MAN", text: "I see." },
        { speaker: "WOMAN", text: "And can I ask, how did you get into town today?" },
        {
          speaker: "MAN",
          text: "Well, normally I catch the bus, but I'm on my motorbike today because I'm going to work later.",
        },
        {
          speaker: "WOMAN",
          text: "And could you tell me what you're doing this morning, I mean, the reason for your trip into town?",
        },
        {
          speaker: "MAN",
          text: "I've just been to the hairdresser. You see, I have a job interview at the council in a few days.",
        },
        { speaker: "WOMAN", text: "Oh really! Well, good luck with that." },
        {
          speaker: "MAN",
          text: "Thanks a lot. And now I'm on my way to buy a suit that I can wear to the interview. I don't actually own one at the moment!",
        },
        { speaker: "WOMAN", text: "OK. Is that everything you're planning to do in town?" },
        {
          speaker: "MAN",
          text: "Yeah. Well, I've got to go and pick up my laptop. It broke a couple of days ago so I took it to the shop to get it fixed. They had to order a spare part, but apparently it's ready for collection now. I can't wait to get it back.",
        },
        {
          speaker: "WOMAN",
          text: "I'm sure. I hate it when my technology breaks down .... One more thing, it's Saturday today — is that when you like to do your shopping?",
        },
        {
          speaker: "MAN",
          text: "Well it's more a question of when I'm free. If I'm free on a Monday, that's when I choose to come into town. The shops are less busy then, which I always prefer.",
        },
        {
          speaker: "WOMAN",
          text: "So, I'd like to ask you a few more questions to get your views about shopping in Broadbeach, if that's OK.",
        },
        { speaker: "MAN", text: "Sure. What would you like to know specifically?" },
        { speaker: "WOMAN", text: "What would you say you like best about the shops here?" },
        { speaker: "MAN", text: "I'd probably say it's the service you get wherever you go." },
        {
          speaker: "WOMAN",
          text: "OK. And what do you think about the range of shops in Broadbeach?",
        },
        { speaker: "MAN", text: "Oh you can get almost anything you want here." },
        {
          speaker: "WOMAN",
          text: "And what about recent changes? What do you like and dislike about them? For example, there are a lot of new coffee shops now, are you enjoying them?",
        },
        {
          speaker: "MAN",
          text: "No, there are too many of them. It's a shame as those places could be occupied by other kinds of shops.",
        },
        { speaker: "WOMAN", text: "What would you like to see instead?" },
        {
          speaker: "MAN",
          text: "Well, I think we have enough clothing shops. But there's only one place that sells books at the moment. It'd be nice to have a choice, you know.",
        },
        {
          speaker: "WOMAN",
          text: "Right. And have you been to the new shopping centre outside Broadbeach yet, Martyn?",
        },
        { speaker: "MAN", text: "Yes, once or twice. It's not that far from where I live." },
        { speaker: "WOMAN", text: "It's a very modern-looking building, isn't it?" },
        {
          speaker: "MAN",
          text: "Yes, and it's lovely. The glass roof is certainly impressive. But my favourite thing is the plants they've put around the building. They're amazing, and so big already.",
        },
        {
          speaker: "WOMAN",
          text: "And what about the entertainment facilities? Have you used any of them yet? Like the new cinema?",
        },
        {
          speaker: "MAN",
          text: "Nah, not yet. I can't see any advantage in having it there because the one in town is actually bigger.",
        },
        { speaker: "WOMAN", text: "OK, well thank you so much for ..." },
      ],
    },
    {
      part: 2,
      title: "Annual business exhibition",
      audioStartSec: 423,
      groups: [
        {
          kind: "mcq2",
          title: "Questions 11 and 12",
          instructions: "Choose TWO letters, A–E.",
          numbers: [11, 12],
          prompt:
            "In which TWO areas of the business exhibition did James Craig promote his company last year?",
          options: [
            { key: "A", label: "the Digital Marketing Centre" },
            { key: "B", label: "the TalkCon Zone" },
            { key: "C", label: "the Breakout area" },
            { key: "D", label: "the Business Village" },
            { key: "E", label: "the Business Connections Zone" },
          ],
          answers: ["C", "E"],
          why: 'James used the Business Village in his first year; last year "we used that [the Breakout area] again last year" (C) and "Last year we also sponsored the innovative Business Connections Zone" (E).',
        },
        {
          kind: "mcq2",
          title: "Questions 13 and 14",
          instructions: "Choose TWO letters, A–E.",
          numbers: [13, 14],
          prompt:
            "Which TWO facts are given about discounts on popular brands available to exhibitors?",
          options: [
            { key: "A", label: "They are available to all members of exhibiting companies." },
            { key: "B", label: "They can be used for both food and clothing." },
            { key: "C", label: "They only apply if people spend at least £400." },
            { key: "D", label: "They can be used by family members." },
            { key: "E", label: "The percentage saved is always the same." },
          ],
          answers: ["A", "B"],
          why: 'The speaker notes discounts cover "major high street fashion and jewellery outlets, as well as grocery chains" (B) and "The scheme is available to every member of your organisation" (A). £400 was the average saving, not a minimum spend, and rates vary from 3.5% to 15%.',
        },
        {
          kind: "match",
          title: "Questions 15–20",
          instructions:
            "Which topic will each of the following speakers focus on? Choose SIX answers from the box and write the correct letter, A–G, next to Questions 15–20.",
          boxTitle: "Topics",
          choices: [
            { key: "A", label: "Supporting job seekers" },
            { key: "B", label: "Dealing with personal problems" },
            { key: "C", label: "Effects of an unexpectedly rapid expansion" },
            { key: "D", label: "A global range of business experiences" },
            { key: "E", label: "Coping with financial set-backs" },
            { key: "F", label: "Developing a company in response to changing markets" },
            { key: "G", label: "Combining business success with contributions to charities" },
          ],
          questionsHeading: "Speakers",
          questions: [
            {
              n: 15,
              text: "Jim Clowrie",
              answer: "C",
              why: '"Rather to his surprise this became a bit of a sensation, and in a remarkably short time he had opened an amazing 76 restaurants worldwide. He\'ll be telling you how it all happened, and how it changed his life."',
            },
            {
              n: 16,
              text: "David France",
              answer: "G",
              why: "\"David's company has gone from strength to strength but he isn't just interested in making money — he also makes regular donations to organisations helping those in need both in the UK and elsewhere in the world.\"",
            },
            {
              n: 17,
              text: "Oliver Stanton",
              answer: "D",
              why: 'After running businesses in Malaysia, Japan, Hong Kong and the UK, "He\'ll be telling you about what he discovered during his travels around the world about business practices in different cultures."',
            },
            {
              n: 18,
              text: "Francesca Heptonstall",
              answer: "A",
              why: "\"she's also passionate about helping people gain employment and organises an annual jobs fair, so she'll be concentrating on this in her talk.\"",
            },
            {
              n: 19,
              text: "Salman Khan",
              answer: "F",
              why: "Having transformed OBF Enterprises from publishing into digital marketing, \"He'll be talking about the need for flexibility to cope with new directions in today's business world.\"",
            },
            {
              n: 20,
              text: "Annie Craven",
              answer: "B",
              why: '"Her session will offer an interactive look at different obstacles in people\'s own lives, not just in business. She also looks at how you can overcome them."',
            },
          ],
        },
      ],
      transcript: [
        {
          text: "Hello and welcome to this podcast telling you about our annual business exhibition. This year, as always, it will be full of the very best speakers, features and innovations.",
        },
        {
          text: "Let me start by reading some feedback from James Craig, who's exhibited with us for the past two years. James says, 'I'm director of a company called TalkCon, which is an office phone system. The first year we exhibited, we had a stand in the Business Village, where we made a lot of useful contacts. We also used the Breakout area where people could sit down and relax, and try out our products, and due to popular request we used that again last year. Last year we also sponsored the innovative Business Connections Zone where people could leave their contact details on a board to contact other companies, and that also effectively raised our corporate profile. We're hoping that in the coming exhibition we'll also have a presence in the Digital Marketing Centre, which is clearly a key area for our company. And also maybe have our own TalkCon Zone, at some stage.'",
        },
        {
          text: "The exhibition's open from 8am to 11pm and there's a range of special events for you to enjoy in the evening.",
        },
        {
          text: "As well as a unique chance to publicise your company, businesses who exhibit with us can claim discounts on a number of popular brands, including major high street fashion and jewellery outlets, as well as grocery chains. Discounts available range from 3.5% up to an amazing 15%, so you can save a lot of money. In fact, the average saving made by each exhibitor came to over £400! The scheme is available to every member of your organisation so this is a benefit that really does have something for you all.",
        },
        {
          text: "Now let me tell you about some of our keynote speakers for this year's exhibition.",
        },
        {
          text: "Jim Clowrie started off selling vegetables from a small plot, then opened a small cafe. Rather to his surprise this became a bit of a sensation, and in a remarkably short time he had opened an amazing 76 restaurants worldwide. He'll be telling you how it all happened, and how it changed his life.",
        },
        {
          text: "David France will be giving an inspirational talk about how as a business-minded teenager he managed to set up his own company, and even to be the first person under 18 to get a business bank account. David's company has gone from strength to strength but he isn't just interested in making money — he also makes regular donations to organisations helping those in need both in the UK and elsewhere in the world.",
        },
        {
          text: "Oliver Stanton was born and educated in the UK, and then went to Malaysia where he set up a rubber-wood furniture business. He then built log houses in the mountains in Japan before moving to Hong Kong to set up a digital marketing business. After that he moved back to the UK with his wife Saiphin, and together they opened a Thai cafe. He'll be telling you about what he discovered during his travels around the world about business practices in different cultures.",
        },
        {
          text: "Francesca Heptonstall is a broadcaster and businesswoman who's known for her down-to-earth attitude. After winning a top job in a TV contest, she launched a number of online deal sites. Her main business interest is in technology, but she's also passionate about helping people gain employment and organises an annual jobs fair, so she'll be concentrating on this in her talk.",
        },
        {
          text: "Salman Khan is the Chief Executive of OBF Enterprises, and has turned around this business from a major publishing business to one of the UK's largest digital marketing service providers. He'll be talking about the need for flexibility to cope with new directions in today's business world.",
        },
        {
          text: "Finally, Annie Craven is a consultant and coach who works with people to create lasting changes in their business and life. Her session will offer an interactive look at different obstacles in people's own lives, not just in business. She also looks at how you can overcome them, whether you're starting out in business or at the top of your game. Now let me ...",
        },
      ],
    },
    {
      part: 3,
      title: "Presentation on houses of the future",
      audioStartSec: 850,
      groups: [
        {
          kind: "mcq",
          title: "Questions 21–23",
          instructions: "Choose the correct letter, A, B or C.",
          heading: "Presentation on houses of the future",
          questions: [
            {
              n: 21,
              text: "Which aspect of their presentation are Mia and Leo both concerned about?",
              options: [
                { key: "A", label: "meeting the deadline" },
                { key: "B", label: "finding suitable examples" },
                { key: "C", label: "including original ideas" },
              ],
              answer: "B",
              why: 'Leo says: "we\'ve got to support our points by referring to specific cases. So that\'ll need a lot of work." Mia agrees: "I\'m afraid so." (6 weeks is "not too much of a rush", and creative new suggestions are not required.)',
            },
            {
              n: 22,
              text: "The students decide to focus their assignment on housing for",
              options: [
                { key: "A", label: "family groups." },
                { key: "B", label: "old people." },
                { key: "C", label: "single people." },
              ],
              answer: "A",
              why: 'Mia proposes "housing for different generations living together" and Leo concludes: "I think your suggestion about intergenerational living might be more interesting — let\'s go with that."',
            },
            {
              n: 23,
              text: "The students agree that demand for accommodation in urban areas should be met by",
              options: [
                { key: "A", label: "repurposing offices and factories." },
                { key: "B", label: "constructing tall buildings." },
                { key: "C", label: "developing creative ideas for smaller homes." },
              ],
              answer: "B",
              why: 'Mia says: "But I think the solution is to design multi-storey apartment blocks." Leo agrees: "Building up rather than out, yes."',
            },
          ],
        },
        {
          kind: "match",
          title: "Questions 24–30",
          instructions:
            "What opinion is given about each of the following developments? Choose SEVEN answers from the box and write the correct letter, A–I, next to Questions 24–30.",
          boxTitle: "Opinions",
          choices: [
            { key: "A", label: "This could cause unnecessary anxiety." },
            { key: "B", label: "This would be especially beneficial for city residents." },
            { key: "C", label: "This would be challenging for young people." },
            { key: "D", label: "This would have environmental benefits." },
            { key: "E", label: "This could encourage creativity." },
            { key: "F", label: "This could lead to social problems." },
            { key: "G", label: "This could enable retired people to share a project." },
            { key: "H", label: "This would help some people but cause problems for others." },
            { key: "I", label: "This would suit both existing and new members of a household." },
          ],
          questionsHeading: "Developments",
          questions: [
            {
              n: 24,
              text: "use of roof space for gardens",
              answer: "B",
              why: 'Mia says: "it would greatly improve how you feel if you live in an urban high-rise."',
            },
            {
              n: 25,
              text: "shared working spaces",
              answer: "E",
              why: 'Leo notes: "That\'s often how new ideas get generated — by chatting to someone from a different profession."',
            },
            {
              n: 26,
              text: "moveable internal walls",
              answer: "I",
              why: "Leo gives two examples: adult children continuing to live with their parents (existing members) and an elderly relative moving in with the family (new members).",
            },
            {
              n: 27,
              text: "smart mirrors in bathrooms",
              answer: "A",
              why: 'Mia says: "People might worry about conditions which aren\'t serious at all."',
            },
            {
              n: 28,
              text: "bike sheds with charging points",
              answer: "D",
              why: 'Mia says: "That would encourage more people to cycle, instead of using their car. Much better for the planet."',
            },
            {
              n: 29,
              text: "restriction of cars to certain areas",
              answer: "H",
              why: 'Leo says a pedestrianised centre is "Great for families with children", while Mia points out: "what if you\'re disabled or elderly, and can\'t walk far? It wouldn\'t be so good for people like that."',
            },
            {
              n: 30,
              text: "communal vegetable plots",
              answer: "G",
              why: "Mia says neighbours could decide what to grow together: \"That'd be a great way for older people to get to know one another, especially if they're no longer going out to work.\"",
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "MIA",
          text: "You know that joint presentation we've got to do this semester, Leo?",
        },
        { speaker: "LEO", text: "On houses of the future?" },
        {
          speaker: "MIA",
          text: "That's right. I'm a bit concerned — are we meant to come up with creative new suggestions for these houses?",
        },
        {
          speaker: "LEO",
          text: "I don't think so. It's more a matter of reporting and evaluating possible developments. But we mustn't be too general, we've got to support our points by referring to specific cases. So that'll need a lot of work.",
        },
        { speaker: "MIA", text: "I'm afraid so. When's it got to be done by?" },
        { speaker: "LEO", text: "In about 6 weeks, so that's not too much of a rush." },
        {
          speaker: "MIA",
          text: "Good. We'd better decide now what type of housing we're going to focus on. How about housing for different generations living together?",
        },
        { speaker: "LEO", text: "We could do. Or accommodation for one person?" },
        {
          speaker: "MIA",
          text: "I think someone else is doing that. I was wondering about housing for the elderly? That's likely to become more important.",
        },
        {
          speaker: "LEO",
          text: "Yeah that's true. But I think your suggestion about intergenerational living might be more interesting — let's go with that.",
        },
        {
          speaker: "MIA",
          text: "OK. Now I think the future demand is mainly going to be for accommodation in urban areas.",
        },
        {
          speaker: "LEO",
          text: "So one way of meeting that demand might be to use existing commercial buildings and adapt them to form accommodation ...",
        },
        {
          speaker: "MIA",
          text: "... or come up with original ways of organising space so that people can live in smaller homes. But I think the solution is to design multi-storey apartment blocks.",
        },
        { speaker: "LEO", text: "Building up rather than out, yes." },
        {
          speaker: "MIA",
          text: "Let's think of some specific developments for houses of the future.",
        },
        {
          speaker: "LEO",
          text: "OK. How about increased use of roof space on high-rise buildings for gardens.",
        },
        {
          speaker: "MIA",
          text: "Yes. In fact it doesn't have to be high-rise, you can do it on a one-storey building in a suburb, but it would greatly improve how you feel if you live in an urban high-rise.",
        },
        { speaker: "LEO", text: "Especially if you don't have a balcony." },
        {
          speaker: "MIA",
          text: "Yes. I think homes of the future will all need access to a shared working space, somewhere in the same building or group of houses, where people can go and work instead of just having a laptop on the kitchen table.",
        },
        {
          speaker: "LEO",
          text: "Yes, so they aren't having to travel to an office but can still interact with others. That's often how new ideas get generated — by chatting to someone from a different profession.",
        },
        {
          speaker: "MIA",
          text: "Yeah. I read about a type of design where the internal walls of an apartment are moveable, so the space can be adapted over time as people's needs change.",
        },
        {
          speaker: "LEO",
          text: "Like when children leave school and start working but still continue to live with their parents for many years? Or when an elderly relative moves in with the family ... it would mean they could still have their own space, specially designed for their needs.",
        },
        {
          speaker: "MIA",
          text: "Yes. Have you heard about those smart bathroom mirrors which can monitor people's health? They recognise signs of illness and contact a doctor automatically?",
        },
        { speaker: "LEO", text: "Hmm, not so sure they're a good idea." },
        {
          speaker: "MIA",
          text: "Nor am I. People might worry about conditions which aren't serious at all.",
        },
        {
          speaker: "LEO",
          text: "What about transport? Wouldn't it be good if there were bike sheds with charging points, so people could store their electric bikes securely and charge them up at the same time.",
        },
        {
          speaker: "MIA",
          text: "Yes. That would encourage more people to cycle, instead of using their car. Much better for the planet.",
        },
        {
          speaker: "LEO",
          text: "I read about one housing development where cars had to be left just outside it, so the centre was all a pedestrianised area. Great for families with children.",
        },
        {
          speaker: "MIA",
          text: "Maybe. But what if you're disabled or elderly, and can't walk far? It wouldn't be so good for people like that.",
        },
        { speaker: "LEO", text: "No." },
        {
          speaker: "MIA",
          text: "I saw a scheme for communal vegetable plots, where neighbours could decide what to grow together. That'd be a great way for older people to get to know one another, especially if they're no longer going out to work.",
        },
        {
          speaker: "LEO",
          text: "Yes, doing something together's always more enjoyable, isn't it? Do you think ...",
        },
      ],
    },
    {
      part: 4,
      title: "Music therapy for surgical patients",
      audioStartSec: 1235,
      groups: [
        {
          kind: "notes",
          title: "Questions 31–40",
          instructions: "Complete the notes below.",
          limit: "ONE WORD ONLY",
          heading: "Music therapy for surgical patients",
          sections: [
            {
              heading: "Background",
              items: [
                {
                  kind: "gap",
                  n: 31,
                  text: "Surgery impacts patients because they may experience discomfort or unwelcome changes to their ____.",
                  answer: ["routine"],
                  why: 'The lecturer says: "They may also be negatively affected by having their routine disturbed, you know, like if they can\'t do the things they normally do".',
                },
                {
                  kind: "text",
                  text: "Current post-surgical strategies focus mainly on pain relief.",
                },
              ],
            },
            {
              heading: "Recent research",
              items: [
                {
                  kind: "gap",
                  n: 32,
                  text: "A study reviewed data from about 100 ____ and found that listening to music improved hospital patients' sense of wellbeing and reduced the length of their stay.",
                  answer: ["trials"],
                  why: 'The lecturer says: "They identified nearly a hundred trials involving a total of seven thousand patients who were played recorded music as part of their post-operative care."',
                },
                {
                  kind: "gap",
                  n: 33,
                  text: "The patients in the study all listened to music with a ____ effect.",
                  answer: ["calming"],
                  why: 'The lecturer notes: "However, a common factor was that the chosen music had a calming quality."',
                },
                {
                  kind: "gap",
                  n: 34,
                  text: "The music was mostly played through music ____.",
                  answer: ["pillows"],
                  why: 'The lecturer says: "More often though, the mode of delivery was by what are known as music pillows."',
                },
                {
                  kind: "gap",
                  n: 35,
                  text: "Patients reported an absence or low levels of ____.",
                  answer: ["anxiety"],
                  why: 'The lecturer says: "surgical patients said that either they had no feelings of anxiety at any point, or those feelings were only slight."',
                },
                {
                  kind: "gap",
                  n: 36,
                  text: "Medical records confirmed that patients who were played music in hospital needed less ____ than those who weren't played music.",
                  answer: ["medication"],
                  why: "The lecturer says: \"those who were given music to listen to didn't need as much medication to ease their pain as those patients who weren't played music.\"",
                },
                {
                  kind: "gap",
                  n: 37,
                  text: "The best results were achieved when patients were played music while they were ____.",
                  answer: ["awake"],
                  why: 'The lecturer explains: "And it even worked when patients were played music under general anaesthetic, although the positive effects were greater when patients were awake."',
                },
                {
                  kind: "gap",
                  n: 38,
                  text: "The study concluded that playing music was effective because it served as a ____.",
                  answer: ["distraction"],
                  why: 'The lecturer states: "the researchers came to the conclusion that it worked on patients by distraction."',
                },
                {
                  kind: "gap",
                  n: 39,
                  text: "The researchers recommend playing either music or sounds from ____ to all surgical patients.",
                  answer: ["nature"],
                  why: 'The lecturer says: "and if they prefer, recordings taken from nature can be just as good as music."',
                },
                {
                  kind: "gap",
                  n: 40,
                  text: "A future study will investigate the best ____ for the music.",
                  answer: ["volume"],
                  why: 'The lecturer concludes: "the team now plan to focus their next research on the most appropriate volume to play the music at."',
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          text: "Today's lecture is about studies that look at how music therapy can be used to help patients who undergo surgery. Now, most people undergo a surgical procedure at some point in their lives. And more than fifty-one million operations are performed annually in the USA. But there's no escaping the fact that most patients feel uncomfortable following surgery. They may have difficulty mobilising, and even sitting up in bed can feel too much. They may also be negatively affected by having their routine disturbed, you know, like if they can't do the things they normally do, or have to devote a lot of time to appointments such as physiotherapy, to aid their recovery.",
        },
        {
          text: "Currently, the main strategy for improving recovery is medication to control pain, and this can be administered to patients in the short, medium or longer term, depending on the extent of their surgery. But music is still not an everyday part of the post-surgical phase, despite a wealth of relevant studies supporting its potential in recovery.",
        },
        {
          text: "Earlier this year, a research team set out to assess all the available evidence so that they could highlight the potential for music in surgical recovery. They identified nearly a hundred trials involving a total of seven thousand patients who were played recorded music as part of their post-operative care. The researchers then looked at what impact the music had on the patients. They discovered that patients who had been played music reported feeling happier and more satisfied in the post-operative phase, and the length of their stay was shorter than for patients who had not listened to any music.",
        },
        {
          text: "The researchers also explored the patients' choice of music, and their findings showed that a wide variety of music styles was evident. However, a common factor was that the chosen music had a calming quality. Some of the patients listened to music with headphones, but it was quiet enough not to prevent them from being able to communicate with nurses and other staff. More often though, the mode of delivery was by what are known as music pillows. These broadcast sound that is only audible to the person lying on them. The research involved testing music before, during or after operations or a combination. Some patients listened to the music just once a day, while others had several episodes a day.",
        },
        {
          text: "When asked to report their experience of listening to music, surgical patients said that either they had no feelings of anxiety at any point, or those feelings were only slight. Patients who hadn't listened to music, on the other hand, reported higher levels of dissatisfaction. This feedback from all of the patients was then cross-checked against their medical notes. And in every case, those who were given music to listen to didn't need as much medication to ease their pain as those patients who weren't played music. The type of music, patient choice and timing, before, during or after the surgery didn't make much difference. And it even worked when patients were played music under general anaesthetic, although the positive effects were greater when patients were awake.",
        },
        {
          text: "All the evidence suggests that music has a positive effect on post-operative patients, but it's not entirely clear how or why this is the case. A lot of people listen to music in daily life as a way to relax and forget their problems, but the researchers came to the conclusion that it worked on patients by distraction. I suppose it was something familiar and gave them something they could control.",
        },
        {
          text: "The researchers say there is now sufficient research to demonstrate that music should be available to all patients undergoing operations. They say patients should be able to choose what they'd like to listen to, and if they prefer, recordings taken from nature can be just as good as music. Surgical teams may prefer patients to listen to music before the procedure or as soon as they arrive back onto the ward. Clearly, there's more to learn about this area, and the team now plan to focus their next research on the most appropriate volume to play the music at. And I look forward to reading the results of their study. It will be interesting to see ...",
        },
      ],
    },
  ],
};
