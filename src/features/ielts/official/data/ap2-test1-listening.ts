import type { OfficialListening } from "../types";

export const ap2Test1Listening: OfficialListening = {
  audioSrc: "/ielts/official/ap2-test-1.mp3",
  durationMinutes: 40,
  parts: [
    {
      part: 1,
      title: "Restaurant Recommendations",
      audioStartSec: 0,
      groups: [
        {
          kind: "table",
          title: "Questions 1–10",
          instructions: "Complete the table below.",
          limit: "ONE WORD AND/OR A NUMBER",
          caption: "Restaurant Recommendations",
          columns: [
            "Name of restaurant",
            "Location",
            "Reason for recommendation",
            "Other comments",
          ],
          rows: [
            [
              "The Junction",
              "Greyson Street, near the station",
              "Good for people who are especially keen on {{1}}",
              "Quite expensive\n\nThe {{2}} is a good place for a drink",
            ],
            [
              "Paloma",
              "In Bow Street next to the cinema",
              "{{3}} food, good for sharing",
              "Staff are very friendly\n\nNeed to pay £50 deposit\n\nA limited selection of {{4}} food on the menu",
            ],
            [
              "The {{5}}",
              "At the top of a {{6}}",
              "A famous chef\n\nAll the {{7}} are very good\n\nOnly uses {{8}} ingredients",
              "Set lunch costs {{9}} per person\n\nPortions probably of {{10}} size",
            ],
          ],
          gaps: [
            {
              n: 1,
              answer: ["fish"],
              why: 'Friend: "If you like fish, it\'s probably the best restaurant in town for that."',
            },
            {
              n: 2,
              answer: ["roof"],
              why: 'Friend: "...before dinner, you can go up on the roof and have a drink."',
            },
            {
              n: 3,
              answer: ["Spanish", "spanish"],
              why: 'Woman: "So, is all the food they serve Spanish, then?" — Friend: "Yeah, you can get lots of small dishes to share..."',
            },
            {
              n: 4,
              answer: ["vegetarian"],
              why: 'Woman: "...check there\'s a good choice of vegetarian dishes..." — Friend: "Not sure. I\'d say the selection of those would be quite limited."',
            },
            {
              n: 5,
              answer: ["Audley", "audley"],
              why: 'Friend: "Have you been to the Audley?" ... "A-U-D-L-E-Y."',
            },
            {
              n: 6,
              answer: ["hotel"],
              why: 'Friend: "It\'s in that hotel near Baxter Bridge on the top floor."',
            },
            {
              n: 7,
              answer: ["reviews"],
              why: 'Friend: "Anyway, it\'s had excellent reviews from all the newspapers."',
            },
            {
              n: 8,
              answer: ["local"],
              why: 'Woman: "She only likes cooking with local products, doesn\'t she?" — Friend: "Yes. Everything at the restaurant has to be sourced within a short distance..."',
            },
            {
              n: 9,
              answer: ["£30", "30", "30 pounds", "thirty pounds"],
              why: 'Friend: "Well, you could go for the set lunch. That\'s quite reasonable for a top-class restaurant. £30 a head."',
            },
            {
              n: 10,
              answer: ["average"],
              why: "Woman: \"It's not the kind of place you leave feeling hungry, though, is it? With tiny portions?\" — Friend: \"No, the reviews I've read didn't mention that. I imagine they'd be average.\"",
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Woman",
          text: "I've been meaning to ask you for some advice about restaurants. I need to book somewhere to celebrate my sister's 30th birthday, and I liked the sound of that place you went to for your mum's 50th.",
        },
        {
          speaker: "Friend",
          text: "The Junction? Yeah, I'd definitely recommend that for a special occasion. We had a great time there. Everyone really enjoyed it.",
        },
        {
          speaker: "Woman",
          text: "Where is it again? I can't remember.",
        },
        {
          speaker: "Friend",
          text: "It's on Greyson Street, only about a two-minute walk from the station.",
        },
        {
          speaker: "Woman",
          text: "Oh, that's good. I'd prefer not to have to drive anywhere, but I don't want to have to walk too far either.",
        },
        {
          speaker: "Friend",
          text: "Yes, the location's perfect, but that's not necessarily why I'd recommend it. The food's amazing. If you like fish, it's probably the best restaurant in town for that. It's always really fresh, and there are lots of interesting dishes to choose from, but all the food is good there.",
        },
        {
          speaker: "Woman",
          text: "Is it really expensive?",
        },
        {
          speaker: "Friend",
          text: "It's certainly not cheap, but for a special occasion, I think it's fine. It's got a great atmosphere, and before dinner, you can go up on the roof and have a drink. It's really nice up there, but you need to book. It's very popular as the views are spectacular.",
        },
        {
          speaker: "Woman",
          text: "Sounds good. So, that's definitely a possibility, then. Is there anywhere else you can think of?",
        },
        {
          speaker: "Friend",
          text: "Um, if you want somewhere a bit less formal, then you could try Paloma.",
        },
        {
          speaker: "Woman",
          text: "Where's that? I haven't heard of it.",
        },
        {
          speaker: "Friend",
          text: "No, it's quite new. It's only been open a few months, but it's got a great reputation already. It's in a really beautiful old building on Bow Street.",
        },
        {
          speaker: "Woman",
          text: "Oh, I think I know where you mean. Right beside the cinema.",
        },
        {
          speaker: "Friend",
          text: "Yes, that's it. I've only been there a couple of times, but I was really impressed. The chef used to work at Don Filipe's, apparently. I was really sorry when that closed down.",
        },
        {
          speaker: "Woman",
          text: "So, is all the food they serve Spanish, then?",
        },
        {
          speaker: "Friend",
          text: "Yeah, you can get lots of small dishes to share, which always works really well if you're in a group.",
        },
        {
          speaker: "Woman",
          text: "Worth thinking about.",
        },
        {
          speaker: "Friend",
          text: "Yeah, there's a lively atmosphere and the waiters are really friendly. The only thing is that you need to pay a £50 deposit to book a table.",
        },
        {
          speaker: "Woman",
          text: "A lot of restaurants are doing that these days. I should have a look at the menu to check there's a good choice of vegetarian dishes. A couple of my friends have stopped eating meat.",
        },
        {
          speaker: "Friend",
          text: "Not sure. I'd say the selection of those would be quite limited. I've just thought of another idea. Have you been to the Audley?",
        },
        {
          speaker: "Woman",
          text: "No, don't think I've heard of it. How's it spelt?",
        },
        {
          speaker: "Friend",
          text: "A-U-D-L-E-Y. You must have heard of it. There's been a lot about it in the press.",
        },
        {
          speaker: "Woman",
          text: "I don't tend to pay much attention to that kind of thing. So, where is it exactly?",
        },
        {
          speaker: "Friend",
          text: "It's in that hotel near Baxter Bridge on the top floor.",
        },
        {
          speaker: "Woman",
          text: "Oh, the views would be incredible from up there.",
        },
        {
          speaker: "Friend",
          text: "Yeah, I'd love to go. I can't think of the chef's name, but she was a judge on that TV cookery show recently, and she's written a couple of cookery books.",
        },
        {
          speaker: "Woman",
          text: "Oh, Angela Frayn!",
        },
        {
          speaker: "Friend",
          text: "That's the one. Anyway, it's had excellent reviews from all the newspapers.",
        },
        {
          speaker: "Woman",
          text: "That would be a memorable place for a celebration.",
        },
        {
          speaker: "Friend",
          text: "Definitely. Obviously, it's worth going there just for the view, but the food is supposed to be really special.",
        },
        {
          speaker: "Woman",
          text: "She only likes cooking with local products, doesn't she?",
        },
        {
          speaker: "Friend",
          text: "Yes. Everything at the restaurant has to be sourced within a short distance and absolutely nothing flown in from abroad.",
        },
        {
          speaker: "Woman",
          text: "I imagine it's really expensive, though.",
        },
        {
          speaker: "Friend",
          text: "Well, you could go for the set lunch. That's quite reasonable for a top-class restaurant — £30 a head. In the evening, I think it would be more like £50.",
        },
        {
          speaker: "Woman",
          text: "At least that, I should think. But I'm sure everyone would enjoy it. It's not the kind of place you leave feeling hungry, though, is it? With tiny portions?",
        },
        {
          speaker: "Friend",
          text: "No, the reviews I've read didn't mention that. I imagine they'd be average.",
        },
        {
          speaker: "Woman",
          text: "Well, that's all great. Thanks!",
        },
      ],
    },
    {
      part: 2,
      title: "Welcome to Edelman Pottery",
      audioStartSec: 501,
      groups: [
        {
          kind: "mcq",
          title: "Questions 11–16",
          instructions: "Choose the correct letter, A, B or C.",
          questions: [
            {
              n: 11,
              text: "Heather says pottery differs from other art forms because",
              options: [
                { key: "A", label: "it lasts longer in the ground." },
                { key: "B", label: "it is practised by more people." },
                { key: "C", label: "it can be repaired more easily." },
              ],
              answer: "A",
              why: 'Heather: "...it stands the test of time. Things like baskets and pictures don\'t survive in the earth in the same way that pots do."',
            },
            {
              n: 12,
              text: "Archaeologists sometimes identify the use of ancient pottery from",
              options: [
                { key: "A", label: "the clay it was made with." },
                { key: "B", label: "the marks that are on it." },
                { key: "C", label: "the basic shape of it." },
              ],
              answer: "B",
              why: 'Heather: "The shape of an artefact may have been lost. But archaeologists can tell whether the pots were for, say, storage or cooking by examining the impressions on the clay."',
            },
            {
              n: 13,
              text: "Some people join Heather's pottery class because they want to",
              options: [
                { key: "A", label: "create an item that looks very old." },
                { key: "B", label: "find something that they are good at." },
                { key: "C", label: "make something that will outlive them." },
              ],
              answer: "C",
              why: 'Heather: "Like our ancestors, they hope that something they create will also last longer than they do."',
            },
            {
              n: 14,
              text: "What does Heather value most about being a potter?",
              options: [
                { key: "A", label: "its calming effect" },
                { key: "B", label: "its messy nature" },
                { key: "C", label: "its physical benefits" },
              ],
              answer: "A",
              why: 'Heather: "As far as I\'m concerned, what I love most is the concentration you need to make a good pot. That focus takes you away from the stresses of everyday life."',
            },
            {
              n: 15,
              text: "Most of the visitors to Edelman Pottery",
              options: [
                { key: "A", label: "bring friends to join courses." },
                { key: "B", label: "have never made a pot before." },
                { key: "C", label: "try to learn techniques too quickly." },
              ],
              answer: "B",
              why: 'Heather: "Like nearly everyone who comes here, I\'m sure this is the first time you will have tried the art."',
            },
            {
              n: 16,
              text: "Heather reminds her visitors that they should",
              options: [
                { key: "A", label: "put on their aprons." },
                { key: "B", label: "change their clothes." },
                { key: "C", label: "take off their jewellery." },
              ],
              answer: "C",
              why: 'Heather: "As we said in our email, please remove any watches, necklaces, etc., and put them somewhere safe."',
            },
          ],
        },
        {
          kind: "mcq2",
          title: "Questions 17 and 18",
          instructions: "Choose TWO letters, A–E.",
          numbers: [17, 18],
          prompt: "Which TWO things does Heather explain about kilns?",
          options: [
            { key: "A", label: "what their function is" },
            { key: "B", label: "when they were invented" },
            { key: "C", label: "ways of keeping them safe" },
            { key: "D", label: "where to put one in your home" },
            { key: "E", label: "what some people use instead of one" },
          ],
          answers: ["A", "E"],
          why: "Heather explains a kiln's function (\"Basically, a kiln removes the water from clay at temperatures of around 1,000°C. This allows anything you've made to set permanently in shape\" = A) and alternatives some people use (\"You may think, 'Can't I use my oven?'... Some people fire pottery in a fire pit outside\" = E).",
        },
        {
          kind: "mcq2",
          title: "Questions 19 and 20",
          instructions: "Choose TWO letters, A–E.",
          numbers: [19, 20],
          prompt: "Which TWO points does Heather make about a potter's tools?",
          options: [
            { key: "A", label: "Some are hard to hold." },
            { key: "B", label: "Some are worth buying." },
            { key: "C", label: "Some are essential items." },
            { key: "D", label: "Some have memorable names." },
            { key: "E", label: "Some are available for use by participants." },
          ],
          answers: ["C", "E"],
          why: 'Heather states: "However, there are some basic tools that you will need to handle the clay on the wheel" (= C) and "We can provide these, and I wouldn\'t recommend spending money on them yet" (= E; contradicting B, and she notes their names are "hard to remember", contradicting D).',
        },
      ],
      transcript: [
        {
          speaker: "Heather McCallum",
          text: "Hello and welcome. My name's Heather McCallum and I'm one of the potters who work here at Edelman Pottery. Before we go into the workshop, I just want to say a bit about the craft of pottery. Then we'll have a look at the equipment and you can try making a pot of your own.",
        },
        {
          speaker: "Heather McCallum",
          text: "Like many people, I'm sure you know that pottery as an art form is tens of thousands of years old. And we know this because it stands the test of time. Things like baskets and pictures don't survive in the earth in the same way that pots do. And even if ancient pots are found in small pieces, they still provide a lot of information about the past.",
        },
        {
          speaker: "Heather McCallum",
          text: "There's no doubt that pottery has given archaeologists a fascinating insight into how ancient humans lived. The shape of an artefact may have been lost. But archaeologists can tell whether the pots were for, say, storage or cooking by examining the impressions on the clay. The scratches from tools and the clay itself can reveal where the pots came from.",
        },
        {
          speaker: "Heather McCallum",
          text: "When I ask people why they want to take a pottery class with me, they sometimes talk about these things. Like our ancestors, they hope that something they create will also last longer than they do — that their work, whether it is good or not, might say something about humanity many years after their death.",
        },
        {
          speaker: "Heather McCallum",
          text: "Of course, you will all have your own reasons for coming here. As far as I'm concerned, what I love most is the concentration you need to make a good pot. That focus takes you away from the stresses of everyday life. If you're elderly, it's also good exercise for hands and wrists and helps with arthritis. And of course, it's a fun activity for children because it's so messy.",
        },
        {
          speaker: "Heather McCallum",
          text: "Here at Edelman Pottery, we show you some of the basic pottery techniques so that you can use these to create whatever you wish — a gift for a friend, perhaps. Like nearly everyone who comes here, I'm sure this is the first time you will have tried the art. So, we'll keep things simple today.",
        },
        {
          speaker: "Heather McCallum",
          text: "Now, before we move on, can I just say a word about what you're wearing? As we said in our email, please remove any watches, necklaces, etc., and put them somewhere safe. If you have long hair, do tie it back now. We'll provide aprons later, but I trust your clothes are old and comfortable — not your favourite T-shirt or jeans.",
        },
        {
          speaker: "Heather McCallum",
          text: "So, now we're in the workshop. Have a look around — there's a lot going on. To make pottery that will last, you need a potter's wheel, a kiln — which is basically a very hot oven where you fire the pottery — and some tools. So, first the kiln. If you look over in the far corner, you'll see one of ours. Since their invention, kilns have changed very little, though in the past 20 years a lot of progress has been made in temperature control. Basically, a kiln removes the water from clay at temperatures of around 1,000°C. This allows anything you've made to set permanently in shape. It's a pretty ugly, heavy object that's hard to keep in a house or flat, so most people don't have one. You may think, 'Can't I use my oven?' Well, that's possible, but domestic ovens don't really get hot enough, and eventually the clay will crack and fall apart. Some people fire pottery in a fire pit outside, but bear in mind that can be dangerous. You also need to know about safety procedures for kilns as they release toxic compounds into the air.",
        },
        {
          speaker: "Heather McCallum",
          text: "Every potter needs a potter's wheel. This machine is used to shape the clay into an object with circular walls or sides, such as a bowl. Its invention revolutionised the pottery industry, allowing multiple items to be produced in a day. Lastly, there are a number of different tools that potters use, depending on what they want to make. When you start, your hands can make all kinds of shapes and curves without relying on a sculpting tool. However, there are some basic tools that you will need to handle the clay on the wheel. Some look very strange and have odd names that you may find hard to remember. Rather than go through them all now, I'll just name a few tools as we go along. We can provide these, and I wouldn't recommend spending money on them yet. So, let's try making a pot of your own.",
        },
      ],
    },
    {
      part: 3,
      title: "Research into Loneliness",
      audioStartSec: 1016,
      groups: [
        {
          kind: "mcq2",
          title: "Questions 21 and 22",
          instructions: "Choose TWO letters, A–E.",
          numbers: [21, 22],
          prompt:
            "Which TWO things do the students both believe are responsible for the increase in loneliness?",
          options: [
            { key: "A", label: "social media" },
            { key: "B", label: "smaller nuclear families" },
            { key: "C", label: "urban design" },
            { key: "D", label: "longer lifespans" },
            { key: "E", label: "a mobile workforce" },
          ],
          answers: ["C", "E"],
          why: 'Tamara & Dev agree on urban design ("loneliness has a lot to do with the way cities are designed" — "I think you\'re right" = C) and a mobile workforce ("people are having to move around for work and often end up living miles away from their family and friends" — "Yeah, it\'s true" = E).',
        },
        {
          kind: "mcq2",
          title: "Questions 23 and 24",
          instructions: "Choose TWO letters, A–E.",
          numbers: [23, 24],
          prompt:
            "Which TWO health risks associated with loneliness do the students agree are based on solid evidence?",
          options: [
            { key: "A", label: "a weakened immune system" },
            { key: "B", label: "dementia" },
            { key: "C", label: "cancer" },
            { key: "D", label: "obesity" },
            { key: "E", label: "cardiovascular disease" },
          ],
          answers: ["A", "C"],
          why: 'Tamara: "...what about that one in Finland which showed that loneliness increased the risk of cancer by about 10%? And those findings have been supported by other studies, too." — Dev: "You\'re right about that one." (= C). Dev: "...there\'s no doubt that loneliness contributes to a weakened immune system." — Tamara: "Unquestionably the data on that is sound." (= A).',
        },
        {
          kind: "mcq2",
          title: "Questions 25 and 26",
          instructions: "Choose TWO letters, A–E.",
          numbers: [25, 26],
          prompt:
            "Which TWO opinions do both the students express about the evolutionary theory of loneliness?",
          options: [
            { key: "A", label: "It has little practical relevance." },
            { key: "B", label: "It needs further investigation." },
            { key: "C", label: "It is misleading." },
            { key: "D", label: "It should be more widely accepted." },
            { key: "E", label: "It is difficult to understand." },
          ],
          answers: ["A", "B"],
          why: 'Dev: "There are a few studies which support the theory, but not conclusively enough. More evidence is needed." (= B). Tamara: "And anyway, this theory is not really useful when it comes to solving the problem of loneliness today." — Dev: "True." (= A).',
        },
        {
          kind: "mcq",
          title: "Questions 27–30",
          instructions: "Choose the correct letter, A, B or C.",
          heading: "Loneliness and mental health",
          questions: [
            {
              n: 27,
              text: "When comparing loneliness to depression, the students",
              options: [
                {
                  key: "A",
                  label: "doubt that there will ever be a medical cure for loneliness.",
                },
                {
                  key: "B",
                  label: "claim that the link between loneliness and mental health is overstated.",
                },
                {
                  key: "C",
                  label: "express frustration that loneliness is not taken more seriously.",
                },
              ],
              answer: "A",
              why: 'Dev: "...unlike depression, loneliness has no recognised clinical form." — Tamara: "There\'s no available diagnosis or effective treatments, and that\'s not likely to change." — Dev: "I don\'t think so either."',
            },
            {
              n: 28,
              text: "Why do the students decide to start their presentation with an example from their own experience?",
              options: [
                { key: "A", label: "to explain how difficult loneliness can be" },
                {
                  key: "B",
                  label: "to highlight a situation that most students will recognise",
                },
                {
                  key: "C",
                  label: "to emphasise that feeling lonely is more common for men than women",
                },
              ],
              answer: "B",
              why: 'Tamara: "I\'d like to talk about how lonely I was when I started university — being away from home for the first time and all that." — Dev: "Good idea. Everyone will be able to relate to that."',
            },
            {
              n: 29,
              text: "The students agree that talking to strangers is a good strategy for dealing with loneliness because",
              options: [
                { key: "A", label: "it creates a sense of belonging." },
                { key: "B", label: "it builds self-confidence." },
                { key: "C", label: "it makes people feel more positive." },
              ],
              answer: "A",
              why: 'Tamara: "I don\'t know about that, but it must make people feel more connected with their community." — Dev: "True."',
            },
            {
              n: 30,
              text: "The students find it difficult to understand why solitude is considered to be",
              options: [
                { key: "A", label: "similar to loneliness." },
                { key: "B", label: "necessary for mental health." },
                { key: "C", label: "an enjoyable experience." },
              ],
              answer: "C",
              why: 'Tamara: "It\'s strange the way some people can\'t stand being by themselves while others love it." — Dev: "...being alone isn\'t something I actually like. I\'d never choose to go on holiday alone, for example." — Tamara: "Me neither."',
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Tamara",
          text: "Shall we go through the notes from our research into loneliness now, Dev?",
        },
        {
          speaker: "Dev",
          text: "Okay, Tamara. It's been a real eye-opener. I had no idea that loneliness has been increasing steadily for the last 20 years.",
        },
        {
          speaker: "Tamara",
          text: "I know. And it's the same all over the world — the downside of a modern lifestyle, I guess.",
        },
        {
          speaker: "Dev",
          text: "Did you come to any conclusions about what the reasons for the increase are?",
        },
        {
          speaker: "Tamara",
          text: "Well, I'd assumed it was mainly an issue for the elderly, but in fact it's something which affects young people just as much.",
        },
        {
          speaker: "Dev",
          text: "So nothing really to do with longer lifespans. Um, what about social media? In my case, far from making me feel isolated, it actually does the opposite.",
        },
        {
          speaker: "Tamara",
          text: "It definitely does more good than harm. I'd say loneliness has a lot to do with the way cities are designed — people living in high-rise flats with not much opportunity to speak to their neighbours.",
        },
        {
          speaker: "Dev",
          text: "I think you're right.",
        },
        {
          speaker: "Tamara",
          text: "Another possible reason is that people are having fewer children and don't live in large extended family groups.",
        },
        {
          speaker: "Dev",
          text: "But in this country, anyway, that all changed decades ago. And yet loneliness is a more recent problem.",
        },
        {
          speaker: "Tamara",
          text: "I suppose so. A more plausible explanation is that people are having to move around for work and often end up living miles away from their family and friends.",
        },
        {
          speaker: "Dev",
          text: "Yeah, it's true. Looking at the studies on health risks and loneliness, there are claims that loneliness has as much impact as smoking 15 cigarettes a day — or similar to the risks caused by obesity. But I'm not sure there's enough evidence for some of these claims.",
        },
        {
          speaker: "Tamara",
          text: "Well, what about that one in Finland which showed that loneliness increased the risk of cancer by about 10%? And those findings have been supported by other studies, too.",
        },
        {
          speaker: "Dev",
          text: "You're right about that one. I was actually thinking of the studies on dementia. Some found no association between loneliness and dementia, and others found the opposite.",
        },
        {
          speaker: "Tamara",
          text: "Not exactly reliable. Then there's been a lot of research on cardiovascular disease and whether loneliness contributes to that.",
        },
        {
          speaker: "Dev",
          text: "Yes, I read that it was hard to reach a judgment, as the definition of loneliness varied quite a lot and the responses from participants were too subjective. But there's no doubt that loneliness contributes to a weakened immune system.",
        },
        {
          speaker: "Tamara",
          text: "Unquestionably the data on that is sound.",
        },
        {
          speaker: "Dev",
          text: "What did you think about the evolutionary theory of loneliness?",
        },
        {
          speaker: "Tamara",
          text: "Well, I thought the idea that loneliness evolved because it motivated people to be with other people quite convincing — survival often depended on group cooperation. But I don't think there's enough evidence to claim that there must be a group of neurons in our brains which influence social behaviour by making us feel bad when we're alone.",
        },
        {
          speaker: "Dev",
          text: "There are a few studies which support the theory, but not conclusively enough. More evidence is needed.",
        },
        {
          speaker: "Tamara",
          text: "And anyway, this theory is not really useful when it comes to solving the problem of loneliness today.",
        },
        {
          speaker: "Dev",
          text: "True.",
        },
        {
          speaker: "Tamara",
          text: "Should we look at the relationship between loneliness and mental health now?",
        },
        {
          speaker: "Dev",
          text: "Okay. So loneliness and depression are clearly related, and that's been recognised by various governments around the world. But unlike depression, loneliness has no recognised clinical form.",
        },
        {
          speaker: "Tamara",
          text: "There's no available diagnosis or effective treatments, and that's not likely to change.",
        },
        {
          speaker: "Dev",
          text: "I don't think so either.",
        },
        {
          speaker: "Tamara",
          text: "I was thinking we should start our presentation with an example from our own experience. I'd like to talk about how lonely I was when I started university — being away from home for the first time and all that.",
        },
        {
          speaker: "Dev",
          text: "Good idea. Everyone will be able to relate to that, although a lot of students were probably too embarrassed to admit to it.",
        },
        {
          speaker: "Tamara",
          text: "Yeah, we could discuss ways of dealing with loneliness as well, like just talking to strangers.",
        },
        {
          speaker: "Dev",
          text: "Loads of studies have shown that interactions with shop assistants and bar staff make people feel more optimistic and relaxed.",
        },
        {
          speaker: "Tamara",
          text: "I don't know about that, but it must make people feel more connected with their community.",
        },
        {
          speaker: "Dev",
          text: "True, although you need to be a certain kind of person to be able to just strike up a conversation.",
        },
        {
          speaker: "Tamara",
          text: "Good point. We should say something about solitude and how being alone and being lonely aren't the same thing. It's strange the way some people can't stand being by themselves while others love it.",
        },
        {
          speaker: "Dev",
          text: "Yeah, the research shows a certain amount of solitude is beneficial for well-being, which I appreciate, but being alone isn't something I actually like. I'd never choose to go on holiday alone, for example.",
        },
        {
          speaker: "Tamara",
          text: "Me neither.",
        },
      ],
    },
    {
      part: 4,
      title: "Reclaiming Urban Rivers",
      audioStartSec: 1495,
      groups: [
        {
          kind: "notes",
          title: "Questions 31–40",
          instructions: "Complete the notes below.",
          limit: "ONE WORD ONLY",
          heading: "Reclaiming urban rivers",
          sections: [
            {
              heading: "Historical background",
              items: [
                {
                  kind: "text",
                  text: "Nearly all major cities were built on a river.",
                },
                {
                  kind: "text",
                  text: "Rivers were traditionally used by city dwellers for transport, fishing and recreation.",
                },
                {
                  kind: "text",
                  text: "Industrial development and rising populations later led to: more sewage from houses being discharged into the river",
                },
                {
                  kind: "gap",
                  n: 31,
                  text: "pollution from ____ on the river bank.",
                  answer: ["factories"],
                  why: 'Lecturer: "In addition, other types of pollution increased as factories were built beside the river and discharged their waste materials into the water."',
                },
                {
                  kind: "gap",
                  n: 32,
                  text: "In 1957, the River Thames in London was declared biologically ____.",
                  answer: ["dead"],
                  why: 'Lecturer: "As recently as 1957, scientists at London\'s Natural History Museum declared that the River Thames was dead in biological terms..."',
                },
              ],
            },
            {
              heading: "Recent improvements",
              items: [
                {
                  kind: "gap",
                  n: 33,
                  text: "Seals and even a ____ have been seen in the River Thames.",
                  answer: ["whale"],
                  why: 'Lecturer: "These days, you can see seals swimming in the water. And recently, people had to try to rescue a whale which had got lost and swum up the river from the sea by mistake."',
                },
                {
                  kind: "gap",
                  n: 34,
                  text: "Riverside warehouses are converted to restaurants and ____.",
                  answer: ["apartments"],
                  why: 'Lecturer: "Warehouses that were once used for storing goods are now being converted into expensive restaurants and also into apartments with river views..."',
                },
                {
                  kind: "gap",
                  n: 35,
                  text: "In Los Angeles, there are plans to: build a riverside ____",
                  answer: ["park"],
                  why: 'Lecturer: "In Los Angeles on the west coast of the USA, an architect has plans to revitalise the banks of the river and to make a park there..."',
                },
                {
                  kind: "gap",
                  n: 36,
                  text: "display ____ projects.",
                  answer: ["art"],
                  why: 'Lecturer: "It\'s been proposed that facilities could be provided for displaying projects related to various kinds of art that have been produced by local people."',
                },
                {
                  kind: "gap",
                  n: 37,
                  text: "In Paris, ____ are created on the sides of the river every summer.",
                  answer: ["beaches"],
                  why: 'Lecturer: "...in the city of Paris during the summer months of July and August, all the traffic is banned from the roads by the sides of the river and the banks are transformed into beaches..."',
                },
              ],
            },
            {
              heading: "Transport possibilities",
              items: [
                {
                  kind: "gap",
                  n: 38,
                  text: "Over 2 billion passengers already travel by ____ in cities round the world.",
                  answer: ["ferry"],
                  why: 'Lecturer: "Already more than 2 billion passengers use the ferry to travel in cities around the world like Istanbul, San Francisco, and New York."',
                },
                {
                  kind: "text",
                  text: "Changes in shopping habits mean the number of deliveries that are made is increasing.",
                },
                {
                  kind: "gap",
                  n: 39,
                  text: "Instead of road transport, goods could be transported by large freight barges and electric ____",
                  answer: ["bikes", "bicycles"],
                  why: 'Lecturer: "When the barge docks at the riverside, the parcels could be taken the last few kilometres to their final destination on cargo bikes, electric ones."',
                },
                {
                  kind: "gap",
                  n: 40,
                  text: "or, in future, by ____.",
                  answer: ["drone", "drones"],
                  why: 'Lecturer: "And in future, the final stage could even be carried out by drone, although at present this isn\'t allowed."',
                },
              ],
            },
          ],
        },
      ],
      transcript: [
        {
          speaker: "Lecturer",
          text: "It's quite hard to think of a city that doesn't have a big river running through it. If you think about the major cities in the world — Shanghai, New York, Mumbai, London — they're nearly all built on rivers. When these cities were established hundreds or even thousands of years ago, the rivers were a big part of people's lives. In 16th-century London, the quickest way to get from one part of the city to another was by river. But people also used the river for fishing, as the water then was relatively clean, and they would also go on boat trips up and down the river just for pleasure, as a relaxing escape from the noise and bustle of the city streets.",
        },
        {
          speaker: "Lecturer",
          text: "But as industries developed and populations increased, city rivers suffered. The rising number of people meant there was a huge increase in the amount of sewage discharged into the rivers. Rivers had always been used for this purpose, but when the number of inhabitants was so small, that wasn't such a problem. However, as cities grew to over a million inhabitants, the impact on the rivers became more serious. In addition, other types of pollution increased as factories were built beside the river and discharged their waste materials into the water. This got worse over time. As recently as 1957, scientists at London's Natural History Museum declared that the River Thames was dead in biological terms, as the water was too filthy to support any kind of life.",
        },
        {
          speaker: "Lecturer",
          text: "But in recent years, as rivers lost their industrial function, cities have begun to recognise their true value and to take steps to clean them up. For example, the River Thames is now cleaner than it's been for 150 years. These days, you can see seals swimming in the water. And recently, people had to try to rescue a whale which had got lost and swum up the river from the sea by mistake. Unfortunately, they didn't succeed, but the problem was disorientation rather than the quality of the water.",
        },
        {
          speaker: "Lecturer",
          text: "Then, all around the world, riverside areas are now seen as prime sites for development. Warehouses that were once used for storing goods are now being converted into expensive restaurants and also into apartments with river views, which are in great demand and sell for astronomical prices.",
        },
        {
          speaker: "Lecturer",
          text: "In Los Angeles, on the west coast of the USA, an architect has plans to revitalise the banks of the river and to make a park there which can provide facilities for sports as well as a natural environment for relaxing in. It's also hoped that the riverside can be used for other purposes. It's been proposed that facilities could be provided for displaying projects related to various kinds of art that have been produced by local people.",
        },
        {
          speaker: "Lecturer",
          text: "For example, in the city of Paris during the summer months of July and August, all the traffic is banned from the roads by the sides of the river and the banks are transformed into beaches where people can relax in deckchairs under potted palm trees, sunbathe, or buy a drink or a snack while enjoying the view.",
        },
        {
          speaker: "Lecturer",
          text: "But to make the most of our rivers in our increasingly crowded cities, we need to allow them to regain their original purpose and be used as a means of transport, reclaiming our streets from cars and lorries. To do this, we'll have to shift more traffic back to the river, but this time cleanly and silently, making the most of modern technology. Already more than 2 billion passengers use the ferry to travel in cities around the world like Istanbul, San Francisco, and New York, and these numbers are set to rise further. Admittedly, it's not a fast way of travelling, but neither is a car when it's stuck in traffic.",
        },
        {
          speaker: "Lecturer",
          text: "Of course, passenger traffic on roads might decrease as more people start working from home, but another recent development — the huge rise in online shopping — has meant that another form of urban traffic just keeps on growing, and that's deliveries. Trucks and vans in the city pollute and double-park while dropping off parcels. Imagine using the immense capacity of shipping to take these trucks off the road. One freight barge can replace 44 large trucks, uses far less energy, and causes less pollution. When the barge docks at the riverside, the parcels could be taken the last few kilometres to their final destination on cargo bikes, electric ones. Of course, this is already happening in the Dutch city of Amsterdam. And in future, the final stage could even be carried out by drone, although at present this isn't allowed. Wouldn't it be great to unblock our city centres in this way?",
        },
      ],
    },
  ],
};
