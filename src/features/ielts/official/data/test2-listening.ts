import type { OfficialListening } from "../types";

export const test2Listening: OfficialListening = {
  audioSrc: "/ielts/official/test-2.mp3",
  durationMinutes: 40,
  parts: [
    {
      part: 1,
      title: "One-day classes at Steynford College",
      audioStartSec: 0,
      groups: [
        {
          kind: "table",
          title: "Questions 1–10",
          instructions: "Complete the table below.",
          limit: "ONE WORD AND/OR A NUMBER",
          caption: "One-day classes at Steynford College",
          columns: ["Course", "Date", "Cost", "Notes"],
          rows: [
            [
              "Vietnamese food",
              "{{1}}",
              "£59",
              "It provides information on the use of herbs.\nThere are no places at present.",
            ],
            [
              "Bread making",
              "20 March",
              "£ {{2}}",
              "There is also an extra charge for ingredients.\nParticipants make white bread, sourdough and {{3}}.",
            ],
            ["Face massage", "23 February", "£35", "The teacher trained in {{4}}.\nBring a {{5}}."],
            [
              "Candle making",
              "{{6}}",
              "£52",
              "Only {{7}} ingredients are used.\nThe candles can be used as presents.",
            ],
            ["Silk painting", "18 May", "£ {{8}}", "Bring an apron or old {{9}}."],
            [
              "DIY for beginners",
              "24 February",
              "£125",
              "Learn how to\n• use a drill, saw and {{10}}\n• put up a shelf.",
            ],
          ],
          gaps: [
            {
              n: 1,
              answer: [
                "13 January",
                "13th January",
                "the 13th of January",
                "13th of January",
                "January 13",
                "January 13th",
                "13.01",
                "13.1",
                "13/01",
                "13/1",
              ],
              why: 'Woman: "I think that was on the 13th of January." — Man: "Yes, you\'re right about the date..."',
            },
            {
              n: 2,
              answer: ["48", "forty-eight", "forty eight", "£48"],
              why: 'Man: "The actual cost is £48 but then there\'s an extra charge as well as that for the ingredients..."',
            },
            {
              n: 3,
              answer: ["pizza"],
              why: 'Man: "...they make white bread and then they make sourdough... and they learn how to make pizza..."',
            },
            {
              n: 4,
              answer: ["India"],
              why: 'Man: "...the type of massage done is a traditional technique used in India and she actually did her training there."',
            },
            {
              n: 5,
              answer: ["mirror"],
              why: 'Man: "You practise it on yourself so you have to take a mirror to the class, so you can see what you\'re doing."',
            },
            {
              n: 6,
              answer: [
                "6 April",
                "6th April",
                "the 6th of April",
                "6th of April",
                "April 6",
                "April 6th",
                "06.04",
                "6.4",
                "06/04",
                "6/4",
              ],
              why: "Man: \"Yes that's sometime in April, I think. Let me check ... yes, it's on the 6th.\"",
            },
            {
              n: 7,
              answer: ["natural"],
              why: 'Man: "...because the candles are all made out of natural products."',
            },
            {
              n: 8,
              answer: ["67.50", "£67.50", "sixty-seven fifty", "sixty seven fifty"],
              why: 'Man: "It\'s £67.50, which is really good value I think..."',
            },
            {
              n: 9,
              answer: ["shirt"],
              why: "Man: \"...like an apron if you've got one, or a shirt that you don't use any more, because the dye can really stain your clothes.\"",
            },
            {
              n: 10,
              answer: ["hammer"],
              why: 'Woman: "...and I even need to learn how to use a hammer..." — Man: "Yes, you\'ll do that too."',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "MAN",
          text: "Hello, Steynford College external course registration, can I help you?",
        },
        {
          speaker: "WOMAN",
          text: "Yeah, I'm ringing to find out about one-day classes next year. I got a leaflet about them in the post but I lost it, and I understand some of the classes are filling up fast, so I might need to book quite soon if I want to go ahead.",
        },
        { speaker: "MAN", text: "Sure. Can you remember which one you were considering?" },
        {
          speaker: "WOMAN",
          text: "There were a few actually. I remember there was one on how to make Vietnamese food that sounded good. I think that was on the 13th of January. It cost about 60 pounds.",
        },
        {
          speaker: "MAN",
          text: "Yes, you're right about the date, but it's 59 pounds actually. It's a very popular class, and among other things the teacher explains how Vietnamese food includes lots of different herbs. I'm afraid that all the places are taken at present, but I can put you on the waiting list if you want?",
        },
        {
          speaker: "WOMAN",
          text: "No, that's OK. I'm quite interested in the bread making class. That's in March sometime, isn't it?",
        },
        { speaker: "MAN", text: "Yeah, the 20th of March. Would you like to register for that?" },
        { speaker: "WOMAN", text: "I'm not sure. How much is it?" },
        {
          speaker: "MAN",
          text: "The actual cost is £48 but then there's an extra charge as well as that for the ingredients — I'm not sure how much that is, no more than twenty pounds I think.",
        },
        { speaker: "WOMAN", text: "So what sorts of things do they make in the class?" },
        {
          speaker: "MAN",
          text: "Oh, various types of bread; I think they make white bread and then they make sourdough, that seems to be very fashionable at present, and they learn how to make pizza, which is apparently really good.",
        },
        {
          speaker: "WOMAN",
          text: "Well I'd definitely be interested in that, but there were also a few other classes that sounded interesting. I think there was one on face massage? I'd love to learn how to do that.",
        },
        {
          speaker: "MAN",
          text: "Yeah, that's on the 23rd of February and it costs just £35 for the day. The teacher's great, the type of massage done is a traditional technique used in India and she actually did her training there. The massage is meant to relax you and get rid of lines and wrinkles. You practise it on yourself so you have to take a mirror to the class, so you can see what you're doing.",
        },
        { speaker: "WOMAN", text: "OK. And I think there was a class in candle making?" },
        {
          speaker: "MAN",
          text: "Yes that's sometime in April, I think. Let me check ... yes, it's on the 6th. It was on the 23rd of January but they had to change the date. It's just £52. That's a popular course too. I think one reason why people like it is because the candles are all made out of natural products. It's filling up fast but there's still a few places left.",
        },
        {
          speaker: "WOMAN",
          text: "Yes one of my friends did that class. She said the candles make really good presents. In fact she gave me one.",
        },
        {
          speaker: "MAN",
          text: "By the way, have you heard about the class on silk painting? That's being held on the 18th of May. You learn how to create designs on silk fabric and colour them using special dyes. Apparently people can produce beautiful artworks that way, either to put on the wall as a picture or to use for something like a scarf. It's £67.50, which is really good value I think — there's a similar class I've seen that was £110.",
        },
        { speaker: "WOMAN", text: "That sounds interesting. Would I need to bring the silk?" },
        {
          speaker: "MAN",
          text: "No, the only thing is everyone has to bring something to protect their clothing, like an apron if you've got one, or a shirt that you don't use any more, because the dye can really stain your clothes.",
        },
        {
          speaker: "WOMAN",
          text: "Right. Then the last class I was considering was a bit different, that was on DIY for beginners. I'd like to learn how to do household repairs. Are there any places left on that?",
        },
        {
          speaker: "MAN",
          text: "That's on the 24th of February — yes, there are a few places. It's a bit more expensive — it's £125 — but it's a very popular class. You learn how to use an electric drill and a saw.",
        },
        {
          speaker: "WOMAN",
          text: "Yeah, that would be really useful, and I even need to learn how to use a hammer because I always end up hitting my fingers.",
        },
        {
          speaker: "MAN",
          text: "Yes, you'll do that too. And when you've learned how to use the basic tools, you do a practical job which is fixing a shelf to a wall.",
        },
        {
          speaker: "WOMAN",
          text: "Great. Just what I need to know. Right, well I'd like to enrol for that and also for...",
        },
      ],
    },
    {
      part: 2,
      title: "Regional walks and Melby Coal Mine",
      audioStartSec: 501,
      groups: [
        {
          kind: "mcq2",
          title: "Questions 11 and 12",
          instructions: "Choose TWO letters, A–E.",
          numbers: [11, 12],
          prompt: "Which TWO pieces of advice are given about the Marsden Coastal Walk?",
          options: [
            { key: "A", label: "Stop for lunch in an ancient town." },
            { key: "B", label: "Don't miss the ruins of a certain building." },
            { key: "C", label: "Catch a boat to the start of this walk." },
            { key: "D", label: "Be careful of the steep and rocky paths." },
            { key: "E", label: "Don't worry about getting lost." },
          ],
          answers: ["B", "E"],
          why: 'Clear signposts mean "you don\'t even need to take a map with you" (E), and the castle ruins ("now just a pile of stones") are "a great place to take photos" with fascinating information boards (B).',
        },
        {
          kind: "mcq2",
          title: "Questions 13 and 14",
          instructions: "Choose TWO letters, A–E.",
          numbers: [13, 14],
          prompt: "Which TWO things are said about the Melby Heritage Walk?",
          options: [
            { key: "A", label: "This walk is mostly downhill." },
            { key: "B", label: "The paths can get busy during the day." },
            { key: "C", label: "This is a circular walk." },
            { key: "D", label: "A tower stands on the site of an older structure." },
            { key: "E", label: "There are far-reaching views the whole way." },
          ],
          answers: ["C", "D"],
          why: "At the highest point walkers can climb the tower situated where there was once a 17th-century hunting lodge (D), and the route brings you back down to the starting point at the car park (C).",
        },
        {
          kind: "match",
          title: "Questions 15–20",
          instructions:
            "Label the map below. Write the correct letter, A–I, next to Questions 15–20.",
          imageSrc: "/ielts/official/test-2-listening-map.png",
          imageAlt: "Melby Coal Mine site map showing buildings A to I",
          hideChoicesBox: true,
          choices: [
            { key: "A", label: "" },
            { key: "B", label: "" },
            { key: "C", label: "" },
            { key: "D", label: "" },
            { key: "E", label: "" },
            { key: "F", label: "" },
            { key: "G", label: "" },
            { key: "H", label: "" },
            { key: "I", label: "" },
          ],
          questions: [
            {
              n: 15,
              text: "Exhibition",
              answer: "F",
              why: 'From the car park via covered walkway into the Main Visitor Centre: go through the ticket office, past the locker room (G), and "Beyond that room is the exhibition" (F).',
            },
            {
              n: 16,
              text: "Baths",
              answer: "B",
              why: '"You can see that in the building directly to the north of the engine house" -> B.',
            },
            {
              n: 17,
              text: "Tools",
              answer: "D",
              why: '"...in a small L-shaped building in the middle of the northern boundary of the site" -> D.',
            },
            {
              n: 18,
              text: "Vehicles",
              answer: "A",
              why: '"...is in the southwest corner of the site, and can be accessed via a covered walkway" -> A.',
            },
            {
              n: 19,
              text: "Ponies",
              answer: "H",
              why: '"...on the north-eastern boundary of the site, not approached via a covered walkway" -> H.',
            },
            {
              n: 20,
              text: "Education centre",
              answer: "E",
              why: '"The centre is connected to the ticket office via a short section of covered walkway" -> E (central L-shaped building).',
            },
          ],
        },
      ],
      transcript: [
        {
          text: "Here is some information about history and nature walks in the region. They can be completed in less than a day and also be combined with a visit to Melby, a former coal mine now open to the public.",
        },
        {
          text: "The Marsden Coastal Walk is suitable for all the family as there are no strenuous climbs. The route begins at Marsden harbour, where there are hourly ferries to and from the beautiful Hooker Island, a great place for fishing. The walk covers part of the coastal path trail. As there are clear signposts all along the way, you don't even need to take a map with you. At one point, the route goes inland slightly and passes a castle built in the 1400s near to a now-vanished market town. The castle's now just a pile of stones but it's a great place to take photos, and fascinating information boards show what it once looked like. If you set off early, you can be back in time for midday.",
        },
        {
          text: "The Melby Heritage Walk is a great place to take photos, especially of the night sky. At certain times of the year, people come here from far and wide. They climb to the top of the valley and take pictures of the stars. In the daytime, it's completely different. As you hike through the dense woods in the valley bottom, the only things you'll hear are the sound of your own footsteps. At the highest point, you can stop to take in the views, and those with lots of energy can climb the tower that's situated where there was once a seventeenth century hunting lodge. The route continues along the tops of the hills and brings you back down to the starting point — the car park at Melby Coal Mine.",
        },
        {
          text: "Melby Coal Mine has been open to the public for twenty years and has won awards for its visitor experience. Many of the buildings around the mine are still standing and have been converted into display areas.",
        },
        {
          text: "Firstly, there's an exhibition showing the history of the mine, with many original black and white photos. To see that, you go from the car park, via a covered walkway to the Main Visitor Centre. Go through the ticket office to an area where there are lockers to leave heavy bags in, and where you can borrow raincoats. Beyond that room is the exhibition.",
        },
        {
          text: "There's a small bathhouse where miners used to wash after their shift underground. You can see that in the building directly to the north of the engine house. The boiler has gone from there now, but there are lines of tin baths on the stone floor.",
        },
        {
          text: "There's a display of early mining tools from the days before mechanisation. You can find that in a small L-shaped building in the middle of the northern boundary of the site. It's incredible to think how miners were able to use hand implements to cut through rock.",
        },
        {
          text: "The vehicle shed, where you can find wagons of different sizes, along with some of the hi-tech cutting machines that were in use until the mine closed, is in the southwest corner of the site, and can be accessed via a covered walkway.",
        },
        {
          text: "There is a field with ponies, which are always popular with children, on the north-eastern boundary of the site, not approached via a covered walkway.",
        },
        {
          text: "The other building to mention is the education centre. This is where school groups go when they visit the mine, but it's also accessible to the public as it contains a library and small gift shop. The centre is connected to the ticket office via a short section of covered walkway.",
        },
      ],
    },
    {
      part: 3,
      title: "Food science course feedback and student project",
      audioStartSec: 863,
      groups: [
        {
          kind: "mcq2",
          title: "Questions 21 and 22",
          instructions: "Choose TWO letters, A–E.",
          numbers: [21, 22],
          prompt:
            "Which TWO facts in the sessions on food safety were new information for Nadia and Fergus?",
          options: [
            { key: "A", label: "the amount of plastic in the ocean" },
            { key: "B", label: "the number of diseases caused by contaminated food" },
            { key: "C", label: "the amount of food that is wasted" },
            { key: "D", label: "the number of people who are obese" },
            { key: "E", label: "the result of treating animals with antibiotics" },
          ],
          answers: ["B", "E"],
          why: "Neither student realised unsafe food causes more than 200 diseases (B), nor that treating animals with antibiotics passes resistance into the human food chain (E).",
        },
        {
          kind: "mcq2",
          title: "Questions 23 and 24",
          instructions: "Choose TWO letters, A–E.",
          numbers: [23, 24],
          prompt: "Which TWO features of a project aiming to prevent food fraud impressed Fergus?",
          options: [
            { key: "A", label: "the new technology it used" },
            { key: "B", label: "the publicity it received" },
            { key: "C", label: "the use of multiple tests on food items" },
            { key: "D", label: "the variety of dietary requirements included" },
            { key: "E", label: "the way information was made widely accessible" },
          ],
          answers: ["C", "D"],
          why: "Fergus praised addressing diverse groups with religious rules, vegetarians, vegans and allergies (D), and running DNA tests at multiple stages from producer to consumer (C).",
        },
        {
          kind: "mcq2",
          title: "Questions 25 and 26",
          instructions: "Choose TWO letters, A–E.",
          numbers: [25, 26],
          prompt: "Which TWO topics do both students recommend should be included in the course?",
          options: [
            { key: "A", label: "sustainable fishing" },
            { key: "B", label: "targeted nutrition" },
            { key: "C", label: "global differences in consumption" },
            { key: "D", label: "sustainable agriculture" },
            { key: "E", label: "digital technology and food" },
          ],
          answers: ["A", "C"],
          why: "Both agree on the seafood industry / keeping fish stocks up (A) and sessions on the variety of food and eating habits around the world (C).",
        },
        {
          kind: "match",
          title: "Questions 27–30",
          instructions:
            "Complete the flow-chart below. Choose FOUR answers from the box and write the correct letter, A–F, next to Questions 27–30.",
          flowChart: true,
          choices: [
            { key: "A", label: "This was challenging but enjoyable." },
            { key: "B", label: "This led to some disagreement." },
            { key: "C", label: "This was easy to decide on." },
            { key: "D", label: "This was helped by the guidelines provided." },
            { key: "E", label: "This seemed like an unnecessary stage." },
            { key: "F", label: "This involved selecting a new ingredient." },
          ],
          questionsHeading: "Student project: developing a new food product",
          questions: [
            {
              n: 27,
              text: "Initial aim",
              answer: "C",
              why: 'Fergus: "We made up our minds about that pretty quickly."',
            },
            {
              n: 28,
              text: "Literature review",
              answer: "D",
              why: 'Nadia: "...the handout with advice for the project was very useful here."',
            },
            {
              n: 29,
              text: "Product development",
              answer: "F",
              why: 'Nadia: "We really made the right choice when we finally decided to use jackfruit, even though it wasn\'t something that either of us had ever tasted before."',
            },
            {
              n: 30,
              text: "Product production",
              answer: "A",
              why: 'Fergus says working out how to make the falafel was harder than expected with lots of trial and error, and Nadia adds: "in the end it turned out fine and we had a lot of fun."',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "TUTOR",
          text: "Thanks for coming along, Nadia and Fergus. So this is a chance for you to give us some feedback about different aspects of your course. What would you like to begin with?",
        },
        {
          speaker: "NADIA",
          text: "I've enjoyed the sessions on food safety. There was some information there that I found really surprising, although some was stuff I knew already, like the rise in rates of obesity.",
        },
        {
          speaker: "FERGUS",
          text: "Yeah, that's been in the news a lot. But I hadn't realised that unsafe food causes more than 200 different diseases.",
        },
        {
          speaker: "NADIA",
          text: "No, I'd no idea it was that many. And speaking of diseases, I knew resistance to antibiotics is on the increase, but I didn't know why...",
        },
        {
          speaker: "FERGUS",
          text: "...that it's partly because when animals are treated with antibiotics then consumed by humans, the antibiotics get into the food chain. I had no idea about that either.",
        },
        {
          speaker: "NADIA",
          text: "Then the sessions provided a lot of information about plastic pollution from food packaging in the ocean, but I think that most of us were already aware of that.",
        },
        {
          speaker: "FERGUS",
          text: "Yeah. But I thought we could have done more on how much food is thrown away unnecessarily through fear of it being out of date, that was only mentioned in passing.",
        },
        {
          speaker: "TUTOR",
          text: "OK, I'll bear that in mind. What did you think about the sessions from visiting lecturers, Fergus?",
        },
        {
          speaker: "FERGUS",
          text: "For me the most interesting one was about that project to prevent companies giving incorrect information to consumers about food.",
        },
        { speaker: "TUTOR", text: "Ah, food fraud, yes." },
        {
          speaker: "FERGUS",
          text: "I thought it was really good to address a problem that's faced by so many different groups — people with special religious rules, as well as vegetarians and vegans.",
        },
        { speaker: "NADIA", text: "And those with allergies." },
        {
          speaker: "FERGUS",
          text: "Yeah. And another thing, we've had effective ways of analysing DNA for some time now and these can easily be applied to analysing food. But what the researchers succeeded in doing was to ensure that these tests were carried out at different stages in the food's journey from the producer to the consumer.",
        },
        {
          speaker: "NADIA",
          text: "So they knew that the food actually came from the place it was supposed to, and had the ingredients it was meant to.",
        },
        { speaker: "FERGUS", text: "Exactly. So customers can be confident about what they buy." },
        {
          speaker: "NADIA",
          text: "And the researchers had a good system for publicising their findings too.",
        },
        {
          speaker: "FERGUS",
          text: "Well, I thought there were some problems with that, actually.",
        },
        {
          speaker: "TUTOR",
          text: "OK. And do you have any recommendations for new topics that we could include in the course?",
        },
        {
          speaker: "NADIA",
          text: "Well, I'm interested in how crop yields can be increased without damaging the environment.",
        },
        {
          speaker: "FERGUS",
          text: "But we've already done quite a bit on that — but not so much on the seafood industry, where stocks are in danger of being overexploited as a food source unless we can find ways of keeping stocks up.",
        },
        {
          speaker: "NADIA",
          text: "Yes, that'd be a good topic. And I'm interested in the idea of a personalised approach to diet, now we have the technology to analyse exactly what individuals need.",
        },
        {
          speaker: "FERGUS",
          text: "That sounds more like a medical topic than food science.",
        },
        {
          speaker: "NADIA",
          text: "OK. What about sessions on the variety of food and eating habits around the world? That's very relevant nowadays.",
        },
        {
          speaker: "FERGUS",
          text: "Yes, I think the whole class would be interested in that.",
        },
        {
          speaker: "NADIA",
          text: "Then there's technological stuff, things like 3D printing of food and smart packaging.",
        },
        { speaker: "FERGUS", text: "Mmm — maybe too specialist." },
        {
          speaker: "TUTOR",
          text: "Now, I'm particularly interested in your project — the one where you developed a new food product. So talk me through the stages ... first you had to decide on your initial aim.",
        },
        {
          speaker: "FERGUS",
          text: "We decided we wanted to create something people could eat on the go rather than in a restaurant.",
        },
        {
          speaker: "NADIA",
          text: "Yeah so we chose falafel, which was originally a Middle Eastern snack.",
        },
        {
          speaker: "FERGUS",
          text: "We made up our minds about that pretty quickly. I know some students found it a lot harder to choose, and wasted a lot of time.",
        },
        {
          speaker: "NADIA",
          text: "Then we had to do the literature review. We hadn't done one of these before so the handout with advice for the project was very useful here.",
        },
        {
          speaker: "FERGUS",
          text: "Yes, especially the advice on how to present the information. Then product development, actually deciding what we'd use to make the falafel, and for me the interesting thing about that was that we wanted it to be something a bit different from an ordinary falafel.",
        },
        {
          speaker: "NADIA",
          text: "We really made the right choice when we finally decided to use jackfruit, even though it wasn't something that either of us had ever tasted before.",
        },
        {
          speaker: "FERGUS",
          text: "Yeah, like the name tells you, it's a fruit but actually it's really good in savoury dishes. The product production, working out how to make the falafel, was harder than I expected because I'd never made them before.",
        },
        {
          speaker: "NADIA",
          text: "It was mostly trial and error. We started off with the basic recipe and then experimented and when it went wrong ... we just moved on and kept adapting it and in the end it turned out fine and we had a lot of fun.",
        },
        { speaker: "FERGUS", text: "We did!" },
      ],
    },
    {
      part: 4,
      title: "Challenges facing the cruise ship industry",
      audioStartSec: 1303,
      groups: [
        {
          kind: "notes",
          title: "Questions 31–40",
          instructions: "Complete the notes below.",
          limit: "ONE WORD ONLY",
          heading: "Challenges facing the cruise ship industry",
          sections: [
            {
              heading: "Problems with overtourism",
              items: [
                {
                  kind: "gap",
                  n: 31,
                  text: "____ is one of the worst problems.",
                  answer: ["pollution"],
                  why: '"Pollution, for example, is among the greatest threats to many popular tourist destinations."',
                },
                {
                  kind: "gap",
                  n: 32,
                  text: "A tourist ____ is being introduced in some cities to reduce numbers, e.g. Barcelona.",
                  answer: ["tax"],
                  why: '"Several cities, such as Barcelona, have responded by imposing a tax which all visitors to the city from cruise ships have to pay."',
                },
                {
                  kind: "gap",
                  n: 33,
                  text: "Bruges: action was taken to limit day trips from the nearby port because the city was becoming a 'theme park' (e.g. many shops were only stocking ____ and souvenirs).",
                  answer: ["chocolate"],
                  why: '"...with shops only catering for tourists, selling chocolate, which Belgium is famous for, and other souvenirs."',
                },
                {
                  kind: "gap",
                  n: 34,
                  text: "Dubrovnik: limits the number of tourists by managing the ____ of cruise ship arrivals.",
                  answer: ["timing"],
                  why: '"What it does now is control the timing of all cruise ship entries to the city\'s port."',
                },
              ],
            },
            {
              heading: "Problems of perception",
              items: [
                { kind: "text", text: "Cruises are generally associated with the elderly." },
                {
                  kind: "gap",
                  n: 35,
                  text: "There is an assumption about the ____ of cruises.",
                  answer: ["cost"],
                  why: '"A recent survey showed that cost is also a major factor in putting younger groups off going on a cruise."',
                },
                {
                  kind: "gap",
                  n: 36,
                  text: "People think there may be too many ____.",
                  answer: ["rules"],
                  why: '"And another perception is that cruises have lots of rules about what to wear and how to behave."',
                },
              ],
            },
            {
              heading: "Solutions",
              lead: "Cruise lines are attracting younger customers by:",
              items: [
                { kind: "text", text: "becoming more sustainable e.g. using hybrid engines." },
                {
                  kind: "gap",
                  n: 37,
                  text: "having a wide range of activities e.g. boxing, ____ and well-being programmes.",
                  answer: ["diving"],
                  why: '"There\'s even a boxing ring on one ship, and most offer diving expeditions."',
                },
                {
                  kind: "gap",
                  n: 38,
                  text: "offering a diverse selection of food including ____ options.",
                  answer: ["vegan"],
                  why: '"Vegan dishes are standard, for example."',
                },
                {
                  kind: "gap",
                  n: 39,
                  text: "providing reliable ____.",
                  answer: ["wifi", "wi-fi"],
                  why: '"...so companies have to guarantee wifi that can be relied upon at all times."',
                },
                {
                  kind: "gap",
                  n: 40,
                  text: "improving marketing on social media with high quality ____.",
                  answer: ["videos"],
                  why: '"Leading cruise lines now employ top agencies to produce first rate videos for social media channels."',
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          text: "For my presentation today I'm going to talk about some of the issues facing the cruise ship industry and then some ways these can be addressed. The cruise ship industry has partly been responsible for the effects of overtourism in recent decades. Overtourism occurs in places where excessive numbers of tourists cause significant problems. Pollution, for example, is among the greatest threats to many popular tourist destinations.",
        },
        {
          text: "Of course, for many places it's a difficult balance to achieve. They want to promote their city or island as a desirable tourist destination, but at the same time, are unable to cope with thousands of cruise ship passengers on a daily basis. The trouble is, excessive tourism is destroying the beauty spots and places of interest that people come to visit. Several cities, such as Barcelona, have responded by imposing a tax which all visitors to the city from cruise ships have to pay. But as it's only a couple of euros, many green campaigners think it won't deter enough people to make any difference.",
        },
        {
          text: "Bruges is another city which became impossible to navigate at times because of the huge numbers of cruise passengers arriving on day trips from the port of Zeebrugge. The city was becoming like a 'theme park', with shops only catering for tourists, selling chocolate, which Belgium is famous for, and other souvenirs. The local council took action to limit cruise passengers to a more manageable level.",
        },
        {
          text: "Dubrovnik had to limit the numbers of cruise ships after it became extremely popular as a cruise ship destination when it featured in a hugely successful TV series. What it does now is control the timing of all cruise ship entries to the city's port. However, many people feel this measure does not go far enough.",
        },
        {
          text: "Cruise ships may be unpopular in some of their destinations but they also have an image problem. They've always been perceived as a safe holiday for the elderly, with not much on offer for families or young couples. A recent survey showed that cost is also a major factor in putting younger groups off going on a cruise. But what they don't realise is that compared to other types of package holidays, cruises can actually be good value, as all activities and drinks are often included. And another perception is that cruises have lots of rules about what to wear and how to behave. But these days, most cruises are no longer very formal and behind the times.",
        },
        {
          text: "So what solutions are there for cruise lines to overcome some of these problems? How can they appeal to younger customers? Well one selling point is that cruise ships are becoming more sustainable. New ships are built with hybrid engines with large batteries which means ships do not have to keep their engines running while docked.",
        },
        {
          text: "Cruise lines are also designing ships specially for those in the age range of 21 to 45. The decor in these feels contemporary and there are a range of activities on board that you wouldn't find on a more traditional cruise. There's even a boxing ring on one ship, and most offer diving expeditions. But there's also a huge focus on well-being with a variety of sessions of different kinds.",
        },
        {
          text: "Food is always a very important part of any cruise and cruise ships have had to radically update their menus to suit the tastes of their younger customers. Vegan dishes are standard, for example. The restaurants on board have also gone paperless with menus available on screen.",
        },
        {
          text: "Unlike older generations who went on cruises largely to get away from everything, younger people expect to be able to keep in touch with friends and family. Many people going on longer cruises also spend time working, so companies have to guarantee wifi that can be relied upon at all times.",
        },
        {
          text: "My grandparents used to love looking through cruise brochures, even when they weren't planning on going on a cruise. Until very recently TV ads for cruises always felt dated and aimed at retirees. Cruise lines have been slow to adopt the power of social media but that's all changing. Leading cruise lines now employ top agencies to produce first rate videos for social media channels.",
        },
      ],
    },
  ],
};
