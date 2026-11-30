import type { OfficialListening } from "../types";

export const ap2Test2Listening: OfficialListening = {
  audioSrc: "/ielts/official/ap2-test-2.mp3",
  durationMinutes: 40,
  parts: [
    {
      part: 1,
      title: "Support for Carers",
      audioStartSec: 0,
      groups: [
        {
          kind: "notes",
          title: "Questions 1–10",
          instructions: "Complete the notes below.",
          limit: "ONE WORD AND/OR A NUMBER",
          heading:
            "Local councils can arrange practical support to help those caring for elderly people at home",
          sections: [
            {
              heading: "This can give the carer",
              items: [
                {
                  kind: "text",
                  text: "time for other responsibilities",
                },
                {
                  kind: "gap",
                  n: 1,
                  text: "a ____",
                  answer: ["break"],
                  why: 'Friend: "They realise that carers sometimes need time for all the other responsibilities they have, apart from the person they\'re caring for, and also that they sometimes need a break."',
                },
              ],
            },
            {
              heading: "Assessment of mother's needs",
              lead: "This may include discussion of:",
              items: [
                {
                  kind: "gap",
                  n: 2,
                  text: "how much ____ the caring involves",
                  answer: ["time"],
                  why: 'Friend: "So, for a start, they\'d want to know the amount of time you spend looking after your mother every day."',
                },
                {
                  kind: "text",
                  text: "what types of tasks are involved, e.g. help with dressing",
                },
                {
                  kind: "gap",
                  n: 3,
                  text: "helping her have a ____",
                  answer: ["shower"],
                  why: 'Woman: "Right. I help her with that. And also I help her get into the shower in the morning."',
                },
                {
                  kind: "text",
                  text: "shopping and helping with meals",
                },
                {
                  kind: "gap",
                  n: 4,
                  text: "dealing with ____",
                  answer: ["money"],
                  why: 'Friend: "...and whether she can cope using money." — Woman: "Yes, that\'s becoming a bit of a problem."',
                },
                {
                  kind: "gap",
                  n: 5,
                  text: "any aspects of caring that are especially difficult, e.g. loss of ____",
                  answer: ["memory"],
                  why: "Woman: \"So, recently I've noticed she's started to have quite bad problems with her memory.\"",
                },
                {
                  kind: "gap",
                  n: 6,
                  text: "____ her",
                  answer: ["lifting"],
                  why: 'Friend: "And are there any physical difficulties you have caring for her? Lifting her, for example?" — Woman: "Yes, she\'s quite heavy and I\'m afraid of hurting my back."',
                },
                {
                  kind: "gap",
                  n: 7,
                  text: "preventing a ____",
                  answer: ["fall"],
                  why: 'Friend: "They can give you advice about that and also about how to avoid the possibility of your mum having a fall."',
                },
              ],
            },
            {
              heading: "Types of support that may be offered to carers",
              items: [
                {
                  kind: "gap",
                  n: 8,
                  text: "transport costs, e.g. cost of a ____",
                  answer: ["taxi"],
                  why: 'Friend: "So they might help you with transport costs, like if you have to get a taxi to take your mother for an appointment, for example."',
                },
                {
                  kind: "gap",
                  n: 9,
                  text: "car-related costs, e.g. fuel and ____",
                  answer: ["insurance"],
                  why: 'Woman: "So, could I claim for the petrol?" — Friend: "You could. And you can claim for the insurance, too."',
                },
                {
                  kind: "text",
                  text: "help with housework",
                },
                {
                  kind: "gap",
                  n: 10,
                  text: "help to reduce ____",
                  answer: ["stress"],
                  why: 'Friend: "And it seems to me you\'re under quite a bit of stress... they may be able to give you some advice on how to minimise it."',
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Woman",
          text: "It's really good to see you, Tom. Since I had to give up work, I feel I'm losing touch with my friends and colleagues.",
        },
        {
          speaker: "Tom",
          text: "We really miss you in the office. We were all so sorry you had to leave, but you must be relieved to have more time to look after your mother. How is she?",
        },
        {
          speaker: "Woman",
          text: "Well, she's very cheerful, but she needs a lot of help.",
        },
        {
          speaker: "Tom",
          text: "Have you tried to get any support from the local council?",
        },
        {
          speaker: "Woman",
          text: "No, I didn't know I could.",
        },
        {
          speaker: "Tom",
          text: "Yes, they offer different kinds of practical support. They realise that carers sometimes need time for all the other responsibilities they have, apart from the person they're caring for, and also that they sometimes need a break.",
        },
        {
          speaker: "Woman",
          text: "Absolutely. Okay, so tell me more. How do I go about getting this support?",
        },
        {
          speaker: "Tom",
          text: "Well, you'd have to have an assessment of your mother's needs. That means someone would come round and talk to you about the situation and what you need. So, for a start, they'd want to know the amount of time you spend looking after your mother every day.",
        },
        {
          speaker: "Woman",
          text: "Okay.",
        },
        {
          speaker: "Tom",
          text: "Then they'll probably ask you what sorts of tasks you do for your mother during the day — things like if she needs help with getting dressed, for example.",
        },
        {
          speaker: "Woman",
          text: "Right. I help her with that. And also I help her get into the shower in the morning.",
        },
        {
          speaker: "Tom",
          text: "Yes, that sort of thing. They'll probably ask you if you do the shopping for her and help her at mealtimes, and whether she can cope using money.",
        },
        {
          speaker: "Woman",
          text: "Yes, that's becoming a bit of a problem. She used to be very good at it, but not anymore.",
        },
        {
          speaker: "Tom",
          text: "And be ready to tell them about anything you find particularly difficult about caring for your mother.",
        },
        {
          speaker: "Woman",
          text: "So, recently I've noticed she's started to have quite bad problems with her memory. If I wasn't there, I think she'd forget to eat, for example. And often she doesn't seem quite sure what day it is.",
        },
        {
          speaker: "Tom",
          text: "Yes, tell them about that. And are there any physical difficulties you have caring for her? Lifting her, for example?",
        },
        {
          speaker: "Woman",
          text: "Yes, she's quite heavy and I'm afraid of hurting my back. I'd be in real trouble if that happened.",
        },
        {
          speaker: "Tom",
          text: "They can give you advice about that and also about how to avoid the possibility of your mum having a fall.",
        },
        {
          speaker: "Woman",
          text: "Great. So, once they've done this assessment, if I'm eligible, what happens next?",
        },
        {
          speaker: "Tom",
          text: "Well, they might support you financially. So, they might help you with transport costs, like if you have to get a taxi to take your mother for an appointment, for example.",
        },
        {
          speaker: "Woman",
          text: "I usually drive her myself, actually. So, could I claim for the petrol?",
        },
        {
          speaker: "Tom",
          text: "You could. And you can claim for the insurance, too.",
        },
        {
          speaker: "Woman",
          text: "Oh, right.",
        },
        {
          speaker: "Tom",
          text: "And if you need help with the housework, they can arrange for someone to come along once or twice a week. And one other thing — I hope you don't mind me saying this, but it's important you look after yourself, and it seems to me you're under quite a bit of stress.",
        },
        {
          speaker: "Woman",
          text: "I am, yes.",
        },
        {
          speaker: "Tom",
          text: "Well, tell the council, because they may be able to give you some advice on how to minimise it.",
        },
        {
          speaker: "Woman",
          text: "Really? Though, actually, I feel so much better having talked to you. I'll get in touch with the council straight away. Now, shall we go for coffee or something?",
        },
      ],
    },
    {
      part: 2,
      title: "Elmley Town Volunteer Scheme",
      audioStartSec: 408,
      groups: [
        {
          kind: "match",
          title: "Questions 11–16",
          instructions:
            "What is the role of the volunteers in each of the following activities? Choose SIX answers from the box and write the correct letter, A–I, next to Questions 11–16.",
          boxTitle: "Volunteer roles",
          questionsHeading: "Activities",
          choices: [
            { key: "A", label: "providing entertainment" },
            { key: "B", label: "providing publicity about a council service" },
            { key: "C", label: "contacting local businesses" },
            { key: "D", label: "giving advice to visitors" },
            { key: "E", label: "collecting feedback on events" },
            { key: "F", label: "selling tickets" },
            { key: "G", label: "introducing guest speakers at an event" },
            { key: "H", label: "encouraging cooperation between local organisations" },
            { key: "I", label: "helping people find their seats" },
          ],
          questions: [
            {
              n: 11,
              text: "walking around the town centre",
              answer: "D",
              why: 'Steve: "Tourists often ask how to get to a particular shop, and they might also be grateful for recommendations about what to visit."',
            },
            {
              n: 12,
              text: "helping at concerts",
              answer: "I",
              why: "Steve: \"...part of the volunteers' role is to get everyone in the audience to the right place as smoothly as possible... people buy tickets, then don't check them, and head for the wrong section of the hall.\"",
            },
            {
              n: 13,
              text: "getting involved with community groups",
              answer: "H",
              why: 'Steve: "Here, the volunteers talk about how groups can help each other."',
            },
            {
              n: 14,
              text: "helping with a magazine",
              answer: "E",
              why: 'Steve: "We depend on volunteers, though, to find out what people think of events they\'ve attended and any suggestions they have for the future."',
            },
            {
              n: 15,
              text: "participating at lunches for retired people",
              answer: "A",
              why: 'Steve: "...when everyone\'s sitting down and relaxing after the meal, some volunteers put on a show, usually around half an hour of songs and short plays."',
            },
            {
              n: 16,
              text: "helping with the website",
              answer: "B",
              why: 'Steve: "The town council has a website, of course, and volunteers are asked to help by making sure residents know about it."',
            },
          ],
        },
        {
          kind: "mcq",
          title: "Questions 17–20",
          instructions: "Choose the correct letter, A, B or C.",
          questions: [
            {
              n: 17,
              text: "Which event requires the largest number of volunteers?",
              options: [
                { key: "A", label: "the music festival" },
                { key: "B", label: "the science festival" },
                { key: "C", label: "the book festival" },
              ],
              answer: "B",
              why: 'Steve: "More are needed for the music festival because that lasts a whole week, and even more help is required for the science festival, even though it\'s only two days long."',
            },
            {
              n: 18,
              text: "What is the most important requirement for volunteers at the festivals?",
              options: [
                { key: "A", label: "interpersonal skills" },
                { key: "B", label: "personal interest in the event" },
                { key: "C", label: "flexibility" },
              ],
              answer: "A",
              why: "Steve: \"What's essential, though, is being able to get on well with other people and also to deal with someone who's behaving badly, as occasionally happens.\"",
            },
            {
              n: 19,
              text: "New volunteers will start working in the week beginning",
              options: [
                { key: "A", label: "2 September." },
                { key: "B", label: "9 September." },
                { key: "C", label: "23 September." },
              ],
              answer: "B",
              why: "Steve: \"Our plan is to get you all working in September, after a week's training starting on the 2nd, so we'll be timetabling you for duties the following week from the 9th onward.\"",
            },
            {
              n: 20,
              text: "What is the next annual event for volunteers?",
              options: [
                { key: "A", label: "a boat trip" },
                { key: "B", label: "a barbecue" },
                { key: "C", label: "a party" },
              ],
              answer: "A",
              why: 'Steve: "In recent years we\'ve had a party in the Town Hall and last year a barbecue in Chamber Park. Our forthcoming event is a trip along the canal from here to Dewhurst and back."',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Steve Wainwright",
          text: "Good morning, everyone. I'm Steve Wainwright from Elmley Town Council and I organise the town's volunteer scheme. I'm delighted you're all interested in joining the scheme. Our volunteers help to create a sense of community among the many people who live in our historic town of Elmley and make residents and visitors feel welcome at local events.",
        },
        {
          speaker: "Steve Wainwright",
          text: "First, I'll mention just a few of the activities that volunteers carry out. One is to walk around the town centre streets wearing our volunteer T-shirt. Tourists often ask how to get to a particular shop, and they might also be grateful for recommendations about what to visit.",
        },
        {
          speaker: "Steve Wainwright",
          text: "The town holds a large number of concerts each year, and part of the volunteers' role is to get everyone in the audience to the right place as smoothly as possible. You'd be surprised how many people buy tickets, then don't check them, and head for the wrong section of the hall.",
        },
        {
          speaker: "Steve Wainwright",
          text: "Volunteers may get involved with community groups, such as sports clubs or gardeners' associations. Here, the volunteers talk about how groups can help each other. For instance, a writing group might want to travel to another town to hear a talk by a well-known author, but may not know that another club has a coach they could travel in.",
        },
        {
          speaker: "Steve Wainwright",
          text: "The town produces a monthly magazine, and anyone who lives in the town can send in articles. It's free to residents and is paid for by local businesses — that's the responsibility of the council's advertising department. We depend on volunteers, though, to find out what people think of events they've attended and any suggestions they have for the future. The volunteers then send a summary to the editors.",
        },
        {
          speaker: "Steve Wainwright",
          text: "There are a number of clubs for retired people, and every year the council arranges lunch for all the members. The volunteers welcome the guests, and when everyone's sitting down and relaxing after the meal, some volunteers put on a show — usually around half an hour of songs and short plays. The club members really welcome the chance to chat to the volunteers at these events.",
        },
        {
          speaker: "Steve Wainwright",
          text: "The town council has a website, of course, and volunteers are asked to help by making sure residents know about it. It's updated every day with information about future activities, and we want as many people as possible to use it.",
        },
        {
          speaker: "Steve Wainwright",
          text: "OK, now you know some of the things our volunteers do, I'll go on to some practical matters. As you probably know, the town arranges three major festivals every year, and they all depend on a large number of volunteers. The book festival lasts three days and uses several venues, which all need volunteers. More are needed for the music festival because that lasts a whole week, and even more help is required for the science festival, even though it's only two days long. It involves quite a lot of venues, though.",
        },
        {
          speaker: "Steve Wainwright",
          text: "It's a good idea to help at the festival you're most interested in, because you can attend most of the events for free. We try to use volunteers who are flexible, though, because some festival events are held outdoors and the weather may affect the size of the audience and even whether the event can take place, so there can be changes at short notice. What's essential, though, is being able to get on well with other people and also to deal with someone who's behaving badly, as occasionally happens.",
        },
        {
          speaker: "Steve Wainwright",
          text: "Our plan is to get you all working in September, after a week's training starting on the 2nd. So, we'll be timetabling you for duties the following week, from the 9th onward. Later, in the week beginning September 23rd, we have a chat with each of you to find out how you feel about being a volunteer and what extra support you need.",
        },
        {
          speaker: "Steve Wainwright",
          text: "As a thank-you to the volunteers, we arrange an annual event. In recent years, we've had a party in the Town Hall and last year a barbecue in Chamber Park. Our forthcoming event is a trip along the canal from here to Dewhurst and back. It's on Saturday, September the 28th, and if you'd like to attend, you can sign up once you start work. Now, this is the volunteer's T-shirt...",
        },
      ],
    },
    {
      part: 3,
      title: "Human Geography Assignment",
      audioStartSec: 837,
      groups: [
        {
          kind: "match",
          title: "Questions 21–25",
          instructions:
            "What is Rosie and Colin's opinion about each of the following aspects of human geography? Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 21–25.",
          boxTitle: "Opinions",
          questionsHeading: "Aspects of human geography",
          choices: [
            { key: "A", label: "The information given about this was too vague." },
            { key: "B", label: "This may not be relevant to their course." },
            { key: "C", label: "This will involve only a small number of statistics." },
            { key: "D", label: "It will be easy to find facts about this." },
            { key: "E", label: "The facts about this may not be reliable." },
            { key: "F", label: "No useful research has been done on this." },
            { key: "G", label: "The information provided about this was interesting." },
          ],
          questions: [
            {
              n: 21,
              text: "Population",
              answer: "D",
              why: 'Rosie mentions "lots of facts and statistics", and Colin replies: "Yeah, but quite straightforward to find on the internet." — Rosie: "Suppose so."',
            },
            {
              n: 22,
              text: "Health",
              answer: "G",
              why: "Rosie recalls Professor Lee's lecture on how 19th-century street and water-supply plans located a cholera source, and Colin agrees: \"Yes, fascinating, wasn't it?\"",
            },
            {
              n: 23,
              text: "Economies",
              answer: "B",
              why: 'Rosie: "I thought that had been taken off the syllabus for this year... I\'m not sure, but it might be best to avoid it."',
            },
            {
              n: 24,
              text: "Culture",
              answer: "A",
              why: "Rosie: \"I didn't get much out of that. It was all so general and the lecturer didn't give any useful examples.\"",
            },
            {
              n: 25,
              text: "Poverty",
              answer: "E",
              why: 'Rosie: "The trouble is, Dr Lee was saying that you have to be careful with some of the figures relating to poverty. They\'re sometimes deliberately manipulated."',
            },
          ],
        },
        {
          kind: "mcq",
          title: "Questions 26–30",
          instructions: "Choose the correct letter, A, B or C.",
          questions: [
            {
              n: 26,
              text: "Rosie says that in her own city the main problem is",
              options: [
                { key: "A", label: "crime." },
                { key: "B", label: "housing." },
                { key: "C", label: "unemployment." },
              ],
              answer: "C",
              why: "Rosie: \"Yes, but where I come from, that's linked to another more serious issue, which is that a lot of people don't have jobs. That's getting worse and worse.\"",
            },
            {
              n: 27,
              text: "What recent additions to the outskirts of their cities are both students happy about?",
              options: [
                { key: "A", label: "conference centres" },
                { key: "B", label: "sports centres" },
                { key: "C", label: "retail centres" },
              ],
              answer: "A",
              why: 'Colin notes out-of-town shopping centres hurt city-centre shops, then adds: "But the outskirts are ideal for buildings that need a lot of space, like for conferences. They\'ve opened a couple of big ones." — Rosie: "Yes, we\'ve got some, too."',
            },
            {
              n: 28,
              text: "The students agree that developing disused industrial sites may",
              options: [
                { key: "A", label: "have unexpected costs." },
                { key: "B", label: "damage the urban environment." },
                { key: "C", label: "destroy valuable historical buildings." },
              ],
              answer: "A",
              why: 'Rosie notes dangerous chemicals have to be cleared to make the site safe, and Colin replies: "Hmm, that can\'t be cheap. And I bet it\'s often not budgeted for." — Rosie: "You\'re right."',
            },
            {
              n: 29,
              text: "The students will mention Masdar City as an example of an attempt to achieve",
              options: [
                { key: "A", label: "daily collections for waste recycling." },
                { key: "B", label: "sustainable energy use." },
                { key: "C", label: "free transport for everyone." },
              ],
              answer: "B",
              why: 'Rosie: "That might be a good example of a city which set out to depend entirely on renewable energy." ... "But let\'s stick to talking about power sources."',
            },
            {
              n: 30,
              text: "When discussing the ecotown of Greenhill Abbots, Colin is uncertain about",
              options: [
                { key: "A", label: "what its objectives were." },
                { key: "B", label: "why there was opposition to it." },
                { key: "C", label: "how much of it has actually been built." },
              ],
              answer: "C",
              why: "Colin: \"I'm not sure how far they've got with it. I'll check.\"",
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Rosie",
          text: "Colin, I'm really struggling to think of a topic for our human geography assignment.",
        },
        {
          speaker: "Colin",
          text: "Me too, Rosie. I'll tell you what, let's think about the different aspects of human geography and see if we can narrow the topic down a bit to help us decide.",
        },
        {
          speaker: "Rosie",
          text: "OK. So one aspect is population. That would be all about population density and migration and so on. Lots of facts and statistics. Maybe a bit boring?",
        },
        {
          speaker: "Colin",
          text: "Yeah, but quite straightforward to find on the internet.",
        },
        {
          speaker: "Rosie",
          text: "Suppose so. How about health? I'd never thought about the links between that and geography until Professor Lee gave us that lecture on cholera — how in the 19th century, a physician used street plans and plans of water supplies to find the source of a cholera epidemic.",
        },
        {
          speaker: "Colin",
          text: "Yes, fascinating, wasn't it? Or we could do something more general like economies.",
        },
        {
          speaker: "Rosie",
          text: "So how financial and commercial factors are linked to the physical environment?",
        },
        {
          speaker: "Colin",
          text: "Yeah.",
        },
        {
          speaker: "Rosie",
          text: "I thought that had been taken off the syllabus for this year.",
        },
        {
          speaker: "Colin",
          text: "Has it?",
        },
        {
          speaker: "Rosie",
          text: "I'm not sure, but it might be best to avoid it.",
        },
        {
          speaker: "Colin",
          text: "OK. Maybe we could do something on culture. We had that lecture about culture and geography last week.",
        },
        {
          speaker: "Rosie",
          text: "I didn't get much out of that. It was all so general and the lecturer didn't give any useful examples.",
        },
        {
          speaker: "Colin",
          text: "Yeah, I hardly took any notes. It didn't seem worth it.",
        },
        {
          speaker: "Rosie",
          text: "Me neither.",
        },
        {
          speaker: "Colin",
          text: "We could focus on poverty. That's something that's a global problem.",
        },
        {
          speaker: "Rosie",
          text: "The trouble is, Dr Lee was saying that you have to be careful with some of the figures relating to poverty. They're sometimes deliberately manipulated.",
        },
        {
          speaker: "Colin",
          text: "You mean the information gets changed for political reasons?",
        },
        {
          speaker: "Rosie",
          text: "That sort of thing, yes.",
        },
        {
          speaker: "Rosie",
          text: "So what are we going to do our assignment on? I'll tell you what — one of the possibilities we haven't discussed is urbanisation, and now over half the world's population lives in cities. That's really important.",
        },
        {
          speaker: "Colin",
          text: "OK, good idea, Rosie. Let's do that.",
        },
        {
          speaker: "Rosie",
          text: "I love living in a big city, but of course there are problems.",
        },
        {
          speaker: "Colin",
          text: "Things like theft and robbery?",
        },
        {
          speaker: "Rosie",
          text: "Yes, but where I come from, that's linked to another more serious issue, which is that a lot of people don't have jobs. That's getting worse and worse. And we also still have quite a lot of people who are homeless, though that's not quite so bad as it was.",
        },
        {
          speaker: "Colin",
          text: "It would be nice to talk about some positive developments, like some of the new developments on the outskirts of cities.",
        },
        {
          speaker: "Rosie",
          text: "Yeah, they've opened some massive new shopping centres outside my city.",
        },
        {
          speaker: "Colin",
          text: "Yeah, the same with mine, but it's meant a lot of the shops in the city centre are closing down. But the outskirts are ideal for buildings that need a lot of space, like for conferences. They've opened a couple of big ones.",
        },
        {
          speaker: "Rosie",
          text: "Yes, we've got some, too. It'd be nicer to have more facilities for things like football, too, but that's not happening where I live.",
        },
        {
          speaker: "Colin",
          text: "Same in my area.",
        },
        {
          speaker: "Rosie",
          text: "We could include something about developing disused industrial sites. It seems like a good idea because you're not doing any harm to the natural environment.",
        },
        {
          speaker: "Colin",
          text: "Yeah, but aren't the buildings architecturally significant?",
        },
        {
          speaker: "Rosie",
          text: "Not really. And what people forget is that they often used quite dangerous materials — chemicals and things — which haven't been properly cleared away, so the whole site has to be made safe.",
        },
        {
          speaker: "Colin",
          text: "Hmm, that can't be cheap. And I bet it's often not budgeted for.",
        },
        {
          speaker: "Rosie",
          text: "You're right.",
        },
        {
          speaker: "Colin",
          text: "Have you read about Masdar City?",
        },
        {
          speaker: "Rosie",
          text: "In Abu Dhabi? Yes. It was designed to be a green city, wasn't it? That might be a good example of a city which set out to depend entirely on renewable energy.",
        },
        {
          speaker: "Colin",
          text: "Yes, we should say something about that. It was designed to be totally pedestrianised too, wasn't it, with the transport underground?",
        },
        {
          speaker: "Rosie",
          text: "Yes, and they had big plans for recycling to reduce waste to the lowest possible level. But let's stick to talking about power sources.",
        },
        {
          speaker: "Colin",
          text: "Then there's that ecotown in England, Greenhill Abbots. It set out to conform to the usual principles — sustainability and so on. A lot of people were against it at first; they said the plans were unrealistic. I'm not sure how far they've got with it. I'll check.",
        },
        {
          speaker: "Rosie",
          text: "Right. So it looks as if we have a sort of plan.",
        },
      ],
    },
    {
      part: 4,
      title: "Developing Food Trends",
      audioStartSec: 1260,
      groups: [
        {
          kind: "notes",
          title: "Questions 31–40",
          instructions: "Complete the notes below.",
          limit: "ONE WORD ONLY",
          heading: "Developing food trends",
          sections: [
            {
              items: [
                {
                  kind: "gap",
                  n: 31,
                  text: "The growth in interest in food fashions started with ____ of food being shared on social media.",
                  answer: ["photos", "photographs"],
                  why: 'Lecturer: "Interest in food fashions has risen rapidly since the birth of the smartphone when people first began taking photos of their food and instantly sharing them with their friends."',
                },
                {
                  kind: "text",
                  text: "The UK food industry is constantly developing products which are new or different.",
                },
                {
                  kind: "text",
                  text: "Influencers on social media become 'ambassadors' for a brand.",
                },
                {
                  kind: "gap",
                  n: 32,
                  text: "Sales of ____ food brands have grown rapidly this way.",
                  answer: ["vegan"],
                  why: 'Lecturer: "Companies which sell vegan produce were pioneers in being able to increase sales really quickly in this way."',
                },
                {
                  kind: "text",
                  text: "Supermarkets track demand for ingredients on social media.",
                },
                {
                  kind: "gap",
                  n: 33,
                  text: "Famous ____ are influential.",
                  answer: ["chefs"],
                  why: 'Lecturer: "They... are particularly interested in what well-known chefs are putting on their menus."',
                },
              ],
            },
            {
              heading: "Marketing campaigns",
              items: [
                {
                  kind: "gap",
                  n: 34,
                  text: "The avocado: ____ were invited to visit growers in South Africa.",
                  answer: ["journalists"],
                  why: 'Lecturer: "They paid for a group of journalists to travel out to South Africa to meet avocado farmers."',
                },
                {
                  kind: "gap",
                  n: 35,
                  text: "Advertising focused on its ____ benefits.",
                  answer: ["health"],
                  why: 'Lecturer: "Advertisements were designed to promote the avocado as a superfood, rich in nutrients and therefore beneficial for health."',
                },
                {
                  kind: "text",
                  text: "Oat milk: A Swedish brand's media campaign received publicity by upsetting competitors.",
                },
                {
                  kind: "gap",
                  n: 36,
                  text: "Promotion in the USA through ____ shops reduced the need for advertising.",
                  answer: ["coffee"],
                  why: 'Lecturer: "In the USA, the brand decided against a big retail launch in favour of getting the product into coffee chains, which removed the need for a big advertising budget."',
                },
                {
                  kind: "gap",
                  n: 37,
                  text: "It appealed to consumers who are concerned about the ____.",
                  answer: ["environment"],
                  why: 'Lecturer: "Many consumers prefer it because it has less of an impact on the environment."',
                },
                {
                  kind: "gap",
                  n: 38,
                  text: "Norwegian skrei: has helped strengthen the ____ of Norwegian seafood.",
                  answer: ["reputation"],
                  why: 'Lecturer: "The demand for skrei has been used by a food marketing agency to build the reputation of Norway\'s fisheries in general."',
                },
              ],
            },
            {
              heading: "Ethical concerns",
              items: [
                {
                  kind: "gap",
                  n: 39,
                  text: "Quinoa: Its success led to an increase in its ____.",
                  answer: ["price"],
                  why: 'Lecturer: "And when demand peaked some years ago, the price soared, making it unaffordable for local people."',
                },
                {
                  kind: "gap",
                  n: 40,
                  text: "Overuse of resources resulted in poor quality ____.",
                  answer: ["soil"],
                  why: 'Lecturer: "One issue has been that the fertility of the soil decreased dramatically, which could potentially lead to desertification in some areas."',
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Lecturer",
          text: "There are trends in food much as there are trends in clothing. Interest in food fashions has risen rapidly since the birth of the smartphone, when people first began taking photos of their food and instantly sharing them with their friends. The food industry in the UK in particular is obsessed with finding and exploiting the next big food trend. Marketers aim to create a huge demand for a food item which was previously unknown or not needed.",
        },
        {
          speaker: "Lecturer",
          text: "One of the most effective ways of promoting a new food product is by using social media influencers as brand ambassadors. In return for free samples, many influencers will post content about a product, although there are influencers with hundreds of thousands of followers who can command large fees for their services. Companies which sell vegan produce were pioneers in being able to increase sales really quickly in this way.",
        },
        {
          speaker: "Lecturer",
          text: "For a food item to become really popular, it has to be readily available. So supermarkets have a role to play in creating a new food trend. They have dedicated teams closely following which new products or ingredients are trending on social media and are particularly interested in what well-known chefs are putting on their menus.",
        },
        {
          speaker: "Lecturer",
          text: "I'd like to look at a few examples of marketing campaigns which were really successful in launching a new fashion trend. Starting in the 1990s with the avocado: a British PR company was hired to raise its profile and stimulate demand. They paid for a group of journalists to travel out to South Africa to meet avocado farmers. Articles written following this visit helped to educate the British public about the avocado, which at this time was certainly not the daily staple it's since become. Advertisements were designed to promote the avocado as a superfood, rich in nutrients and therefore beneficial for health. Avocados became hugely fashionable, and within a few years UK avocado sales had grown from £13 million annually to around £150 million, making it one of the most successful fresh produce campaigns in UK history.",
        },
        {
          speaker: "Lecturer",
          text: "Oat milk is a recent example of a new product which became fashionable very quickly. Now there are many brands available, but one company which had early success was the Swedish brand Oatly. They attracted a lot of attention with a media campaign which used provocation as a way of getting their message across effectively. The fact that this campaign aggravated competitors producing milk from dairy cows was seen as a plus, as it helped to make oat milk seem cool. In the USA, the brand decided against a big retail launch in favour of getting the product into coffee chains, which removed the need for a big advertising budget. This proved far more effective than offering samples in supermarkets. Oat milk had an advantage over other alternative milk products, such as almond milk: many consumers prefer it because it has less of an impact on the environment. It requires significantly less water to produce than other alternative milk products, and it also has a relatively low carbon footprint.",
        },
        {
          speaker: "Lecturer",
          text: "Norwegian skrei, a rarely available seasonal fish delicacy otherwise known as Arctic cod, is now found on the menus of Michelin-starred restaurants throughout Europe. The demand for skrei has been used by a food marketing agency to build the reputation of Norway's fisheries in general. Marketing surveys have shown that a significant number of shoppers now associate Norway with excellent seafood.",
        },
        {
          speaker: "Lecturer",
          text: "Food trends can be considered a good thing in some ways, as they can benefit farmers and food producers enormously. The public can also be encouraged to buy things which are more sustainably produced. But ethical concerns have been raised about the effects a surge in demand can cause. Quinoa is a classic example. This plant is native to Peru, and when demand peaked some years ago, the price soared, making it unaffordable for local people. While the popularity of quinoa has benefited farmers financially, there have been other negative consequences. As demand grew, farmers began working the land all year round in order to produce more quinoa. One issue has been that the fertility of the soil decreased dramatically, which could potentially lead to desertification in some areas.",
        },
      ],
    },
  ],
};
