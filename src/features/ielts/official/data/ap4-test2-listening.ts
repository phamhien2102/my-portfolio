import type { OfficialListening } from "../types";

export const ap4Test2Listening: OfficialListening = {
  audioSrc: "/ielts/official/ap4-test-2.mp3",
  durationMinutes: 40,
  parts: [
    {
      part: 1,
      title: "Working at Milo's Restaurants",
      audioStartSec: 0,
      groups: [
        {
          kind: "notes",
          title: "Questions 1–5",
          instructions: "Complete the notes below.",
          limit: "ONE WORD ONLY",
          heading: "Working at Milo's Restaurants",
          sections: [
            {
              heading: "Benefits",
              items: [
                {
                  kind: "gap",
                  n: 1,
                  text: "____ provided for all staff",
                  answer: ["training"],
                  why: 'Woman: "For example, all employees get training — even temporary staff."',
                },
                {
                  kind: "gap",
                  n: 2,
                  text: "____ during weekdays at all Milo's Restaurants",
                  answer: ["discount"],
                  why: 'Woman: "...you can get a discount at any of their restaurants." — Man: "Even at weekends?" — Woman: "No, but you\'ll be working then anyway."',
                },
                {
                  kind: "gap",
                  n: 3,
                  text: "____ provided after midnight",
                  answer: ["taxi"],
                  why: 'Woman: "But if you have to do a late shift and finish work after midnight, the company will pay for you to get a taxi home."',
                },
              ],
            },
            {
              heading: "Person specification",
              items: [
                {
                  kind: "text",
                  text: "must be prepared to work well in a team",
                },
                {
                  kind: "gap",
                  n: 4,
                  text: "must care about maintaining a high standard of ____",
                  answer: ["service"],
                  why: 'Man: "We had to make sure we gave a really high level of service." — Woman: "That\'s good to hear because that will be equally important at Milo\'s."',
                },
                {
                  kind: "gap",
                  n: 5,
                  text: "must have a qualification in ____",
                  answer: ["English", "english"],
                  why: 'Woman: "...so you\'ll need to have a certificate in English."',
                },
              ],
            },
          ],
        },
        {
          kind: "table",
          title: "Questions 6–10",
          instructions: "Complete the table below.",
          limit: "ONE WORD AND/OR A NUMBER",
          caption: "Current job vacancies",
          columns: ["Location", "Job title", "Responsibilities include", "Pay and conditions"],
          rows: [
            [
              "{{6}} Street",
              "Breakfast supervisor",
              "Checking portions, etc. are correct\nMaking sure {{7}} is clean",
              "Starting salary £{{8}} per hour\nStart work at 5.30 a.m.",
            ],
            [
              "City Road",
              "Junior chef",
              "Supporting senior chefs\nMaintaining stock and organising {{9}}",
              "Annual salary £23,000\nNo work on a {{10}} once a month",
            ],
          ],
          gaps: [
            {
              n: 6,
              answer: ["Wivenhoe", "wivenhoe"],
              why: 'Woman: "The first one is in Wivenhoe Street... W-I-V-E-N-H-O-E."',
            },
            {
              n: 7,
              answer: ["equipment"],
              why: 'Woman: "...and then things like checking all the procedures for cleaning the equipment are being followed."',
            },
            {
              n: 8,
              answer: ["9.75", "£9.75"],
              why: 'Woman: "Well, to begin with, you\'d be getting £9.75 but that goes up to £11.25 after three months."',
            },
            {
              n: 9,
              answer: ["deliveries"],
              why: "Woman: \"And you'd be responsible for making sure there's enough stock each week — and sorting out all the deliveries.\"",
            },
            {
              n: 10,
              answer: ["Sunday", "sunday"],
              why: 'Woman: "But you do get one Sunday off every four weeks."',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Woman",
          text: "So, I understand you're interested in restaurant work?",
        },
        {
          speaker: "Man",
          text: "Yes. I've got a bit of experience and I can provide references.",
        },
        {
          speaker: "Woman",
          text: "That's good. I can check all that later. Now, Milo's Restaurants have some vacancies at the moment. They're a really good company to work for. Lots of benefits.",
        },
        {
          speaker: "Man",
          text: "Oh right.",
        },
        {
          speaker: "Woman",
          text: "Yes. They've got a very good reputation for looking after staff. For example, all employees get training — even temporary staff.",
        },
        {
          speaker: "Man",
          text: "Oh really? That's quite unusual, isn't it?",
        },
        {
          speaker: "Woman",
          text: "Certainly is.",
        },
        {
          speaker: "Man",
          text: "And do staff get free uniforms too?",
        },
        {
          speaker: "Woman",
          text: "Um ... you just need to wear a white T-shirt and black trousers, it says here. So I guess not ... But another benefit of working for a big company like this is that you can get a discount at any of their restaurants.",
        },
        {
          speaker: "Man",
          text: "Even at weekends?",
        },
        {
          speaker: "Woman",
          text: "No, but you'll be working then anyway.",
        },
        {
          speaker: "Man",
          text: "Oh yes. I suppose so. Most of their restaurants are in the city centre, aren't they? So, easy to get to by bus?",
        },
        {
          speaker: "Woman",
          text: "Yes. That's right. But if you have to do a late shift and finish work after midnight, the company will pay for you to get a taxi home.",
        },
        {
          speaker: "Man",
          text: "I probably won't need one. I think I'd use my bike.",
        },
        {
          speaker: "Woman",
          text: "OK. Now, they do have some quite specific requirements for the kind of person they're looking for. Milo's is a young, dynamic company and they're really keen on creating a strong team. It's really important that you can fit in and get on well with everyone.",
        },
        {
          speaker: "Man",
          text: "Yeah. I've got no problem with that. It sounds good, actually. The last place I worked for was quite demanding too. We had to make sure we gave a really high level of service.",
        },
        {
          speaker: "Woman",
          text: "That's good to hear because that will be equally important at Milo's. I know they want people who have an eye for detail.",
        },
        {
          speaker: "Man",
          text: "That's fine. I'm very used to working in that kind of environment.",
        },
        {
          speaker: "Woman",
          text: "Perfect. So the only other thing that's required is good communication skills, so you'll need to have a certificate in English.",
        },
        {
          speaker: "Man",
          text: "Sure.",
        },
        {
          speaker: "Woman",
          text: "OK. Let's have a look at the current job vacancies at Milo's. The first one is in Wivenhoe Street.",
        },
        {
          speaker: "Man",
          text: "Sorry, where?",
        },
        {
          speaker: "Woman",
          text: "Wivenhoe. W-I-V-E-N-H-O-E. It's quite central, just off Cork Street.",
        },
        {
          speaker: "Man",
          text: "Oh right.",
        },
        {
          speaker: "Woman",
          text: "They're looking for a breakfast supervisor.",
        },
        {
          speaker: "Man",
          text: "That would be OK.",
        },
        {
          speaker: "Woman",
          text: "So you're probably familiar with the kind of responsibilities involved. Obviously checking that all the portions are correct, etc., and then things like checking all the procedures for cleaning the equipment are being followed.",
        },
        {
          speaker: "Man",
          text: "OK. And what about the salary? In my last job I was getting £9.50 per hour. I was hoping to get a bit more than that.",
        },
        {
          speaker: "Woman",
          text: "Well, to begin with, you'd be getting £9.75 but that goes up to £11.25 after three months.",
        },
        {
          speaker: "Man",
          text: "That's not too bad. And I suppose it's a very early start?",
        },
        {
          speaker: "Woman",
          text: "Mmm. That's the only unattractive thing about this job. But then you have the afternoons and evenings free. So the restaurant starts serving breakfast from 7 a.m. And you'd have to be there at 5.30 to set everything up. But you'd be finished at 12.30.",
        },
        {
          speaker: "Man",
          text: "Mmm. Well, as you say, there are advantages to that.",
        },
        {
          speaker: "Woman",
          text: "Now, you might also be interested in the job at the City Road branch. That's for a junior chef, so again a position of responsibility.",
        },
        {
          speaker: "Man",
          text: "I might prefer that, actually.",
        },
        {
          speaker: "Woman",
          text: "Right, well obviously this role would involve supporting the sous chef and other senior staff. And you'd be responsible for making sure there's enough stock each week — and sorting out all the deliveries.",
        },
        {
          speaker: "Man",
          text: "I've never done that before, but I imagine it's fairly straightforward, once you get the hang of it.",
        },
        {
          speaker: "Woman",
          text: "Yes, and you'd be working alongside more experienced staff to begin with, so I'm sure it wouldn't be a problem. The salary's slightly higher here. It's an annual salary of £23,000.",
        },
        {
          speaker: "Man",
          text: "Right.",
        },
        {
          speaker: "Woman",
          text: "I know that if they like you, it's likely you'll be promoted quite quickly. So that's worth thinking about.",
        },
        {
          speaker: "Man",
          text: "Yes. It does sound interesting. What are the hours like?",
        },
        {
          speaker: "Woman",
          text: "The usual, I think. There's a lot of evening and weekend work, but they're closed on Mondays. But you do get one Sunday off every four weeks. So would you like me to send off your ...",
        },
      ],
    },
    {
      part: 2,
      title: "Nunston Housing Development",
      audioStartSec: 469,
      groups: [
        {
          kind: "mcq2",
          title: "Questions 11 and 12",
          instructions: "Choose TWO letters, A–E.",
          numbers: [11, 12],
          prompt:
            "What are the TWO main reasons why this site has been chosen for the housing development?",
          options: [
            { key: "A", label: "It has suitable geographical features." },
            { key: "B", label: "There is easy access to local facilities." },
            { key: "C", label: "It has good connections with the airport." },
            { key: "D", label: "The land is of little agricultural value." },
            { key: "E", label: "It will be convenient for workers." },
          ],
          answers: ["B", "E"],
          why: 'Mark explains: "because of the new industrial centre in Nunston, there\'s a lot of demand for housing for employees in the region" (E) and "We were more interested in the fact that there\'s an excellent hospital just 15 kilometres away, and a large secondary school even closer than that" (B). The airport wasn\'t a major criterion (not C) and the steep slope is a drawback (not A).',
        },
        {
          kind: "mcq2",
          title: "Questions 13 and 14",
          instructions: "Choose TWO letters, A–E.",
          numbers: [13, 14],
          prompt:
            "Which TWO aspects of the planned housing development have people given positive feedback about?",
          options: [
            { key: "A", label: "the facilities for cyclists" },
            { key: "B", label: "the impact on the environment" },
            { key: "C", label: "the encouragement of good relations between residents" },
            { key: "D", label: "the low cost of all the accommodation" },
            { key: "E", label: "the rural location" },
          ],
          answers: ["B", "C"],
          why: 'People praised how it "blended in well with the natural features of the landscape, with provision made for protecting trees and wildlife on the site" (B) and "make it seem a place where people of all ages can live together happily" (C).',
        },
        {
          kind: "match",
          title: "Questions 15–20",
          instructions:
            "Label the map below. Write the correct letter, A–I, next to Questions 15–20.",
          imageSrc: "/ielts/official/ap4-test-2-listening-map.png",
          imageAlt:
            "Map of the planned Nunston housing development showing London Road, Main Road, Lake, Housing for the elderly, and locations A to I",
          hideChoicesBox: true,
          choices: [
            { key: "A", label: "A" },
            { key: "B", label: "B" },
            { key: "C", label: "C" },
            { key: "D", label: "D" },
            { key: "E", label: "E" },
            { key: "F", label: "F" },
            { key: "G", label: "G" },
            { key: "H", label: "H" },
            { key: "I", label: "I" },
          ],
          questions: [
            {
              n: 15,
              text: "School",
              answer: "G",
              why: '"If you look at the South Entrance at the bottom of the map, there\'s a road from there that goes right up through the development. The school will be on that road, at the corner of the second turning to the left" (= G).',
            },
            {
              n: 16,
              text: "Sports centre",
              answer: "C",
              why: '"This will be on the western side of the development, just below the road that branches off from London Road" (= C).',
            },
            {
              n: 17,
              text: "Clinic",
              answer: "D",
              why: '"Can you see the lake towards the top of the map? The clinic will be just below this, to the right of a street of houses" (= D).',
            },
            {
              n: 18,
              text: "Community centre",
              answer: "B",
              why: '"On the northeast side of the development, there\'ll be a row of specially designed houses specifically for residents over 65, and the community centre will be adjoining this" (= B).',
            },
            {
              n: 19,
              text: "Supermarket",
              answer: "H",
              why: "\"There'll be a supermarket between the two entrances to the development. We're planning to leave the three large trees near London Road, and it'll be just to the south of these\" (= H).",
            },
            {
              n: 20,
              text: "Playground",
              answer: "A",
              why: '"If you look at the road that goes up from the South Entrance, you\'ll see it curves round to the left at the top, and the playground will be in that curve, with nice views of the lake" (= A).',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Mark",
          text: "Hello everyone. It's good to see that so many members of the public have shown up for our presentation on the new housing development planned on the outskirts of Nunston. I'm Mark Reynolds and I'm Communications Manager at the development.",
        },
        {
          text: "I'll start by giving you a brief overview of our plans for the development. So one thing I'm sure you'll want to know is why we've selected this particular site for a housing development. At present it's being used for farming, like much of the land around Nunston. But because of the new industrial centre in Nunston, there's a lot of demand for housing for employees in the region, as many employees are having to commute long distances at present. Of course, there's also the fact that we have an international airport just 20 minutes' drive away, but although that's certainly convenient, it wasn't one of our major criteria for choosing the site. We were more interested in the fact that there's an excellent hospital just 15 kilometres away, and a large secondary school even closer than that. One drawback to the site is that it's on quite a steep slope, but we've taken account of that in our planning so it shouldn't be a major problem.",
        },
        {
          text: "We've had a lot of positive feedback about the plans. People like the wide variety of accommodation types and prices, and the fact that it's only a short drive to get out into the countryside from the development. We were particularly pleased that so many people liked the designs for the layout of the development, with the majority of people saying it generally made a good impression and blended in well with the natural features of the landscape, with provision made for protecting trees and wildlife on the site. Some people have mentioned that they'd like to see more facilities for cyclists, and we'll look at that, but the overall feedback has been that the design and facilities of the development make it seem a place where people of all ages can live together happily.",
        },
        {
          text: "OK. So I'll put a map of the proposed development up on the screen. You'll see it's bounded on the south side by the main road, which then goes on to Nunston. Another boundary is formed by London Road, on the western side of the development. Inside the development there'll be about 400 houses and 3 apartment blocks.",
        },
        {
          text: "There'll also be a school for children up to 11 years old. If you look at the South Entrance at the bottom of the map, there's a road from there that goes right up through the development. The school will be on that road, at the corner of the second turning to the left.",
        },
        {
          text: "A large sports centre is planned with facilities for indoor and outdoor activities. This will be on the western side of the development, just below the road that branches off from London Road.",
        },
        {
          text: "There'll be a clinic where residents can go if they have any health problems. Can you see the lake towards the top of the map? The clinic will be just below this, to the right of a street of houses.",
        },
        {
          text: "There'll also be a community centre for people of all ages. On the northeast side of the development, there'll be a row of specially designed houses specifically for residents over 65, and the community centre will be adjoining this.",
        },
        {
          text: "We haven't forgotten about shopping. There'll be a supermarket between the two entrances to the development. We're planning to leave the three large trees near London Road, and it'll be just to the south of these.",
        },
        {
          text: "It's planned to have a playground for younger children. If you look at the road that goes up from the South Entrance, you'll see it curves round to the left at the top, and the playground will be in that curve, with nice views of the lake. OK, so now does anyone ...",
        },
      ],
    },
    {
      part: 3,
      title: "The Laki Eruption of 1783",
      audioStartSec: 906,
      groups: [
        {
          kind: "mcq",
          title: "Questions 21–24",
          instructions: "Choose the correct letter, A, B or C.",
          questions: [
            {
              n: 21,
              text: "Why do the students think the Laki eruption of 1783 is so important?",
              options: [
                { key: "A", label: "It was the most severe eruption in modern times." },
                { key: "B", label: "It led to the formal study of volcanoes." },
                { key: "C", label: "It had a profound effect on society." },
              ],
              answer: "C",
              why: 'Michelle: "But what I found more significant was how it impacted directly and indirectly on political events, as well as having massive social and economic consequences." — Adam: "I know. That should be the main focus of our presentation."',
            },
            {
              n: 22,
              text: "What surprised Adam about observations made at the time?",
              options: [
                { key: "A", label: "the number of places producing them" },
                { key: "B", label: "the contradictions in them" },
                { key: "C", label: "the lack of scientific data to support them" },
              ],
              answer: "A",
              why: 'Adam: "Yeah. I was surprised there were so many weather stations established by that time — so, you know, you can see how the weather changed, often by the hour."',
            },
            {
              n: 23,
              text: "According to Michelle, what did the contemporary sources say about the Laki haze?",
              options: [
                { key: "A", label: "People thought it was similar to ordinary fog." },
                { key: "B", label: "It was associated with health issues." },
                { key: "C", label: "It completely blocked out the sun for weeks." },
              ],
              answer: "B",
              why: 'Michelle: "Reports from the period blamed the haze for an increase in headaches, respiratory issues and asthma attacks."',
            },
            {
              n: 24,
              text: "Adam corrects Michelle when she claims that Benjamin Franklin",
              options: [
                { key: "A", label: "came to the wrong conclusion about the cause of the haze." },
                { key: "B", label: "was the first to identify the reason for the haze." },
                { key: "C", label: "supported the opinions of other observers about the haze." },
              ],
              answer: "B",
              why: 'Michelle claims: "It was Benjamin Franklin who realised that before anyone else." Adam replies: "He\'s often credited with that, apparently. But a French naturalist beat him to it..."',
            },
          ],
        },
        {
          kind: "mcq2",
          title: "Questions 25 and 26",
          instructions: "Choose TWO letters, A–E.",
          numbers: [25, 26],
          prompt: "Which TWO issues following the Laki eruption surprised the students?",
          options: [
            { key: "A", label: "how widespread the effects were" },
            { key: "B", label: "how long-lasting the effects were" },
            { key: "C", label: "the number of deaths it caused" },
            { key: "D", label: "the speed at which the volcanic ash cloud spread" },
            { key: "E", label: "how people ignored the warning signs" },
          ],
          answers: ["A", "B"],
          why: 'Adam says you\'d expect deaths in Iceland and fast-drifting ash, "but not that the effects would go on for so long [B]. Or that two years after the eruption, strange weather events were being reported as far away as North America and North Africa [A]."',
        },
        {
          kind: "match",
          title: "Questions 27–30",
          instructions:
            "What comment do the students make about the impact of the Laki eruption on the following countries? Choose FOUR answers from the box and write the correct letter, A–F, next to Questions 27–30.",
          boxTitle: "Comments",
          questionsHeading: "Countries",
          choices: [
            { key: "A", label: "This country suffered the most severe loss of life." },
            { key: "B", label: "The impact on agriculture was predictable." },
            {
              key: "C",
              label: "There was a significant increase in deaths of young people.",
            },
            { key: "D", label: "Animals suffered from a sickness." },
            {
              key: "E",
              label: "This country saw the highest rise in food prices in the world.",
            },
            { key: "F", label: "It caused a particularly harsh winter." },
          ],
          questions: [
            {
              n: 27,
              text: "Iceland",
              answer: "D",
              why: 'Michelle: "One of the most dramatic things there was the effect on livestock as they grazed in the fields. They were poisoned because they ate vegetation that had been contaminated with fluorine..."',
            },
            {
              n: 28,
              text: "Egypt",
              answer: "A",
              why: 'Michelle: "It\'s so far from where the eruption happened and yet the famine there led to more people dying than any other country."',
            },
            {
              n: 29,
              text: "UK",
              answer: "C",
              why: 'Adam: "Then in the UK the mortality rate went up a lot... According to one report it was about double the usual number and included an unusually high percentage of people under the age of 25."',
            },
            {
              n: 30,
              text: "USA",
              answer: "F",
              why: 'Michelle notes they were "snowbound until March in Virginia" and Adam adds "there was ice floating down the Mississippi, which was unprecedented."',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Adam",
          text: "So, Michelle, shall we make a start on our presentation? We haven't got that much time left.",
        },
        {
          speaker: "Michelle",
          text: "No, Adam. But at least we've done all the background reading. I found it really interesting — I'd never even heard of the Laki eruption before this.",
        },
        {
          speaker: "Adam",
          text: "Me neither. I suppose 1783 is a long time ago.",
        },
        {
          speaker: "Michelle",
          text: "But it was a huge eruption and it had such devastating consequences.",
        },
        {
          speaker: "Adam",
          text: "I know. It was great there were so many primary sources to look at. It really gives you a sense of how catastrophic the volcano was. People were really trying to make sense of the science for the first time.",
        },
        {
          speaker: "Michelle",
          text: "That's right. But what I found more significant was how it impacted directly and indirectly on political events, as well as having massive social and economic consequences.",
        },
        {
          speaker: "Adam",
          text: "I know. That should be the main focus of our presentation.",
        },
        {
          speaker: "Michelle",
          text: "The observations made by people at the time were interesting, weren't they? I mean, they all gave a pretty consistent account of what happened, even if they didn't always use the same terminology.",
        },
        {
          speaker: "Adam",
          text: "Yeah. I was surprised there were so many weather stations established by that time — so, you know, you can see how the weather changed, often by the hour.",
        },
        {
          speaker: "Michelle",
          text: "Right. Writers at the time talked about the Laki haze to describe the volcanic fog that spread across Europe. They all realised that this wasn't the sort of fog they were used to — and of course this was in pre-industrial times — so they hadn't experienced sulphur-smelling fog before.",
        },
        {
          speaker: "Adam",
          text: "No, that's true.",
        },
        {
          speaker: "Michelle",
          text: "Reports from the period blamed the haze for an increase in headaches, respiratory issues and asthma attacks. And they all describe how it covered the sun and made it look a strange red colour.",
        },
        {
          speaker: "Adam",
          text: "Must have been very weird.",
        },
        {
          speaker: "Michelle",
          text: "It's interesting that Benjamin Franklin wrote about the haze. Did you read that? He was the American ambassador in Paris at the time.",
        },
        {
          speaker: "Adam",
          text: "Yeah. At first no one realised that the haze was caused by the volcanic eruption in Iceland.",
        },
        {
          speaker: "Michelle",
          text: "It was Benjamin Franklin who realised that before anyone else.",
        },
        {
          speaker: "Adam",
          text: "He's often credited with that, apparently. But a French naturalist beat him to it — I can't remember his name. I'd have to look it up. Then other naturalists had the same idea — all independently of each other.",
        },
        {
          speaker: "Michelle",
          text: "Oh right. We should talk about the immediate impact of the eruption, which was obviously enormous — especially in Iceland, where so many people died.",
        },
        {
          speaker: "Adam",
          text: "Mmm. You'd expect that — and the fact that the volcanic ash drifted so swiftly — but not that the effects would go on for so long. Or that two years after the eruption, strange weather events were being reported as far away as North America and North Africa.",
        },
        {
          speaker: "Michelle",
          text: "No. I found all that hard to believe too. It must have been terrible — and there was nothing anyone could do about it, even if they knew the ash cloud was coming in their direction.",
        },
        {
          speaker: "Michelle",
          text: "We should run through some of the terrible consequences of the eruption experienced in different countries. There's quite a varied range.",
        },
        {
          speaker: "Adam",
          text: "Starting with Iceland, where the impact on farming was devastating.",
        },
        {
          speaker: "Michelle",
          text: "Mmm. One of the most dramatic things there was the effect on livestock as they grazed in the fields. They were poisoned because they ate vegetation that had been contaminated with fluorine as a result of the volcanic fallout.",
        },
        {
          speaker: "Adam",
          text: "That was horrible. In Egypt, the bizarre weather patterns led to a severe drought and as a result the Nile didn't flood, which meant the crops all failed.",
        },
        {
          speaker: "Michelle",
          text: "It's so far from where the eruption happened and yet the famine there led to more people dying than any other country. It was worse than the plague.",
        },
        {
          speaker: "Adam",
          text: "OK. Then in the UK the mortality rate went up a lot — presumably from respiratory illnesses. According to one report it was about double the usual number and included an unusually high percentage of people under the age of 25.",
        },
        {
          speaker: "Michelle",
          text: "Mmm. I think people will be surprised to hear that the weather in the USA was badly affected too. George Washington even makes a note in his diary that they were snowbound until March in Virginia. That was before he became president.",
        },
        {
          speaker: "Adam",
          text: "Yes, and there was ice floating down the Mississippi, which was unprecedented.",
        },
        {
          speaker: "Michelle",
          text: "Astonishing, really. Anyway, what do you think ...",
        },
      ],
    },
    {
      part: 4,
      title: "Pockets",
      audioStartSec: 1334,
      groups: [
        {
          kind: "notes",
          title: "Questions 31–40",
          instructions: "Complete the notes below.",
          limit: "ONE WORD ONLY",
          heading: "Pockets",
          sections: [
            {
              heading: "Reason for choice of subject",
              items: [
                {
                  kind: "gap",
                  n: 31,
                  text: "They are ____ but can be overlooked by consumers and designers.",
                  answer: ["convenient"],
                  why: '"...nothing is quite as convenient as being able to pop your phone or credit card into your pocket. Yet... they\'re rather overlooked as a fashion item."',
                },
              ],
            },
            {
              heading: "Pockets in men's clothes",
              items: [
                {
                  kind: "gap",
                  n: 32,
                  text: "Men started to wear ____ in the 18th century.",
                  answer: ["suits"],
                  why: '"If we think about male fashion first ... that was the time when suits became popular."',
                },
                {
                  kind: "gap",
                  n: 33,
                  text: "A ____ sewed pockets into the lining of the garments.",
                  answer: ["tailor"],
                  why: '"...all three garments were lined with material and pockets were sewn into this cloth by whichever tailor the customer used."',
                },
                {
                  kind: "text",
                  text: "The wearer could use the pockets for small items.",
                },
                {
                  kind: "gap",
                  n: 34,
                  text: "Bigger pockets might be made for men who belonged to a certain type of ____.",
                  answer: ["profession"],
                  why: '"...they were often larger but plainer if the wearer was someone with a profession who needed to carry medical instruments — a doctor or physician, for example."',
                },
              ],
            },
            {
              heading: "Pockets in women's clothes",
              items: [
                {
                  kind: "gap",
                  n: 35,
                  text: "Women's pockets were less ____ than men's.",
                  answer: ["visible"],
                  why: "\"For one thing, they weren't nearly as visible or as easy to reach as men's.\"",
                },
                {
                  kind: "text",
                  text: "Women were very concerned about pickpockets.",
                },
                {
                  kind: "gap",
                  n: 36,
                  text: "Pockets were produced in pairs using ____ to link them together.",
                  answer: ["string", "strings"],
                  why: '"So — what they did was to have a pair of pockets made that were tied together with string."',
                },
                {
                  kind: "gap",
                  n: 37,
                  text: "Pockets hung from the women's ____ under skirts and petticoats.",
                  answer: ["waist", "waists"],
                  why: '"Women tied the pockets around their waist so that they hung beneath their clothes."',
                },
                {
                  kind: "gap",
                  n: 38,
                  text: "Items such as ____ could be reached through a gap in the material.",
                  answer: ["perfume"],
                  why: '"They would have an opening in the folds of their skirts through which they could reach whatever they needed, like their perfume."',
                },
                {
                  kind: "text",
                  text: "Pockets, of various sizes, stayed inside clothing for many decades.",
                },
                {
                  kind: "gap",
                  n: 39,
                  text: "When dresses changed shape, hidden pockets had a negative effect on the ____ of women.",
                  answer: ["image"],
                  why: "\"That's when dresses became tighter and less bulky, and the pairs of pockets became very noticeable — they stood out too much and detracted from the woman's image.\"",
                },
                {
                  kind: "gap",
                  n: 40,
                  text: "Bags called 'pouches' became popular, before women carried a ____.",
                  answer: ["handbag"],
                  why: '"That was when small bags, or pouches as they were known, came into fashion and, of course, they inevitably led on to the handbag of more modern times..."',
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Speaker",
          text: "Good morning. Now, we've been asked to choose an aspect of European clothing or fashion and to talk about its development over time.",
        },
        {
          text: "I decided to focus on a rather small area of clothing and that's pockets. I chose pockets for two reasons, really. We all have them — in jeans, jackets, coats, for example — and even though we often carry bags or briefcases as well, nothing is quite as convenient as being able to pop your phone or credit card into your pocket. Yet, I suspect that, other than that, people don't really think about pockets too much and they're rather overlooked as a fashion item.",
        },
        {
          text: "It's certainly very interesting to go back in time and see how pockets developed for men and women. In the 18th century, fashions were quite different from the way they are now, and pockets were too. If we think about male fashion first ... that was the time when suits became popular. Trousers were knee-length only and referred to as 'breeches', the waistcoats were short and the jackets were long, but all three garments were lined with material and pockets were sewn into this cloth by whichever tailor the customer used. The wearer could then carry small objects such as pencils or coins on their person and reach them through a gap in the lining. Coat pockets became increasingly decorative on the outside for men who wanted to look stylish, but they were often larger but plainer if the wearer was someone with a profession who needed to carry medical instruments — a doctor or physician, for example.",
        },
        {
          text: "The development of women's pockets was a little different. For one thing, they weren't nearly as visible or as easy to reach as men's. In the 18th and 19th centuries, women carried numerous possessions on their person and some of these could be worth a lot of money. Women were more vulnerable to theft and wealthy women, in particular, worried constantly about pickpockets. So — what they did was to have a pair of pockets made that were tied together with string. The pockets were made of fabric, which might be recycled cloth if the wearer had little money or something more expensive, such as linen, sometimes featuring very delicate embroidery. Women tied the pockets around their waist so that they hung beneath their clothes. Remember, skirts were long then and there was plenty of room to hide a whole range of small possessions between the layers of petticoats that were commonly worn. They would have an opening in the folds of their skirts through which they could reach whatever they needed, like their perfume. Working women, of course, also needed to carry around items that they might use for whatever job or trade they were involved in, but their pairs of pockets still remained on the inside of their clothing, they just got bigger or longer — sometimes reaching down to their knees!",
        },
        {
          text: "So the tie-on pockets went well into the 19th century and only changed when fashion altered towards the end of that period. That's when dresses became tighter and less bulky, and the pairs of pockets became very noticeable — they stood out too much and detracted from the woman's image. Women who had been used to carrying around a range of personal possessions — and still wanted to — needed somewhere to carry these items about their person. That was when small bags, or pouches as they were known, came into fashion and, of course, they inevitably led on to the handbag of more modern times, particularly when fashion removed pockets altogether.",
        },
      ],
    },
  ],
};
